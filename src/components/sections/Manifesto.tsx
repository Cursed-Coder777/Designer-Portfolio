export default function Manifesto() {
  return (
    <section
      id="manifesto"
      data-screen-label="Manifesto"
      style={{
        background: "#0B0A08",
        color: "#EDE7DC",
        padding: "24vh 8vw",
      }}
    >
      <div
        className="text-[10px] font-semibold tracking-[0.34em] mb-[12vh]"
        style={{ opacity: 0.5 }}
      >
        MANIFESTO
      </div>
      <div
        id="maniStage"
        className="flex flex-col relative overflow-hidden"
        style={{
          gap: "2.4vh",
          maxWidth: 1400,
          minHeight: "84vh",
          paddingBottom: "6vh",
        }}
      >
        <div
          className="maskLine font-serif font-normal"
          style={{
            fontSize: "clamp(30px, 4.8vw, 78px)",
            lineHeight: 1.14,
          }}
        >
          We treat every blank surface as tension waiting to release.
        </div>
        <div
          className="maskLine font-serif italic font-normal"
          style={{
            fontSize: "clamp(30px, 4.8vw, 78px)",
            lineHeight: 1.14,
          }}
        >
          Restraint first — then one decisive gesture.
        </div>
        <div
          className="maskLine font-serif font-normal"
          style={{
            fontSize: "clamp(30px, 4.8vw, 78px)",
            lineHeight: 1.14,
          }}
        >
          The work should feel inevitable, never decorated.
        </div>
      </div>
    </section>
  );
}
