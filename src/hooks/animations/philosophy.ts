import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { KillFn } from "./shared";

export function setupPhilosophy(killRefs: KillFn[]): void {
  gsap.utils.toArray(".phrase").forEach((el: any) => {
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      end: "top 45%",
      scrub: true,
      animation: gsap.fromTo(
        el,
        { opacity: 0.06, y: 70, scale: 0.97, letterSpacing: "0.06em" },
        { opacity: 1, y: 0, scale: 1, letterSpacing: "0em", ease: "none" }
      ),
    });
    killRefs.push(() => st.kill());
  });
}
