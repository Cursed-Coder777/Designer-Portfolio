import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { $, type KillFn } from "./shared";

export function setupManifesto(killRefs: KillFn[]): void {
  const maniStage = $("maniStage");
  const allWords: HTMLElement[] = [];
  gsap.utils.toArray(".maskLine").forEach((line: any) => {
    if (!line._words) {
      const raw = line.textContent || "";
      line.textContent = "";
      line._words = [];
      raw.split(" ").forEach((wd: string, i: number, arr: string[]) => {
        const s = document.createElement("span");
        s.textContent = wd;
        s.style.cssText = "display:inline-block; will-change:transform;";
        line.appendChild(s);
        if (i < arr.length - 1)
          line.appendChild(document.createTextNode(" "));
        line._words.push(s);
        allWords.push(s);
      });
    } else {
      line._words.forEach((s: HTMLElement) => allWords.push(s));
    }
  });

  if (!maniStage || !allWords.length) return;

  let piled = false;
  const runPile = () => {
    const stageRect = maniStage.getBoundingClientRect();
    const W = maniStage.clientWidth;
    const H = maniStage.clientHeight;
    const pad = 6,
      gapX = 14,
      gapY = 12;
    const ws = allWords.map((el) => {
      const r = el.getBoundingClientRect();
      return {
        el,
        w: r.width,
        h: r.height,
        curLeft: r.left - stageRect.left,
        curTop: r.top - stageRect.top,
      };
    });
    const rows: { items: typeof ws; h: number }[] = [];
    let cur: typeof ws = [],
      x = pad,
      maxH = 0;
    ws.forEach((w) => {
      if (x + w.w > W - pad && cur.length) {
        rows.push({ items: cur, h: maxH });
        cur = [];
        x = pad;
        maxH = 0;
      }
      cur.push(w);
      x += w.w + gapX;
      maxH = Math.max(maxH, w.h);
    });
    if (cur.length) rows.push({ items: cur, h: maxH });
    let y = H - pad;
    for (let ri = rows.length - 1; ri >= 0; ri--) {
      const row = rows[ri];
      y -= row.h;
      let rx = pad;
      row.items.forEach((w) => {
        (w.el as any)._tx = rx;
        (w.el as any)._ty = y;
        rx += w.w + gapX;
      });
      y -= gapY;
    }
    ws.forEach((w) => {
      gsap.to(w.el, {
        x:
          ((w.el as any)._tx - w.curLeft) + (Math.random() - 0.5) * 10,
        y: ((w.el as any)._ty - w.curTop),
        rotation: (Math.random() - 0.5) * 10,
        duration: 1.1 + Math.random() * 0.6,
        ease: "bounce.out",
        delay: Math.random() * 0.22,
      });
    });
  };

  const maniST = ScrollTrigger.create({
    trigger: "#manifesto",
    start: "top 55%",
    onEnter: () => {
      if (!piled) {
        piled = true;
        runPile();
      }
    },
    onLeaveBack: () => {
      piled = false;
      gsap.to(allWords, {
        x: 0,
        y: 0,
        rotation: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.008,
      });
    },
  });
  killRefs.push(() => maniST.kill());
}
