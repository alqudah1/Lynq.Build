import { normalizePhone } from "@/lib/crm/normalize";

/**
 * Missed-call text-back: the decision and the wording, with no database
 * and no provider in it, so it can be tested on its own.
 *
 * How a missed call reaches us: the business turns on "forward when busy
 * or unanswered" on its own line, pointing at its text-back number. So
 * any call that arrives on that number is, by definition, a call the
 * business did not pick up. The route that receives it answers with
 * `twiml` and, when `sendText` is true, sends `textBody` to the caller.
 */

const E164_PATTERN = /^\+[1-9]\d{6,14}$/;
/** One text per caller per window, so someone who redials three times is not texted three times. */
export const MISSED_CALL_TEXT_WINDOW_MS = 6 * 60 * 60 * 1000;
const SMS_SEGMENT_LIMIT = 160;

export interface MissedCallSettings {
  businessName: string;
  /** Booking or quote-request link placed in the text. Must be https. */
  bookingUrl: string;
  /** Wording the owner approved. `{business}` and `{link}` are filled in. */
  textTemplate?: string;
  /** Short line spoken to the caller before the call ends. */
  spokenLine?: string;
}

export interface MissedCallInput {
  callerNumber: string | null | undefined;
  /** When this caller was last sent a text-back, if ever. */
  lastTextedAt: Date | null;
  /** True when the caller has replied STOP or is otherwise suppressed. */
  suppressed: boolean;
  now: Date;
}

export type MissedCallSkipReason = "no_caller_id" | "invalid_number" | "suppressed" | "texted_recently";

export interface MissedCallDecision {
  twiml: string;
  sendText: boolean;
  skipReason: MissedCallSkipReason | null;
  recipient: string | null;
  textBody: string | null;
}

export const DEFAULT_TEXT_TEMPLATE = "Hi, this is {business}. Sorry we missed your call. You can book or ask for a quote here: {link} or reply to this text. Reply STOP to opt out.";

export function buildMissedCallText(settings: MissedCallSettings): string {
  if (!/^https:\/\/\S+$/.test(settings.bookingUrl)) throw new Error("bookingUrl must be an https link");
  const name = settings.businessName.trim();
  if (!name) throw new Error("businessName is required");
  const template = settings.textTemplate?.trim() || DEFAULT_TEXT_TEMPLATE;
  if (!template.includes("{link}")) throw new Error("textTemplate must contain {link}");
  let text = template.replaceAll("{business}", name).replaceAll("{link}", settings.bookingUrl);
  // Canadian anti-spam rules expect the sender to be named and a way to opt out; both are added if the owner's wording left them out.
  if (!text.includes(name)) text = `${name}: ${text}`;
  if (!/\bSTOP\b/.test(text)) text = `${text} Reply STOP to opt out.`;
  return text;
}

/** Number of SMS segments the text will be billed as (plain GSM text only; an emoji or accent makes segments shorter). */
export function estimateSegments(text: string): number {
  return text.length <= SMS_SEGMENT_LIMIT ? 1 : Math.ceil(text.length / 153);
}

export function decideMissedCall(settings: MissedCallSettings, input: MissedCallInput): MissedCallDecision {
  const twiml = buildTwiml(settings, true);
  const skip = (skipReason: MissedCallSkipReason, willText = false): MissedCallDecision => ({ twiml: buildTwiml(settings, willText), sendText: false, skipReason, recipient: null, textBody: null });

  const raw = input.callerNumber?.trim();
  if (!raw || /anonymous|restricted|unknown/i.test(raw)) return skip("no_caller_id");
  const recipient = normalizePhone(raw);
  if (!E164_PATTERN.test(recipient)) return skip("invalid_number");
  if (input.suppressed) return skip("suppressed");
  // The caller already has the link from a moment ago, so the spoken line still points them to it.
  if (input.lastTextedAt && input.now.getTime() - input.lastTextedAt.getTime() < MISSED_CALL_TEXT_WINDOW_MS) return skip("texted_recently", true);

  return { twiml, sendText: true, skipReason: null, recipient, textBody: buildMissedCallText(settings) };
}

function buildTwiml(settings: MissedCallSettings, willText: boolean): string {
  const name = settings.businessName.trim();
  const line = settings.spokenLine?.trim() || (willText ? `Thanks for calling ${name}. We can't take your call right now, so we are texting you a link to book or ask for a quote.` : `Thanks for calling ${name}. We can't take your call right now. Please try again shortly.`);
  return `<?xml version="1.0" encoding="UTF-8"?><Response><Say>${escapeXml(line)}</Say><Hangup/></Response>`;
}

function escapeXml(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&apos;");
}
