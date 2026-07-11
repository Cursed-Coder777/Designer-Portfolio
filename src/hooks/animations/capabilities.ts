import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { $, type KillFn } from "./shared";

export function setupCapabilities(killRefs: KillFn[]): void {
  gsap.utils.toArray(".capLine").forEach((line: any) => {
    const st = ScrollTrigger.create({
      trigger: line,
      start: "top 90%",
      end: "top 60%",
      scrub: 1,
      animation: gsap.fromTo(
        line,
        { opacity: 0, y: 70 },
        { opacity: 1, y: 0, ease: "none" }
      ),
    });
    killRefs.push(() => st.kill());
  });

  const capList = $("capList");
  const capGlass = $("capGlass");
  if (!capList || !capGlass) return;

  const gx = gsap.quickTo(capGlass, "x", { duration: 0.35, ease: "power3" });
  const gy = gsap.quickTo(capGlass, "y", { duration: 0.35, ease: "power3" });
  gsap.set(capGlass, { xPercent: -50, yPercent: -50, scale: 0.6 });

  const onCapEnter = () =>
    gsap.to(capGlass, {
      opacity: 1,
      scale: 1,
      duration: 0.4,
      ease: "power2.out",
    });
  const onCapMove = (e: MouseEvent) => {
    gx(e.clientX);
    gy(e.clientY);
  };
  const onCapLeave = () =>
    gsap.to(capGlass, {
      opacity: 0,
      scale: 0.6,
      duration: 0.35,
      ease: "power2.in",
    });

  capList.addEventListener("mouseenter", onCapEnter);
  capList.addEventListener("mousemove", onCapMove);
  capList.addEventListener("mouseleave", onCapLeave);
  killRefs.push(() => {
    capList.removeEventListener("mouseenter", onCapEnter);
    capList.removeEventListener("mousemove", onCapMove);
    capList.removeEventListener("mouseleave", onCapLeave);
  });
}
