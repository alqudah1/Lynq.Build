import React from "react";
import { AbsoluteFill, Audio, Freeze, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Fonts } from "./kit";

/**
 * CodeIt cartoon reels (Dec 12): a flat 2D animated scene with our own characters, full screen the whole time.
 * No website on screen. A hook caption pops in, one voice line plays over the scene, the last frame holds
 * with the "Free to start" pill. Labelled as AI-made animation and AI voice.
 */
type Data = { clip: string; hook: string[]; hot: number; len?: number };

const B = '"Baloo 2"', N = "Nunito", INK = "#2b1d0e", YEL = "#fed340", COR = "#ff6b4a";
const VO_AT = 0.5;
export const TOON_VO = 6.92;
export const TOON_DUR = VO_AT + TOON_VO + 2.0;
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Toon: React.FC<{ d: Data }> = ({ d }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = f / fps;
  const clipFrames = Math.round((d.len ?? 8) * fps);
  const pop = (at: number) => spring({ frame: f - Math.round(at * fps), fps, config: { damping: 11, stiffness: 170, mass: 0.6 } });
  const pillAt = VO_AT + TOON_VO * 0.58;
  const pill = pop(pillAt);
  const duck = interpolate(s, [VO_AT - 0.2, VO_AT + 0.2], [0.9, 0.25], cl);
  return (
    <AbsoluteFill style={{ background: "#fff6e9" }}>
      <Fonts />
      <Sequence durationInFrames={clipFrames} layout="none">
        <OffthreadVideo src={staticFile(d.clip)} volume={() => duck} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </Sequence>
      <Sequence from={clipFrames} layout="none">
        <Freeze frame={clipFrames - 2}>
          <OffthreadVideo muted src={staticFile(d.clip)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </Freeze>
      </Sequence>
      {/* hook: one chunky line at a time, popping in */}
      <div style={{ position: "absolute", left: 50, right: 50, top: 170, display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
        {d.hook.map((line, i) => {
          const q = pop(0.15 + i * 0.45);
          return (
            <div key={i} style={{ transform: `scale(${q}) rotate(${i % 2 ? 1.5 : -1.5}deg)`, background: i === d.hot ? YEL : "#fff", border: `7px solid ${INK}`, borderRadius: 34, padding: "6px 34px", fontFamily: B, fontWeight: 800, fontSize: 86, lineHeight: 1.15, color: INK, boxShadow: `0 10px 0 ${INK}` }}>{line}</div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 50, right: 50, bottom: 250, textAlign: "center", transform: `scale(${pill})` }}>
        <div style={{ display: "inline-block", background: COR, border: `7px solid ${INK}`, borderRadius: 80, padding: "16px 44px", whiteSpace: "nowrap", fontFamily: B, fontWeight: 800, fontSize: 54, color: INK, boxShadow: `0 12px 0 ${INK}` }}>Free to start · codeitlearn.com</div>
      </div>
      <div style={{ position: "absolute", left: 50, bottom: 170, background: "rgba(255,255,255,0.85)", color: INK, fontFamily: N, fontWeight: 800, fontSize: 24, letterSpacing: 0.5, padding: "6px 16px", borderRadius: 12 }}>AI-made animation · AI voice</div>
      <Sequence from={Math.round(VO_AT * fps)} layout="none"><Audio src={staticFile("vo/toon-vo.mp3")} volume={1.6} /></Sequence>
    </AbsoluteFill>
  );
};

export const TOON: Record<string, Data> = {
  family: { clip: "toon/family.mp4", hook: ["He built this game", "himself."], hot: 1, len: 5.4 },
  teacher: { clip: "toon/teacher.mp4", hook: ["Coding class.", "Everyone wants a turn."], hot: 1 },
  lesson: { clip: "toon/lesson.mp4", hook: ["Her first line of code.", "She got it right!"], hot: 1, len: 5.4 },
  built: { clip: "toon/built.mp4", hook: ["“I MADE", "A GAME!”"], hot: 1 },
};
const mk = (k: string): React.FC => () => <Toon d={TOON[k]} />;
export const ToonFamily = mk("family"), ToonTeacher = mk("teacher"), ToonLesson = mk("lesson"), ToonBuilt = mk("built");
