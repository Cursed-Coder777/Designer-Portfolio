import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { KillFn } from "./shared";

export function setupProcess(killRefs: KillFn[]): void {
  gsap.utils.toArray(".procCard").forEach((card: any) => {
    const st = ScrollTrigger.create({
      trigger: card,
      start: "top 98%",
      end: "top 75%",
      scrub: true,
      animation: gsap.fromTo(
        card,
        { opacity: 0, y: 90 },
        { opacity: 1, y: 0, ease: "none" }
      ),
    });
    killRefs.push(() => st.kill());
  });
}
