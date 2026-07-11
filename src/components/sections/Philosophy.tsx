export default function Philosophy() {
  return (
    <section
      id="philosophy"
      data-screen-label="Philosophy"
      style={{
        background: "#EAE5E0",
        color: "#17140F",
        padding: "24vh 8vw",
      }}
    >
      <div
        className="text-[10px] font-semibold tracking-[0.34em] mb-[14vh]"
        style={{ opacity: 0.5 }}
      >
        PHILOSOPHY
      </div>
      <div className="flex flex-col gap-[26vh]" style={{ maxWidth: 1200 }}>
        <div
          className="phrase font-serif font-normal"
          style={{
            fontSize: "clamp(38px, 5.6vw, 92px)",
            lineHeight: 1.06,
          }}
        >
          Design is not decoration.
        </div>
        <div
          className="phrase font-serif italic font-normal self-end text-right"
          style={{
            fontSize: "clamp(38px, 5.6vw, 92px)",
            lineHeight: 1.06,
          }}
        >
          It is tension.
        </div>
        <div
          className="phrase font-serif font-normal"
          style={{
            fontSize: "clamp(38px, 5.6vw, 92px)",
            lineHeight: 1.06,
          }}
        >
          It is rhythm.
        </div>
        <div
          className="phrase font-serif font-medium text-center self-center"
          style={{
            fontSize: "clamp(42px, 6.4vw, 104px)",
            lineHeight: 1.08,
          }}
        >
          It is the moment people{" "}
          <span className="italic">feel</span> something.
        </div>
      </div>
    </section>
  );
}
