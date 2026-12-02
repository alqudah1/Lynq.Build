import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import { Fonts, ramp, useT } from "./kit";

/*
 * Week of Dec 1: seven "This is yours. This is ours." reels, one idea each.
 * Timed from the voice track (week2.json); the audio plays uncut. Made-up companies, AI voice, labelled.
 */
// eslint-disable-next-line @typescript-eslint/no-var-requires
const W2: Record<string, { dur: number; at: number[]; end: number[]; lines: string[] }> = require("./week2.json");
const T0 = 0.3;
const LI = "#C7FF3D", IL = "'Inter Light'", IS = "'Inter SemiBold'";
const out = (x: number) => 1 - Math.pow(1 - x, 3);
const back = (x: number) => 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2);
// Dec 3 to 7 recut: each reel opens on the lost customer, then "This is yours." (week3.json).
// eslint-disable-next-line @typescript-eslint/no-var-requires
const W3: Record<string, { at: number[]; end: number[]; lines: string[]; mid: number }> = require("./week3.json").lynq;
export const yoDur = (id: string, v3 = false) => Math.round(((v3 ? W3 : W2)[id].end[7] + T0 + 2.7) * 10) / 10;
type V = React.FC<{ s: number; a: number; b: number; c: number }>; // a,b,c = starts of the three lines in this half

const Cap: React.FC<{ a: number; b: number; dark?: boolean; size?: number; children: React.ReactNode }> = ({ a, b, dark, size = 88, children }) => {
  const { s } = useT();
  if (s < a || s >= b) return null;
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top: 1500, textAlign: "center", transform: `scale(${ramp(s, a, a + 0.14, 0.8, 1, out)})`, opacity: ramp(s, a, a + 0.08, 0, 1) }}>
      <div style={{ display: "inline-block", fontFamily: IS, fontSize: size, letterSpacing: -3.5, lineHeight: 1.02, padding: "18px 42px 22px", borderRadius: 30, background: dark ? "#0a0a0a" : LI, color: dark ? "#fff" : "#0a0a0a", border: dark ? "2px solid rgba(255,255,255,0.2)" : "none", boxShadow: "0 20px 60px rgba(0,0,0,0.25)" }}>{children}</div>
    </div>
  );
};
const fit = (t: string) => (t.length > 26 ? 70 : t.length > 18 ? 84 : 110);

