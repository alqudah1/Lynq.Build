import React from "react";
import { AbsoluteFill } from "remotion";
import { Fonts, ramp, useT } from "./kit";

/*
 * "This is your contact form. This is ours." Eleven fields nobody finishes become three taps on a time.
 * Made-up company, AI voice, labelled.
 */
const LI = "#C7FF3D", IL = "'Inter Light'", IS = "'Inter SemiBold'";
const io = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const out = (x: number) => 1 - Math.pow(1 - x, 3);
const back = (x: number) => 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2);
const FIELDS = ["First name *", "Last name *", "Company *", "Email *", "Phone *", "Street address *", "City *", "Postal code *", "Subject *", "How did you hear about us? *", "Message *"];

const Cap: React.FC<{ a: number; b: number; y?: number; dark?: boolean; size?: number; children: React.ReactNode }> = ({ a, b, y = 1500, dark, size = 92, children }) => {
  const { s } = useT();
  if (s < a || s >= b) return null;
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top: y, textAlign: "center", transform: `scale(${ramp(s, a, a + 0.14, 0.8, 1, out)})`, opacity: ramp(s, a, a + 0.08, 0, 1) }}>
      <div style={{ display: "inline-block", fontFamily: IS, fontSize: size, letterSpacing: -3.5, lineHeight: 1.02, padding: "18px 42px 22px", borderRadius: 30, background: dark ? "#0a0a0a" : LI, color: dark ? "#fff" : "#0a0a0a", border: dark ? "2px solid rgba(255,255,255,0.2)" : "none", boxShadow: "0 20px 60px rgba(0,0,0,0.25)" }}>{children}</div>
    </div>
  );
};

