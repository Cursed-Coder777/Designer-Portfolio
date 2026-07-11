const TRACK_1 = ["Vogue", "·", "Nike", "·", "Aesop", "·", "MoMA", "·", "Kinfolk", "·", "Hermès", "·"];
const TRACK_2 = ["Cereal", "·", "Off-White", "·", "SSENSE", "·", "Frame", "·", "Byredo", "·", "Dazed", "·"];

export default function Voices() {
  return (
    <section
      id="voices"
      data-screen-label="Voices"
      className="overflow-hidden"
      style={{
        background: "#0B0A08",
        color: "#EDE7DC",
        padding: "20vh 0 22vh",
      }}
    >
      <div className="px-[6vw] mb-[12vh]">
        <span className="text-[10px] font-semibold tracking-[0.34em]" style={{ opacity: 0.55 }}>
          VOICES
        </span>
      </div>
      <div
        className="flex flex-col overflow-hidden"
        style={{
          gap: "2.5vh",
          marginBottom: "16vh",
          borderTop: "1px solid rgba(237,231,220,0.12)",
          borderBottom: "1px solid rgba(237,231,220,0.12)",
          padding: "5vh 0",
        }}
      >
        <div
          className="marquee flex whitespace-nowrap"
          data-dir="1"
          style={{ gap: "5vw", willChange: "transform" }}
        >
          <span
            className="marqTrack inline-flex font-serif italic"
            style={{ gap: "5vw", fontSize: "clamp(30px, 4vw, 68px)", opacity: 0.85 }}
          >
            {TRACK_1.map((w, i) => (
              <span key={i}>{w}</span>
            ))}
          </span>
        </div>
        <div
          className="marquee flex whitespace-nowrap justify-end"
          data-dir="-1"
          style={{ gap: "5vw", willChange: "transform" }}
        >
          <span
            className="marqTrack inline-flex font-serif"
            style={{ gap: "5vw", fontSize: "clamp(30px, 4vw, 68px)", opacity: 0.55 }}
          >
            {TRACK_2.map((w, i) => (
              <span key={i}>{w}</span>
            ))}
          </span>
        </div>
      </div>
      <div className="px-[8vw]">
        <blockquote
          id="flipQuote"
          className="m-0 font-serif font-normal"
          style={{
            fontSize: "clamp(28px, 4.4vw, 74px)",
            lineHeight: 1.24,
            maxWidth: "22ch",
            perspective: 800,
          }}
        >
          They handed us a blank wall and made it tear itself open. Nobody in
          the room breathed for a second.
        </blockquote>
        <div className="flex items-center gap-5 mt-[6vh]">
          <span
            style={{
              width: 44,
              height: 1,
              background: "rgba(237,231,220,0.4)",
            }}
          />
          <span className="text-[11px] tracking-[0.24em]" style={{ opacity: 0.6 }}>
            CREATIVE LEAD · A GLOBAL HOUSE
          </span>
        </div>
      </div>
    </section>
  );
}
