import { createHmac } from "node:crypto";
import { afterEach, describe, expect, it, vi } from "vitest";
import { twilioProvider, verifyTwilioWebhookSignature } from "./twilio";
import { resolveProviderAdapter } from "./registry";

const SID = `AC${"a".repeat(32)}`;
const credential = { secret: "test-auth-token", externalAccountId: SID };
const send = { organizationId: "org", connectionId: "conn", recipientReference: "+14165550101", senderReference: "+16475550199", subject: null, bodyText: "Sorry we missed your call.", idempotencyKey: "k1" };

function stubFetch(status: number, json: unknown) {
  const fetchMock = vi.fn(async () => new Response(JSON.stringify(json), { status, headers: { "content-type": "application/json" } }));
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

afterEach(() => vi.unstubAllGlobals());

describe("twilioProvider", () => {
  it("is the adapter the registry resolves for twilio", () => {
    expect(resolveProviderAdapter("twilio")).toBe(twilioProvider);
  });

  it("sends a form-encoded message with basic auth and returns the message SID", async () => {
    const fetchMock = stubFetch(201, { sid: "SM123" });
    const result = await twilioProvider.sendMessage(credential, send);
    expect(result).toMatchObject({ outcome: "accepted", providerMessageId: "SM123" });
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe(`https://api.twilio.com/2010-04-01/Accounts/${SID}/Messages.json`);
    expect((init.headers as Record<string, string>).Authorization).toBe(`Basic ${Buffer.from(`${SID}:test-auth-token`).toString("base64")}`);
    const body = new URLSearchParams(init.body as string);
    expect(Object.fromEntries(body)).toEqual({ To: "+14165550101", From: "+16475550199", Body: "Sorry we missed your call." });
  });

  it("reports a Twilio rejection with its error code", async () => {
    stubFetch(400, { code: 21211, message: "Invalid 'To' Phone Number" });
    expect(await twilioProvider.sendMessage(credential, send)).toMatchObject({ outcome: "rejected", failureClass: "provider_rejected", failureCode: "twilio_21211" });
  });

  it("treats a 5xx, a 429 and a network failure as uncertain, never as sent or failed", async () => {
    stubFetch(503, {});
    expect((await twilioProvider.sendMessage(credential, send)).outcome).toBe("uncertain");
    stubFetch(429, {});
    expect((await twilioProvider.sendMessage(credential, send)).outcome).toBe("uncertain");
    vi.stubGlobal("fetch", vi.fn(async () => { throw new Error("socket hang up"); }));
    expect(await twilioProvider.sendMessage(credential, send)).toMatchObject({ outcome: "uncertain", failureCode: "network_error" });
  });

  it("refuses to send without an account SID or a sender number, and makes no request", async () => {
    const fetchMock = stubFetch(201, { sid: "SM1" });
    expect((await twilioProvider.sendMessage({ secret: "t", externalAccountId: null }, send)).failureCode).toBe("missing_account_sid");
    expect((await twilioProvider.sendMessage(credential, { ...send, senderReference: null })).failureCode).toBe("missing_sender_number");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("verifies a connection against the account endpoint", async () => {
    stubFetch(200, { sid: SID });
    expect(await twilioProvider.verifyConnection(credential)).toEqual({ verified: true, externalAccountId: SID, detail: null });
    stubFetch(401, {});
    expect((await twilioProvider.verifyConnection(credential)).verified).toBe(false);
    expect((await twilioProvider.verifyConnection({ secret: "t", externalAccountId: "nope" })).verified).toBe(false);
  });

  it("normalizes an inbound reply and ignores status callbacks as inbound", () => {
    const inbound = twilioProvider.normalizeInboundEvent({ MessageSid: "SM9", SmsStatus: "received", From: "+1 (416) 555-0101", To: "+16475550199", Body: "Can you come Friday?" });
    expect(inbound).toMatchObject({ externalEventId: "SM9", senderReference: "+14165550101", recipientReference: "+16475550199", bodyText: "Can you come Friday?" });
    expect(twilioProvider.normalizeInboundEvent({ MessageSid: "SM9", MessageStatus: "delivered", From: "+16475550199", To: "+14165550101" })).toBeNull();
    expect(twilioProvider.normalizeInboundEvent("nope")).toBeNull();
  });

  it("maps delivery statuses and ignores the ones that are not delivery evidence", () => {
    expect(twilioProvider.normalizeDeliveryEvent({ MessageSid: "SM1", MessageStatus: "delivered" })).toMatchObject({ providerMessageId: "SM1", eventType: "delivered", externalEventId: "SM1:delivered" });
    expect(twilioProvider.normalizeDeliveryEvent({ MessageSid: "SM1", MessageStatus: "undelivered", ErrorCode: "30003" })).toMatchObject({ eventType: "bounced", rawStatusText: "undelivered:30003" });
    expect(twilioProvider.normalizeDeliveryEvent({ MessageSid: "SM1", MessageStatus: "queued" })).toBeNull();
  });

  it("validates recipients as E.164", () => {
    expect(twilioProvider.validateRecipient("+1 416 555 0101")).toEqual({ valid: true, normalizedRecipient: "+14165550101", reason: null });
    expect(twilioProvider.validateRecipient("4165550101").valid).toBe(false);
  });
});

describe("verifyTwilioWebhookSignature", () => {
  const url = "https://app.example.test/api/integrations/twilio/abc/voice";
  const params = { To: "+16475550199", From: "+14165550101", CallSid: "CA1", CallStatus: "ringing" };
  // Built the way Twilio documents it: URL, then each field sorted by name as name+value, HMAC-SHA1, base64.
  const signature = createHmac("sha1", "test-auth-token").update(`${url}CallSidCA1CallStatusringingFrom+14165550101To+16475550199`).digest("base64");

  it("accepts a correctly signed request", () => {
    expect(verifyTwilioWebhookSignature({ authToken: "test-auth-token", url, params, signatureHeader: signature })).toBe(true);
  });

  it("rejects a changed field, a different URL and a wrong token", () => {
    expect(verifyTwilioWebhookSignature({ authToken: "test-auth-token", url, params: { ...params, From: "+14165550000" }, signatureHeader: signature })).toBe(false);
    expect(verifyTwilioWebhookSignature({ authToken: "test-auth-token", url: `${url}?x=1`, params, signatureHeader: signature })).toBe(false);
    expect(verifyTwilioWebhookSignature({ authToken: "other", url, params, signatureHeader: signature })).toBe(false);
  });
});