const YO: React.FC<{ id: string; word: string; Yours: V; Ours: V; hook?: { hot: string; tag: string } }> = ({ id, word, Yours, Ours, hook }) => {
  const { s } = useT();
  const { fps } = useVideoConfig();
  const w = hook ? W3[id] : W2[id], A = w.at.map((x) => x + T0), L = w.lines, endAt = w.end[7] + T0;
  const open = !!hook && s < A[1], ours = s >= A[3], close = s >= A[6], cta = endAt + 0.35, dark = ours || open;
  const ya = hook ? A[1] : A[0], yb = hook ? W3[id].mid + T0 : A[1];
  const rest = hook ? L[0].replace(hook.hot, "").trim() : "";
  return (
    <AbsoluteFill style={{ background: dark ? "#07090c" : "#eceef1", overflow: "hidden" }}>
      <Fonts />
      {open && hook ? (
        <AbsoluteFill>
          <div style={{ position: "absolute", left: 70, top: 300, display: "inline-flex", alignItems: "center", gap: 18, padding: "16px 30px", borderRadius: 50, background: "rgba(255,80,70,0.14)", border: "3px solid #ff5046", fontFamily: IS, fontSize: 36, color: "#ff7a70" }}><span style={{ width: 22, height: 22, borderRadius: 11, background: "#ff5046", opacity: 0.55 + 0.45 * Math.sin(s * 9) }} />{hook.tag}</div>
          <div style={{ position: "absolute", left: 70, right: 60, top: 440, fontFamily: IS, fontSize: 148, lineHeight: 0.98, letterSpacing: -7, color: "#fff", transform: `scale(${ramp(s, 0, 0.35, 1.08, 1, out)})`, transformOrigin: "left top" }}>
            {L[0].startsWith(hook.hot) ? <><span style={{ color: LI, whiteSpace: "nowrap" }}>{hook.hot}</span> {rest}</> : <>{rest} <span style={{ color: LI, whiteSpace: "nowrap" }}>{hook.hot}</span></>}
          </div>
          <div style={{ position: "absolute", left: 70, top: 1480, fontFamily: IL, fontSize: 46, color: "rgba(255,255,255,0.6)", opacity: ramp(s, 0.9, 1.2) }}>Here is why. ↓</div>
        </AbsoluteFill>
      ) : null}
      {!ours && !open ? <AbsoluteFill><Yours s={s} a={ya} b={yb} c={A[2]} />{hook ? <><Cap a={ya} b={yb} size={120}>This is yours.</Cap><Cap a={yb} b={A[2]} dark size={fit(L[1].replace("This is yours. ", ""))}>{L[1].replace("This is yours. ", "")}</Cap></> : <><Cap a={A[0]} b={A[1]} size={fit(L[0])}>{L[0]}</Cap><Cap a={A[1]} b={A[2]} dark size={fit(L[1])}>{L[1]}</Cap></>}<Cap a={A[2]} b={A[3]} dark size={fit(L[2])}>{L[2]}</Cap></AbsoluteFill> : null}
      {ours && !close ? <AbsoluteFill><Ours s={s} a={A[3]} b={A[4]} c={A[5]} /><Cap a={A[3]} b={A[4]} size={130}>This is ours.</Cap><Cap a={A[4]} b={A[5]} dark size={fit(L[4])}>{L[4]}</Cap><Cap a={A[5]} b={A[6]} size={fit(L[5])}>{L[5]}</Cap></AbsoluteFill> : null}
      {close ? (
        <AbsoluteFill>
          <div style={{ position: "absolute", left: 70, right: 70, top: 400 }}>
            <div style={{ fontFamily: IS, fontSize: 124, lineHeight: 0.98, letterSpacing: -6, color: "rgba(255,255,255,0.45)", transform: `translateY(${(1 - ramp(s, A[6], A[6] + 0.25, 0, 1, out)) * 40}px)`, opacity: ramp(s, A[6], A[6] + 0.15) }}>{L[6]}</div>
            <div style={{ fontFamily: IS, fontSize: 124, lineHeight: 0.98, letterSpacing: -6, color: LI, marginTop: 40, transform: `translateY(${(1 - ramp(s, A[7], A[7] + 0.25, 0, 1, out)) * 40}px)`, opacity: ramp(s, A[7], A[7] + 0.15) }}>{L[7]}</div>
          </div>
          <div style={{ position: "absolute", left: 60, right: 60, top: 1180, textAlign: "center", opacity: ramp(s, cta, cta + 0.35, 0, 1, out), transform: `translateY(${(1 - ramp(s, cta, cta + 0.35, 0, 1, out)) * 40}px)` }}>
            <div style={{ fontFamily: IS, fontSize: 84, color: "#fff", letterSpacing: -3.5, lineHeight: 1.04 }}>Comment <span style={{ color: LI }}>"{word}"</span>.<br />We'll design yours.</div>
            <div style={{ display: "inline-block", marginTop: 46, background: LI, color: "#0a0a0a", fontFamily: IS, fontSize: 42, padding: "24px 48px", borderRadius: 60 }}>Book a consultation · lynq.build/book</div>
          </div>
        </AbsoluteFill>
      ) : null}
      <div style={{ position: "absolute", left: 60, top: 84, fontFamily: IS, fontSize: 26, letterSpacing: 10, color: dark ? "#fff" : "#111" }}>LYNQ</div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 44, textAlign: "center", fontFamily: IS, fontSize: 20, letterSpacing: 4, color: dark ? "rgba(255,255,255,0.5)" : "rgba(30,30,40,0.55)" }}>CONCEPT · MADE-UP COMPANY · AI VOICE</div>
      <Sequence from={Math.round(T0 * fps)} layout="none"><Audio src={staticFile(hook ? `vo/w3-${id}.mp3` : `vo/w2-${id}.mp3`)} /></Sequence>
    </AbsoluteFill>
  );
};

