import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { KillFn } from "./shared";

export function setupStudio(killRefs: KillFn[]): void {
  gsap.utils.toArray(".pCol").forEach((el: any) => {
    const speed = parseFloat(el.getAttribute("data-speed")) || 0;
    const st = ScrollTrigger.create({
      trigger: "#studio",
      start: "top bottom",
      end: "bottom top",
      scrub: 1,
      animation: gsap.fromTo(
        el,
        { yPercent: -speed * 100 },
        { yPercent: speed * 100, ease: "none" }
      ),
    });
    killRefs.push(() => st.kill());
  });

  const sMarq = document.querySelector(".studioMarquee");
  if (sMarq) {
    const words = [
      "Strategy",
      "Identity",
      "Motion",
      "Paper",
      "Pixel",
      "Craft",
      "3D · CGI",
      "Editorial",
    ];
    const chip = (w: string, filled: boolean) =>
      '<span style="font-family:\'Bodoni Moda\',serif; font-size:clamp(30px,4.6vw,74px); line-height:1; letter-spacing:0.01em; ' +
      (filled
        ? "color:#EDE7DC;"
        : "color:transparent; -webkit-text-stroke:1px rgba(237,231,220,0.5); text-stroke:1px rgba(237,231,220,0.5);") +
      '">' +
      w +
      "</span>" +
      '<span style="color:#F97316; font-size:12px;">✦</span>';
    let seq = "";
    for (let k = 0; k < 2; k++)
      words.forEach((w, i) => {
        seq += chip(w, i % 2 === 0);
      });
    sMarq.innerHTML = seq;
    const marqTween = gsap.to(sMarq, {
      xPercent: -50,
      duration: 26,
      ease: "none",
      repeat: -1,
    });
    killRefs.push(() => marqTween.kill());
  }

  gsap.utils.toArray(".studioFig").forEach((fig: any) => {
    const st = ScrollTrigger.create({
      trigger: fig,
      start: "top 92%",
      end: "top 62%",
      scrub: 1,
      animation: gsap.fromTo(
        fig,
        {
          opacity: 0,
          y: 70,
          clipPath: "inset(14% 6% 14% 6% round 3px)",
        },
        {
          opacity: 1,
          y: 0,
          clipPath: "inset(0% 0% 0% 0% round 3px)",
          ease: "power2.out",
        }
      ),
    });
    killRefs.push(() => st.kill());

    const img = fig.querySelector("img");
    if (img) {
      const onEnter = () =>
        gsap.to(img, {
          scale: 1.06,
          duration: 0.7,
          ease: "power2.out",
        });
      const onLeave = () =>
        gsap.to(img, { scale: 1, duration: 0.7, ease: "power2.out" });
      fig.addEventListener("mouseenter", onEnter);
      fig.addEventListener("mouseleave", onLeave);
      killRefs.push(() => {
        fig.removeEventListener("mouseenter", onEnter);
        fig.removeEventListener("mouseleave", onLeave);
      });
    }
  });
}
