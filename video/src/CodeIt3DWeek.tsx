import React from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useVideoConfig } from "remotion";
import { Fonts, ramp, useT } from "./kit";

/*
 * "The monster got out" in soft 3D: Friday (the fix), Saturday (the week in 15 seconds), Sunday (it sleeps).
 * AI-generated animation and voice; made-up story, labelled on every frame.
 */
const INK = "#16161d", CORAL = "#f0562d", YELLOW = "#fed340", CREAM = "#fff4e5";
const B = "'Baloo 2'", N = "'Nunito'", MONO = "'JetBrains Mono'";
const back = (x: number) => 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2);
type Clip = { src: string; from: number; dur: number; start?: number; rate?: number };
type Line = [number, number, number]; // slice a, slice b, at
const fill: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: 1080, height: 1920, objectFit: "cover" };

const Say: React.FC<{ a: number; b: number; top?: number; size?: number; who?: string | null; children: React.ReactNode }> = ({ a, b, top = 210, size = 84, who = "PIP", children }) => {
  const { s } = useT();
  if (s < a || s > b + 0.15) return null;
  const p = ramp(s, a, a + 0.16, 0, 1, back) * (1 - ramp(s, b, b + 0.15));
  return (
    <div style={{ position: "absolute", left: 50, right: 50, top, textAlign: "center", opacity: Math.min(1, p * 1.5), transform: `scale(${0.7 + p * 0.3}) rotate(${(1 - p) * -4}deg)` }}>
      <div style={{ display: "inline-block", position: "relative", padding: "24px 46px 20px", borderRadius: 46, background: "#fff", border: `8px solid ${INK}`, boxShadow: `0 12px 0 ${INK}`, fontFamily: B, fontWeight: 800, fontSize: size, lineHeight: 1.02, color: INK }}>
        {who ? <div style={{ position: "absolute", left: 34, top: -32, padding: "2px 20px", borderRadius: 14, background: "#ff8a1f", border: `5px solid ${INK}`, fontFamily: N, fontWeight: 900, fontSize: 28, letterSpacing: 3, color: "#fff" }}>{who}</div> : null}
        {children}
      </div>
    </div>
  );
};
const Clips: React.FC<{ clips: Clip[] }> = ({ clips }) => {
  const { fps } = useVideoConfig();
  return <>{clips.map((c) => <Sequence key={c.src + c.from} from={Math.round(c.from * fps)} durationInFrames={Math.round(c.dur * fps)} layout="none"><OffthreadVideo src={staticFile(`c3d/${c.src}.mp4`)} muted startFrom={Math.round((c.start ?? 0) * 24)} playbackRate={c.rate ?? 1} style={fill} /></Sequence>)}</>;
};
const Vo: React.FC<{ file: string; lines: Line[] }> = ({ file, lines }) => {
  const { fps } = useVideoConfig();
  return <>{lines.map(([a, b, at]) => <Sequence key={at} from={Math.round(at * fps)} durationInFrames={Math.round((b - a) * fps)} layout="none"><Audio src={staticFile(`vo/${file}`)} startFrom={Math.round(a * fps)} endAt={Math.round(b * fps)} /></Sequence>)}</>;
};
const Shade: React.FC = () => (<><div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 420, background: "linear-gradient(180deg, rgba(0,0,0,0.45), transparent)" }} /><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 320, background: "linear-gradient(0deg, rgba(10,10,20,0.6), transparent)" }} /></>);
const Label: React.FC<{ dark?: boolean }> = ({ dark }) => <div style={{ position: "absolute", left: 0, right: 0, bottom: 40, textAlign: "center", fontFamily: N, fontWeight: 900, fontSize: 22, letterSpacing: 5, color: dark ? "rgba(22,22,29,0.6)" : "rgba(255,255,255,0.8)" }}>MADE-UP STORY · AI ANIMATION AND VOICE</div>;
const Code: React.FC<{ a: number; typeAt: number; top?: number }> = ({ a, typeAt, top = 1330 }) => {
  const { s } = useT();
  const OLD = "everything", NEW = "stars";
  const del = Math.round(ramp(s, typeAt, typeAt + 0.7, 0, OLD.length, (x) => x)), typ = Math.round(ramp(s, typeAt + 0.85, typeAt + 1.4, 0, NEW.length, (x) => x));
  const word = s < typeAt + 0.85 ? OLD.slice(0, OLD.length - del) : NEW.slice(0, typ);
  return (
    <div style={{ position: "absolute", left: 50, right: 50, top, padding: "26px 34px 30px", borderRadius: 40, background: INK, border: "5px solid rgba(255,255,255,0.25)", transform: `translateY(${(1 - ramp(s, a, a + 0.35, 0, 1, back)) * 800}px)` }}>
      <div style={{ fontFamily: N, fontWeight: 900, fontSize: 26, letterSpacing: 5, color: YELLOW }}>LINE 4</div>
      <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 52, color: "#fff", marginTop: 6, whiteSpace: "pre" }}>monster.eat(<span style={{ color: s < typeAt + 0.85 ? "#ff6b6b" : "#7ee787" }}>{word}</span><span style={{ color: YELLOW, opacity: Math.sin(s * 14) > 0 ? 1 : 0 }}>|</span>)</div>
    </div>
  );
};
const EndCard: React.FC<{ at: number; second: number }> = ({ at, second }) => {
  const { s } = useT();
  if (s < at) return null;
  const e = ramp(s, at, at + 0.4);
  return (
    <AbsoluteFill style={{ opacity: e }}>
      <Img src={staticFile("c3d/stars.jpg")} style={{ position: "absolute", left: 0, top: -8, width: 1080, height: 1935, filter: "blur(14px) brightness(0.75)", transform: "scale(1.08)" }} />
      <div style={{ position: "absolute", left: 60, right: 60, top: 470, padding: "70px 40px 76px", borderRadius: 60, background: CREAM, border: `8px solid ${INK}`, boxShadow: `0 16px 0 ${INK}`, textAlign: "center", transform: `scale(${0.9 + e * 0.1})` }}>
        <div style={{ fontFamily: B, fontWeight: 800, fontSize: 104, lineHeight: 1.0, letterSpacing: -2, color: INK }}>Some kids<br />play the game.</div>
        <div style={{ fontFamily: B, fontWeight: 800, fontSize: 104, lineHeight: 1.0, letterSpacing: -2, color: CORAL, marginTop: 26, opacity: ramp(s, second, second + 0.25) }}>Your kid<br />built it.</div>
        <div style={{ display: "inline-block", marginTop: 56, padding: "20px 46px", borderRadius: 60, background: YELLOW, border: `7px solid ${INK}`, boxShadow: `0 10px 0 ${INK}`, fontFamily: B, fontWeight: 800, fontSize: 44, color: INK, opacity: ramp(s, second + 1.1, second + 1.4) }}>Free to start · codeitlearn.com</div>
      </div>
    </AbsoluteFill>
  );
};

