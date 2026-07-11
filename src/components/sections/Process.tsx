const STEPS = [
  { num: "No. 01", title: "Research", desc: "LISTEN FIRST. EVERY SURFACE HIDES A STRUCTURE." },
  { num: "No. 02", title: "Direction", desc: "ONE IDEA, HELD WITH BOTH HANDS." },
  { num: "No. 03", title: "Prototype", desc: "PAPER FIRST. PIXELS AFTER." },
  { num: "No. 04", title: "Motion", desc: "NOTHING MOVES WITHOUT A REASON." },
  { num: "No. 05", title: "Launch", desc: "THEN WE TEAR THE NEXT WALL." },
];

const CARD_STYLES = [
  { top: "12vh", bg: "#F4F0EA", rot: "-0.4deg" },
  { top: "15vh", bg: "#F2EDE6", rot: "0.5deg" },
  { top: "18vh", bg: "#F0EBE3", rot: "-0.3deg" },
  { top: "21vh", bg: "#EEE8E0", rot: "0.4deg" },
  { top: "24vh", bg: "#ECE6DD", rot: "-0.5deg", mb: "4vh" },
];

export default function Process() {
  return (
    <section
      id="process"
      data-screen-label="Process"
      style={{
        background: "#E3DED7",
        color: "#17140F",
        padding: "20vh 0 24vh",
      }}
    >
      <div className="flex items-baseline justify-between px-[8vw] mb-[12vh]">
        <span className="text-[10px] font-semibold tracking-[0.34em]" style={{ opacity: 0.5 }}>
          PROCESS
        </span>
        <span className="font-serif italic text-[15px]" style={{ opacity: 0.45 }}>
          five layers
        </span>
      </div>
      <div className="flex flex-col px-[8vw]">
        {STEPS.map((step, i) => (
          <div
            key={i}
            className="procCard"
            style={{
              position: "sticky",
              top: CARD_STYLES[i].top,
              background: CARD_STYLES[i].bg,
              borderRadius: 2,
              padding: "6vh 5vw",
              marginBottom: CARD_STYLES[i].mb || "16vh",
              boxShadow:
                "0 30px 60px -18px rgba(60,50,40,0.35), 0 2px 0 rgba(255,255,255,0.8) inset",
              display: "grid",
              gridTemplateColumns: "120px 1fr auto",
              gap: "3vw",
              alignItems: "baseline",
              transform: `rotate(${CARD_STYLES[i].rot})`,
            }}
          >
            <span className="font-serif text-[15px] italic" style={{ opacity: 0.5 }}>
              {step.num}
            </span>
            <span
              className="font-serif"
              style={{
                fontSize: "clamp(32px, 4.6vw, 76px)",
                lineHeight: 1,
              }}
            >
              {step.title}
            </span>
            <span
              className="text-[11px] tracking-[0.24em]"
              style={{ opacity: 0.55, maxWidth: 260, lineHeight: 1.9 }}
            >
              {step.desc}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
