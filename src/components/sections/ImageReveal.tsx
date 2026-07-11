export default function ImageReveal() {
  return (
    <section id="reveal" data-screen-label="Image Reveal" className="relative">
      <div
        id="revealStick"
        className="relative overflow-hidden"
        style={{ height: "100vh", background: "#ECE7E2" }}
      >
        <div
          id="revealGlow"
          className="absolute inset-0 z-[1]"
          style={{
            background:
              "radial-gradient(120% 90% at 50% 40%, #F2EEE9 0%, #ECE7E2 48%, #E4DED8 100%)",
          }}
        />
        <div
          id="revealVoid"
          className="absolute inset-0 z-[2]"
          style={{
            background: "radial-gradient(50% 60% at 50% 48%, #16130E 0%, #0B0A08 74%)",
            WebkitMaskImage:
              'url("https://cdn.jsdelivr.net/gh/souranyp-stack/aura-assets@c9a4bc6f54878a2d897564331fc606d93df83279/designer-landing-page/img/4f0d9966-7f0a-4a15-a966-57488b2e6b0d.png")',
            maskImage:
              'url("https://cdn.jsdelivr.net/gh/souranyp-stack/aura-assets@c9a4bc6f54878a2d897564331fc606d93df83279/designer-landing-page/img/4f0d9966-7f0a-4a15-a966-57488b2e6b0d.png")',
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
          }}
        />
        <img
          id="revealImgBg"
          src="https://cdn.jsdelivr.net/gh/souranyp-stack/aura-assets@c9a4bc6f54878a2d897564331fc606d93df83279/designer-landing-page/img/24b6901c-608b-4b00-b6e5-7255c03df75f.png"
          alt=""
          className="absolute inset-0 w-full h-full object-cover z-[3]"
          style={{
            opacity: 0,
            WebkitMaskImage:
              'url("https://cdn.jsdelivr.net/gh/souranyp-stack/aura-assets@c9a4bc6f54878a2d897564331fc606d93df83279/designer-landing-page/img/4f0d9966-7f0a-4a15-a966-57488b2e6b0d.png")',
            maskImage:
              'url("https://cdn.jsdelivr.net/gh/souranyp-stack/aura-assets@c9a4bc6f54878a2d897564331fc606d93df83279/designer-landing-page/img/4f0d9966-7f0a-4a15-a966-57488b2e6b0d.png")',
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
          }}
        />
        <img
          id="revealHole"
          src="https://cdn.jsdelivr.net/gh/souranyp-stack/aura-assets@c9a4bc6f54878a2d897564331fc606d93df83279/designer-landing-page/img/75cbffe6-a635-4647-839e-616030f6271b.png"
          alt=""
          style={{
            position: "absolute",
            left: "50%",
            top: "48%",
            width: "132vmin",
            zIndex: 4,
            transformOrigin: "53.1% 51.4%",
            transform: "translate(-53.1%, -51.4%) scale(0.34)",
            filter: "drop-shadow(0 26px 46px rgba(60,50,40,0.26))",
          }}
        />
        <div
          id="revealCap"
          className="absolute z-[6] font-serif font-medium"
          style={{
            left: "6vw",
            top: "12vh",
            maxWidth: "16ch",
            fontSize: "clamp(30px, 4.2vw, 68px)",
            lineHeight: 1.04,
            color: "#1A1611",
            textShadow:
              "0 1px 40px rgba(246,242,235,0.9), 0 0 1px rgba(246,242,235,0.9)",
          }}
        >
          A surface holds
          <br />
          light differently
          <br />
          once it breaks.
        </div>
        <span
          className="absolute z-[6] text-[11px] font-semibold tracking-[0.28em]"
          style={{ right: "6vw", top: "13vh", color: "#1A1611" }}
        >
          FEATURED FILM — 2026
        </span>
        <div
          className="absolute left-0 right-0 bottom-[5vh] z-[6] flex justify-between text-[11px] font-semibold tracking-[0.26em] px-[6vw]"
          style={{ color: "#1A1611", mixBlendMode: "normal" }}
        >
          <span>DIR. STUDIO DESIGNER</span>
          <span
            id="revealScrollHint"
            className="flex items-center gap-3"
          >
            <span
              className="inline-block"
              style={{ animation: "dl-bob 2.4s ease-in-out infinite" }}
            >
              ↓
            </span>
            KEEP SCROLLING
          </span>
          <span>04:12 RUNTIME</span>
        </div>
      </div>
    </section>
  );
}
