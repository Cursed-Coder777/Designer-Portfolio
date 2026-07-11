import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { $, type KillFn } from "./shared";

export function setupVoices(killRefs: KillFn[]): void {
  const marquees = gsap.utils.toArray(".marquee");
  if (marquees.length) {
    const marqData = marquees.map((m: any) => {
      const dir = parseFloat(m.getAttribute("data-dir")) || 1;
      const track = m.querySelector(".marqTrack");
      if (track && !track._dup) {
        const clone = track.cloneNode(true);
        (clone as HTMLElement).classList.remove("marqTrack");
        (clone as HTMLElement).setAttribute("aria-hidden", "true");
        track.parentNode.insertBefore(clone, track.nextSibling);
        track._dup = true;
      }
      const w = track
        ? track.getBoundingClientRect().width +
          parseFloat(getComputedStyle(m).gap || "0")
        : 600;
      const wrap = gsap.utils.wrap(-w, 0);
      const startX = dir < 0 ? -w : 0;
      const tween = gsap.fromTo(
        m,
        { x: startX },
        {
          x: startX + dir * w,
          duration: Math.max(14, w / 55),
          ease: "none",
          repeat: -1,
          modifiers: {
            x: (x: string) => wrap(parseFloat(x)) + "px",
          },
        }
      );
      return { m, dir, tween };
    });

    const skewSetters = marquees.map(
      (m: any) => gsap.quickSetter(m, "skewX", "deg")
    );
    const clampSkew = gsap.utils.clamp(-12, 12);

    const voicesST = ScrollTrigger.create({
      trigger: "#voices",
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        const v = clampSkew(self.getVelocity() / -220);
        skewSetters.forEach((set: any, i: number) => {
          set(v * marqData[i].dir);
          const ts = 1 + Math.abs(v) * 0.06;
          marqData[i].tween.timeScale(
            gsap.utils.clamp(0.6, 5, ts + Math.abs(self.getVelocity()) / 900)
          );
        });
        clearTimeout((self as any)._to);
        (self as any)._to = setTimeout(() => {
          marqData.forEach((d: any) => d.tween.timeScale(1));
          skewSetters.forEach((set: any) => set(0));
        }, 120);
      },
    });
    killRefs.push(() => voicesST.kill());
  }

  const flipQuote = $("flipQuote");
  if (flipQuote && !(flipQuote as any)._split) {
    const qWords = (flipQuote.textContent || "").trim().split(/\s+/);
    flipQuote.textContent = "";
    (flipQuote as any)._els = [];
    qWords.forEach((w: string, i: number, arr: string[]) => {
      const span = document.createElement("span");
      span.textContent = w;
      span.style.cssText =
        "display:inline-block;transform-origin:0% 100%;transform-style:preserve-3d;";
      flipQuote.appendChild(span);
      if (i < arr.length - 1)
        flipQuote.appendChild(document.createTextNode(" "));
      (flipQuote as any)._els.push(span);
    });
    (flipQuote as any)._split = true;

    const flipST = ScrollTrigger.create({
      trigger: flipQuote,
      start: "top 82%",
      end: "top 40%",
      scrub: 1,
      animation: gsap.fromTo(
        (flipQuote as any)._els,
        { opacity: 0, rotationX: -92, y: 24 },
        {
          opacity: 1,
          rotationX: 0,
          y: 0,
          ease: "power3.out",
          stagger: 0.05,
        }
      ),
    });
    killRefs.push(() => flipST.kill());
  }
}
