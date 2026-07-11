import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { $, type KillFn } from "./shared";

const PUZZLE_IMG =
  "https://cdn.jsdelivr.net/gh/souranyp-stack/aura-assets@c9a4bc6f54878a2d897564331fc606d93df83279/designer-landing-page/img/puzzleImg.jpg";

export function setupPuzzle(killRefs: KillFn[]): void {
  const board = $("puzzleBoard");
  if (!board || (board as any)._built) return;

  const COLS = 4,
    ROWS = 3,
    N = COLS * ROWS;
  let seed = 7;
  const rnd = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  const pieces: {
    el: HTMLElement;
    x: number;
    y: number;
    r: number;
    s: number;
  }[] = [];

  for (let i = 0; i < N; i++) {
    const col = i % COLS;
    const row = Math.floor(i / COLS);
    const piece = document.createElement("div");
    piece.style.cssText =
      "position:absolute;top:" +
      row * (100 / ROWS) +
      "%;left:" +
      col * (100 / COLS) +
      "%;width:" +
      100 / COLS +
      "%;height:" +
      100 / ROWS +
      "%;background-image:url(" +
      PUZZLE_IMG +
      ");background-size:" +
      COLS * 100 +
      "% " +
      ROWS * 100 +
      "%;background-position:" +
      (col / (COLS - 1)) * 100 +
      "% " +
      (row / (ROWS - 1)) * 100 +
      "%;will-change:transform,opacity;backface-visibility:hidden;box-shadow:0 0 0 1px rgba(231,224,218,0.55);";
    board.appendChild(piece);
    const ang = rnd() * Math.PI * 2;
    const dist = 60 + rnd() * 90;
    pieces.push({
      el: piece,
      x: Math.cos(ang) * dist - 20 + rnd() * 40,
      y: Math.sin(ang) * dist - 20 + rnd() * 40,
      r: (rnd() - 0.5) * 120,
      s: 0.4 + rnd() * 0.5,
    });
  }
  (board as any)._built = true;

  const pctEl = $("puzzlePct");
  const pim = new Image();
  pim.src = PUZZLE_IMG;

  const applyPuzzle = (p: number) => {
    pieces.forEach((pc, idx) => {
      const local = gsap.utils.clamp(
        0,
        1,
        (p - idx * 0.02) / (1 - (N - 1) * 0.02)
      );
      const e = gsap.parseEase("power3.out")(local);
      const inv = 1 - e;
      pc.el.style.transform =
        "translate(" +
        pc.x * inv +
        "vmin," +
        pc.y * inv +
        "vmin) rotate(" +
        pc.r * inv +
        "deg) scale(" +
        (pc.s + (1 - pc.s) * e) +
        ")";
      pc.el.style.opacity = String(
        gsap.utils.clamp(0, 1, local * 1.4).toFixed(3)
      );
    });
    if (pctEl) pctEl.textContent = Math.round(p * 100) + "% assembled";
  };
  applyPuzzle(0);

  const puzzleST = ScrollTrigger.create({
    trigger: "#assemble",
    start: "top top",
    end: () => "+=" + window.innerHeight * 2.2,
    scrub: 0.6,
    pin: $("assembleStick"),
    anticipatePin: 1,
    invalidateOnRefresh: true,
    onUpdate: (self) => applyPuzzle(self.progress),
  });
  killRefs.push(() => puzzleST.kill());
}