/* shared bits */
const lightCard: React.CSSProperties = { position: "absolute", left: 80, right: 80, background: "#fff", borderRadius: 28, border: "2px solid #d5d9e0", boxShadow: "0 30px 80px rgba(20,30,50,0.12)", padding: "44px 48px", boxSizing: "border-box" };
const darkCard: React.CSSProperties = { position: "absolute", left: 80, right: 80, background: "#12161b", borderRadius: 28, border: "2px solid rgba(255,255,255,0.14)", padding: "44px 48px", boxSizing: "border-box" };
const pop = (s: number, at: number) => ramp(s, at, at + 0.3, 0, 1, back);
const Stars: React.FC<{ n: number; size?: number; color?: string }> = ({ n, size = 44, color = "#f5b301" }) => <span style={{ fontSize: size, letterSpacing: 4, color }}>{"★".repeat(n)}<span style={{ color: "#cfd3da" }}>{"★".repeat(5 - n)}</span></span>;
const Gone: React.FC<{ s: number; at: number; text: string; top?: number }> = ({ s, at, text, top = 760 }) => s < at ? null : (
  <div style={{ position: "absolute", left: 0, right: 0, top, textAlign: "center", opacity: ramp(s, at, at + 0.2), transform: `scale(${0.85 + ramp(s, at, at + 0.25) * 0.15})` }}>
    <div style={{ display: "inline-block", padding: "26px 46px", borderRadius: 24, background: "#fff", border: "3px solid #c3c8d2", fontFamily: IS, fontSize: 46, color: "#3a3f4b", boxShadow: "0 30px 70px rgba(0,0,0,0.3)" }}>{text} <span style={{ color: "#d33" }}>✕</span></div>
  </div>
);
const Tap: React.FC<{ s: number; at: number; x: number; y: number }> = ({ s, at, x, y }) => s < at - 0.25 || s > at + 0.5 ? null : <div style={{ position: "absolute", left: x - 60, top: y - 60, width: 120, height: 120, borderRadius: 60, border: `6px solid ${LI}`, background: "rgba(199,255,61,0.25)", transform: `scale(${ramp(s, at - 0.25, at, 1.5, 0.7) + ramp(s, at, at + 0.5) * 0.9})`, opacity: 1 - ramp(s, at + 0.1, at + 0.5) }} />;

