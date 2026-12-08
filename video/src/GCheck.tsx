import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useVideoConfig, Easing } from "remotion";
import { Fonts, useT } from "./kit";

/**
 * "Search your business right now" reels. One made-up example listing (labelled as an example, no
 * search-engine branding), one thing wrong with it per reel, then the fix. Same opening and same
 * ending every time so the series reads as one format.
 */
type Topic = "reviews" | "hours" | "book" | "photos";
type Cap = { at: number; cap: string; hot?: string };
type Data = { topic: Topic; audio: string; caps: Cap[]; fixAt: number; endAt: number; nd: number; pn: number; dur: number };

const IS = "Inter SemiBold", IL = "Inter Light", LI = "#C7FF3D", RED = "#ff5a4d", BG = "#07090c";
const T0 = 0.3;
const ease = Easing.bezier(0.3, 0, 0.1, 1);
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const CW = 960, CX = 60, CY = 790, PAD = 44;
// Rows of the listing card, measured from the card's top-left corner.
const ROW: Record<Topic, [number, number, number, number]> = { reviews: [PAD - 14, 150, 640, 76], hours: [PAD - 14, 246, 640, 70], book: [PAD - 14, 340, CW - 2 * PAD + 28, 104], photos: [PAD - 14, 468, CW - 2 * PAD + 28, 236] };

const Star: React.FC<{ fill: number; size?: number }> = ({ fill, size = 40 }) => (
  <div style={{ position: "relative", width: size, height: size }}>
    <svg viewBox="0 0 24 24" width={size} height={size} style={{ position: "absolute" }}><path d="M12 2l3 6.6 7 .8-5.2 4.9 1.4 7.1L12 17.9 5.8 21.4l1.4-7.1L2 9.4l7-.8z" fill="#d9dbe0" /></svg>
    <div style={{ position: "absolute", width: size * fill, height: size, overflow: "hidden" }}><svg viewBox="0 0 24 24" width={size} height={size}><path d="M12 2l3 6.6 7 .8-5.2 4.9 1.4 7.1L12 17.9 5.8 21.4l1.4-7.1L2 9.4l7-.8z" fill="#f5a623" /></svg></div>
  </div>
);
const Stars: React.FC<{ value: number; size?: number }> = ({ value, size }) => <div style={{ display: "flex", gap: 4 }}>{[0, 1, 2, 3, 4].map((i) => <Star key={i} size={size} fill={Math.max(0, Math.min(1, value - i))} />)}</div>;

const Btn: React.FC<{ label: string; on?: boolean; ghost?: boolean; pop?: number }> = ({ label, on, ghost, pop = 0 }) => (
  <div style={{ flex: 1, height: 84, borderRadius: 42, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: IS, fontSize: 30, background: on ? LI : ghost ? "transparent" : "#eef0f3", color: ghost ? "#b3b7bf" : "#14171c", border: ghost ? "4px dashed #cfd3da" : "4px solid transparent", transform: `scale(${1 + 0.08 * Math.sin(Math.min(1, pop) * Math.PI)})` }}>{label}</div>
);

const tile = (i: number): React.CSSProperties => ({ flex: 1, height: 208, borderRadius: 22, overflow: "hidden", position: "relative", background: ["linear-gradient(160deg,#9fb4c7,#5d7388)", "linear-gradient(160deg,#c9b79c,#8a765a)", "linear-gradient(160deg,#a8c3ae,#5f8068)"][i] });

