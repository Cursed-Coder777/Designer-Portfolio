export default function Studio() {
  return (
    <section
      id="studio"
      data-screen-label="Studio"
      className="overflow-hidden"
      style={{
        background: "#0B0A08",
        color: "#EDE7DC",
        padding: "22vh 6vw 20vh",
      }}
    >
      <div className="flex items-baseline justify-between mb-[9vh]">
        <span className="text-[10px] font-semibold tracking-[0.34em]" style={{ opacity: 0.55 }}>
          THE STUDIO
        </span>
        <span className="font-serif italic text-[15px]" style={{ opacity: 0.45 }}>
          between paper and pixel
        </span>
      </div>
      <div
        className="relative overflow-hidden"
        style={{
          margin: "0 -6vw 10vh",
          padding: "3.4vh 0",
          borderTop: "1px solid rgba(237,231,220,0.12)",
          borderBottom: "1px solid rgba(237,231,220,0.12)",
        }}
      >
        <div
          className="studioMarquee flex items-center whitespace-nowrap w-max"
          style={{ gap: "3vw", willChange: "transform" }}
        />
      </div>
      <div
        className="grid items-start"
        style={{ gridTemplateColumns: "1fr 1.05fr", gap: "5vw" }}
      >
        <div
          className="sticky flex flex-col"
          style={{ top: "16vh", gap: "5vh" }}
        >
          <p
            className="font-serif m-0"
            style={{
              fontSize: "clamp(26px, 3.2vw, 52px)",
              lineHeight: 1.22,
              maxWidth: "20ch",
            }}
          >
            A small studio. Long hours with paper, light, and a stubborn belief
            that a first impression can be a{" "}
            <span className="italic">physical event.</span>
          </p>
          <p
            className="text-[13px] m-0"
            style={{ lineHeight: 2, opacity: 0.6, maxWidth: "42ch" }}
          >
            Founded on the idea that restraint is a form of energy. We build
            brand systems and interfaces that hold their tension until the exact
            moment they release it — then let the audience feel the break.
          </p>
          <div
            className="grid pt-[5vh]"
            style={{
              gridTemplateColumns: "1fr 1fr",
              gap: "4vh 3vw",
              borderTop: "1px solid rgba(237,231,220,0.14)",
            }}
          >
            {[
              { label: "FOUNDED", value: "2014" },
              { label: "BASED", value: "NY / Remote" },
              { label: "TEAM", value: "Six hands" },
              { label: "FOCUS", value: "Identity · Motion" },
            ].map((m, i) => (
              <div key={i} className="flex flex-col gap-2">
                <span className="text-[10px] tracking-[0.28em]" style={{ opacity: 0.45 }}>
                  {m.label}
                </span>
                <span className="font-serif text-[26px]">{m.value}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-[10px] mt-[1vh]">
            {["STRATEGY", "TYPOGRAPHY", "3D & CGI", "WEB"].map((tag, i) => (
              <span
                key={i}
                className="text-[10px] tracking-[0.22em]"
                style={{
                  padding: "9px 16px",
                  border: "1px solid rgba(237,231,220,0.2)",
                  borderRadius: 9999,
                  opacity: 0.8,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div
          className="grid items-start"
          style={{ gridTemplateColumns: "1fr 1fr", gap: "1.6vw" }}
        >
          <div
            className="pCol flex flex-col"
            data-speed="0.06"
            style={{ gap: "1.6vw", paddingTop: 0 }}
          >
            {[
              { id: "studioA", src: "studioA.jpg", aspect: "3/4", fig: "FIG. 01 — THE DESK" },
              { id: "studioC", src: "studioC.jpg", aspect: "1/1", fig: "FIG. 03 — IN PROGRESS" },
              { id: "studioE", src: "studioE.jpg", aspect: "4/5", fig: "FIG. 05 — SET BUILD" },
            ].map((img, i) => (
              <figure key={i} className="studioFig m-0 overflow-visible">
                <img
                  id={img.id}
                  src={`https://cdn.jsdelivr.net/gh/souranyp-stack/aura-assets@c9a4bc6f54878a2d897564331fc606d93df83279/designer-landing-page/img/${img.src}`}
                  alt="Studio image"
                  className="block w-full"
                  style={{
                    aspectRatio: img.aspect,
                    boxShadow: "0 30px 60px -24px rgba(0,0,0,0.85)",
                    objectFit: "cover",
                    borderRadius: 12,
                  }}
                />
                <figcaption className="mt-3 text-[10px] tracking-[0.26em]" style={{ opacity: 0.5 }}>
                  {img.fig}
                </figcaption>
              </figure>
            ))}
          </div>
          <div
            className="pCol flex flex-col"
            data-speed="-0.09"
            style={{ gap: "1.6vw", paddingTop: "12vh" }}
          >
            {[
              {
                id: "studioB",
                src: "15d34bb5-5ace-4046-9def-d319ecbc39d1_800w.png",
                aspect: "4/5",
                fig: "FIG. 02 — MATERIAL TESTS",
                useSupabase: true,
              },
              { id: "studioD", src: "studioD.jpg", aspect: "5/4", fig: "FIG. 04 — LIGHT STUDY" },
              { id: "studioF", src: "studioF.jpg", aspect: "3/4", fig: "FIG. 06 — FINAL FRAME" },
            ].map((img, i) => (
              <figure key={i} className="studioFig m-0 overflow-visible">
                <img
                  id={img.id}
                  src={
                    img.useSupabase
                      ? `https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/${img.src}`
                      : `https://cdn.jsdelivr.net/gh/souranyp-stack/aura-assets@c9a4bc6f54878a2d897564331fc606d93df83279/designer-landing-page/img/${img.src}`
                  }
                  alt="Studio image"
                  className="block w-full"
                  style={{
                    aspectRatio: img.aspect,
                    boxShadow: "0 30px 60px -24px rgba(0,0,0,0.85)",
                    objectFit: "cover",
                    borderRadius: 12,
                  }}
                />
                <figcaption className="mt-3 text-[10px] tracking-[0.26em]" style={{ opacity: 0.5 }}>
                  {img.fig}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
