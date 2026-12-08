import { describe, expect, it } from "vitest";
import { buildMissedCallText, decideMissedCall, estimateSegments, MISSED_CALL_TEXT_WINDOW_MS } from "./missed-call";

const settings = { businessName: "Northside Plumbing", bookingUrl: "https://example.test/book" };
const now = new Date("2026-12-08T15:00:00Z");
const fresh = { callerNumber: "+1 (416) 555-0101", lastTextedAt: null, suppressed: false, now };

describe("decideMissedCall", () => {
  it("texts a new caller the booking link, names the business and offers STOP", () => {
    const d = decideMissedCall(settings, fresh);
    expect(d.sendText).toBe(true);
    expect(d.recipient).toBe("+14165550101");
    expect(d.textBody).toContain("Northside Plumbing");
    expect(d.textBody).toContain("https://example.test/book");
    expect(d.textBody).toMatch(/\bSTOP\b/);
    expect(d.twiml).toContain("<Hangup/>");
    expect(d.twiml).toContain("texting you a link");
  });

  it("does not text a hidden or malformed number, and does not promise a text", () => {
    for (const callerNumber of [null, "", "anonymous", "Restricted", "4165550101", "+12"]) {
      const d = decideMissedCall(settings, { ...fresh, callerNumber });
      expect(d.sendText).toBe(false);
      expect(d.textBody).toBeNull();
      expect(d.twiml).not.toContain("texting you");
    }
    expect(decideMissedCall(settings, { ...fresh, callerNumber: "anonymous" }).skipReason).toBe("no_caller_id");
    expect(decideMissedCall(settings, { ...fresh, callerNumber: "4165550101" }).skipReason).toBe("invalid_number");
  });

  it("never texts someone who opted out", () => {
    const d = decideMissedCall(settings, { ...fresh, suppressed: true });
    expect(d).toMatchObject({ sendText: false, skipReason: "suppressed" });
    expect(d.twiml).not.toContain("texting you");
  });

  it("texts a repeat caller once per window", () => {
    const justNow = new Date(now.getTime() - 5 * 60 * 1000);
    expect(decideMissedCall(settings, { ...fresh, lastTextedAt: justNow })).toMatchObject({ sendText: false, skipReason: "texted_recently" });
    const longAgo = new Date(now.getTime() - MISSED_CALL_TEXT_WINDOW_MS - 1);
    expect(decideMissedCall(settings, { ...fresh, lastTextedAt: longAgo }).sendText).toBe(true);
  });

  it("escapes the business name in the spoken reply", () => {
    const d = decideMissedCall({ ...settings, businessName: "Smith & Sons <Roofing>" }, fresh);
    expect(d.twiml).toContain("Smith &amp; Sons &lt;Roofing&gt;");
    expect(d.textBody).toContain("Smith & Sons <Roofing>");
  });
});

describe("buildMissedCallText", () => {
  it("uses the owner's wording and still adds the name and STOP if they were left out", () => {
    const text = buildMissedCallText({ ...settings, textTemplate: "Missed you! Book here: {link}" });
    expect(text).toBe("Northside Plumbing: Missed you! Book here: https://example.test/book Reply STOP to opt out.");
  });

  it("rejects a template with no link, a non-https link and an empty name", () => {
    expect(() => buildMissedCallText({ ...settings, textTemplate: "Call us back" })).toThrow();
    expect(() => buildMissedCallText({ ...settings, bookingUrl: "http://example.test/book" })).toThrow();
    expect(() => buildMissedCallText({ ...settings, businessName: " " })).toThrow();
  });

  it("keeps the default text to one or two segments for a normal name and link", () => {
    expect(estimateSegments(buildMissedCallText(settings))).toBeLessThanOrEqual(2);
    expect(estimateSegments("a".repeat(160))).toBe(1);
    expect(estimateSegments("a".repeat(161))).toBe(2);
  });
});