/* Friday: the fix */
export const FIX3D_DUR = 14.4;
export const CodeItFix3D: React.FC = () => (
  <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
    <Fonts />
    <Clips clips={[{ src: "type", from: 0, dur: 4.4, rate: 1.14 }, { src: "stars", from: 4.4, dur: 4.7, rate: 1.07 }]} />
    <Shade />
    <Say a={0.2} b={2.5} size={78}>Line four.<br />Change one word.</Say>
    <Code a={0.5} typeAt={1.1} />
    <Say a={3.0} b={4.2} top={230}>Now run it!</Say>
    <Say a={4.8} b={6.6}>It's eating stars!</Say>
    <Say a={6.9} b={8.9} size={76}>One word.<br />That's all it took.</Say>
    <EndCard at={9.1} second={10.9} />
    <Label />
    <Vo file="fix-pip.mp3" lines={[[0.1, 2.42, 0.2], [2.78, 3.85, 3.0], [4.05, 5.8, 4.8], [8.1, 10.03, 6.9], [10.55, 11.95, 9.4], [12.27, 13.5, 10.9]]} />
  </AbsoluteFill>
);

/* Saturday: the week in 15 seconds */
export const RECAP_DUR = 15;
export const CodeItRecap3D: React.FC = () => {
  const { s } = useT();
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <Fonts />
      <Clips clips={[{ src: "bite", from: 0, dur: 4.8, rate: 1.04 }, { src: "chase", from: 4.8, dur: 2.1, start: 2.2, rate: 1.3 }, { src: "type", from: 6.9, dur: 2.5, rate: 1.9 }, { src: "stars", from: 9.4, dur: 1.9, start: 0.6, rate: 1.5 }]} />
      <Shade />
      {s < 4.8 ? <div style={{ position: "absolute", left: 0, right: 0, top: 110, textAlign: "center" }}><div style={{ display: "inline-block", fontFamily: N, fontWeight: 900, fontSize: 30, letterSpacing: 7, color: "#fff", background: CORAL, padding: "8px 26px", borderRadius: 30, border: `5px solid ${INK}` }}>THIS WEEK ON CODEIT</div></div> : null}
      <Say a={0.9} b={2.9} size={74}>A monster got out<br />of the game.</Say>
      <Say a={3.1} b={4.7}>It ate the<br />Run button!</Say>
      <Say a={4.95} b={6.75}>I could not catch it.</Say>
      <Say a={7.0} b={9.3} size={70} top={200}>Then one kid<br />changed one word.</Say>
      {s >= 6.9 && s < 9.4 ? <Code a={6.95} typeAt={7.5} /> : null}
      <Say a={9.5} b={11.0} size={120}>Stars!</Say>
      <EndCard at={11.2} second={12.9} />
      <Label />
      <Vo file="wk-recap.mp3" lines={[[0, 0.74, 0.1], [0.96, 2.81, 0.9], [3.04, 4.59, 3.1], [4.96, 6.24, 4.95], [6.77, 9.07, 7.0], [9.36, 10.3, 9.5], [10.58, 12.09, 11.4], [12.34, 13.79, 12.9]]} />
    </AbsoluteFill>
  );
};

