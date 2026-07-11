const LEAVES = [
  {
    img: "552100cf-8eb1-4fad-a7c6-97970cc055fa.jpg",
    title: "Paper Interface",
    num: "01",
    subtitle: "01 — INTERACTION",
    desc: "A scroll-driven surface that tears, breathes and rebuilds itself — an interface treated as a physical event.",
  },
  {
    img: "28cf663f-3c8a-4154-9671-f6b03fff089c.jpg",
    title: "Human Systems",
    num: "02",
    subtitle: "02 — IDENTITY",
    desc: "A living identity system built around people, not logos — flexible marks that adapt to every context.",
  },
  {
    img: "b28739aa-7b24-42ca-849d-dea7b9bd4561.jpg",
    title: "Digital Rituals",
    num: "03",
    subtitle: "03 — EXPERIENCE",
    desc: "Everyday product moments reframed as small ceremonies — motion and sound that make routine feel considered.",
  },
  {
    img: "f1200256-ed97-492b-845e-bad6ac832e23.jpg",
    title: "Motion Identity",
    num: "04",
    subtitle: "04 — MOTION",
    desc: "A brand that only exists in movement — timing, easing and rhythm as the core of the visual language.",
  },
];

const BASE =
  "https://cdn.jsdelivr.net/gh/souranyp-stack/aura-assets@c9a4bc6f54878a2d897564331fc606d93df83279/designer-landing-page/img/";

export default function Frames() {
  return (
    <section
      id="frames"
      data-screen-label="Frames"
      style={{ background: "#EAE5E0", color: "#17140F" }}
    >
      <div
        id="framesPin"
        className="flex flex-col overflow-hidden"
        style={{ height: "100vh" }}
      >
        <div className="flex items-baseline justify-between pt-[7vh] px-[6vw]">
          <span className="text-[10px] font-semibold tracking-[0.34em]" style={{ opacity: 0.5 }}>
            RECENT FRAMES
          </span>
          <span
            id="framesProgress"
            className="font-serif italic text-[15px]"
            style={{ opacity: 0.5 }}
          >
            01 / 04
          </span>
        </div>
        <div className="flex-1 flex items-center justify-center overflow-hidden px-[6vw] py-[2vh]">
          <div
            id="book"
            className="relative"
            style={{
              width: "min(1120px, 88vw)",
              height: "66vh",
              perspective: 2600,
            }}
          >
            <div
              className="absolute left-0 top-0 flex flex-col justify-between box-border"
              style={{
                width: "50%",
                height: "100%",
                background: "linear-gradient(90deg, #ECE6DD 0%, #F4EFE6 12%)",
                borderRadius: "4px 0 0 4px",
                boxShadow:
                  "inset -18px 0 40px -24px rgba(60,50,40,0.5), 0 40px 80px -40px rgba(50,40,30,0.5)",
                padding: "6vh 3vw",
              }}
            >
              <span
                className="font-serif italic"
                style={{
                  fontSize: "clamp(26px, 3vw, 44px)",
                  lineHeight: 1.1,
                }}
              >
                A lookbook
                <br />
                of recent frames.
              </span>
              <div className="flex flex-col gap-[10px]">
                <span className="text-[10px] tracking-[0.3em]" style={{ opacity: 0.5 }}>
                  STUDIO DESIGNER
                </span>
                <span className="font-serif italic text-[15px]" style={{ opacity: 0.5 }}>
                  04 selected works
                </span>
              </div>
            </div>
            <div
              id="bookRight"
              className="absolute right-0 top-0"
              style={{
                width: "50%",
                height: "100%",
                transformStyle: "preserve-3d",
              }}
            >
              <div
                className="absolute inset-0 flex flex-col items-start justify-center box-border"
                style={{
                  background: "linear-gradient(270deg, #ECE6DD 0%, #F4EFE6 12%)",
                  borderRadius: "0 4px 4px 0",
                  boxShadow:
                    "inset 18px 0 40px -24px rgba(60,50,40,0.5), 0 40px 80px -40px rgba(50,40,30,0.5)",
                  padding: "0 3.4vw",
                  gap: 22,
                }}
              >
                <span
                  className="font-serif"
                  style={{
                    fontSize: "clamp(30px, 3.6vw, 60px)",
                    lineHeight: 1.02,
                  }}
                >
                  See the
                  <br />
                  full index
                </span>
                <a
                  href="#work"
                  className="text-[#17140F] no-underline text-[11px] tracking-[0.24em] pb-[6px]"
                  style={{ borderBottom: "1px solid #17140F" }}
                >
                  ALL PROJECTS →
                </a>
              </div>
              {LEAVES.map((leaf, i) => (
                <div
                  key={i}
                  className="leaf"
                  data-i={i}
                  style={{
                    position: "absolute",
                    inset: 0,
                    transformOrigin: "left center",
                    transformStyle: "preserve-3d",
                    willChange: "transform",
                  }}
                >
                  <div
                    className="leaf-face leaf-front absolute inset-0 overflow-hidden"
                    style={{
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                      borderRadius: "0 4px 4px 0",
                      boxShadow:
                        "inset 14px 0 34px -22px rgba(60,50,40,0.55)",
                    }}
                  >
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundImage: `url(${BASE}${leaf.img})`,
                        backgroundSize: "cover",
                        backgroundPosition: "50% 50%",
                      }}
                    />
                    <div
                      className="absolute left-0 right-0 bottom-0 flex justify-between items-end"
                      style={{
                        padding: "5%",
                        background:
                          "linear-gradient(0deg, rgba(11,10,8,0.75), transparent)",
                        color: "#EDE7DC",
                      }}
                    >
                      <span
                        className="font-serif italic"
                        style={{
                          fontSize: "clamp(18px, 2vw, 26px)",
                        }}
                      >
                        {leaf.title}
                      </span>
                      <span className="text-[10px] tracking-[0.24em]" style={{ opacity: 0.8 }}>
                        {leaf.num}
                      </span>
                    </div>
                  </div>
                  <div
                    className="leaf-face leaf-back absolute inset-0 flex flex-col justify-center box-border"
                    style={{
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                      background: "linear-gradient(90deg, #ECE6DD 0%, #F4EFE6 12%)",
                      borderRadius: "4px 0 0 4px",
                      gap: 18,
                      padding: "0 3.4vw",
                    }}
                  >
                    <span className="text-[10px] tracking-[0.3em]" style={{ opacity: 0.5 }}>
                      {leaf.subtitle}
                    </span>
                    <span
                      className="font-serif"
                      style={{
                        fontSize: "clamp(26px, 3.4vw, 54px)",
                        lineHeight: 1,
                      }}
                    >
                      {leaf.title}
                    </span>
                    <span
                      className="text-[12px]"
                      style={{ lineHeight: 1.9, opacity: 0.6, maxWidth: "32ch" }}
                    >
                      {leaf.desc}
                    </span>
                  </div>
                </div>
              ))}
              <div
                className="absolute left-0 top-0 bottom-0 pointer-events-none"
                style={{
                  width: 40,
                  background:
                    "linear-gradient(90deg, rgba(60,50,40,0.28), transparent)",
                  zIndex: 999,
                }}
              />
            </div>
          </div>
        </div>
        <div className="px-[6vw] pb-[6vh]">
          <div
            className="relative"
            style={{ height: 1, background: "rgba(23,20,15,0.15)" }}
          >
            <div
              id="framesBar"
              className="absolute left-0"
              style={{ top: -0.5, height: 2, width: "20%", background: "#17140F" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
