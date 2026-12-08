import { createHmac } from "node:crypto";
import { normalizePhone } from "@/lib/crm/normalize";
import { timingSafeEqualStrings } from "../secrets";
import type { CommunicationDeliveryEventType } from "../validation";
import type { NormalizedDeliveryEvent, NormalizedInboundEvent, ProviderAdapter, ProviderCredential, SendMessageInput, SendMessageResult } from "./types";

const E164_PATTERN = /^\+[1-9]\d{6,14}$/;
const TWILIO_API_BASE = "https://api.twilio.com/2010-04-01";
const ACCOUNT_SID_PATTERN = /^AC[0-9a-fA-F]{32}$/;

/**
 * Real Twilio SMS adapter. The credential's `secret` is the account's Auth
 * Token and `externalAccountId` is the Account SID; both are entered by
 * the account owner on the connection page, never placed in source code.
 * `senderReference` is the Twilio number the message is sent from.
 *
 * This environment has no Twilio credential, so every test here runs
 * against a fake `fetch`. Nothing in this file has been verified against
 * a live account yet; the first real send is a manual test.
 */
export const twilioProvider: ProviderAdapter = {
  provider: "twilio",
  channel: "sms",
  capabilities: { supportsDeliveryEvents: true, supportsReadReceipts: false, supportsFetchStatus: false, maxRecipientsPerCall: 1 },

  async verifyConnection(credential) {
    const sid = accountSid(credential);
    if (!sid) return { verified: false, externalAccountId: null, detail: "Account SID is missing or not in the AC... format" };
    try {
      const response = await fetch(`${TWILIO_API_BASE}/Accounts/${sid}.json`, { method: "GET", headers: { Authorization: basicAuth(sid, credential.secret) } });
      if (!response.ok) return { verified: false, externalAccountId: null, detail: `Twilio returned HTTP ${response.status}` };
      return { verified: true, externalAccountId: sid, detail: null };
    } catch {
      return { verified: false, externalAccountId: null, detail: "Could not reach Twilio" };
    }
  },

  async sendMessage(credential, input: SendMessageInput): Promise<SendMessageResult> {
    const sid = accountSid(credential);
    if (!sid) return { outcome: "rejected", providerMessageId: null, failureClass: "provider_rejected", failureCode: "missing_account_sid", rawStatusText: null };
    if (!input.senderReference) return { outcome: "rejected", providerMessageId: null, failureClass: "provider_rejected", failureCode: "missing_sender_number", rawStatusText: null };
    try {
      const response = await fetch(`${TWILIO_API_BASE}/Accounts/${sid}/Messages.json`, {
        method: "POST",
        headers: { Authorization: basicAuth(sid, credential.secret), "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ To: input.recipientReference, From: input.senderReference, Body: input.bodyText }).toString(),
      });
      const body = (await response.json().catch(() => null)) as { sid?: string; code?: number; message?: string } | null;

      if (response.ok && body?.sid) {
        return { outcome: "accepted", providerMessageId: body.sid, failureClass: null, failureCode: null, rawStatusText: "twilio-accepted" };
      }
      if (response.status >= 500 || response.status === 429) {
        return { outcome: "uncertain", providerMessageId: null, failureClass: "provider_timeout", failureCode: `http_${response.status}`, rawStatusText: body?.message ?? null };
      }
      return { outcome: "rejected", providerMessageId: null, failureClass: "provider_rejected", failureCode: body?.code ? `twilio_${body.code}` : `http_${response.status}`, rawStatusText: body?.message ?? null };
    } catch {
      // Network-level failure: Twilio may or may not have accepted the message, so the outcome is never assumed either way.
      return { outcome: "uncertain", providerMessageId: null, failureClass: "provider_timeout", failureCode: "network_error", rawStatusText: null };
    }
  },

  /** An inbound SMS (a reply to a text-back). Twilio posts form fields; the route passes them here as a plain object. */
  normalizeInboundEvent(rawPayload: unknown): NormalizedInboundEvent | null {
    const p = asFields(rawPayload);
    if (!p || !p.MessageSid || !p.From || !p.To || p.MessageStatus || p.SmsStatus !== "received") return null;
    return {
      externalEventId: p.MessageSid,
      externalThreadId: normalizePhone(p.From),
      senderReference: normalizePhone(p.From),
      recipientReference: normalizePhone(p.To),
      subject: null,
      bodyText: p.Body ?? "",
      receivedAt: new Date(),
    };
  },

  normalizeDeliveryEvent(rawPayload: unknown): NormalizedDeliveryEvent | null {
    const p = asFields(rawPayload);
    if (!p || !p.MessageSid || !p.MessageStatus) return null;
    const eventType = mapTwilioStatus(p.MessageStatus);
    if (!eventType) return null;
    return { externalEventId: `${p.MessageSid}:${p.MessageStatus}`, providerMessageId: p.MessageSid, eventType, occurredAt: new Date(), rawStatusText: p.ErrorCode ? `${p.MessageStatus}:${p.ErrorCode}` : p.MessageStatus };
  },

  validateRecipient(recipient: string) {
    const normalized = normalizePhone(recipient);
    if (!E164_PATTERN.test(normalized)) return { valid: false, normalizedRecipient: null, reason: "not a valid E.164 phone number" };
    return { valid: true, normalizedRecipient: normalized, reason: null };
  },

  mapProviderError(err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return { failureClass: "unknown" as const, failureCode: message.slice(0, 100) };
  },
};

function accountSid(credential: ProviderCredential): string | null {
  const sid = credential.externalAccountId?.trim() ?? "";
  return ACCOUNT_SID_PATTERN.test(sid) ? sid : null;
}

function basicAuth(sid: string, token: string): string {
  return `Basic ${Buffer.from(`${sid}:${token}`).toString("base64")}`;
}

function asFields(rawPayload: unknown): Record<string, string | undefined> | null {
  if (!rawPayload || typeof rawPayload !== "object") return null;
  const out: Record<string, string | undefined> = {};
  for (const [key, value] of Object.entries(rawPayload as Record<string, unknown>)) if (typeof value === "string") out[key] = value;
  return out;
}

function mapTwilioStatus(status: string): CommunicationDeliveryEventType | null {
  switch (status) {
    case "sent":
      return "sent";
    case "delivered":
      return "delivered";
    case "undelivered":
      return "bounced";
    case "failed":
      return "failed";
    default:
      // "queued", "accepted", "sending", "receiving" and any future status are not delivery evidence, so they are ignored.
      return null;
  }
}

/**
 * Twilio signs each webhook with the account's Auth Token: base64
 * HMAC-SHA1 over the full request URL followed by every POST field,
 * sorted by name, as name immediately followed by value. The result is
 * sent in the `X-Twilio-Signature` header.
 */
export function verifyTwilioWebhookSignature(input: { authToken: string; url: string; params: Record<string, string>; signatureHeader: string }): boolean {
  const signed = Object.keys(input.params)
    .sort()
    .reduce((acc, key) => acc + key + input.params[key], input.url);
  const expected = createHmac("sha1", input.authToken).update(Buffer.from(signed, "utf-8")).digest("base64");
  return timingSafeEqualStrings(input.signatureHeader, expected);
}
