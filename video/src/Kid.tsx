import React from "react";
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { Fonts } from "./kit";

/**
 * CodeIt "kids, parents, teachers" reels. One AI-made 8 second scene (labelled) with a plain hook,
 * then the REAL game from codeitlearn.com/build, recorded frame by frame from the game the site made
 * (Dino pick, then the same game after one tap on "You"). Only says what the site does today:
 * build in one tap, play, change, then the Python lessons. One voice line for the whole series.
 */
type Data = { clip: string; hook: string; len?: number };

const B = '"Baloo 2"', N = "Nunito", INK = "#2b1d0e", YEL = "#fed340", COR = "#ff6b4a", CREAM = "#fff6e9";
export const KID_VO = 12.2;
export const kidDur = (d: Data) => (d.len ?? 8) + 0.3 + KID_VO + 1.3;
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.3, 0, 0.1, 1);

// When each spoken phrase starts, in seconds from the start of the voice file (measured from its pauses).
const T = { play: 3.9, change: 4.8, learn: 6.95, free: 9.5 };

const HEADS: [number, React.ReactNode][] = [
  [0, <>A real game.<br /><span style={{ color: COR }}>Built in one tap.</span></>],
  [T.play, <>They play it.</>],
  [T.change, <>They change it and <span style={{ color: COR }}>make it theirs.</span></>],
  [T.learn, <>Then they learn the <span style={{ color: COR }}>Python</span> behind it.</>],
];
const STEPS = ["Pick", "Play", "Change", "Keep"];

const Kid: React.FC<{ d: Data }> = ({ d }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const CLIP = d.len ?? 8, VO_AT = CLIP + 0.3;
  const s = f / fps, v = s - VO_AT;
  const clipFrames = Math.round(CLIP * fps);
  const hookIn = interpolate(s, [0, 0.25], [0, 1], cl);
  const page = interpolate(s, [CLIP - 0.05, CLIP + 0.4], [0, 1], { ...cl, easing: ease });
  const swapAt = VO_AT + T.change;
  const swapFrames = Math.round(swapAt * fps);
  const head = HEADS.reduce((a, h, i) => (v >= h[0] ? i : a), 0);
  const headQ = interpolate(v, [HEADS[head][0], HEADS[head][0] + 0.28], [0, 1], cl);
  const step = v < T.play ? 0 : v < T.change ? 1 : v < T.learn ? 2 : 3;
  const pop = interpolate(s, [swapAt, swapAt + 0.18, swapAt + 0.4], [1, 1.035, 1], cl);
  const free = interpolate(v, [T.free, T.free + 0.35], [0, 1], { ...cl, easing: ease });
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Fonts />
      <Sequence durationInFrames={clipFrames + 12} layout="none">
        <OffthreadVideo src={staticFile(d.clip)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </Sequence>
      <div style={{ position: "absolute", left: 70, right: 70, top: 300, textAlign: "center", opacity: hookIn * (1 - page) }}>
        <span style={{ background: "#fff", color: "#000", fontFamily: N, fontWeight: 800, fontSize: 60, lineHeight: 1.52, padding: "8px 20px", borderRadius: 18, boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}>{d.hook}</span>
      </div>
      <div style={{ position: "absolute", left: 60, top: 1190, background: "rgba(0,0,0,0.55)", color: "rgba(255,255,255,0.88)", fontFamily: N, fontWeight: 800, fontSize: 24, letterSpacing: 1, padding: "8px 16px", borderRadius: 10, opacity: 1 - page }}>AI-made scene · AI voice</div>

      {/* the real product */}
      <AbsoluteFill style={{ background: CREAM, opacity: page, transform: `translateY(${(1 - page) * 60}px)` }}>
        <div style={{ position: "absolute", left: 70, top: 170, fontFamily: B, fontWeight: 800, fontSize: 62, color: INK }}>CodeIt</div>
        <div style={{ position: "absolute", right: 70, top: 188, fontFamily: N, fontWeight: 800, fontSize: 26, letterSpacing: 1, color: INK, background: YEL, padding: "8px 18px", borderRadius: 30, border: `3px solid ${INK}` }}>THE REAL GAME</div>
        <div style={{ position: "absolute", left: 70, right: 70, top: 330, height: 360, display: "flex", alignItems: "flex-end" }}>
          <div style={{ fontFamily: B, fontWeight: 800, fontSize: 96, lineHeight: 1.0, letterSpacing: -2, color: INK, opacity: headQ, transform: `translateY(${(1 - headQ) * 18}px)` }}>{HEADS[head][1]}</div>
        </div>
        <div style={{ position: "absolute", left: 50, top: 760, width: 980, height: 608, borderRadius: 40, overflow: "hidden", border: `7px solid ${INK}`, boxShadow: `0 14px 0 ${INK}`, background: "#7cc8f5", transform: `scale(${pop})` }}>
          <Sequence from={clipFrames - 6} durationInFrames={swapFrames - clipFrames + 6} layout="none">
            <OffthreadVideo muted src={staticFile("kid/game-play.mp4")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </Sequence>
          <Sequence from={swapFrames} layout="none">
            <OffthreadVideo muted src={staticFile("kid/game-changed.mp4")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </Sequence>
        </div>
        <div style={{ position: "absolute", left: 50, right: 50, top: 1440, display: "flex", justifyContent: "space-between" }}>
          {STEPS.map((n, i) => {
            const on = i === step, done = i < step;
            return (
              <div key={n} style={{ width: 226, textAlign: "center", fontFamily: N, fontWeight: 800, fontSize: 36, color: INK, padding: "18px 0", borderRadius: 26, border: `4px solid ${INK}`, background: on ? YEL : done ? "#bfeccf" : "#fffdf8", boxShadow: on ? `0 7px 0 ${INK}` : "none", transform: `translateY(${on ? -4 : 0}px)` }}>{done ? "✓ " : ""}{n}</div>
            );
          })}
        </div>
        <div style={{ position: "absolute", left: 50, right: 50, top: 1610, textAlign: "center", opacity: free, transform: `translateY(${(1 - free) * 24}px)` }}>
          <div style={{ display: "inline-block", fontFamily: B, fontWeight: 800, fontSize: 60, color: INK, background: COR, padding: "22px 50px", borderRadius: 70, border: `5px solid ${INK}`, boxShadow: `0 10px 0 ${INK}` }}>Free to start · codeitlearn.com</div>
        </div>
      </AbsoluteFill>
      <Sequence from={Math.round(VO_AT * fps)} layout="none"><Audio src={staticFile("vo/kid-vo.mp3")} /></Sequence>
    </AbsoluteFill>
  );
};

export const KID: Record<string, Data> = {
  fun: { clip: "kid/fun.mp4", hook: "She didn’t download this game. She built it." },
  stuck: { clip: "kid/stuck.mp4", hook: "Ten minutes stuck on one bug. Then it clicks." },
  parent: { clip: "kid/parent.mp4", hook: "Screen time you don’t have to feel bad about." },
  teacher: { clip: "kid/teacher.mp4", hook: "The whole class went quiet. Then the game worked.", len: 6.2 },
};
const mk = (k: string): React.FC => () => <Kid d={KID[k]} />;
export const KidFun = mk("fun"), KidStuck = mk("stuck"), KidParent = mk("parent"), KidTeacher = mk("teacher");
