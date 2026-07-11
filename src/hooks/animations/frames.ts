import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { $, type KillFn } from "./shared";

export function setupFrames(killRefs: KillFn[]): void {
  const framesPin = $("framesPin");
  const book = $("book");
  if (!framesPin || !book) return;

  const bar = $("framesBar");
  const prog = $("framesProgress");

  const pageCount = () => {
    const s: Record<string, number> = {};
    document
      .querySelectorAll("#bookRight .leaf")
      .forEach((l) => {
        const k = l.getAttribute("data-i");
        if (k !== null) s[k] = 1;
      });
    return Object.keys(s).length || 4;
  };

  const ez = gsap.parseEase("power2.inOut");

  const liveLeaves = () => {
    const map: Record<string, Element> = {};
    document
      .querySelectorAll("#bookRight .leaf")
      .forEach((l) => {
        const k = l.getAttribute("data-i");
        if (k !== null && !(k in map)) map[k] = l;
      });
    return map;
  };

  const lm0 = liveLeaves();
  for (let z = 0, n0 = pageCount(); z < n0; z++) {
    if (lm0[z]) gsap.set(lm0[z], { rotationY: 0 });
  }

  const bookST = ScrollTrigger.create({
    id: "framesBook",
    trigger: "#frames",
    start: "top top",
    end: () =>
      "+=" + Math.round(window.innerHeight * (pageCount() + 1) * 0.85),
    scrub: 1,
    pin: framesPin,
    anticipatePin: 1,
    invalidateOnRefresh: true,
    onUpdate: (self) => {
      const p = self.progress;
      const N = pageCount();
      const map = liveLeaves();
      let flipped = 0;
      for (let i = 0; i < N; i++) {
        const lf = map[i];
        if (!lf) continue;
        const lp = gsap.utils.clamp(0, 1, p * N - i);
        const ang = -180 * ez(lp);
        (lf as HTMLElement).style.transform = "rotateY(" + ang + "deg)";
        (lf as HTMLElement).style.filter =
          "brightness(" + (1 - Math.sin(lp * Math.PI) * 0.18) + ")";
        (lf as HTMLElement).style.zIndex = String(
          lp >= 0.5 ? N + i : N - i
        );
        if (lp >= 0.5) flipped++;
      }
      if (bar) bar.style.width = 16 + p * 84 + "%";
      if (prog) {
        const n = Math.min(N, flipped + 1);
        prog.textContent = ("0" + n).slice(-2) + " / 0" + N;
      }
    },
  });
  killRefs.push(() => bookST.kill());
}
