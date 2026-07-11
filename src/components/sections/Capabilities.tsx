"use client";

import { useCallback, useRef } from "react";

const IMG_URL =
  "https://cdn.jsdelivr.net/gh/souranyp-stack/aura-assets@c9a4bc6f54878a2d897564331fc606d93df83279/designer-landing-page/img/a7c8a878-9ca3-4709-9127-4702925fff4a.png";

const ITEMS = [
  { label: "Brand Systems", italic: false, offset: "" },
  { label: "Art Direction", italic: true, offset: "ml-[8vw]" },
  { label: "Motion & Film", italic: false, offset: "" },
  { label: "Digital Product", italic: true, offset: "ml-[14vw]" },
  { label: "Editorial", italic: false, offset: "" },
];

function CapabilityLine({
  item,
  index,
}: {
  item: (typeof ITEMS)[0];
  index: number;
}) {
  const rRef = useRef(0);
  const posRef = useRef({ mx: 0, my: 0 });
  const imgRef = useRef<HTMLSpanElement>(null);
  const baseRef = useRef<HTMLSpanElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  const render = useCallback(() => {
    const el = imgRef.current;
    if (!el) return;
    const { mx, my } = posRef.current;
    el.style.webkitMaskImage = `radial-gradient(circle ${rRef.current}px at ${mx}px ${my}px, #000 60%, rgba(0,0,0,0.35) 82%, transparent 100%)`;
    el.style.maskImage = `radial-gradient(circle ${rRef.current}px at ${mx}px ${my}px, #000 60%, rgba(0,0,0,0.35) 82%, transparent 100%)`;
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      const rect = lineRef.current?.getBoundingClientRect();
      if (!rect) return;
      posRef.current.mx = e.clientX - rect.left;
      posRef.current.my = e.clientY - rect.top;
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(render);
    },
    [render]
  );

  const handleMouseEnter = useCallback(() => {
    if (baseRef.current) baseRef.current.style.color = "rgba(237,231,220,0.18)";
    const start = rRef.current;
    const target = Math.max(
      lineRef.current?.offsetHeight ?? 0 * 1.05,
      240
    );
    const duration = 450;
    const t0 = performance.now();
    const animate = (t: number) => {
      const p = Math.min((t - t0) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 2);
      rRef.current = start + (target - start) * ease;
      render();
      if (p < 1) rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
  }, [render]);

  const handleMouseLeave = useCallback(() => {
    if (baseRef.current) baseRef.current.style.color = "#EDE7DC";
    const start = rRef.current;
    const target = 0;
    const duration = 400;
    const t0 = performance.now();
    const animate = (t: number) => {
      const p = Math.min((t - t0) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 2);
      rRef.current = start + (target - start) * ease;
      render();
      if (p < 1) rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
  }, [render]);

  return (
    <div
      ref={lineRef}
      className={`capLine relative cursor-pointer ${item.offset}`}
      style={{ padding: "0.3vh 0" }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <span
        ref={baseRef}
        className="capBase font-serif font-normal"
        style={{
          fontSize: "clamp(40px, 8vw, 150px)",
          lineHeight: 1.02,
          letterSpacing: "0.005em",
          color: "#EDE7DC",
          whiteSpace: "nowrap",
          transition: "color 450ms ease",
          fontStyle: item.italic ? "italic" : "normal",
        }}
      >
        {item.label}
      </span>
      <span
        ref={imgRef}
        className="capImg"
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 0,
          top: "0.3vh",
          fontFamily: "var(--font-bodoni-moda), 'Bodoni Moda', serif",
          fontWeight: 400,
          fontSize: "clamp(40px, 8vw, 150px)",
          lineHeight: 1.02,
          letterSpacing: "0.005em",
          whiteSpace: "nowrap",
          pointerEvents: "none",
          backgroundImage: `url(${IMG_URL})`,
          backgroundSize: "140% auto",
          backgroundPosition: "center 42%",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
          WebkitTextFillColor: "transparent",
          fontStyle: item.italic ? "italic" : "normal",
        }}
      >
        {item.label}
      </span>
    </div>
  );
}

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      data-screen-label="Capabilities"
      style={{
        background: "#0B0A08",
        color: "#EDE7DC",
        padding: "22vh 6vw 20vh",
      }}
    >
      <div className="flex items-baseline justify-between mb-[11vh]">
        <span className="text-[10px] font-semibold tracking-[0.34em]" style={{ opacity: 0.55 }}>
          CAPABILITIES
        </span>
        <span className="font-serif italic text-[15px]" style={{ opacity: 0.45 }}>
          what we make
        </span>
      </div>
      <div id="capList" className="flex flex-col" style={{ gap: "1vh" }}>
        {ITEMS.map((item, i) => (
          <CapabilityLine key={i} item={item} index={i} />
        ))}
      </div>
      <div className="mt-[8vh] text-[11px] tracking-[0.26em]" style={{ opacity: 0.4 }}>
        HOVER TO TEAR THROUGH ↗
      </div>
      <div
        id="capGlass"
        className="fixed pointer-events-none"
        style={{
          top: 0,
          left: 0,
          width: 220,
          height: 220,
          borderRadius: "50%",
          zIndex: 40,
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)",
          WebkitBackdropFilter:
            "blur(1px) url(#capGlassFilter) brightness(1.06) saturate(1.08)",
          backdropFilter:
            "blur(1px) url(#capGlassFilter) brightness(1.06) saturate(1.08)",
          border: "1px solid rgba(255,255,255,0.22)",
          boxShadow:
            "inset 0 2px 12px rgba(255,255,255,0.28), inset 0 -8px 22px rgba(0,0,0,0.45), 0 20px 50px -12px rgba(0,0,0,0.6)",
          willChange: "transform",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            background:
              "radial-gradient(120% 120% at 32% 24%, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.05) 30%, rgba(255,255,255,0) 55%)",
          }}
        />
      </div>
      <svg width={0} height={0} style={{ position: "absolute" }} aria-hidden="true">
        <filter id="capGlassFilter" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.006 0.009"
            numOctaves={2}
            seed={7}
            result="noise"
          />
          <feGaussianBlur in="noise" stdDeviation="1.4" result="sn" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="sn"
            scale={26}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
    </section>
  );
}