/* 1. Google listing */
const GoogleY: V = ({ s, a, b, c }) => (
  <>
    <div style={{ ...lightCard, top: 300, filter: `grayscale(${ramp(s, c, c + 0.4)})`, opacity: 1 - ramp(s, c + 0.2, c + 0.6) * 0.5, transform: `translateY(${(1 - ramp(s, a, a + 0.3, 0, 1, out)) * 60}px)` }}>
      <div style={{ fontFamily: IS, fontSize: 56, color: "#1c1f26", letterSpacing: -2 }}>Northside Plumbing</div>
      <div style={{ marginTop: 14, fontFamily: IL, fontSize: 34, color: "#6a7080" }}>Plumber · No reviews yet</div>
      <div style={{ marginTop: 34, height: 300, borderRadius: 18, background: "repeating-linear-gradient(45deg,#e6e9ee,#e6e9ee 22px,#eef0f4 22px,#eef0f4 44px)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: IS, fontSize: 40, color: s >= b ? "#c0392b" : "#9aa1ad", border: s >= b ? "4px solid #e2a29b" : "4px solid transparent" }}>No photos</div>
      <div style={{ marginTop: 30, fontFamily: IS, fontSize: 40, color: s >= b ? "#c0392b" : "#6a7080" }}>Hours: not listed</div>
      <div style={{ marginTop: 12, fontFamily: IL, fontSize: 36, color: "#6a7080" }}>Website: not listed</div>
    </div>
    {s >= c ? <div style={{ ...lightCard, top: 1010, border: "4px solid #2f6bff", transform: `translateY(${(1 - ramp(s, c, c + 0.3, 0, 1, out)) * 400}px)` }}><div style={{ fontFamily: IS, fontSize: 48, color: "#1c1f26" }}>The Other Plumber</div><div style={{ marginTop: 10, fontFamily: IL, fontSize: 34, color: "#2c8a3b" }}>Open now · <Stars n={5} size={32} /></div></div> : null}
    <Tap s={s} at={c + 0.6} x={540} y={1110} />
  </>
);
const GoogleO: V = ({ s, a, b, c }) => (
  <div style={{ ...darkCard, top: 300, transform: `scale(${0.94 + ramp(s, a, a + 0.25, 0, 1, out) * 0.06})` }}>
    <div style={{ fontFamily: IS, fontSize: 56, color: "#fff", letterSpacing: -2 }}>Northside Plumbing</div>
    <div style={{ marginTop: 14, fontFamily: IL, fontSize: 34, color: "rgba(255,255,255,0.7)" }}>Plumber · <Stars n={5} size={32} color={LI} /></div>
    <div style={{ marginTop: 34, display: "flex", gap: 14, opacity: ramp(s, b + 0.5, b + 0.8) }}>
      {["linear-gradient(135deg,#31506b,#7fa6c4)", "linear-gradient(135deg,#6b4a31,#c9a27c)", "linear-gradient(135deg,#2f5d4a,#8fc7a9)"].map((g, k) => <div key={g} style={{ flex: 1, height: 300, borderRadius: 18, background: g, transform: `scale(${pop(s, b + 0.5 + k * 0.1)})` }} />)}
    </div>
    <div style={{ marginTop: 30, fontFamily: IS, fontSize: 42, color: LI, opacity: ramp(s, b, b + 0.2) }}>Open · Closes 6 PM</div>
    <div style={{ marginTop: 34, height: 130, borderRadius: 65, background: LI, fontFamily: IS, fontSize: 50, color: "#0a0a0a", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop(s, c) * (1 + 0.04 * Math.sin((s - c) * 8))})`, opacity: s >= c ? 1 : 0 }}>Book online</div>
  </div>
);
export const LynqGoogle: React.FC = () => <YO id="google" word="LISTING" Yours={GoogleY} Ours={GoogleO} />;

/* 2. Missed call */
const MissedY: V = ({ s, a, b, c }) => {
  const missed = s >= b + 0.5;
  return (
    <>
      <div style={{ ...lightCard, top: 330, textAlign: "center", padding: "70px 48px" }}>
        <div style={{ fontFamily: IL, fontSize: 38, color: missed ? "#c0392b" : "#6a7080" }}>{missed ? "Missed call" : "Incoming call"}</div>
        <div style={{ marginTop: 12, fontFamily: IS, fontSize: 76, color: "#1c1f26", letterSpacing: -3 }}>(647) 555-0142</div>
        <div style={{ margin: "60px auto 0", width: 220, height: 220, borderRadius: 110, background: missed ? "#f3d6d2" : "#d9f2df", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 100, transform: missed ? "none" : `rotate(${Math.sin(s * 40) * 8}deg) scale(${1 + 0.05 * Math.sin(s * 12)})` }}>{missed ? "✕" : "☎"}</div>
        <div style={{ marginTop: 50, fontFamily: IS, fontSize: 40, color: "#6a7080", opacity: ramp(s, c, c + 0.2) }}>Voicemail: 0 new</div>
      </div>
      <Gone s={s} at={c + 0.7} text="Called someone else" top={1180} />
    </>
  );
};
const bubble = (mine: boolean): React.CSSProperties => ({ maxWidth: 760, padding: "30px 38px", borderRadius: 40, background: mine ? LI : "#1d232b", color: mine ? "#0a0a0a" : "#fff", fontFamily: IS, fontSize: 44, lineHeight: 1.2, alignSelf: mine ? "flex-end" : "flex-start" });
const MissedO: V = ({ s, a, b, c }) => (
  <div style={{ position: "absolute", left: 80, right: 80, top: 320, display: "flex", flexDirection: "column", gap: 30 }}>
    <div style={{ fontFamily: IL, fontSize: 34, color: "rgba(255,255,255,0.5)", textAlign: "center" }}>Missed call · 2:14 PM</div>
    <div style={{ ...bubble(true), transform: `scale(${pop(s, b)})`, transformOrigin: "right bottom", opacity: s >= b ? 1 : 0 }}>Sorry we missed you! Want to grab a time?</div>
    <div style={{ ...bubble(true), transform: `scale(${pop(s, c)})`, transformOrigin: "right bottom", opacity: s >= c ? 1 : 0, textDecoration: "underline" }}>northsideplumbing.ca/book</div>
    <div style={{ fontFamily: IL, fontSize: 30, color: "rgba(255,255,255,0.5)", textAlign: "right", opacity: ramp(s, b + 0.3, b + 0.5) }}>Sent automatically</div>
    <div style={{ ...bubble(false), transform: `scale(${pop(s, c + 0.8)})`, transformOrigin: "left bottom", opacity: s >= c + 0.8 ? 1 : 0 }}>Booked for 9 AM. Thanks!</div>
  </div>
);
export const LynqMissed: React.FC = () => <YO id="missed" word="TEXT" Yours={MissedY} Ours={MissedO} />;

/* 3. Pricing page */
const QuoteY: V = ({ s, a, b, c }) => (
  <>
    <div style={{ ...lightCard, top: 300, filter: `grayscale(${ramp(s, c + 0.5, c + 0.8)})` }}>
      <div style={{ fontFamily: IS, fontSize: 56, color: "#1c1f26", letterSpacing: -2 }}>Our prices</div>
      {["Standard clean", "Deep clean", "Move-out clean", "Office clean"].map((r, k) => (
        <div key={r} style={{ marginTop: 34, paddingBottom: 30, borderBottom: "2px solid #e3e6ec", display: "flex", justifyContent: "space-between", alignItems: "center", opacity: ramp(s, a + k * 0.08, a + 0.2 + k * 0.08) }}>
          <div style={{ fontFamily: IL, fontSize: 42, color: "#3a3f4b" }}>{r}</div>
          <div style={{ fontFamily: IS, fontSize: 34, color: s >= b ? "#c0392b" : "#6a7080", padding: "10px 22px", borderRadius: 12, border: `3px solid ${s >= b ? "#e2a29b" : "#c3c8d2"}` }}>Call for quote</div>
        </div>
      ))}
    </div>
    <Gone s={s} at={c + 0.5} text="Left the page" top={1150} />
  </>
);
const QuoteO: V = ({ s, a, b, c }) => {
  const lo = Math.round(ramp(s, c, c + 0.6, 0, 180, out)), hi = Math.round(ramp(s, c, c + 0.6, 0, 240, out));
  const chip = (t: string, on: boolean, k: number, at: number) => <div key={t} style={{ padding: "22px 34px", borderRadius: 60, background: on ? LI : "#12161b", border: on ? "none" : "2px solid rgba(255,255,255,0.18)", fontFamily: IS, fontSize: 40, color: on ? "#0a0a0a" : "#fff", transform: `scale(${pop(s, at + k * 0.06)})` }}>{t}</div>;
  return (
    <div style={{ position: "absolute", left: 80, right: 80, top: 300 }}>
      <div style={{ fontFamily: IS, fontSize: 44, color: "#fff", opacity: ramp(s, b - 0.2, b) }}>What do you need?</div>
      <div style={{ display: "flex", gap: 18, marginTop: 22, flexWrap: "wrap" }}>{["Standard", "Deep clean", "Move-out"].map((t, k) => chip(t, k === 1 && s >= b + 0.35, k, b - 0.2))}</div>
      <div style={{ fontFamily: IS, fontSize: 44, color: "#fff", marginTop: 54, opacity: ramp(s, b + 0.3, b + 0.5) }}>How big is the place?</div>
      <div style={{ display: "flex", gap: 18, marginTop: 22, flexWrap: "wrap" }}>{["1 bed", "2 bed", "3 bed+"].map((t, k) => chip(t, k === 1 && s >= b + 0.75, k, b + 0.3))}</div>
      <div style={{ marginTop: 60, padding: "44px 48px", borderRadius: 28, background: "#12161b", border: `2px solid ${LI}`, opacity: s >= c ? 1 : 0, transform: `scale(${0.9 + pop(s, c) * 0.1})` }}>
        <div style={{ fontFamily: IL, fontSize: 36, color: "rgba(255,255,255,0.7)" }}>Your estimate</div>
        <div style={{ fontFamily: IS, fontSize: 120, color: LI, letterSpacing: -5 }}>${lo} to ${hi}</div>
      </div>
    </div>
  );
};
export const LynqQuote: React.FC = () => <YO id="quote" word="PRICE" Yours={QuoteY} Ours={QuoteO} />;

/* 4. Reviews */
const Review: React.FC<{ who: string; when: string; dark?: boolean; hot?: boolean; style?: React.CSSProperties }> = ({ who, when, dark, hot, style }) => (
  <div style={{ padding: "30px 36px", borderRadius: 24, background: dark ? "#12161b" : "#fff", border: dark ? "2px solid rgba(255,255,255,0.14)" : "2px solid #d5d9e0", ...style }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><div style={{ fontFamily: IS, fontSize: 40, color: dark ? "#fff" : "#1c1f26" }}>{who}</div><div style={{ fontFamily: IS, fontSize: 32, color: hot ? (dark ? LI : "#c0392b") : "#8a909c" }}>{when}</div></div>
    <div style={{ marginTop: 8 }}><Stars n={5} size={38} color={dark ? LI : "#f5b301"} /></div>
  </div>
);
const ReviewsY: V = ({ s, a, b, c }) => (
  <div style={{ position: "absolute", left: 80, right: 80, top: 300 }}>
    <div style={{ display: "flex", alignItems: "baseline", gap: 24 }}><div style={{ fontFamily: IS, fontSize: 150, color: "#1c1f26", letterSpacing: -6, transform: `scale(${s >= b ? 1 + 0.06 * Math.max(0, Math.sin((s - b) * 9)) * (1 - ramp(s, b, b + 0.8)) : 1})`, transformOrigin: "left bottom" }}>3</div><div style={{ fontFamily: IL, fontSize: 50, color: "#6a7080" }}>reviews</div></div>
    {[["Dana K.", "2 years ago"], ["Omar S.", "3 years ago"], ["Priya M.", "3 years ago"]].map(([w, t], k) => <Review key={w} who={w} when={t} hot={s >= c && k === 0} style={{ marginTop: 26, opacity: ramp(s, a + 0.2 + k * 0.1, a + 0.4 + k * 0.1), transform: k === 0 && s >= c ? `scale(${1 + 0.03 * Math.sin((s - c) * 8)})` : "none" }} />)}
  </div>
);
const ReviewsO: V = ({ s, a, b, c }) => (
  <div style={{ position: "absolute", left: 80, right: 80, top: 290, display: "flex", flexDirection: "column", gap: 26 }}>
    <div style={{ ...bubble(true), fontSize: 40, transform: `scale(${pop(s, b)})`, transformOrigin: "right bottom", opacity: s >= b ? 1 : 0 }}>Thanks for choosing Northside! Mind leaving a quick review? ★</div>
    <div style={{ fontFamily: IL, fontSize: 30, color: "rgba(255,255,255,0.5)", textAlign: "right", opacity: ramp(s, b + 0.3, b + 0.5) }}>Sent when the job is marked done</div>
    {[["Leah T.", "Yesterday"], ["Marcus B.", "2 days ago"], ["Sofia R.", "This week"]].map(([w, t], k) => <Review key={w} dark hot who={w} when={t} style={{ opacity: s >= c + k * 0.25 ? 1 : 0, transform: `translateY(${(1 - pop(s, c + k * 0.25)) * 60}px)` }} />)}
  </div>
);
export const LynqReviews: React.FC = () => <YO id="reviews" word="REVIEWS" Yours={ReviewsY} Ours={ReviewsO} />;

/* 5. Website on a phone */
const Phone: React.FC<{ dark?: boolean; children: React.ReactNode }> = ({ dark, children }) => (
  <div style={{ position: "absolute", left: 220, top: 250, width: 640, height: 1180, borderRadius: 70, background: dark ? "#0d1014" : "#fff", border: `14px solid ${dark ? "#2a3038" : "#1c1f26"}`, overflow: "hidden", boxShadow: "0 40px 100px rgba(0,0,0,0.3)" }}>{children}</div>
);
const PhoneY: V = ({ s, a, b, c }) => {
  const z = s >= b && s < c ? 1 + 0.9 * Math.abs(Math.sin((s - b) * 3.2)) : 1;
  const px = s >= b && s < c ? Math.sin((s - b) * 5) * 120 : 0;
  return (
    <>
      <Phone>
        <div style={{ width: 1400, transform: `scale(${0.44 * z}) translateX(${px}px)`, transformOrigin: "left top", padding: 40, filter: `grayscale(${ramp(s, c, c + 0.3)})` }}>
          <div style={{ display: "flex", gap: 30, fontFamily: IS, fontSize: 26, color: "#3a3f4b" }}>{["Home", "About us", "Services", "Gallery", "Testimonials", "Careers", "Blog", "FAQ", "Contact"].map((m) => <div key={m}>{m}</div>)}</div>
          <div style={{ marginTop: 40, height: 380, background: "linear-gradient(135deg,#9aa9bd,#cfd8e3)", display: "flex", alignItems: "center", padding: 50, fontFamily: IS, fontSize: 60, color: "#fff" }}>Welcome to our website</div>
          <div style={{ display: "flex", gap: 30, marginTop: 40 }}>{[0, 1, 2, 3].map((k) => <div key={k} style={{ flex: 1 }}>{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((r) => <div key={r} style={{ height: 12, marginTop: 14, background: "#c9ced8", width: `${70 + ((r * 37 + k * 11) % 30)}%` }} />)}</div>)}</div>
          <div style={{ marginTop: 50, display: "flex", gap: 30 }}>{[0, 1, 2, 3, 4, 5].map((k) => <div key={k} style={{ flex: 1, height: 160, background: "#dfe3ea" }} />)}</div>
        </div>
      </Phone>
      <Gone s={s} at={c + 0.15} text="Closed the tab" top={800} />
    </>
  );
};
const PhoneO: V = ({ s, a, b, c }) => (
  <>
    <Phone dark>
      <div style={{ padding: "60px 40px" }}>
        <div style={{ fontFamily: IS, fontSize: 30, letterSpacing: 6, color: "rgba(255,255,255,0.6)" }}>NORTHSIDE PLUMBING</div>
        <div style={{ fontFamily: IS, fontSize: 68, color: "#fff", letterSpacing: -3, lineHeight: 1.02, marginTop: 26 }}>Leak fixed<br />today.</div>
        {["Call now", "Book a time", "Get directions"].map((t, k) => <div key={t} style={{ marginTop: k ? 26 : 70, height: 150, borderRadius: 34, background: k === 1 ? LI : "#1a2028", border: k === 1 ? "none" : "2px solid rgba(255,255,255,0.16)", fontFamily: IS, fontSize: 52, color: k === 1 ? "#0a0a0a" : "#fff", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop(s, b + k * 0.12) * (k === 1 && s >= c + 0.5 && s < c + 0.7 ? 0.95 : 1)})` }}>{t}</div>)}
      </div>
    </Phone>
    <Tap s={s} at={c + 0.55} x={540} y={845} />
  </>
);
export const LynqPhone: React.FC = () => <YO id="phone" word="MOBILE" Yours={PhoneY} Ours={PhoneO} />;

