import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { KillFn } from "./shared";

export function setupTestimonials(killRefs: KillFn[]): void {
  gsap.utils.toArray(".tCard").forEach((card: any) => {
    const rot = parseFloat(card.getAttribute("data-rot")) || 0;
    const st = ScrollTrigger.create({
      trigger: card,
      start: "top 90%",
      end: "top 55%",
      scrub: 1,
      animation: gsap.fromTo(
        card,
        { rotation: rot, y: 90, opacity: 0 },
        { rotation: 0, y: 0, opacity: 1, ease: "power3.out" }
      ),
    });
    killRefs.push(() => st.kill());
  });
}
