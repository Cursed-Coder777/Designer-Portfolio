import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { $, type KillFn } from "./shared";

export function setupImageReveal(killRefs: KillFn[]): void {
  const revealStick = $("revealStick");
  const revealHole = $("revealHole");
  const revealVoid = $("revealVoid");
  const revealBg = $("revealImgBg");
  const revealCap = $("revealCap");
  const revealHint = $("revealScrollHint");
  if (!revealStick || !revealHole) return;

  const revealST = ScrollTrigger.create({
    trigger: "#reveal",
    start: "top top",
    end: () => "+=" + window.innerHeight * 2.6,
    scrub: 0.5,
    pin: revealStick,
    anticipatePin: 1,
    invalidateOnRefresh: true,
    onUpdate: (self) => {
      const p = self.progress;
      const pp = gsap.utils.clamp(0, 1, (p - 0.08) / 0.92);
      const s = 0.34 + Math.pow(pp, 0.9) * 6.4;
      revealHole.style.transform =
        "translate(-53.1%, -51.4%) scale(" + s + ")";

      const vmin = Math.min(window.innerWidth, window.innerHeight);
      const elemW = (132 / 100) * vmin * s;
      const elemH = elemW * (1024 / 1536);
      const left = window.innerWidth * 0.5 - 0.531 * elemW;
      const top = window.innerHeight * 0.48 - 0.514 * elemH;
      const mSize = elemW + "px " + elemH + "px";
      const mPos = left + "px " + top + "px";

      [revealVoid, revealBg].forEach((el) => {
        if (!el) return;
        (el as HTMLElement).style.webkitMaskSize = mSize;
        (el as HTMLElement).style.maskSize = mSize;
        (el as HTMLElement).style.webkitMaskPosition = mPos;
        (el as HTMLElement).style.maskPosition = mPos;
      });

      revealHole.style.opacity =
        pp < 0.86
          ? "1"
          : String(gsap.utils.clamp(0, 1, 1 - (pp - 0.86) / 0.14));

      if (revealBg) {
        const zp = gsap.utils.clamp(0, 1, (p - 0.34) / 0.5);
        revealBg.style.opacity = String(
          gsap.utils.clamp(0, 1, zp * 1.7).toFixed(3)
        );
      }
      if (revealCap) {
        revealCap.style.transform = "translateY(" + -p * 40 + "px)";
        revealCap.style.opacity = String(
          gsap.utils.clamp(0, 1, 1 - (p - 0.6) / 0.28)
        );
      }
      if (revealHint)
        revealHint.style.opacity = String(
          gsap.utils.clamp(0, 1, 1 - p * 3)
        );
    },
  });
  killRefs.push(() => revealST.kill());
}
