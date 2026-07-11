import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { KillFn } from "./shared";

export function setupRecognition(killRefs: KillFn[]): void {
  gsap.utils.toArray(".counter").forEach((el: any) => {
    const target = parseFloat(el.getAttribute("data-count")) || 0;
    const obj = { v: 0 };
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      end: "top 45%",
      scrub: 0.5,
      animation: gsap.to(obj, {
        v: target,
        ease: "none",
        onUpdate: () => {
          el.textContent = Math.round(obj.v);
        },
      }),
    });
    killRefs.push(() => st.kill());
  });
}
