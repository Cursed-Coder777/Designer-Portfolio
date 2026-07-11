const WORK_ITEMS = [
  {
    text: "Paper Interface",
    tag: "INTERACTION — 2026",
    img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?fm=jpg&q=80&w=700&auto=format&fit=crop",
  },
  {
    text: "Human Systems",
    tag: "IDENTITY — 2025",
    img: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?fm=jpg&q=80&w=700&auto=format&fit=crop",
  },
  {
    text: "Digital Rituals",
    tag: "EXPERIENCE — 2025",
    img: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?fm=jpg&q=80&w=700&auto=format&fit=crop",
  },
  {
    text: "Motion Identity",
    tag: "MOTION — 2024",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?fm=jpg&q=80&w=700&auto=format&fit=crop",
    last: true,
  },
];

export default function SelectedWork() {
  return (
    <section
      id="work"
      data-screen-label="Selected Work"
      className="relative"
      style={{
        background: "#0B0A08",
        color: "#EDE7DC",
        padding: "12vh 6vw 16vh",
      }}
    >
      <div className="flex items-baseline justify-between mb-[5vh]">
        <span className="text-[10px] font-semibold tracking-[0.34em]" style={{ opacity: 0.55 }}>
          SELECTED WORK
        </span>
        <span className="font-serif italic text-[15px]" style={{ opacity: 0.45 }}>
          04 projects — 2024/26
        </span>
      </div>
      <div id="workList" className="flex flex-col">
        {WORK_ITEMS.map((item, i) => (
          <div
            key={i}
            className="menuItem relative overflow-hidden"
            data-text={item.text}
            data-tag={item.tag}
            data-img={item.img}
            style={{
              borderTop: "1px solid rgba(237,231,220,0.14)",
              ...(item.last ? { borderBottom: "1px solid rgba(237,231,220,0.14)" } : {}),
            }}
          >
            <a
              className="menuLink flex items-center justify-between gap-[3vw] no-underline text-[#EDE7DC] relative z-[1]"
              href="#"
              style={{ padding: "4.6vh 1vw" }}
            >
              <span
                className="font-serif font-normal"
                style={{
                  fontSize: "clamp(38px, 6.2vw, 116px)",
                  lineHeight: 0.98,
                  letterSpacing: "-0.01em",
                }}
              >
                {item.text}
              </span>
              <span
                className="text-[10px] tracking-[0.28em] whitespace-nowrap"
                style={{ opacity: 0.5 }}
              >
                {item.tag}
              </span>
            </a>
            <div
              className="marquee absolute inset-0 pointer-events-none"
              style={{ background: "#F4EFE6", overflow: "hidden" }}
            >
              <div
                className="marqueeInner flex items-center h-full w-max"
                style={{ willChange: "transform" }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
