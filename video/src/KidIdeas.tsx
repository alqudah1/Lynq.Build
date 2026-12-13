import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Fonts } from "./kit";

/** One picture for Mustafa: the proposed CodeIt reel ("type it, it's a game") and the proposed first screen of the site. Mockup only. */
const B = '"Baloo 2"', N = "Nunito", INK = "#2b1d0e", YEL = "#fed340", COR = "#ff6b4a", CREAM = "#fff6e9", SKY = "#58b8f5";

const Phone: React.FC<{ n: string; label: string; children: React.ReactNode }> = ({ n, label, children }) => (
  <div style={{ width: 440 }}>
    <div style={{ fontFamily: N, fontWeight: 800, fontSize: 30, color: INK, marginBottom: 14 }}><span style={{ background: INK, color: "#fff", borderRadius: 30, padding: "2px 14px", marginRight: 10 }}>{n}</span>{label}</div>
    <div style={{ width: 440, height: 782, borderRadius: 44, border: `8px solid ${INK}`, overflow: "hidden", position: "relative", background: "#000", boxShadow: `0 12px 0 ${INK}` }}>{children}</div>
  </div>
);
const Cap: React.FC<{ top: number; children: React.ReactNode; bg?: string }> = ({ top, children, bg = "#fff" }) => (
  <div style={{ position: "absolute", left: 20, right: 20, top, textAlign: "center" }}>
    <span style={{ background: bg, color: INK, fontFamily: B, fontWeight: 800, fontSize: 44, lineHeight: 1.45, padding: "4px 16px", borderRadius: 16, boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}>{children}</span>
  </div>
);
// The real game is 612x380. Fill a phone frame with it by cropping the sides.
const Game: React.FC<{ src: string; x?: string }> = ({ src, x = "22%" }) => <Img src={staticFile(src)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: `${x} 50%` }} />;