/* Sunday: it sleeps */
export const SLEEP_DUR = 11.2;
export const CodeItSleep3D: React.FC = () => {
  const { s } = useT();
  const q = ramp(s, 7.6, 8.0);
  const whisper = (text: string, a: number, b: number) => s >= a && s < b ? <div key={text} style={{ position: "absolute", left: 60, right: 60, top: 230, textAlign: "center", fontFamily: B, fontWeight: 800, fontSize: 84, lineHeight: 1.02, color: "#fff", textShadow: "0 6px 30px rgba(0,0,0,0.75)", opacity: ramp(s, a, a + 0.25) * (1 - ramp(s, b - 0.2, b)) }}>{text}</div> : null;
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <Fonts />
      <Clips clips={[{ src: "sleep", from: 0, dur: 11.2, rate: 0.45 }]} />
      <Shade />
      {whisper("Shh. It's sleeping.", 0.3, 2.7)}
      {whisper("It ate stars all day.", 2.9, 5.0)}
      {whisper("Tomorrow, Adam builds something new.", 5.2, 7.6)}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 760, background: "linear-gradient(0deg, rgba(10,10,20,0.9), transparent)", opacity: q }} />
      <div style={{ position: "absolute", left: 50, right: 50, top: 1300, textAlign: "center", opacity: q, transform: `translateY(${(1 - q) * 30}px)` }}>
        <div style={{ fontFamily: B, fontWeight: 800, fontSize: 92, lineHeight: 1.0, color: "#fff" }}>What should Adam<br /><span style={{ color: YELLOW }}>build next?</span></div>
        <div style={{ display: "flex", justifyContent: "center", gap: 18, marginTop: 34 }}>
          {["a game", "a quiz", "a website"].map((o, k) => { const p = ramp(s, 8.3 + k * 0.14, 8.55 + k * 0.14, 0, 1, back); return <div key={o} style={{ padding: "14px 28px", borderRadius: 34, background: "#fff", border: `7px solid ${INK}`, boxShadow: `0 9px 0 ${INK}`, fontFamily: B, fontWeight: 800, fontSize: 44, color: INK, transform: `scale(${p}) rotate(${(k - 1) * 3}deg)`, opacity: Math.min(1, p * 2) }}>{o}?</div>; })}
        </div>
        <div style={{ fontFamily: N, fontWeight: 900, fontSize: 34, color: "#fff", marginTop: 40, opacity: ramp(s, 9.6, 9.9) }}>Tell us in the comments · codeitlearn.com</div>
      </div>
      <Label />
      <Vo file="wk-sleep.mp3" lines={[[0, 0.7, 0.4], [1.01, 1.88, 1.3], [2.37, 4.28, 3.0], [4.65, 5.35, 5.3], [5.54, 7.14, 6.0], [7.49, 8.37, 8.0], [8.74, 10.11, 9.0]]} />
    </AbsoluteFill>
  );
};

