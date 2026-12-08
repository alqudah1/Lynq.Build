import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useVideoConfig, Easing } from "remotion";
import { Fonts, useT } from "./kit";

/**
 * "Real screens" reels: every picture is an untouched screenshot of a live site, with a camera that
 * pans and zooms to the part the voice is talking about. Nothing on the page is redrawn.
 */
type Check = { at: number; text: string };
type Shot = { at: number; img: string; focus: [number, number, number, number]; mark?: [number, number, number, number]; cap: string; hot?: string };
type Theme = { bg: string; ink: string; hot: string; capFont: string; small: string; frame: string; label: string; brand: React.ReactNode };
const SW = 1137, SH = 771, VW = 1020, VH = 700, VX = 30, VY = 650, T0 = 0.3;
const ease = Easing.bezier(0.3, 0, 0.1, 1);

const cam = (f: [number, number, number, number]) => {
  // Never zoom out past the point where the page stops covering the window, and never show past its edges.
  const s = Math.max(VH / SH, Math.min(2, Math.min(VW / f[2], VH / f[3]) * 0.92));
  const x = Math.min(0, Math.max(VW - SW * s, VW / 2 - (f[0] + f[2] / 2) * s));
  const y = Math.min(0, Math.max(VH - SH * s, VH / 2 - (f[1] + f[3] / 2) * s));
  return { s, x, y };
};

