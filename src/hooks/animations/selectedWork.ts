import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { KillFn } from "./shared";

const distSq = (x: number, y: number, x2: number, y2: number) => {
  const a = x - x2,
    b = y - y2;
  return a * a + b * b;
};

export function setupSelectedWork(killRefs: KillFn[]): void {
  gsap.utils.toArray(".menuItem").forEach((row: any) => {
    const st = ScrollTrigger.create({
      trigger: row,
      start: "top 96%",
      end: "top 70%",
      scrub: true,
      animation: gsap.fromTo(
        row,
        { opacity: 0, y: 70 },
        { opacity: 1, y: 0, ease: "none" }
      ),
    });
    killRefs.push(() => st.kill());
  });

  gsap.utils.toArray(".menuItem").forEach((item: any) => {
    const link = item.querySelector(".menuLink");
    const marquee = item.querySelector(".marquee");
    const inner = item.querySelector(".marqueeInner");
    if (!link || !marquee || !inner) return;

    const text = item.getAttribute("data-text") || "";
    const tag = item.getAttribute("data-tag") || "";
    const img = item.getAttribute("data-img") || "";

    const partHTML =
      '<span style="font-family:\'Bodoni Moda\',serif; text-transform:uppercase; font-weight:400; font-size:clamp(28px,4.4vh,64px); line-height:1; letter-spacing:0.02em; padding:0 1.4vw; color:#17140F; white-space:nowrap;">' +
      text +
      '</span>' +
      '<span style="font-family:\'Bodoni Moda\',serif; font-style:italic; font-size:14px; opacity:0.6; padding:0 1vw; color:#17140F; white-space:nowrap;">' +
      tag +
      '</span>' +
      '<div style="width:14vh; height:9vh; margin:0 1.4vw; border-radius:999px; background-image:url(' +
      img +
      '); background-size:cover; background-position:50% 50%;"></div>';
    let parts = "";
    for (let i = 0; i < 8; i++)
      parts +=
        '<div style="display:flex; align-items:center; flex-shrink:0;">' +
        partHTML +
        "</div>";
    inner.innerHTML = parts;

    gsap.set(marquee, { yPercent: 101, zIndex: 2 });
    gsap.set(inner, { yPercent: 0 });
    const loop = gsap.to(inner, {
      xPercent: -50,
      duration: 18,
      ease: "none",
      repeat: -1,
    });

    const defs = { duration: 0.6, ease: "expo" };
    const edgeOf = (ev: MouseEvent) => {
      const r = item.getBoundingClientRect();
      const x = ev.clientX - r.left,
        y = ev.clientY - r.top;
      return distSq(x, y, r.width / 2, 0) < distSq(x, y, r.width / 2, r.height)
        ? "top"
        : "bottom";
    };

    const onEnter = (ev: MouseEvent) => {
      const edge = edgeOf(ev);
      gsap.to(link, { opacity: 0, duration: 0.3, ease: "power2.out" });
      gsap
        .timeline({ defaults: defs })
        .set(marquee, { yPercent: edge === "top" ? -101 : 101 }, 0)
        .set(inner, { yPercent: edge === "top" ? 101 : -101 }, 0)
        .to([marquee, inner], { yPercent: 0 }, 0);
    };
    const onLeave = (ev: MouseEvent) => {
      const edge = edgeOf(ev);
      gsap.to(link, {
        opacity: 1,
        duration: 0.4,
        ease: "power2.out",
        delay: 0.15,
      });
      gsap
        .timeline({ defaults: defs })
        .to(marquee, { yPercent: edge === "top" ? -101 : 101 }, 0)
        .to(inner, { yPercent: edge === "top" ? 101 : -101 }, 0);
    };

    link.addEventListener("mouseenter", onEnter);
    link.addEventListener("mouseleave", onLeave);
    killRefs.push(() => {
      link.removeEventListener("mouseenter", onEnter);
      link.removeEventListener("mouseleave", onLeave);
      loop.kill();
    });
  });
}