/* Monday: Adam builds a quiz and the monster plays it */
export const QUIZ_DUR = 16.4;
export const CodeItQuiz3D: React.FC = () => {
  const { s } = useT();
  const up = ramp(s, 3.4, 3.8, 0, 1, back);
  const wrong = s >= 6.3 && s < 9.4, right = s >= 9.4;
  const shake = s >= 6.3 && s < 6.8 ? Math.sin(s * 70) * 10 * (1 - ramp(s, 6.3, 6.8)) : 0;
  const hint = ramp(s, 7.7, 7.95) * (1 - ramp(s, 9.3, 9.45));
  const OPTS = ["10", "8", "12"];
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <Fonts />
      <Clips clips={[{ src: "quiz", from: 0, dur: 9.5, rate: 0.53 }, { src: "yay", from: 9.5, dur: 2.9, rate: 1 }]} />
      <Shade />
      <Say a={0.15} b={1.9} size={78}>Adam built<br />a quiz today!</Say>
      <Say a={2.05} b={3.3} size={78}>Guess who's<br />playing?</Say>
      <Say a={4.4} b={5.6} size={74}>What does<br />this print?</Say>
      <Say a={5.8} b={7.05} who="MONSTER" size={120}>Ten?</Say>
      <Say a={7.15} b={7.65} size={110}>Nope!</Say>
      <Say a={7.7} b={9.3} size={70}>Python multiplies<br />first.</Say>
      <Say a={9.5} b={11.8} size={120}>Eight! Yes!</Say>
      {s >= 3.4 && s < 12.0 ? (
        <div style={{ position: "absolute", left: 50, right: 50, top: 1270, padding: "26px 34px 34px", borderRadius: 40, background: INK, border: "5px solid rgba(255,255,255,0.25)", transform: `translateY(${(1 - up) * 800}px) translateX(${shake}px)` }}>
          <div style={{ fontFamily: N, fontWeight: 900, fontSize: 26, letterSpacing: 5, color: YELLOW }}>ADAM'S QUIZ · QUESTION 1</div>
          <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 58, color: "#fff", marginTop: 8, whiteSpace: "pre" }}>print(2 + <span style={{ color: hint > 0 ? "#7ee787" : "#fff", background: `rgba(126,231,135,${hint * 0.22})`, borderRadius: 10, padding: "0 6px" }}>3 * 2</span>)</div>
          <div style={{ display: "flex", gap: 20, marginTop: 26 }}>
            {OPTS.map((o, k) => {
              const p = ramp(s, 4.5 + k * 0.12, 4.75 + k * 0.12, 0, 1, back);
              const bad = k === 0 && wrong, good = k === 1 && right;
              return <div key={o} style={{ flex: 1, height: 130, borderRadius: 28, background: good ? "#7ee787" : bad ? "#ff6b6b" : "#fff", border: `7px solid ${good ? "#2c8a3b" : bad ? "#b02a2a" : "#000"}`, fontFamily: B, fontWeight: 800, fontSize: 76, color: INK, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${p * (good ? 1 + 0.08 * Math.max(0, Math.sin((s - 9.4) * 9)) * (1 - ramp(s, 9.4, 10.4)) : 1)})`, opacity: k === 0 && right ? 0.45 : 1 }}>{o}{good ? " ✓" : bad ? " ✕" : ""}</div>;
            })}
          </div>
        </div>
      ) : null}
      <EndCard at={12.0} second={13.8} />
      <Label />
      <Vo file="mon-quiz.mp3" lines={[[0, 1.74, 0.15], [2.08, 3.33, 2.05], [3.83, 4.59, 3.5], [5.0, 6.11, 4.4], [6.51, 7.78, 5.8], [8.05, 8.52, 7.15], [8.97, 10.53, 7.7], [10.95, 13.31, 9.5], [13.66, 15.11, 12.2], [15.47, 16.9, 13.8]]} />
    </AbsoluteFill>
  );
};

/* ---------- Week of Dec 1: timed from the voice track (week2.json), audio plays uncut ---------- */
// eslint-disable-next-line @typescript-eslint/no-var-requires
const W2: Record<string, { at: number[]; end: number[] }> = { ...require("./week2.json"), ...Object.fromEntries(Object.entries(require("./week3.json").codeit).map(([k, v]) => [k + "3", v])) };
const T0 = 0.3;
export const w2dur = (id: string, tail = 1.9) => Math.round((W2[id].end[W2[id].end.length - 1] + T0 + tail) * 10) / 10;
const useW = (id: string) => { const w = W2[id]; return { A: w.at.map((x) => x + T0), E: w.end.map((x) => x + T0), n: w.at.length }; };
const Track: React.FC<{ id: string }> = ({ id }) => { const { fps } = useVideoConfig(); return <Sequence from={Math.round(T0 * fps)} layout="none"><Audio src={staticFile(id.endsWith("3") ? `vo/w3-${id.slice(0, -1)}.mp3` : `vo/w2-${id}.mp3`)} /></Sequence>; };
const two = (id: string, a: string, b: string, cut: number, end: number): Clip[] => [{ src: a, from: 0, dur: cut, rate: Math.min(1, 4.9 / cut) }, { src: b, from: cut, dur: end - cut + 0.5, rate: Math.min(1, 4.9 / (end - cut + 0.5)) }];
const Box: React.FC<{ at: number; until: number; title: string; shake?: number; children: React.ReactNode }> = ({ at, until, title, shake = 0, children }) => {
  const { s } = useT();
  if (s < at || s >= until) return null;
  return (
    <div style={{ position: "absolute", left: 50, right: 50, top: 1270, padding: "26px 34px 34px", borderRadius: 40, background: INK, border: "5px solid rgba(255,255,255,0.25)", transform: `translateY(${(1 - ramp(s, at, at + 0.4, 0, 1, back)) * 800}px) translateX(${shake}px)` }}>
      <div style={{ fontFamily: N, fontWeight: 900, fontSize: 26, letterSpacing: 5, color: YELLOW }}>{title}</div>
      {children}
    </div>
  );
};
const Quiz: React.FC<{ at: number; until: number; title: string; pre: string; hot: string; post: string; opts: string[]; bad: number; good: number; wrongAt: number; hintAt: number; rightAt: number }> = (q) => {
  const { s } = useT();
  const wrong = s >= q.wrongAt && s < q.rightAt, right = s >= q.rightAt;
  const shake = s >= q.wrongAt && s < q.wrongAt + 0.5 ? Math.sin(s * 70) * 10 * (1 - ramp(s, q.wrongAt, q.wrongAt + 0.5)) : 0;
  const hint = ramp(s, q.hintAt, q.hintAt + 0.25) * (1 - ramp(s, q.rightAt - 0.1, q.rightAt + 0.05));
  return (
    <Box at={q.at} until={q.until} title={q.title} shake={shake}>
      <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 56, color: "#fff", marginTop: 8, whiteSpace: "pre" }}>{q.pre}<span style={{ color: hint > 0 ? "#7ee787" : "#fff", background: `rgba(126,231,135,${hint * 0.22})`, borderRadius: 10, padding: "0 6px" }}>{q.hot}</span>{q.post}</div>
      <div style={{ display: "flex", gap: 20, marginTop: 26 }}>
        {q.opts.map((o, k) => {
          const p = ramp(s, q.at + 0.5 + k * 0.12, q.at + 0.75 + k * 0.12, 0, 1, back);
          const bad = k === q.bad && wrong, good = k === q.good && right;
          return <div key={o} style={{ flex: 1, height: 130, borderRadius: 28, background: good ? "#7ee787" : bad ? "#ff6b6b" : "#fff", border: `7px solid ${good ? "#2c8a3b" : bad ? "#b02a2a" : "#000"}`, fontFamily: B, fontWeight: 800, fontSize: o.length > 4 ? 52 : 72, color: INK, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${p})`, opacity: k === q.bad && right ? 0.45 : 1 }}>{o}{good ? " ✓" : bad ? " ✕" : ""}</div>;
        })}
      </div>
    </Box>
  );
};
const Story: React.FC<{ id: string; clips: Clip[]; says: (string | null)[]; who?: Record<number, string>; children?: React.ReactNode }> = ({ id, clips, says, who = {}, children }) => {
  const { A, E, n } = useW(id);
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <Fonts />
      <Clips clips={clips} />
      <Shade />
      {says.map((t, i) => t && i < n - 2 ? <Say key={i} a={i === 0 && id.endsWith("3") ? -1 : A[i]} b={Math.min(E[i] + 0.25, A[i + 1] - 0.05)} who={who[i] ?? "PIP"} size={t.length > 26 ? 66 : t.length > 14 ? 78 : 112}><span style={{ whiteSpace: "pre-line" }}>{t}</span></Say> : null)}
      {children}
      <EndCard at={A[n - 2] - 0.15} second={A[n - 1]} />
      <Label />
      <Track id={id} />
    </AbsoluteFill>
  );
};

