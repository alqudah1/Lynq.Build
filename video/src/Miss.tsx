import React from "react";
import { AbsoluteFill, Audio, Freeze, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { Fonts } from "./kit";

/**
 * "The call nobody can answer" reels. One AI-made 8 second scene (labelled as such) with a plain,
 * app-style hook line on top, then the same scene frozen and dimmed while one voice line plays.
 * Kept deliberately undesigned: no logo animation, no motion graphics, one line of text at a time.
 */
type Data = { clip: string; clipAudio: boolean; hook: string; vo: string; voDur: number; l1: string; l2: string };

const IS = "Inter SemiBold", LI = "#C7FF3D";
const CLIP = 8; // seconds
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.3, 0, 0.1, 1);

export const missDur = (d: Data) => CLIP + 0.3 + d.voDur + 1.6;

const Miss: React.FC<{ d: Data }> = ({ d }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = f / fps;
  const clipFrames = Math.round(CLIP * fps);
  const tail = interpolate(s, [CLIP - 0.1, CLIP + 0.5], [0, 1], { ...cl, easing: ease });
  const hookIn = interpolate(s, [0, 0.25], [0, 1], cl);
  const voAt = CLIP + 0.3;
  const half = d.voDur * 0.56;
  const line = (at: number) => { const q = interpolate(s, [at, at + 0.3], [0, 1], cl); return { opacity: q, transform: `translateY(${(1 - q) * 20}px)` }; };
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Fonts />
      <Sequence durationInFrames={clipFrames} layout="none">
        <OffthreadVideo src={staticFile(d.clip)} muted={!d.clipAudio} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </Sequence>
      <Sequence from={clipFrames} layout="none">
        <Freeze frame={clipFrames - 2}>
          <OffthreadVideo src={staticFile(d.clip)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </Freeze>
      </Sequence>
      {/* hook: plain app-style text, on from the first frame */}
      <div style={{ position: "absolute", left: 70, right: 70, top: 300, textAlign: "center", opacity: hookIn * (1 - tail) }}>
        <span style={{ background: "#fff", color: "#000", fontFamily: IS, fontSize: 60, lineHeight: 1.52, padding: "8px 20px", borderRadius: 18, boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}>{d.hook}</span>
      </div>
      <div style={{ position: "absolute", left: 60, top: 1190, background: "rgba(0,0,0,0.55)", color: "rgba(255,255,255,0.85)", fontFamily: IS, fontSize: 24, letterSpacing: 1, padding: "8px 16px", borderRadius: 10 }}>AI-made scene · AI voice</div>
      {/* tail: scene frozen and dimmed, one voice line */}
      <AbsoluteFill style={{ background: "rgba(0,0,0,0.74)", opacity: tail }} />
      <div style={{ position: "absolute", left: 80, right: 80, top: 520, opacity: tail }}>
        <div style={{ fontFamily: IS, fontSize: 84, lineHeight: 1.06, letterSpacing: -2.5, color: "#fff", ...line(voAt) }}>{d.l1}</div>
        <div style={{ fontFamily: IS, fontSize: 84, lineHeight: 1.06, letterSpacing: -2.5, color: LI, marginTop: 44, ...line(voAt + half) }}>{d.l2}</div>
        <div style={{ display: "inline-block", marginTop: 70, background: LI, color: "#0a0a0a", fontFamily: IS, fontSize: 42, padding: "22px 44px", borderRadius: 60, ...line(voAt + d.voDur - 0.2) }}>lynq.build/book</div>
      </div>
      <div style={{ position: "absolute", left: 80, top: 190, fontFamily: IS, fontSize: 26, letterSpacing: 10, color: "#fff", opacity: tail * 0.9 }}>LYNQ</div>
      <Sequence from={Math.round(voAt * fps)} layout="none"><Audio src={staticFile(d.vo)} /></Sequence>
    </AbsoluteFill>
  );
};

// Voice line lengths in seconds, measured from the audio files.
export const VO_CALL = 6.03, VO_REV = 6.61, VO_REPLY = 7.47;
const CALL = (clip: string, hook: string): Data => ({ clip, clipAudio: true, hook, vo: "vo/miss-call.mp3", voDur: VO_CALL, l1: "Every call you miss is a customer who calls someone else.", l2: "We make sure every call gets an answer." });
export const MISS: Record<string, Data> = {
  barber: CALL("miss/barber.mp4", "He can’t pick up. That customer just called the next barber."),
  plumber: CALL("miss/plumber.mp4", "POV: you’re under a sink and your next job is calling."),
  restaurant: CALL("miss/restaurant.mp4", "Friday rush. The phone has rung four times."),
  mechanic: CALL("miss/mechanic.mp4", "He’ll call back in an hour. They’ll have booked someone else."),
  qr: { clip: "miss/qr.mp4", clipAudio: true, hook: "Happy customers don’t leave reviews. Unless it takes one tap.", vo: "vo/miss-rev.mp3", voDur: VO_REV, l1: "Most happy customers never leave a review. Nobody asked them.", l2: "We set it up so it takes one tap." },
  review: { clip: "miss/review.mp4", clipAudio: false, hook: "This review has been sitting here for 8 months. No reply.", vo: "vo/miss-reply.mp3", voDur: VO_REPLY, l1: "A bad review with no reply tells every new customer you don’t care.", l2: "We write the replies. You just approve them." },
};
const mk = (k: string): React.FC => () => <Miss d={MISS[k]} />;
export const MissBarber = mk("barber"), MissPlumber = mk("plumber"), MissRestaurant = mk("restaurant"), MissMechanic = mk("mechanic"), MissQr = mk("qr"), MissReview = mk("review");
