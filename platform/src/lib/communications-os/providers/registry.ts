import type { IntegrationProvider } from "../validation";
import type { ProviderAdapter } from "./types";
import { devEmailProvider } from "./dev-email";
import { devSmsProvider } from "./dev-sms";
import { devWhatsAppProvider } from "./dev-whatsapp";
import { resendProvider } from "./resend";
import { twilioProvider } from "./twilio";

/**
 * In-code, typed registry — the identical "no dynamic require/import,
 * no data-driven dispatch" discipline as Module 14's agent task handler
 * registry and Marketing OS's audience filter registry. Adding a real
 * Twilio/WhatsApp Cloud API adapter later is a new file plus one more
 * entry here, never a schema change.
 */
const PROVIDERS: Record<IntegrationProvider, ProviderAdapter> = {
  resend: resendProvider,
  dev_email: devEmailProvider,
  dev_sms: devSmsProvider,
  dev_whatsapp: devWhatsAppProvider,
  // Twilio SMS is implemented but has only been run against a fake
  // `fetch`; no live account has sent through it yet.
  twilio: twilioProvider,
  // The WhatsApp Cloud API is architected for (the `integration_provider`
  // enum already has room, `ProviderAdapter` is channel-agnostic) but not
  // implemented. Resolving it throws clearly rather than silently falling
  // back to a dev provider under a real-sounding name.
  whatsapp_cloud_api: undefined as unknown as ProviderAdapter,
};

export class ProviderNotImplementedError extends Error {
  constructor(provider: IntegrationProvider) {
    super(`Provider "${provider}" has no adapter implementation yet — architecture is ready, credentials/implementation are not.`);
    this.name = "ProviderNotImplementedError";
  }
}

export function resolveProviderAdapter(provider: IntegrationProvider): ProviderAdapter {
  const adapter = PROVIDERS[provider];
  if (!adapter) throw new ProviderNotImplementedError(provider);
  return adapter;
}

/** The provider a fresh connection for a given channel should use — Resend for email if a real key is configured, the truthful development provider otherwise. Never silently "upgrades" to a provider name that would misrepresent what actually sent the message. */
export function resolveDefaultProviderForChannel(channel: "email" | "sms" | "whatsapp", hasRealCredentialConfigured: boolean): IntegrationProvider {
  if (channel === "email") return hasRealCredentialConfigured ? "resend" : "dev_email";
  if (channel === "sms") return "dev_sms";
  return "dev_whatsapp";
}