export const CodeItRoar: React.FC = () => {
  const { A, n } = useW("roar"); const { s } = useT();
  const CODE = 'print("ROAR " * 3)';
  const typed = CODE.slice(0, Math.round(ramp(s, A[1], A[2] + 1.2, 0, CODE.length, (x) => x)));
  const outN = s < A[4] ? 0 : Math.min(3, 1 + Math.floor((s - A[4]) / 0.75));
  return (
    <Story id="roar" clips={two("roar", "r-type", "r-roar", A[4], A[n - 2])} says={["The monster\nwants a turn!", "It typed one\nline of code.", "Print roar,\ntimes three.", "Run it!", "Roar! Roar! Roar!", "Its very first\nprogram!"]} who={{ 4: "MONSTER" }}>
      <Box at={A[1]} until={A[n - 2] - 0.15} title="THE MONSTER'S FIRST PROGRAM">
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 56, color: "#fff", marginTop: 8, whiteSpace: "pre" }}>{typed}<span style={{ color: YELLOW, opacity: Math.sin(s * 14) > 0 && s < A[3] ? 1 : 0 }}>|</span></div>
        <div style={{ marginTop: 20, minHeight: 120, borderRadius: 24, background: "#0b0b12", border: "3px solid rgba(255,255,255,0.15)", padding: "18px 26px", fontFamily: MONO, fontWeight: 700, fontSize: 60, color: "#7ee787", whiteSpace: "pre" }}>{s >= A[3] && s < A[4] ? <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 40 }}>running...</span> : "ROAR ".repeat(outN)}</div>
      </Box>
    </Story>
  );
};
export const CodeItQ2: React.FC = () => {
  const { A, n } = useW("q2");
  return (
    <Story id="q2" clips={two("q2", "quiz", "yay", A[4], A[n - 2])} says={["Quiz time!\nQuestion two!", "What does\nthis print?", "Ha three?", "In Python, times\nmeans repeat.", "Ha ha ha! Yes!"]} who={{ 2: "MONSTER" }}>
      <Quiz at={A[1] - 0.3} until={A[n - 2] - 0.15} title="ADAM'S QUIZ · QUESTION 2" pre={'print("ha" '} hot="* 3" post=")" opts={["ha3", "hahaha", "error"]} bad={0} good={1} wrongAt={A[2] + 0.5} hintAt={A[3]} rightAt={A[4]} />
    </Story>
  );
};
export const CodeItMom: React.FC = () => {
  const { A, n } = useW("mom");
  return (
    <Story id="mom" clips={two("mom", "m-think", "m-laugh", A[3], A[n - 2])} says={["Mom tried\nAdam's quiz!", "Question one.\nEasy, right?", "She said ten.", "Uh oh!", "So Adam explained\nit to her.", "And he built the\nwhole thing!"]}>
      <Quiz at={A[1] - 0.2} until={A[n - 2] - 0.15} title="ADAM'S QUIZ · QUESTION 1" pre="print(2 + " hot="3 * 2" post=")" opts={["10", "8", "12"]} bad={0} good={1} wrongAt={A[2] + 0.3} hintAt={A[4]} rightAt={A[4] + 1.5} />
    </Story>
  );
};
export const CodeItBug: React.FC = () => {
  const { A, n } = useW("bug"); const { s } = useT();
  const fixed = s >= A[3] + 0.6, ok = s >= A[4];
  return (
    <Story id="bug" clips={two("bug", "type", "yay", A[4], A[n - 2])} says={["Uh oh. The quiz\nbroke!", "Line two\nhas a bug.", "One equals sign\nmeans set.", "Two means\ncheck.", "Fixed it!"]}>
      <Box at={A[1] - 0.2} until={A[n - 2] - 0.15} title="LINE 2">
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 60, color: "#fff", marginTop: 8, whiteSpace: "pre" }}>if answer <span style={{ color: ok ? "#7ee787" : "#ff6b6b", background: ok ? "rgba(126,231,135,0.2)" : "rgba(255,107,107,0.2)", borderRadius: 10, padding: "0 8px" }}>{fixed ? "==" : "="}</span> 8:</div>
        <div style={{ fontFamily: N, fontWeight: 900, fontSize: 34, color: ok ? "#7ee787" : "#ff8f8f", marginTop: 16 }}>{ok ? "✓ The quiz works again" : fixed ? "== checks if they match" : "✕ SyntaxError: invalid syntax"}</div>
      </Box>
    </Story>
  );
};
export const CodeItSchool: React.FC = () => {
  const { A, n } = useW("school"); const { s } = useT();
  return (
    <Story id="school" clips={two("school", "s-look", "s-laugh", A[4], A[n - 2])} says={["Adam took his\nquiz to school!", "Mr. Sam asked,\nwho made this?", "I did,\nsaid Adam.", "The whole class\nplayed it.", "Even Mr. Sam\ngot one wrong!"]}>
      {s < A[4] ? <div style={{ position: "absolute", left: 528 - 44, top: 1274 - 44, width: 88, height: 88, borderRadius: 44, background: YELLOW, border: `5px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 50, color: CORAL, transform: "rotate(-8deg)" }}>★</div> : null}
      <Quiz at={A[3]} until={A[n - 2] - 0.15} title="ADAM'S QUIZ · QUESTION 3" pre={'print("5" '} hot="+" post={' "5")'} opts={["10", "55", "25"]} bad={0} good={1} wrongAt={A[4] + 0.2} hintAt={A[4] + 0.9} rightAt={A[4] + 1.7} />
    </Story>
  );
};
export const CodeItScore: React.FC = () => {
  const { A, n } = useW("score"); const { s } = useT();
  const sc = Math.round(ramp(s, A[3], A[3] + 1.4, 0, 10, (x) => x));
  return (
    <Story id="score" clips={two("score", "sc-type", "sc-trophy", A[3], A[n - 2])} says={["New week,\nnew feature!", "Adam added\na score.", "Plus one for every\nright answer.", "Ten out of ten!", "Now it wants\na trophy."]}>
      <Box at={A[1]} until={A[n - 2] - 0.15} title="NEW IN ADAM'S QUIZ">
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 56, color: "#fff", marginTop: 8, whiteSpace: "pre" }}>score = score <span style={{ color: "#7ee787" }}>+ 1</span></div>
        <div style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 20 }}>
          <div style={{ fontFamily: N, fontWeight: 900, fontSize: 34, letterSpacing: 4, color: "rgba(255,255,255,0.7)" }}>SCORE</div>
          <div style={{ padding: "4px 34px", borderRadius: 24, background: sc >= 10 ? YELLOW : "#fff", border: "7px solid #000", fontFamily: B, fontWeight: 800, fontSize: 84, color: INK, transform: `scale(${sc >= 10 ? 1 + 0.08 * Math.max(0, Math.sin((s - A[3]) * 9)) : 1})` }}>{sc} / 10</div>
        </div>
      </Box>
    </Story>
  );
};
export const CodeItSleep2: React.FC = () => {
  const { A, E } = useW("sleep2"); const { s } = useT();
  const L = ["Shh. Long week.", "A quiz. A bug. A fix.", "And one very proud mom."];
  const q = ramp(s, A[3] - 0.2, A[3] + 0.2);
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <Fonts />
      <Clips clips={[{ src: "sleep", from: 0, dur: w2dur("sleep2", 2.6), rate: 0.36 }]} />
      <Shade />
      {L.map((t, i) => s >= A[i] && s < A[i + 1] ? <div key={t} style={{ position: "absolute", left: 60, right: 60, top: 230, textAlign: "center", fontFamily: B, fontWeight: 800, fontSize: 84, lineHeight: 1.02, color: "#fff", textShadow: "0 6px 30px rgba(0,0,0,0.75)", opacity: ramp(s, A[i], A[i] + 0.25) * (1 - ramp(s, A[i + 1] - 0.2, A[i + 1])) }}>{t}</div> : null)}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 760, background: "linear-gradient(0deg, rgba(10,10,20,0.9), transparent)", opacity: q }} />
      <div style={{ position: "absolute", left: 50, right: 50, top: 1300, textAlign: "center", opacity: q, transform: `translateY(${(1 - q) * 30}px)` }}>
        <div style={{ fontFamily: B, fontWeight: 800, fontSize: 88, lineHeight: 1.0, color: "#fff" }}>What should the next<br /><span style={{ color: YELLOW }}>question be?</span></div>
        <div style={{ fontFamily: N, fontWeight: 900, fontSize: 34, color: "#fff", marginTop: 40, opacity: ramp(s, A[4], A[4] + 0.3) }}>Tell us in the comments · codeitlearn.com</div>
      </div>
      <Label />
      <Track id="sleep2" />
    </AbsoluteFill>
  );
};

/* ---------- Dec 3 to 7 recut: the code is on screen from the first frame and Pip opens with a question ---------- */
export const CodeItBug3: React.FC = () => {
  const { A, n } = useW("bug3"); const { s } = useT();
  const seen = s >= A[1], fixed = s >= A[3] + 0.6, ok = s >= A[4];
  return (
    <Story id="bug3" clips={two("bug3", "type", "yay", A[4], A[n - 2])} says={["Can you spot\nthe bug?", "Adam's quiz\njust broke!", "One equals sign\nmeans set.", "Two means\ncheck.", "Fixed it!"]}>
      <Box at={-1} until={A[n - 2] - 0.15} title="LINE 2 · SPOT THE BUG">
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 60, color: "#fff", marginTop: 8, whiteSpace: "pre" }}>if answer <span style={{ color: ok ? "#7ee787" : seen ? "#ff6b6b" : "#fff", background: ok ? "rgba(126,231,135,0.2)" : seen ? "rgba(255,107,107,0.2)" : "transparent", borderRadius: 10, padding: "0 8px" }}>{fixed ? "==" : "="}</span> 8:</div>
        <div style={{ fontFamily: N, fontWeight: 900, fontSize: 34, color: ok ? "#7ee787" : seen ? "#ff8f8f" : YELLOW, marginTop: 16 }}>{ok ? "✓ The quiz works again" : fixed ? "== checks if they match" : seen ? "✕ SyntaxError: invalid syntax" : "Something here is wrong. See it?"}</div>
      </Box>
    </Story>
  );
};
export const CodeItSchool3: React.FC = () => {
  const { A, n } = useW("school3"); const { s } = useT();
  return (
    <Story id="school3" clips={two("school3", "s-look", "s-laugh", A[4], A[n - 2])} says={["What does\nthis print?", "Adam took it\nto school.", "Mr. Sam\nsaid ten.", "Nope! Quotes\nmake it text.", "Five five! Even the\nteacher missed it!"]}>
      {s < A[4] ? <div style={{ position: "absolute", left: 528 - 44, top: 1274 - 44, width: 88, height: 88, borderRadius: 44, background: YELLOW, border: `5px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 50, color: CORAL, transform: "rotate(-8deg)" }}>★</div> : null}
      <Quiz at={-1} until={A[n - 2] - 0.15} title="ADAM'S QUIZ · QUESTION 3" pre={'print("5" '} hot="+" post={' "5")'} opts={["10", "55", "25"]} bad={0} good={1} wrongAt={A[2] + 1.1} hintAt={A[3] + 0.85} rightAt={A[4]} />
    </Story>
  );
};
export const CodeItScore3: React.FC = () => {
  const { A, n } = useW("score3"); const { s } = useT();
  const sc = Math.round(ramp(s, A[3], A[3] + 1.4, 0, 10, (x) => x));
  return (
    <Story id="score3" clips={two("score3", "sc-type", "sc-trophy", A[3], A[n - 2])} says={["What does this\none line do?", "Adam added\na score!", "Plus one for every\nright answer.", "Ten out of ten!", "Now it wants\na trophy."]}>
      <Box at={-1} until={A[n - 2] - 0.15} title="ONE NEW LINE IN ADAM'S QUIZ">
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 56, color: "#fff", marginTop: 8, whiteSpace: "pre" }}>score = score <span style={{ color: s >= A[2] ? "#7ee787" : "#fff" }}>+ 1</span></div>
        <div style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 20, opacity: ramp(s, A[1], A[1] + 0.3) }}>
          <div style={{ fontFamily: N, fontWeight: 900, fontSize: 34, letterSpacing: 4, color: "rgba(255,255,255,0.7)" }}>SCORE</div>
          <div style={{ padding: "4px 34px", borderRadius: 24, background: sc >= 10 ? YELLOW : "#fff", border: "7px solid #000", fontFamily: B, fontWeight: 800, fontSize: 84, color: INK, transform: `scale(${sc >= 10 ? 1 + 0.08 * Math.max(0, Math.sin((s - A[3]) * 9)) : 1})` }}>{sc} / 10</div>
        </div>
      </Box>
    </Story>
  );
};
export const CodeItSleep3b: React.FC = () => {
  const { A } = useW("sleep3"); const { s } = useT();
  const L = ["Shh. Guess what he's dreaming about.", "A quiz. A bug. A fix.", "And one very proud mom."];
  const q = ramp(s, A[3] - 0.2, A[3] + 0.2);
  const zs = "z".repeat(Math.min(3, 1 + Math.floor(s / 0.8)));
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <Fonts />
      <Clips clips={[{ src: "sleep", from: 0, dur: w2dur("sleep3", 2.6), rate: 0.34 }]} />
      <Shade />
      {L.map((t, i) => s < A[i + 1] && (i === 0 || s >= A[i]) ? <div key={t} style={{ position: "absolute", left: 60, right: 60, top: 230, textAlign: "center", fontFamily: B, fontWeight: 800, fontSize: 84, lineHeight: 1.02, color: "#fff", textShadow: "0 6px 30px rgba(0,0,0,0.75)", opacity: (i === 0 ? 1 : ramp(s, A[i], A[i] + 0.25)) * (1 - ramp(s, A[i + 1] - 0.2, A[i + 1])) }}>{t}</div> : null)}
      {s < A[1] ? (
        <div style={{ position: "absolute", left: 150, right: 150, top: 520, padding: "24px 34px 30px", borderRadius: 40, background: INK, border: "5px solid rgba(255,255,255,0.25)", textAlign: "center", opacity: 1 - ramp(s, A[1] - 0.25, A[1]), transform: `translateY(${Math.sin(s * 2) * 8}px)` }}>
          <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 54, color: "#fff", whiteSpace: "pre" }}>print("z" <span style={{ color: "#7ee787" }}>* 3</span>)</div>
          <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 60, color: YELLOW, marginTop: 6 }}>{zs}</div>
        </div>
      ) : null}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 760, background: "linear-gradient(0deg, rgba(10,10,20,0.9), transparent)", opacity: q }} />
      <div style={{ position: "absolute", left: 50, right: 50, top: 1300, textAlign: "center", opacity: q, transform: `translateY(${(1 - q) * 30}px)` }}>
        <div style={{ fontFamily: B, fontWeight: 800, fontSize: 88, lineHeight: 1.0, color: "#fff" }}>What should the next<br /><span style={{ color: YELLOW }}>question be?</span></div>
        <div style={{ fontFamily: N, fontWeight: 900, fontSize: 34, color: "#fff", marginTop: 40, opacity: ramp(s, A[4], A[4] + 0.3) }}>Tell us in the comments · codeitlearn.com</div>
      </div>
      <Label />
      <Track id="sleep3" />
    </AbsoluteFill>
  );
};
