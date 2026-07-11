export default function Footer() {
  return (
    <footer
      id="footer"
      data-screen-label="Footer"
      style={{
        background: "#EAE5E0",
        color: "#17140F",
        padding: "16vh 6vw 0",
      }}
    >
      <div className="pt-[4vh]" style={{ borderTop: "1px solid rgba(23,20,15,0.15)" }}>
        <span className="text-[10px] font-semibold tracking-[0.34em]" style={{ opacity: 0.5 }}>
          START A PROJECT
        </span>
      </div>
      <a
        id="talkLink"
        href="#"
        className="block no-underline text-[#17140F] font-serif font-medium whitespace-nowrap"
        style={{
          fontSize: "clamp(48px, 12vw, 220px)",
          lineHeight: 0.92,
          letterSpacing: "0.005em",
          margin: "6vh 0 2vh",
        }}
      >
        <span id="talkText">
          {"Let's talk".split("").map((ch, i) => (
            <span
              key={i}
              className="inline-block"
              style={{ willChange: "transform", transition: "color 300ms ease" }}
            >
              {ch === " " ? "\u00A0" : ch}
            </span>
          ))}
        </span>
        <span
          id="talkArrow"
          className="inline-block"
          style={{
            marginLeft: "0.15em",
            transition: "transform 500ms cubic-bezier(0.22,1,0.36,1)",
          }}
        >
          →
        </span>
      </a>
      <div
        className="grid pt-[12vh] pb-[8vh]"
        style={{
          gridTemplateColumns: "1.4fr 1fr 1fr 1fr",
          gap: "3vw",
          borderTop: "1px solid rgba(23,20,15,0.15)",
        }}
      >
        <div className="flex flex-col gap-5">
          <span className="text-[15px] font-semibold tracking-[0.32em]">
            DESIGNER{" "}
            <span className="text-[10px]" style={{ verticalAlign: 2 }}>
              ●
            </span>
          </span>
          <p
            className="text-[12px] m-0 max-w-[30ch]"
            style={{ lineHeight: 1.9, opacity: 0.6 }}
          >
            An independent creative direction studio working at the edge of
            paper, motion, and interface.
          </p>
        </div>
        <div className="flex flex-col gap-[14px] text-[11px] tracking-[0.2em]">
          <span className="mb-[6px]" style={{ opacity: 0.45 }}>
            MENU
          </span>
          <a
            href="#work"
            className="text-[#17140F] no-underline"
            style={{ opacity: 0.75 }}
          >
            SELECTED WORK
          </a>
          <a
            href="#capabilities"
            className="text-[#17140F] no-underline"
            style={{ opacity: 0.75 }}
          >
            CAPABILITIES
          </a>
          <a
            href="#philosophy"
            className="text-[#17140F] no-underline"
            style={{ opacity: 0.75 }}
          >
            PHILOSOPHY
          </a>
          <a
            href="#studio"
            className="text-[#17140F] no-underline"
            style={{ opacity: 0.75 }}
          >
            STUDIO
          </a>
        </div>
        <div className="flex flex-col gap-[14px] text-[11px] tracking-[0.2em]">
          <span className="mb-[6px]" style={{ opacity: 0.45 }}>
            SOCIAL
          </span>
          {["INSTAGRAM ↗", "BEHANCE ↗", "VIMEO ↗", "LINKEDIN ↗"].map(
            (s, i) => (
              <a
                key={i}
                href="#"
                className="text-[#17140F] no-underline"
                style={{ opacity: 0.75 }}
              >
                {s}
              </a>
            )
          )}
        </div>
        <div className="flex flex-col gap-[14px] text-[11px] tracking-[0.2em]">
          <span className="mb-[6px]" style={{ opacity: 0.45 }}>
            CONTACT
          </span>
          <a
            href="mailto:studio@designer.com"
            className="text-[#17140F] no-underline"
            style={{ opacity: 0.75 }}
          >
            STUDIO@DESIGNER.COM
          </a>
          <span style={{ opacity: 0.75 }}>+1 (000) 000 0000</span>
          <span style={{ opacity: 0.75 }}>NEW YORK — REMOTE</span>
        </div>
      </div>
      <div
        className="flex items-center justify-between py-8 text-[10px] tracking-[0.3em]"
        style={{ borderTop: "1px solid rgba(23,20,15,0.15)" }}
      >
        <span style={{ opacity: 0.55 }}>© 2026 — ALL RIGHTS RESERVED</span>
        <span style={{ opacity: 0.55 }}>
          DESIGN THAT CONNECTS PEOPLE TO EXPERIENCES
        </span>
        <a
          href="#"
          className="text-[#17140F] no-underline flex items-center gap-2"
          style={{ opacity: 0.75 }}
        >
          BACK TO TOP ↑
        </a>
      </div>
    </footer>
  );
}