const Reel: React.FC<{ shots: Shot[]; theme: Theme; audio: string; endAt: number; end: React.ReactNode; url: string; checks: Check[]; checksTitle: string }> = ({ shots, theme, audio, endAt, end, url, checks, checksTitle }) => {
  const { s } = useT();
  const { fps } = useVideoConfig();
  const t = s - T0;
  let i = 0;
  for (let k = 0; k < shots.length; k++) if (t >= shots[k].at) i = k;
  const cur = shots[i], prev = shots[Math.max(0, i - 1)];
  const p = i === 0 ? 1 : interpolate(t, [cur.at, cur.at + 0.55], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
  const a = cam(prev.focus), b = cam(cur.focus);
  const same = prev.img === cur.img;
  const c = same ? { s: a.s + (b.s - a.s) * p, x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p } : b;
  const drift = 1 + 0.0 * Math.min(1, Math.max(0, (t - cur.at) / 3));
  const ended = t >= endAt;
  const endP = interpolate(t, [endAt, endAt + 0.4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
  const capP = interpolate(t, [cur.at, cur.at + 0.22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const parts = cur.hot && cur.cap.includes(cur.hot) ? cur.cap.split(cur.hot) : null;
  const layer = (shot: Shot, cc: { s: number; x: number; y: number }, opacity: number, withMark: boolean) => (
    <div style={{ position: "absolute", left: 0, top: 0, width: SW, height: SH, transformOrigin: "0 0", transform: `translate(${cc.x}px, ${cc.y}px) scale(${cc.s * drift})`, opacity }}>
      <Img src={staticFile(`real/${shot.img}.jpg`)} style={{ width: SW, height: SH, display: "block" }} />
      {withMark && shot.mark ? <div style={{ position: "absolute", left: shot.mark[0] - 6, top: shot.mark[1] - 6, width: shot.mark[2] + 12, height: shot.mark[3] + 12, border: `${5 / cc.s}px solid ${theme.hot}`, borderRadius: 14 / cc.s, boxShadow: `0 0 0 ${3 / cc.s}px rgba(0,0,0,0.25)`, opacity: interpolate(t, [cur.at + 0.5, cur.at + 0.8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }} /> : null}
    </div>
  );
  return (
    <AbsoluteFill style={{ background: theme.bg, overflow: "hidden" }}>
      <Fonts />
      <div style={{ position: "absolute", left: 60, top: 84 }}>{theme.brand}</div>
      <div style={{ position: "absolute", right: 60, top: 86, fontFamily: theme.small, fontSize: 22, letterSpacing: 3, color: theme.ink, opacity: 0.6 }}>{theme.label}</div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 170, height: 400, display: "flex", alignItems: "center", opacity: ended ? 1 - endP : 1 }}>
        <div style={{ fontFamily: theme.capFont, fontSize: cur.cap.length > 44 ? 84 : cur.cap.length > 30 ? 100 : 124, lineHeight: 1.0, letterSpacing: -2.5, color: theme.ink, opacity: capP, transform: `translateY(${(1 - capP) * 24}px)` }}>
          {parts ? <>{parts[0]}<span style={{ color: theme.hot }}>{cur.hot}</span>{parts[1]}</> : cur.cap}
        </div>
      </div>
      <div style={{ position: "absolute", left: VX - 6, top: VY - 62, width: VW + 12, height: VH + 68, borderRadius: 34, background: theme.frame, boxShadow: "0 30px 80px rgba(0,0,0,0.35)", opacity: ended ? 1 - endP * 0.92 : 1, transform: `scale(${ended ? 1 - endP * 0.04 : 1})` }}>
        <div style={{ position: "absolute", left: 28, top: 20, display: "flex", gap: 10 }}>{["#ff5f57", "#febc2e", "#28c840"].map((c2) => <div key={c2} style={{ width: 18, height: 18, borderRadius: 9, background: c2 }} />)}</div>
        <div style={{ position: "absolute", left: 130, right: 130, top: 12, height: 36, borderRadius: 18, background: "rgba(127,127,127,0.22)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: theme.small, fontSize: 22, color: "rgba(255,255,255,0.85)" }}>{url}</div>
        <div style={{ position: "absolute", left: 6, top: 62, width: VW, height: VH, overflow: "hidden", borderRadius: 26, background: "#fff" }}>
          {!same && p < 1 ? layer(prev, a, 1, false) : null}
          {layer(cur, c, same ? 1 : p, true)}
        </div>
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: VY + VH + 60, opacity: ended ? 1 - endP : 1 }}>
        <div style={{ fontFamily: theme.small, fontSize: 26, letterSpacing: 4, color: theme.ink, opacity: 0.55, marginBottom: 18 }}>{checksTitle}</div>
        {checks.map((ck) => {
          const on = interpolate(t, [ck.at, ck.at + 0.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <div key={ck.text} style={{ display: "flex", alignItems: "center", gap: 22, marginBottom: 16, opacity: 0.28 + 0.72 * on }}>
              <div style={{ width: 52, height: 52, borderRadius: 26, border: `4px solid ${on > 0.5 ? theme.hot : theme.ink}`, background: on > 0.5 ? theme.hot : "transparent", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: theme.small, fontSize: 32, color: theme.bg, transform: `scale(${0.85 + 0.15 * on})` }}>{on > 0.5 ? "✓" : ""}</div>
              <div style={{ fontFamily: theme.capFont, fontSize: 50, color: theme.ink, letterSpacing: -1 }}>{ck.text}</div>
            </div>
          );
        })}
      </div>
      {ended ? <AbsoluteFill style={{ opacity: endP, transform: `translateY(${(1 - endP) * 30}px)` }}>{end}</AbsoluteFill> : null}
      <Sequence from={Math.round(T0 * fps)} layout="none"><Audio src={staticFile(audio)} /></Sequence>
    </AbsoluteFill>
  );
};

/* ---------------- LYNQ: a real client site, and what makes it work ---------------- */
const IS = "Inter SemiBold", IL = "Inter Light", LI = "#C7FF3D";
const lynq: Theme = { bg: "#07090c", ink: "#fff", hot: LI, capFont: IS, small: IS, frame: "#1b1f25", label: "REAL CLIENT SITE · AI VOICE", brand: <div style={{ fontFamily: IS, fontSize: 26, letterSpacing: 10, color: "#fff" }}>LYNQ</div> };
export const REAL_KB_DUR = 21.4;
export const RealKingsbridge: React.FC = () => (
  <Reel theme={lynq} audio="vo/real-kb.mp3" url="kingsbridgegroup.ca" endAt={16.17} checksTitle="WHAT THIS SITE GETS RIGHT"
    checks={[{ at: 5.9, text: "Says who it's for" }, { at: 8.2, text: "Phone number is a button" }, { at: 10.4, text: "Proof in numbers" }, { at: 13.2, text: "One clear ask" }]}
    shots={[
      { at: -1, img: "kb-hero", focus: [0, 0, 1137, 771], cap: "This is a real site we built.", hot: "real site" },
      { at: 2.03, img: "kb-hero", focus: [30, 10, 560, 260], cap: "Kingsbridge Group. Commercial property management." },
      { at: 5.37, img: "kb-hero", focus: [30, 200, 1000, 360], mark: [50, 262, 930, 180], cap: "The first line says who it's for.", hot: "who it's for" },
      { at: 7.64, img: "kb-hero", focus: [40, 545, 600, 130], mark: [401, 588, 193, 55], cap: "The phone number is a button.", hot: "a button" },
      { at: 9.58, img: "kb-stats", focus: [600, 400, 520, 280], mark: [652, 425, 430, 235], cap: "The proof is numbers, not adjectives.", hot: "numbers" },
      { at: 12.58, img: "kb-stats", focus: [40, 400, 560, 290], mark: [56, 572, 331, 53], cap: "One clear ask. Request a proposal.", hot: "One clear ask." },
    ]}
    end={
      <>
        <div style={{ position: "absolute", left: 60, right: 60, top: 520, fontFamily: IS, fontSize: 118, lineHeight: 0.98, letterSpacing: -5, color: "#fff" }}>Want us to check <span style={{ color: LI }}>yours?</span></div>
        <div style={{ position: "absolute", left: 60, right: 60, top: 900, fontFamily: IS, fontSize: 84, letterSpacing: -3, color: "#fff" }}>Comment <span style={{ color: LI }}>"TEST"</span>.</div>
        <div style={{ position: "absolute", left: 60, top: 1050, fontFamily: IL, fontSize: 44, color: "rgba(255,255,255,0.7)", lineHeight: 1.3 }}>We'll look at your site and tell you<br />the first three things we'd fix.</div>
        <div style={{ position: "absolute", left: 60, top: 1280, background: LI, color: "#0a0a0a", fontFamily: IS, fontSize: 42, padding: "24px 48px", borderRadius: 60 }}>Book a consultation · lynq.build/book</div>
      </>
    } />
);

/* ---------------- CodeIt: the real product, used for real ---------------- */
const B = '"Baloo 2"', N = "Nunito", INK = "#2b1d0e", YEL = "#fed340", COR = "#ff6b4a";
const codeit: Theme = { bg: "#fff6e9", ink: INK, hot: COR, capFont: B, small: N, frame: INK, label: "REAL SCREENS · AI VOICE", brand: <div style={{ fontFamily: B, fontWeight: 800, fontSize: 40, color: INK }}>CodeIt</div> };
const codeitFix = codeit;
export const REAL_CI_DUR = 21.6;
export const RealCodeItGame: React.FC = () => (
  <div style={{ fontWeight: 800 }}>
    <Reel theme={codeitFix} audio="vo/real-ci-game.mp3" url="codeitlearn.com" endAt={17.38} checksTitle="WHAT HAPPENED"
      checks={[{ at: 4.6, text: "One sentence typed" }, { at: 7.2, text: "A game playing in 2 seconds" }, { at: 10.2, text: "It really plays" }, { at: 13.6, text: "765 lines of code to change" }]}
      shots={[
        { at: -1, img: "ci-type1", focus: [30, 235, 700, 150], cap: "We typed one sentence.", hot: "one sentence" },
        { at: 2.14, img: "ci-type1", focus: [30, 235, 700, 150], mark: [50, 276, 890, 50], cap: "A dragon that catches pizza" },
        { at: 4.19, img: "ci-type2", focus: [330, 235, 780, 150], mark: [960, 278, 124, 46], cap: "and it gets faster.", hot: "faster" },
        { at: 5.61, img: "ci-game1", focus: [500, 112, 618, 390], cap: "Two seconds later," },
        { at: 6.83, img: "ci-game2", focus: [500, 112, 618, 390], cap: "this was playing!", hot: "playing!" },
        { at: 8.27, img: "ci-game3", focus: [500, 112, 618, 390], cap: "It's a real game.", hot: "real game" },
        { at: 9.79, img: "ci-over", focus: [500, 112, 618, 390], mark: [745, 286, 128, 32], cap: "We got four points." },
        { at: 11.42, img: "ci-code", focus: [60, 150, 660, 360], cap: "And underneath," },
        { at: 12.41, img: "ci-code", focus: [0, 0, 1137, 771], mark: [994, 30, 76, 30], cap: "765 lines of real code", hot: "765 lines" },
        { at: 15.62, img: "ci-code", focus: [60, 150, 660, 360], mark: [412, 286, 86, 42], cap: "your kid can change.", hot: "change" },
      ]}
      end={
        <>
          <div style={{ position: "absolute", left: 60, right: 60, top: 520, fontFamily: B, fontWeight: 800, fontSize: 124, lineHeight: 0.98, color: INK }}>What would <span style={{ color: COR }}>your kid</span> type?</div>
          <div style={{ position: "absolute", left: 60, right: 60, top: 960, fontFamily: N, fontWeight: 800, fontSize: 46, color: INK, lineHeight: 1.3 }}>One sentence in. A game out.<br />Then they read the code.</div>
          <div style={{ position: "absolute", left: 60, top: 1200, background: YEL, border: `6px solid ${INK}`, color: INK, fontFamily: B, fontWeight: 800, fontSize: 48, padding: "20px 44px", borderRadius: 60 }}>Free to try · codeitlearn.com</div>
        </>
      } />
  </div>
);
