import { gsap } from "gsap";
import { $, type KillFn } from "./shared";

export function setupFooter(killRefs: KillFn[]): void {
  const talkLink = $("talkLink");
  const talkText = $("talkText");
  const talkArrow = $("talkArrow");
  if (!talkLink || !talkText || (talkText as any)._split) return;

  const raw = talkText.textContent || "";
  talkText.textContent = "";
  const chars: HTMLSpanElement[] = [];
  raw.split("").forEach((ch: string) => {
    const s = document.createElement("span");
    s.style.cssText =
      "display:inline-block;will-change:transform;transition:color 300ms ease;";
    s.textContent = ch === " " ? "\u00A0" : ch;
    talkText.appendChild(s);
    chars.push(s);
  });
  (talkText as any)._split = true;

  const setters = chars.map((s) => ({
    x: gsap.quickTo(s, "x", { duration: 0.6, ease: "power3" }),
    y: gsap.quickTo(s, "y", { duration: 0.6, ease: "power3" }),
    el: s,
  }));

  const onTalkMove = (e: MouseEvent) => {
    const pull = 46;
    setters.forEach((st) => {
      const r = st.el.getBoundingClientRect();
      const cx = r.left + r.width / 2,
        cy = r.top + r.height / 2;
      const dx = e.clientX - cx,
        dy = e.clientY - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const radius = 260;
      if (dist < radius) {
        const f = 1 - dist / radius;
        st.x(-dx * f * 0.5);
        st.y(-dy * f * 0.5);
        st.el.style.color = "#F97316";
      } else {
        st.x(0);
        st.y(0);
        st.el.style.color = "#17140F";
      }
    });
  };

  const onTalkEnter = () => {
    if (talkArrow) talkArrow.style.transform = "translateX(0.35em)";
  };
  const onTalkLeave = () => {
    setters.forEach((st) => {
      st.x(0);
      st.y(0);
      st.el.style.color = "#17140F";
    });
    if (talkArrow) talkArrow.style.transform = "translateX(0)";
  };

  talkLink.addEventListener("mousemove", onTalkMove);
  talkLink.addEventListener("mouseenter", onTalkEnter);
  talkLink.addEventListener("mouseleave", onTalkLeave);
  killRefs.push(() => {
    talkLink.removeEventListener("mousemove", onTalkMove);
    talkLink.removeEventListener("mouseenter", onTalkEnter);
    talkLink.removeEventListener("mouseleave", onTalkLeave);
  });
}
