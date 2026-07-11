const METRICS = [
  { count: 128, label: "PROJECTS SHIPPED", suffix: undefined },
  { count: 47, label: "AWARDS & MENTIONS", suffix: "" },
  { count: 19, label: "COUNTRIES", suffix: undefined },
  { count: 12, label: "YEARS PRACTICING", suffix: undefined },
];

export default function Recognition() {
  return (
    <section
      id="recognition"
      data-screen-label="Recognition"
      style={{
        background: "#E3DED7",
        color: "#17140F",
        padding: "22vh 6vw",
      }}
    >
      <div className="flex items-baseline justify-between mb-[12vh]">
        <span className="text-[10px] font-semibold tracking-[0.34em]" style={{ opacity: 0.5 }}>
          RECOGNITION
        </span>
        <span className="font-serif italic text-[15px]" style={{ opacity: 0.45 }}>
          measured in years, not awards
        </span>
      </div>
      <div
        className="grid gap-[4vw] pt-[8vh]"
        style={{
          gridTemplateColumns: "repeat(4, 1fr)",
          borderTop: "1px solid rgba(23,20,15,0.15)",
        }}
      >
        {METRICS.map((m, i) => (
          <div key={i} className="flex flex-col gap-[14px]">
            <span
              className="counter font-serif font-medium"
              data-count={m.count}
              {...(m.suffix !== undefined ? { "data-suffix": m.suffix } : {})}
              style={{
                fontSize: "clamp(52px, 8vw, 128px)",
                lineHeight: 0.9,
              }}
            >
              0
            </span>
            <span className="text-[10px] tracking-[0.28em]" style={{ opacity: 0.55 }}>
              {m.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