/* 6. Link in bio */
const LinkY: V = ({ s, a, b, c }) => {
  const opened = s >= b;
  return (
    <>
      {!opened ? (
        <div style={{ ...lightCard, top: 320, textAlign: "center", padding: "70px 48px" }}>
          <div style={{ margin: "0 auto", width: 200, height: 200, borderRadius: 100, background: "linear-gradient(135deg,#c9a27c,#6b4a31)" }} />
          <div style={{ fontFamily: IS, fontSize: 56, color: "#1c1f26", marginTop: 30 }}>@oliveandember</div>
          <div style={{ fontFamily: IL, fontSize: 38, color: "#6a7080", marginTop: 10 }}>Wood-fired kitchen</div>
          <div style={{ fontFamily: IS, fontSize: 44, color: "#2f6bff", marginTop: 34 }}>oliveandember.ca</div>
        </div>
      ) : (
        <div style={{ ...lightCard, top: 300, transform: `translateY(${(1 - ramp(s, b, b + 0.25, 0, 1, out)) * 300}px)` }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px 34px", fontFamily: IS, fontSize: 32, color: "#3a3f4b" }}>{["Home", "Our story", "Gallery", "Events", "Press", "Careers", "Gift cards", "Catering", "Contact", "More"].map((m) => <div key={m}>{m}</div>)}</div>
          <div style={{ marginTop: 36, height: 360, borderRadius: 18, background: "linear-gradient(135deg,#b7a48f,#e2d6c7)", display: "flex", alignItems: "center", padding: 44, fontFamily: IS, fontSize: 54, color: "#fff" }}>Welcome to Olive and Ember</div>
          {[0, 1, 2, 3, 4].map((r) => <div key={r} style={{ height: 18, marginTop: 24, background: "#d7dbe3", width: `${95 - r * 9}%`, borderRadius: 9 }} />)}
        </div>
      )}
      <Tap s={s} at={b - 0.1} x={540} y={850} />
      {s >= c ? <div style={{ position: "absolute", left: 300 + Math.sin((s - c) * 4) * 240, top: 520 + Math.cos((s - c) * 3) * 180, width: 200, height: 200, borderRadius: 100, border: "12px solid #1c1f26", background: "rgba(255,255,255,0.35)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: IS, fontSize: 90, color: "#1c1f26" }}>?</div> : null}
    </>
  );
};
const LinkO: V = ({ s, a, b, c }) => (
  <div style={{ position: "absolute", left: 80, right: 80, top: 300 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 30 }}><div style={{ width: 130, height: 130, borderRadius: 65, background: "linear-gradient(135deg,#c9a27c,#6b4a31)" }} /><div><div style={{ fontFamily: IS, fontSize: 52, color: "#fff" }}>Olive and Ember</div><div style={{ fontFamily: IL, fontSize: 34, color: "rgba(255,255,255,0.6)" }}>Wood-fired kitchen</div></div></div>
    {["Book a table", "See the menu", "Get directions"].map((t, k) => {
      const at = b + k * ((c - b) / 3.2), on = s >= at, tapped = k === 0 && s >= c + 0.5;
      return <div key={t} style={{ marginTop: k ? 28 : 60, height: 170, borderRadius: 34, background: tapped ? LI : "#12161b", border: `3px solid ${on ? LI : "rgba(255,255,255,0.16)"}`, fontFamily: IS, fontSize: 56, color: tapped ? "#0a0a0a" : "#fff", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 50px", transform: `scale(${on ? 1 + 0.04 * Math.max(0, Math.sin((s - at) * 10)) * (1 - ramp(s, at, at + 0.5)) : 0.97})` }}><span>{tapped ? "✓ Table for two, 7:30" : t}</span><span style={{ color: tapped ? "#0a0a0a" : LI }}>→</span></div>;
    })}
    <Tap s={s} at={c + 0.5} x={380} y={275} />
  </div>
);
export const LynqLink: React.FC = () => <YO id="link" word="LINK" Yours={LinkY} Ours={LinkO} />;

/* 7. Loading */
const SpeedY: V = ({ s, a, b, c }) => {
  const prog = 6 + ramp(s, a, c + 1, 0, 34, (x) => Math.sqrt(x));
  return (
    <>
      <div style={{ ...lightCard, top: 300, height: 1040, filter: `grayscale(${ramp(s, c + 0.4, c + 0.7)})` }}>
        <div style={{ height: 22, borderRadius: 11, background: "#e3e6ec", overflow: "hidden" }}><div style={{ width: `${prog}%`, height: "100%", background: "#2f6bff" }} /></div>
        <div style={{ margin: "250px auto 0", width: 200, height: 200, borderRadius: 100, border: "20px solid #e3e6ec", borderTopColor: "#2f6bff", transform: `rotate(${s * 300}deg)` }} />
        <div style={{ textAlign: "center", fontFamily: IL, fontSize: 46, color: "#6a7080", marginTop: 60 }}>{s >= b ? "Still loading" : "Loading"}{".".repeat(1 + (Math.floor(s * 3) % 3))}</div>
        {[0, 1, 2].map((r) => <div key={r} style={{ height: 26, marginTop: 34, background: "#eef0f4", borderRadius: 13, width: `${90 - r * 18}%`, marginLeft: "auto", marginRight: "auto" }} />)}
      </div>
      <Gone s={s} at={c + 0.4} text="Visitor left" top={1090} />
    </>
  );
};
const SpeedO: V = ({ s, a, b, c }) => (
  <div style={{ ...darkCard, top: 300, height: 1040, padding: 0, overflow: "hidden" }}>
    <div style={{ height: 520, background: "linear-gradient(135deg,#31506b,#7fa6c4)", display: "flex", alignItems: "flex-end", padding: 50 }}><div style={{ fontFamily: IS, fontSize: 84, color: "#fff", letterSpacing: -3.5, lineHeight: 1 }}>Leak fixed<br />today.</div></div>
    <div style={{ padding: "44px 50px" }}>
      <div style={{ height: 130, borderRadius: 65, background: LI, fontFamily: IS, fontSize: 50, color: "#0a0a0a", display: "flex", alignItems: "center", justifyContent: "center" }}>Book a time</div>
      <div style={{ display: "flex", gap: 20, marginTop: 30 }}>{["Call", "Prices", "Reviews"].map((t) => <div key={t} style={{ flex: 1, height: 110, borderRadius: 24, border: "2px solid rgba(255,255,255,0.16)", fontFamily: IS, fontSize: 38, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>{t}</div>)}</div>
      <div style={{ marginTop: 34, display: "inline-block", padding: "12px 28px", borderRadius: 40, border: `2px solid ${LI}`, fontFamily: IS, fontSize: 36, color: LI, opacity: s >= b ? 1 : 0, transform: `scale(${pop(s, b)})` }}>✓ Loaded</div>
    </div>
  </div>
);
export const LynqSpeed: React.FC = () => <YO id="speed" word="FAST" Yours={SpeedY} Ours={SpeedO} />;

/* Dec 3 to 7 recut: same reels, opening on the lost customer */
export const LynqQuote3: React.FC = () => <YO id="quote" word="PRICE" Yours={QuoteY} Ours={QuoteO} hook={{ hot: "at 9 PM.", tag: "Visitor left your pricing page" }} />;
export const LynqReviews3: React.FC = () => <YO id="reviews" word="REVIEWS" Yours={ReviewsY} Ours={ReviewsO} hook={{ hot: "two years old.", tag: "They checked your reviews first" }} />;
export const LynqPhone3: React.FC = () => <YO id="phone" word="MOBILE" Yours={PhoneY} Ours={PhoneO} hook={{ hot: "on his phone.", tag: "Visitor left after 8 seconds" }} />;
export const LynqLink3: React.FC = () => <YO id="link" word="LINK" Yours={LinkY} Ours={LinkO} hook={{ hot: "to book a table.", tag: "No booking made" }} />;
export const LynqSpeed3: React.FC = () => <YO id="speed" word="FAST" Yours={SpeedY} Ours={SpeedO} hook={{ hot: "You lost him", tag: "Visitor left before the page loaded" }} />;