export const KidIdeas: React.FC = () => (
  <AbsoluteFill style={{ background: "#f3ead9", padding: 60 }}>
    <Fonts />
    <div style={{ fontFamily: B, fontWeight: 800, fontSize: 76, color: INK, lineHeight: 1 }}>1. The new CodeIt reel</div>
    <div style={{ fontFamily: N, fontWeight: 800, fontSize: 32, color: "#7a6650", marginTop: 8 }}>12 seconds, full screen, a kid's voice, game sounds on. Mockup.</div>
    <div style={{ display: "flex", gap: 50, marginTop: 34 }}>
      <Phone n="1" label="Kid types one sentence">
        <AbsoluteFill style={{ background: CREAM }} />
        <div style={{ position: "absolute", left: 28, right: 28, top: 230, background: "#fff", border: `6px solid ${INK}`, borderRadius: 30, padding: "34px 30px", fontFamily: N, fontWeight: 800, fontSize: 50, lineHeight: 1.2, color: INK, boxShadow: `0 10px 0 ${INK}` }}>a dinosaur that jumps over rocks<span style={{ color: COR }}>|</span></div>
        <div style={{ position: "absolute", left: 110, right: 110, top: 560, background: COR, border: `6px solid ${INK}`, borderRadius: 60, textAlign: "center", fontFamily: B, fontWeight: 800, fontSize: 48, color: INK, padding: "12px 0", boxShadow: `0 8px 0 ${INK}` }}>Build it</div>
        <Cap top={70} bg={YEL}>She typed this.</Cap>
      </Phone>
      <Phone n="2" label="Cut: the game, full screen">
        <Game src="kid/g1.jpg" />
        <Cap top={70}>Two seconds later.</Cap>
      </Phone>
      <Phone n="3" label="She changes it. Punchline.">
        <Game src="kid/g3.jpg" />
        <Cap top={70} bg={YEL}>Then she made it hers.</Cap>
        <div style={{ position: "absolute", left: 60, right: 60, bottom: 46, background: COR, border: `6px solid ${INK}`, borderRadius: 60, textAlign: "center", fontFamily: B, fontWeight: 800, fontSize: 36, color: INK, padding: "10px 0" }}>Free · codeitlearn.com</div>
      </Phone>
    </div>

    <div style={{ fontFamily: B, fontWeight: 800, fontSize: 76, color: INK, lineHeight: 1, marginTop: 80 }}>2. The new first screen of the site</div>
    <div style={{ fontFamily: N, fontWeight: 800, fontSize: 32, color: "#7a6650", marginTop: 8 }}>The game is the page. One big button. Everything else moves into the menu. Mockup.</div>
    <div style={{ marginTop: 34, border: `8px solid ${INK}`, borderRadius: 36, overflow: "hidden", boxShadow: `0 14px 0 ${INK}`, background: CREAM }}>
      <div style={{ height: 96, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 40px", borderBottom: `6px solid ${INK}`, background: "#fff" }}>
        <div style={{ fontFamily: B, fontWeight: 800, fontSize: 50, color: COR }}>CodeIt</div>
        <div style={{ display: "flex", gap: 20, alignItems: "center", fontFamily: N, fontWeight: 800, fontSize: 28, color: INK }}>
          <span>For parents</span><span>For teachers</span>
          <span style={{ border: `5px solid ${INK}`, borderRadius: 40, padding: "6px 24px" }}>Log in</span>
        </div>
      </div>
      <div style={{ display: "flex", gap: 36, padding: 40 }}>
        <div style={{ flex: 1 }}>
          <div style={{ borderRadius: 30, border: `7px solid ${INK}`, overflow: "hidden", height: 560, position: "relative", background: SKY }}>
            <Img src={staticFile("kid/g4.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", left: 24, bottom: 22, background: "rgba(255,255,255,0.92)", borderRadius: 30, padding: "6px 22px", fontFamily: N, fontWeight: 800, fontSize: 28, color: INK }}>Playing now · tap to jump</div>
          </div>
        </div>
        <div style={{ width: 430, display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ fontFamily: B, fontWeight: 800, fontSize: 70, lineHeight: 0.98, color: INK }}>This game is <span style={{ color: COR }}>yours.</span></div>
          <div style={{ fontFamily: N, fontWeight: 800, fontSize: 30, color: "#7a6650", lineHeight: 1.25 }}>Play it. Then change anything.</div>
          <div style={{ background: COR, border: `7px solid ${INK}`, borderRadius: 70, textAlign: "center", fontFamily: B, fontWeight: 800, fontSize: 56, color: INK, padding: "14px 0", boxShadow: `0 10px 0 ${INK}`, marginTop: 6 }}>Change it</div>
          <div style={{ background: YEL, border: `6px solid ${INK}`, borderRadius: 70, textAlign: "center", fontFamily: B, fontWeight: 800, fontSize: 40, color: INK, padding: "10px 0" }}>Make my own</div>
          <div style={{ fontFamily: N, fontWeight: 800, fontSize: 26, color: "#7a6650", textAlign: "center" }}>Free to start. No card.</div>
        </div>
      </div>
      <div style={{ padding: "0 40px 40px" }}>
        <div style={{ fontFamily: B, fontWeight: 800, fontSize: 40, color: INK, marginBottom: 14 }}>Games kids made <span style={{ fontFamily: N, fontSize: 24, color: "#a08c74" }}>(example tiles)</span></div>
        <div style={{ display: "flex", gap: 22 }}>
          {[["Space Catch", "#2b2a5e"], ["Ninja Run", "#3d7a54"], ["Pet Hop", "#f08a5d"], ["Maze Mouse", "#7b5cd6"], ["Goal!", "#2f9e6b"]].map(([t, c]) => (
            <div key={t} style={{ flex: 1, height: 150, borderRadius: 24, border: `6px solid ${INK}`, background: c, display: "flex", alignItems: "flex-end", padding: 14 }}>
              <span style={{ background: "#fff", borderRadius: 20, padding: "2px 14px", fontFamily: N, fontWeight: 800, fontSize: 24, color: INK }}>▶ {t}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </AbsoluteFill>
);