const Card: React.FC<{ topic: Topic; fix: number; t: number; fixAt: number }> = ({ topic, fix, t, fixAt }) => {
  const f = (k: Topic) => (topic === k ? fix : 0);
  const grey = "#8a8f98";
  return (
    <div style={{ width: CW, height: 750, borderRadius: 40, background: "#fff", boxShadow: "0 40px 100px rgba(0,0,0,0.5)", position: "relative", color: "#14171c" }}>
      <div style={{ position: "absolute", left: PAD, top: 36, fontFamily: IS, fontSize: 58, letterSpacing: -1.5 }}>Northside Plumbing</div>
      <div style={{ position: "absolute", left: PAD, top: 108, fontFamily: IL, fontSize: 30, color: grey }}>Plumber · example business</div>
      {/* reviews */}
      <div style={{ position: "absolute", left: PAD, top: 164, display: "flex", alignItems: "center", gap: 18, fontFamily: IS, fontSize: 40 }}>
        <span>{f("reviews") > 0.5 ? "4.0" : "3.9"}</span><Stars value={3.9 + 0.1 * f("reviews")} />
        <span style={{ fontFamily: IL, color: grey, fontSize: 36 }}>({f("reviews") > 0.5 ? 8 : 7} reviews)</span>
      </div>
      {/* hours */}
      <div style={{ position: "absolute", left: PAD, top: 258, display: "flex", alignItems: "center", gap: 18, fontSize: 36 }}>
        <svg viewBox="0 0 24 24" width={42} height={42}><circle cx="12" cy="12" r="9.5" fill="none" stroke={f("hours") > 0.5 ? "#1a9d4b" : "#b3b7bf"} strokeWidth="2.2" /><path d="M12 6.5V12l3.6 2.2" fill="none" stroke={f("hours") > 0.5 ? "#1a9d4b" : "#b3b7bf"} strokeWidth="2.2" strokeLinecap="round" /></svg>
        {f("hours") > 0.5 ? <span style={{ fontFamily: IS }}><span style={{ color: "#1a9d4b" }}>Open</span><span style={{ fontFamily: IL, color: "#3b4048" }}> · Closes 6 PM</span></span> : <span style={{ fontFamily: IL, color: "#b3b7bf" }}>Hours not listed</span>}
      </div>
      {/* buttons */}
      <div style={{ position: "absolute", left: PAD, right: PAD, top: 350, display: "flex", gap: 16 }}>
        <Btn label="Call" /><Btn label="Directions" /><Btn label="Website" />
        {f("book") > 0.5 ? <Btn label="Book" on pop={(t - fixAt) / 0.5} /> : <Btn label="Book" ghost />}
      </div>
      {/* photos */}
      <div style={{ position: "absolute", left: PAD, right: PAD, top: 482, display: "flex", gap: 16 }}>
        {[0, 1, 2].map((i) => {
          const on = interpolate(t, [fixAt + i * 0.22, fixAt + i * 0.22 + 0.3], [0, 1], cl) * (topic === "photos" ? 1 : 0);
          return (
            <div key={i} style={{ flex: 1, height: 208, borderRadius: 22, border: "4px dashed #d5d8de", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: IL, fontSize: 28, color: "#b3b7bf", position: "relative" }}>
              {i === 0 ? "No photos" : ""}
              <div style={{ ...tile(i), position: "absolute", inset: -4, height: "auto", opacity: on, transform: `scale(${0.9 + 0.1 * on})` }}>
                {i === 0 ? <><div style={{ position: "absolute", left: 40, right: 40, bottom: 0, height: 96, borderRadius: "16px 16px 0 0", background: "#f4f5f7" }} /><div style={{ position: "absolute", left: 120, bottom: 96, width: 22, height: 62, borderRadius: 11, background: "#e7e9ed" }} /><div style={{ position: "absolute", left: 120, bottom: 140, width: 74, height: 20, borderRadius: 10, background: "#e7e9ed" }} /></> : null}
                {i === 1 ? <><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 70, background: "rgba(60,45,30,0.45)" }} />{[0, 1, 2, 3].map((k) => <div key={k} style={{ position: "absolute", left: 28 + k * 62, top: 34, width: 48, height: 104, borderRadius: 8, background: "rgba(255,255,255,0.55)" }} />)}</> : null}
                {i === 2 ? <><div style={{ position: "absolute", left: 46, top: 56, width: 150, height: 96, borderRadius: 14, background: "#f4f5f7" }} /><div style={{ position: "absolute", left: 196, top: 78, width: 54, height: 74, borderRadius: "0 14px 14px 0", background: "#e1e4e8" }} />{[70, 200].map((x) => <div key={x} style={{ position: "absolute", left: x, top: 138, width: 40, height: 40, borderRadius: 20, background: "#2a2f36" }} />)}</> : null}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** What appears on top of the card when the fix lands. */
const Fix: React.FC<{ topic: Topic; t: number; fixAt: number }> = ({ topic, t, fixAt }) => {
  const p = interpolate(t, [fixAt + 0.25, fixAt + 0.65], [0, 1], { ...cl, easing: ease });
  const box: React.CSSProperties = { position: "absolute", left: CX + 250, top: CY + 520, width: 720, borderRadius: 34, background: "#12161b", border: `3px solid ${LI}`, padding: "30px 36px", opacity: p, transform: `translateY(${(1 - p) * 40}px)`, boxShadow: "0 30px 80px rgba(0,0,0,0.55)", color: "#fff" };
  if (topic === "reviews") {
    const p2 = interpolate(t, [fixAt + 1.5, fixAt + 1.9], [0, 1], { ...cl, easing: ease });
    return (
      <div style={box}>
        <div style={{ fontFamily: IS, fontSize: 24, letterSpacing: 3, color: LI, marginBottom: 14 }}>YOUR REVIEW LINK</div>
        <div style={{ display: "flex", alignItems: "center", gap: 20, background: "#1d232b", borderRadius: 22, padding: "18px 24px", fontFamily: IL, fontSize: 32 }}>Thanks for choosing us. Leave a review?<div style={{ marginLeft: "auto", background: LI, color: "#0a0a0a", fontFamily: IS, fontSize: 28, borderRadius: 30, padding: "12px 26px" }}>Tap</div></div>
        <div style={{ marginTop: 20, opacity: p2, transform: `translateY(${(1 - p2) * 16}px)`, display: "flex", alignItems: "center", gap: 16, fontFamily: IS, fontSize: 30 }}><Stars value={5} size={34} /><span style={{ fontFamily: IL }}>"Came the same day."</span></div>
      </div>
    );
  }
  if (topic === "hours") {
    const rows = [["Mon to Fri", "8 AM to 6 PM"], ["Saturday", "9 AM to 2 PM"], ["Services", "Leaks · Drains · Heaters"]];
    return (
      <div style={box}>
        <div style={{ fontFamily: IS, fontSize: 24, letterSpacing: 3, color: LI, marginBottom: 10 }}>FILLED IN</div>
        {rows.map(([a, b], i) => { const q = interpolate(t, [fixAt + 0.6 + i * 0.5, fixAt + 0.9 + i * 0.5], [0, 1], cl); return <div key={a} style={{ display: "flex", justifyContent: "space-between", padding: "13px 0", borderTop: i ? "1px solid #2a313a" : "none", fontSize: 32, opacity: q }}><span style={{ fontFamily: IL, color: "#aab1bb" }}>{a}</span><span style={{ fontFamily: IS }}>{b}</span></div>; })}
      </div>
    );
  }
  if (topic === "book") {
    const pick = interpolate(t, [fixAt + 1.9, fixAt + 2.1], [0, 1], cl);
    return (
      <div style={box}>
        <div style={{ fontFamily: IS, fontSize: 24, letterSpacing: 3, color: LI, marginBottom: 16 }}>PICK A TIME</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
          {["Thu 9:00", "Thu 1:30", "Fri 8:00", "Fri 11:00", "Fri 3:30", "Sat 10:00"].map((s, i) => <div key={s} style={{ borderRadius: 18, padding: "18px 0", textAlign: "center", fontFamily: IS, fontSize: 30, background: i === 3 && pick > 0.5 ? LI : "#1d232b", color: i === 3 && pick > 0.5 ? "#0a0a0a" : "#fff" }}>{s}</div>)}
        </div>
      </div>
    );
  }
  return (
    <div style={{ ...box, top: CY + 776, left: CX, width: CW - 78 }}>
      <div style={{ fontFamily: IS, fontSize: 24, letterSpacing: 3, color: LI, marginBottom: 8 }}>ADDED</div>
      <div style={{ fontFamily: IS, fontSize: 38, lineHeight: 1.2 }}>Real photos of your work</div>
      <div style={{ fontFamily: IL, fontSize: 28, color: "#aab1bb", marginTop: 6 }}>Example pictures shown here</div>
    </div>
  );
};

const GCheck: React.FC<{ d: Data; offer: boolean }> = ({ d, offer }) => {
  const { s } = useT();
  const { fps } = useVideoConfig();
  const t = s - T0;
  let i = 0;
  for (let k = 0; k < d.caps.length; k++) if (t >= d.caps[k].at) i = k;
  const cur = d.caps[i];
  const capP = interpolate(t, [cur.at, cur.at + 0.2], [0, 1], cl);
  const parts = cur.hot && cur.cap.includes(cur.hot) ? cur.cap.split(cur.hot) : null;
  const l2 = d.caps[1].at;
  const typed = "northside plumbing".slice(0, Math.round(interpolate(t, [0.15, 1.25], [0, 18], cl)));
  const cardP = interpolate(t, [l2 - 0.45, l2 + 0.05], [0, 1], { ...cl, easing: ease });
  const zoomIn = interpolate(t, [l2 + 0.1, l2 + 0.7], [0, 1], { ...cl, easing: ease });
  const zoomOut = interpolate(t, [d.fixAt - 0.15, d.fixAt + 0.45], [0, 1], { ...cl, easing: ease });
  const z = zoomIn * (1 - zoomOut * 0.75);
  const r = ROW[d.topic];
  const scale = 1 + 0.1 * z;
  const fix = t >= d.fixAt ? 1 : 0;
  const markP = interpolate(t, [l2 + 0.45, l2 + 0.75], [0, 1], cl);
  const markCol = fix ? LI : RED;
  const endP = interpolate(t, [d.endAt - 0.1, d.endAt + 0.35], [0, 1], { ...cl, easing: ease });
  const line = (at: number) => { const q = interpolate(t, [at, at + 0.25], [0, 1], cl); return { opacity: q, transform: `translateY(${(1 - q) * 22}px)` }; };
  return (
    <AbsoluteFill style={{ background: BG, overflow: "hidden" }}>
      <Fonts />
      <div style={{ position: "absolute", left: -200, top: -300, width: 900, height: 900, borderRadius: 450, background: "radial-gradient(circle, rgba(199,255,61,0.10), rgba(199,255,61,0) 65%)" }} />
      <div style={{ position: "absolute", left: 60, top: 84, fontFamily: IS, fontSize: 26, letterSpacing: 10, color: "#fff" }}>LYNQ</div>
      <div style={{ position: "absolute", right: 60, top: 86, fontFamily: IS, fontSize: 22, letterSpacing: 3, color: "#fff", opacity: 0.6 }}>EXAMPLE LISTING · AI VOICE</div>
      <div style={{ opacity: 1 - endP }}>
        <div style={{ position: "absolute", left: 60, right: 60, top: 170, height: 440, display: "flex", alignItems: "center" }}>
          <div style={{ fontFamily: IS, fontSize: cur.cap.length > 40 ? 92 : cur.cap.length > 26 ? 108 : 128, lineHeight: 1.0, letterSpacing: -3, color: "#fff", opacity: capP, transform: `translateY(${(1 - capP) * 24}px)` }}>
            {parts ? <>{parts[0]}<span style={{ color: fix ? LI : i === 0 ? LI : RED }}>{cur.hot}</span>{parts[1]}</> : cur.cap}
          </div>
        </div>
        <div style={{ position: "absolute", left: CX, top: 650, width: CW, height: 104, borderRadius: 52, background: "#fff", display: "flex", alignItems: "center", padding: "0 38px", gap: 22, boxShadow: "0 20px 60px rgba(0,0,0,0.45)" }}>
          <svg viewBox="0 0 24 24" width={46} height={46}><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="#8a8f98" strokeWidth="2.4" /><path d="M15.5 15.5L21 21" stroke="#8a8f98" strokeWidth="2.4" strokeLinecap="round" /></svg>
          <div style={{ fontFamily: IL, fontSize: 42, color: "#14171c" }}>{typed}<span style={{ opacity: t < l2 && Math.floor(s * 2.5) % 2 === 0 ? 1 : 0, color: "#14171c" }}>|</span></div>
        </div>
        <div style={{ position: "absolute", left: CX, top: CY, width: CW, opacity: cardP, transform: `translateY(${(1 - cardP) * 80}px) scale(${scale})`, transformOrigin: `${CW / 2}px ${r[1] + r[3] / 2}px` }}>
          <Card topic={d.topic} fix={fix} t={t} fixAt={d.fixAt} />
          <div style={{ position: "absolute", left: r[0], top: r[1], width: r[2], height: r[3], borderRadius: 26, border: `6px solid ${markCol}`, boxShadow: `0 0 0 6px ${fix ? "rgba(199,255,61,0.18)" : "rgba(255,90,77,0.18)"}`, opacity: markP }} />
        </div>
        <Fix topic={d.topic} t={t} fixAt={d.fixAt} />
      </div>
      {t >= d.endAt - 0.1 ? (
        <AbsoluteFill style={{ opacity: endP }}>
          <div style={{ position: "absolute", left: 60, right: 60, top: 430, fontFamily: IS, fontSize: 124, lineHeight: 0.98, letterSpacing: -5, color: "#fff" }}>We fix your Google in <span style={{ color: LI }}>30 days.</span></div>
          <div style={{ position: "absolute", left: 60, top: 870, fontFamily: IS, fontSize: 96, letterSpacing: -3, color: "#fff", ...line(d.nd) }}>Not done?</div>
          <div style={{ position: "absolute", left: 60, top: 990, fontFamily: IS, fontSize: 96, letterSpacing: -3, color: LI, ...line(d.pn) }}>You pay nothing.</div>
          <div style={{ position: "absolute", left: 60, top: 1180, fontFamily: IL, fontSize: 42, color: "rgba(255,255,255,0.72)", lineHeight: 1.35, ...line(d.pn + 0.3) }}>Profile, review link and booking page.<br />{offer ? "Your first month is free until Dec 31." : "We set it up for you."}</div>
          <div style={{ position: "absolute", left: 60, top: 1380, background: LI, color: "#0a0a0a", fontFamily: IS, fontSize: 44, padding: "26px 50px", borderRadius: 60, ...line(d.pn + 0.5) }}>Book a call · lynq.build/book</div>
        </AbsoluteFill>
      ) : null}
      <Sequence from={Math.round(T0 * fps)} layout="none"><Audio src={staticFile(d.audio)} /></Sequence>
    </AbsoluteFill>
  );
};

const HOOK: Cap = { at: -1, cap: "Search your business right now.", hot: "right now." };
export const GFIX: Record<Topic, Data> = {
  reviews: { topic: "reviews", audio: "vo/gfix-rev.mp3", fixAt: 7.58, endAt: 11.65, nd: 13.76, pn: 14.62, dur: 17.6,
    caps: [HOOK, { at: 1.84, cap: "How many reviews do you see?", hot: "reviews" }, { at: 3.61, cap: "Under 20, and people scroll right past you.", hot: "scroll right past" }, { at: 7.58, cap: "We set up one link.", hot: "one link." }, { at: 9.01, cap: "Your customer taps it and leaves a review.", hot: "leaves a review." }] },
  hours: { topic: "hours", audio: "vo/gfix-hours.mp3", fixAt: 7.36, endAt: 10.79, nd: 13.1, pn: 13.89, dur: 16.8,
    caps: [HOOK, { at: 1.85, cap: "Does it show your hours?", hot: "hours" }, { at: 3.39, cap: "No hours looks closed.", hot: "closed." }, { at: 5.57, cap: "So they call the next one.", hot: "the next one." }, { at: 7.36, cap: "We fill in your hours, services and photos.", hot: "We fill in" }] },
  book: { topic: "book", audio: "vo/gfix-book.mp3", fixAt: 8.12, endAt: 11.81, nd: 14.01, pn: 14.87, dur: 17.9,
    caps: [HOOK, { at: 2.01, cap: "Is there a button to book?", hot: "button to book" }, { at: 3.64, cap: "At 9 PM, nobody calls.", hot: "nobody calls." }, { at: 5.99, cap: "They want to tap and book.", hot: "tap and book." }, { at: 8.12, cap: "We add a booking button.", hot: "booking button." }, { at: 9.62, cap: "Customers pick a time themselves.", hot: "pick a time" }] },
  photos: { topic: "photos", audio: "vo/gfix-photos.mp3", fixAt: 7.51, endAt: 11.02, nd: 13.16, pn: 14.04, dur: 16.9,
    caps: [HOOK, { at: 1.98, cap: "What photos come up?", hot: "photos" }, { at: 3.39, cap: "No photos, no trust.", hot: "no trust." }, { at: 5.48, cap: "People pick the one they can see.", hot: "they can see." }, { at: 7.51, cap: "We add real photos of your work.", hot: "real photos" }] },
};
const mk = (topic: Topic, offer: boolean): React.FC => () => <GCheck d={GFIX[topic]} offer={offer} />;
export const GFixReviews = mk("reviews", true), GFixHours = mk("hours", true), GFixBook = mk("book", true), GFixPhotos = mk("photos", true);
export const GFixReviewsPlain = mk("reviews", false), GFixHoursPlain = mk("hours", false), GFixBookPlain = mk("book", false), GFixPhotosPlain = mk("photos", false);