export const FORM_DUR = 12.8;
export const LynqForm: React.FC = () => {
  const { s } = useT();
  const ours = s >= 4.4;
  const end = s >= 7.5;
  const cta = s >= 10.45;
  // yours: the form scrolls while the count climbs
  const scroll = ramp(s, 1.55, 2.9, 0, 1, io) * 1180;
  const count = Math.max(1, Math.min(11, Math.round(ramp(s, 0.15, 2.7, 1, 11, (x) => x))));
  const typed = "Sam".slice(0, Math.round(ramp(s, 3.0, 3.35, 0, 3, (x) => x)));
  const dead = ramp(s, 3.55, 3.8);
  // ours
  const day = s >= 5.75 ? 1 : -1;
  const picked = s >= 6.55;
  const booked = ramp(s, 6.75, 7.05, 0, 1, back);
  const tapAt = (t: number) => s >= t - 0.12 && s < t + 0.1;
  return (
    <AbsoluteFill style={{ background: ours ? "#07090c" : "#eceef1", overflow: "hidden" }}>
      <Fonts />
      {!ours ? (
        <AbsoluteFill>
          <div style={{ position: "absolute", left: 90, right: 90, top: 250 - scroll, filter: `grayscale(${dead}) brightness(${1 - dead * 0.25})` }}>
            <div style={{ fontFamily: IS, fontSize: 58, color: "#1c1f26", letterSpacing: -2 }}>Contact us</div>
            <div style={{ fontFamily: IL, fontSize: 30, color: "#6a7080", marginTop: 8 }}>All fields are required.</div>
            {FIELDS.map((f, k) => {
              const p = ramp(s, 0.1 + k * 0.07, 0.3 + k * 0.07, 0, 1, out);
              return (
                <div key={f} style={{ marginTop: 34, opacity: p, transform: `translateY(${(1 - p) * 30}px)` }}>
                  <div style={{ fontFamily: IS, fontSize: 28, color: "#3a3f4b" }}>{f}</div>
                  <div style={{ marginTop: 10, height: k === 10 ? 220 : 92, borderRadius: 10, border: `3px solid ${k === 0 && s >= 2.95 && s < 3.55 ? "#2f6bff" : "#c3c8d2"}`, background: "#fff", fontFamily: IL, fontSize: 40, color: "#1c1f26", padding: "20px 26px", boxSizing: "border-box" }}>{k === 0 ? typed : ""}{k === 0 && s >= 2.95 && s < 3.55 && Math.sin(s * 16) > 0 ? "|" : ""}</div>
                </div>
              );
            })}
            <div style={{ marginTop: 40, height: 100, borderRadius: 10, background: "#9aa1ad", fontFamily: IS, fontSize: 38, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>Submit</div>
          </div>
          {s >= 1.6 && s < 2.95 ? (
            <div style={{ position: "absolute", right: 60, top: 220, width: 300, height: 300, borderRadius: 150, background: "#0a0a0a", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `scale(${ramp(s, 1.6, 1.8, 0, 1, back)}) rotate(8deg)`, boxShadow: "0 24px 60px rgba(0,0,0,0.35)" }}>
              <div style={{ fontFamily: IS, fontSize: 150, lineHeight: 0.9, color: LI, letterSpacing: -6 }}>{count}</div>
              <div style={{ fontFamily: IS, fontSize: 40, color: "#fff", marginTop: 4 }}>fields</div>
            </div>
          ) : null}
          {dead > 0 ? (
            <div style={{ position: "absolute", left: 0, right: 0, top: 700, textAlign: "center", opacity: dead, transform: `scale(${0.85 + dead * 0.15})` }}>
              <div style={{ display: "inline-block", padding: "26px 46px", borderRadius: 24, background: "#fff", border: "3px solid #c3c8d2", fontFamily: IS, fontSize: 46, color: "#3a3f4b", boxShadow: "0 30px 70px rgba(0,0,0,0.3)" }}>Tab closed <span style={{ color: "#d33" }}>✕</span></div>
            </div>
          ) : null}
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 170, background: "#eceef1", borderBottom: "2px solid #d5d9e0" }} />
          <Cap a={0.15} b={1.6} size={84}>This is your contact form.</Cap>
          <Cap a={3.0} b={4.4} dark>Nobody finishes it.</Cap>
        </AbsoluteFill>
      ) : null}
      {ours && !end ? (
        <AbsoluteFill>
          <div style={{ position: "absolute", left: 90, top: 480, fontFamily: IS, fontSize: 26, letterSpacing: 6, color: "rgba(255,255,255,0.5)", opacity: ramp(s, 5.3, 5.5) }}>PICK A DAY</div>
          <div style={{ position: "absolute", left: 90, right: 90, top: 540, display: "flex", gap: 22 }}>
            {[["TUE", "1"], ["WED", "2"], ["THU", "3"], ["FRI", "4"]].map(([d, n], k) => {
              const p = ramp(s, 5.3 + k * 0.05, 5.5 + k * 0.05, 0, 1, back);
              const on = k === day;
              return <div key={d} style={{ flex: 1, height: 210, borderRadius: 26, background: on ? LI : "#14181d", border: on ? "none" : "2px solid rgba(255,255,255,0.14)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `scale(${p * (on && tapAt(5.8) ? 0.94 : 1)})` }}><div style={{ fontFamily: IS, fontSize: 26, letterSpacing: 4, color: on ? "#0a0a0a" : "rgba(255,255,255,0.55)" }}>{d}</div><div style={{ fontFamily: IS, fontSize: 84, color: on ? "#0a0a0a" : "#fff", letterSpacing: -3 }}>{n}</div></div>;
            })}
          </div>
          <div style={{ position: "absolute", left: 90, right: 90, top: 830, display: "flex", flexWrap: "wrap", gap: 22, opacity: ramp(s, 5.85, 6.05) }}>
            {["10:00 AM", "11:30 AM", "2:30 PM", "4:00 PM"].map((t, k) => {
              const on = picked && k === 2;
              return <div key={t} style={{ width: 439, height: 130, borderRadius: 22, background: on ? LI : "#14181d", border: on ? "none" : "2px solid rgba(255,255,255,0.14)", fontFamily: IS, fontSize: 48, color: on ? "#0a0a0a" : "#fff", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${k === 2 && tapAt(6.55) ? 0.94 : 1})` }}>{t}</div>;
            })}
          </div>
          <div style={{ position: "absolute", left: 90, right: 90, top: 1170, padding: "44px 50px", borderRadius: 30, background: "#14181d", border: `2px solid ${LI}`, opacity: Math.min(1, booked), transform: `scale(${0.9 + booked * 0.1})` }}>
            <div style={{ fontFamily: IS, fontSize: 64, color: "#fff", letterSpacing: -2 }}><span style={{ color: LI }}>✓</span> Booked. Wed 2:30 PM</div>
            <div style={{ fontFamily: IL, fontSize: 38, color: "rgba(255,255,255,0.7)", marginTop: 12 }}>Video call link sent. Added to your calendar.</div>
          </div>
          <Cap a={4.5} b={5.4} y={1520} size={130}>This is ours.</Cap>
          <Cap a={5.5} b={6.5} y={1520} dark size={110}>Pick a time.</Cap>
          <Cap a={6.55} b={7.5} y={1520} size={130}>Done.</Cap>
        </AbsoluteFill>
      ) : null}
      {end ? (
        <AbsoluteFill>
          <div style={{ position: "absolute", left: 70, right: 70, top: 420, opacity: cta ? 1 - ramp(s, 10.45, 10.6) * 0.0 : 1 }}>
            <div style={{ fontFamily: IS, fontSize: 132, lineHeight: 0.98, letterSpacing: -6, color: "rgba(255,255,255,0.45)", transform: `translateY(${(1 - ramp(s, 7.55, 7.8, 0, 1, out)) * 40}px)`, opacity: ramp(s, 7.55, 7.7), textDecoration: s >= 9.2 ? "line-through" : "none" }}>People don't<br />fill forms.</div>
            <div style={{ fontFamily: IS, fontSize: 132, lineHeight: 0.98, letterSpacing: -6, color: LI, marginTop: 40, transform: `translateY(${(1 - ramp(s, 9.2, 9.45, 0, 1, out)) * 40}px)`, opacity: ramp(s, 9.2, 9.35) }}>They pick<br />a time.</div>
          </div>
          <div style={{ position: "absolute", left: 60, right: 60, top: 1180, textAlign: "center", opacity: ramp(s, 10.45, 10.8, 0, 1, out), transform: `translateY(${(1 - ramp(s, 10.45, 10.8, 0, 1, out)) * 40}px)` }}>
            <div style={{ fontFamily: IS, fontSize: 84, color: "#fff", letterSpacing: -3.5, lineHeight: 1.04 }}>Comment <span style={{ color: LI }}>"FORM"</span>.<br />We'll design yours.</div>
            <div style={{ display: "inline-block", marginTop: 46, background: LI, color: "#0a0a0a", fontFamily: IS, fontSize: 42, padding: "24px 48px", borderRadius: 60 }}>Book a consultation · lynq.build/book</div>
          </div>
        </AbsoluteFill>
      ) : null}
      <div style={{ position: "absolute", left: 60, top: 84, fontFamily: IS, fontSize: 26, letterSpacing: 10, color: ours ? "#fff" : "#111" }}>LYNQ</div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 44, textAlign: "center", fontFamily: IS, fontSize: 20, letterSpacing: 4, color: ours ? "rgba(255,255,255,0.5)" : "rgba(30,30,40,0.55)" }}>CONCEPT · MADE-UP COMPANY · AI VOICE</div>
    </AbsoluteFill>
  );
};
