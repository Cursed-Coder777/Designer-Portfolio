export default function Puzzle() {
  return (
    <section
      id="assemble"
      data-screen-label="Assemble"
      className="relative"
      style={{ background: "#E6DED7" }}
    >
      <div
        id="assembleStick"
        className="flex flex-col items-center justify-center relative overflow-hidden"
        style={{
          height: "100vh",
          gap: "5vh",
          background: "#E6DED7",
        }}
      >
        <div
          className="absolute top-[8vh] left-0 right-0 flex items-baseline justify-between px-[6vw]"
        >
          <span className="text-[10px] font-semibold tracking-[0.34em]" style={{ opacity: 0.5 }}>
            THE WHOLE PICTURE
          </span>
          <span
            id="puzzlePct"
            className="font-serif italic text-[15px]"
            style={{ opacity: 0.5 }}
          >
            0% assembled
          </span>
        </div>
        <div
          id="puzzleBoard"
          className="relative"
          style={{
            width: "min(880px, 66vw)",
            aspectRatio: "3 / 2",
            borderRadius: 3,
          }}
        />
        <div className="absolute bottom-[9vh] left-0 right-0 text-center">
          <span
            className="font-serif"
            style={{ fontSize: "clamp(24px, 3vw, 46px)" }}
          >
            Every fragment finds <span className="italic">its place.</span>
          </span>
        </div>
      </div>
    </section>
  );
}
