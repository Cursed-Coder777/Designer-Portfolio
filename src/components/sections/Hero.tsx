export default function Hero() {
  return (
    <div id="heroWrap" style={{ height: "440vh", position: "relative" }}>
      <div
        id="heroStick"
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          overflow: "hidden",
          background: "#EAE5E0",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 1,
            background:
              "radial-gradient(120% 90% at 50% 30%, #F1EDE8 0%, #EAE5E0 46%, #E0DAD3 100%)",
          }}
        />
        <div
          id="lightFocus"
          className="absolute inset-0 z-[1] opacity-0"
          style={{
            background:
              "radial-gradient(46% 40% at 50% 50%, rgba(255,253,248,0.9) 0%, rgba(255,253,248,0) 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "52%",
            width: "70vmin",
            height: "56vmin",
            zIndex: 1,
            borderRadius: "50%",
            background:
              "radial-gradient(closest-side, rgba(126,112,96,0.10), rgba(126,112,96,0) 72%)",
            animation: "dl-breathe 7s ease-in-out infinite",
          }}
        />
        <div
          id="bulge"
          style={{
            position: "absolute",
            left: "50%",
            top: "52%",
            width: "56vmin",
            height: "46vmin",
            margin: "-23vmin 0 0 -28vmin",
            zIndex: 2,
            borderRadius: "50%",
            opacity: 0,
            background:
              "radial-gradient(closest-side, rgba(255,254,250,0.85) 0%, rgba(240,235,228,0.4) 38%, rgba(103,90,76,0.16) 66%, rgba(103,90,76,0) 78%)",
            boxShadow: "0 30px 60px -20px rgba(90,78,64,0.25)",
          }}
        />
        <div
          id="wrinkle"
          style={{
            position: "absolute",
            left: "50%",
            top: "52%",
            width: "80vmin",
            height: "62vmin",
            margin: "-31vmin 0 0 -40vmin",
            zIndex: 2,
            opacity: 0,
            background:
              "conic-gradient(from 10deg at 50% 50%, rgba(120,106,90,0.07) 0deg, rgba(255,255,252,0.10) 24deg, rgba(120,106,90,0.05) 60deg, rgba(255,255,252,0.08) 110deg, rgba(120,106,90,0.07) 160deg, rgba(255,255,252,0.09) 210deg, rgba(120,106,90,0.06) 265deg, rgba(255,255,252,0.08) 315deg, rgba(120,106,90,0.07) 360deg)",
            borderRadius: "50%",
            filter: "blur(14px)",
          }}
        />
        <div
          id="tearShadow"
          style={{
            position: "absolute",
            left: "50%",
            top: "52%",
            width: "60vmin",
            height: "50vmin",
            margin: "-25vmin 0 0 -30vmin",
            zIndex: 2,
            borderRadius: "50%",
            opacity: 0,
            background:
              "radial-gradient(closest-side, rgba(12,10,8,0.85) 0%, rgba(12,10,8,0.3) 55%, rgba(12,10,8,0) 74%)",
          }}
        />
        <img
          id="hole"
          src="https://cdn.jsdelivr.net/gh/souranyp-stack/aura-assets@c9a4bc6f54878a2d897564331fc606d93df83279/designer-landing-page/img/b9f53035-4497-43ba-a211-cd56303c57c5.png"
          alt=""
          style={{
            position: "absolute",
            left: "50%",
            top: "52%",
            width: "130vmin",
            marginLeft: "-65vmin",
            marginTop: "-43.5vmin",
            zIndex: 3,
            opacity: 0,
            transform: "scale(0.1)",
            maskImage:
              "radial-gradient(46% 52% at 50% 48%, black 52%, transparent 76%)",
            WebkitMaskImage:
              "radial-gradient(46% 52% at 50% 48%, black 52%, transparent 76%)",
          }}
        />
        <div
          id="typoBack"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 4,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "1.2vh",
            textAlign: "center",
            pointerEvents: "none",
            paddingTop: "2vh",
          }}
        >
          <div
            id="lnDesign"
            className="font-serif font-medium"
            style={{
              fontSize: "clamp(64px, 12.5vw, 220px)",
              lineHeight: 0.88,
              letterSpacing: "0.015em",
              color: "#16130E",
            }}
          >
            DESIGN
          </div>
          <div
            style={{
              height: "clamp(14px, 2.4vh, 26px)",
              visibility: "hidden",
            }}
          >
            THAT
          </div>
          <div
            id="lnConnects"
            className="font-serif font-medium"
            style={{
              fontSize: "clamp(64px, 12.5vw, 220px)",
              lineHeight: 0.88,
              letterSpacing: "0.015em",
              color: "#16130E",
            }}
          >
            CONNECTS
          </div>
          <div
            style={{
              height: "clamp(14px, 2.4vh, 26px)",
              visibility: "hidden",
            }}
          >
            PEOPLE TO
          </div>
          <div
            id="lnExp"
            className="font-serif font-medium"
            style={{
              fontSize: "clamp(58px, 11.4vw, 200px)",
              lineHeight: 0.88,
              letterSpacing: "0.015em",
              color: "#16130E",
            }}
          >
            EXPERIENCES
          </div>
        </div>
        <img
          id="hand"
          src="https://cdn.jsdelivr.net/gh/souranyp-stack/aura-assets@c9a4bc6f54878a2d897564331fc606d93df83279/designer-landing-page/img/f3fcf51e-b045-4099-9162-bb7b86bbded9.png"
          alt=""
          style={{
            position: "absolute",
            left: "50%",
            top: "52%",
            width: "128vmin",
            marginLeft: "-68vmin",
            marginTop: "-40vmin",
            zIndex: 5,
            opacity: 0,
            transform: "translateY(9vmin) scale(0.22)",
            filter: "blur(10px) drop-shadow(0 40px 50px rgba(20,16,12,0.45))",
          }}
        />
        <div
          id="typoFront"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 6,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "1.2vh",
            textAlign: "center",
            pointerEvents: "none",
            paddingTop: "2vh",
          }}
        >
          <div
            className="font-serif font-medium"
            style={{
              fontSize: "clamp(64px, 12.5vw, 220px)",
              lineHeight: 0.88,
              letterSpacing: "0.015em",
              visibility: "hidden",
            }}
          >
            DESIGN
          </div>
          <div
            id="lnThat"
            className="font-serif"
            style={{
              height: "clamp(14px, 2.4vh, 26px)",
              display: "flex",
              alignItems: "center",
              fontSize: "clamp(13px, 1.35vw, 22px)",
              letterSpacing: "0.55em",
              textIndent: "0.55em",
              color: "#17140F",
            }}
          >
            THAT
          </div>
          <div
            className="font-serif font-medium"
            style={{
              fontSize: "clamp(64px, 12.5vw, 220px)",
              lineHeight: 0.88,
              letterSpacing: "0.015em",
              visibility: "hidden",
            }}
          >
            CONNECTS
          </div>
          <div
            id="lnPeople"
            className="font-serif"
            style={{
              height: "clamp(14px, 2.4vh, 26px)",
              display: "flex",
              alignItems: "center",
              fontSize: "clamp(13px, 1.35vw, 22px)",
              letterSpacing: "0.55em",
              textIndent: "0.55em",
              color: "#17140F",
            }}
          >
            PEOPLE TO
          </div>
          <div
            className="font-serif font-medium"
            style={{
              fontSize: "clamp(58px, 11.4vw, 200px)",
              lineHeight: 0.88,
              letterSpacing: "0.015em",
              visibility: "hidden",
            }}
          >
            EXPERIENCES
          </div>
        </div>
        <header
          id="heroHeader"
          className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-12"
          style={{ paddingTop: 30, paddingBottom: 30 }}
        >
          <div className="text-[13px] font-semibold tracking-[0.32em]">
            DESIGNER
            <span className="text-[9px]" style={{ verticalAlign: 2 }}>
              ●
            </span>
          </div>
          <nav className="flex gap-[42px] text-[11px] font-medium tracking-[0.22em]">
            <a
              href="#"
              className="text-[#17140F] no-underline pb-1"
              style={{ borderBottom: "1px solid #17140F" }}
            >
              HOME
            </a>
            <a
              href="#work"
              className="text-[#17140F] no-underline"
              style={{ opacity: 0.65 }}
            >
              SHOP
            </a>
            <a
              href="#philosophy"
              className="text-[#17140F] no-underline"
              style={{ opacity: 0.65 }}
            >
              ABOUT
            </a>
            <a
              href="#process"
              className="text-[#17140F] no-underline"
              style={{ opacity: 0.65 }}
            >
              CONTACT
            </a>
          </nav>
        </header>
        <div
          id="sideLabels"
          className="absolute z-20 flex flex-col items-center gap-7"
          style={{
            left: 44,
            top: "50%",
            transform: "translateY(-50%)",
            writingMode: "vertical-rl",
          }}
        >
          <span
            className="text-[10px] tracking-[0.32em]"
            style={{ transform: "rotate(180deg)", opacity: 0.55 }}
          >
            CREATIVE DIRECTION
          </span>
          <span
            className="font-serif text-[26px] tracking-[0.14em]"
            style={{ transform: "rotate(180deg)", opacity: 0.85 }}
          >
            24 — 20
          </span>
          <span
            className="text-[10px] tracking-[0.32em]"
            style={{ transform: "rotate(180deg)", opacity: 0.55 }}
          >
            VISUAL IDENTITY
          </span>
        </div>
        <div
          id="bottomUI"
          className="absolute left-0 right-0 bottom-0 z-20 flex items-end justify-between px-12"
          style={{ paddingBottom: 34 }}
        >
          <div className="flex items-center gap-4 cursor-pointer">
            <span className="text-[10px] font-semibold tracking-[0.3em]">
              PLAY SHOWREEL
            </span>
            <span
              className="w-11 h-11 rounded-full flex items-center justify-center text-[11px]"
              style={{
                border: "1px solid rgba(23,20,15,0.55)",
                paddingLeft: 3,
              }}
            >
              ▶
            </span>
          </div>
          <div className="flex flex-col items-center gap-[10px]">
            <span
              className="text-[15px] inline-block"
              style={{ animation: "dl-bob 2.4s ease-in-out infinite" }}
            >
              ↓
            </span>
            <span className="text-[10px] font-medium tracking-[0.3em]" style={{ opacity: 0.7 }}>
              SCROLL TO EXPLORE
            </span>
          </div>
          <div className="flex items-center gap-[14px]">
            <span
              className="w-10"
              style={{ height: 1, background: "rgba(23,20,15,0.5)" }}
            />
            <span className="text-[10px] font-semibold tracking-[0.3em]">
              AWARD WINNING DESIGNER
            </span>
          </div>
        </div>
        <div
          id="portal"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 40,
            background: "#0B0A08",
            clipPath: "circle(0% at 50% 52%)",
            pointerEvents: "none",
          }}
        />
      </div>
    </div>
  );
}
