import { gsap } from "gsap";
import { $, type KillFn } from "./shared";

export function setupHero(killRefs: KillFn[]): void {
  const portalOn = true;

  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: "#heroWrap",
      start: "top top",
      end: "bottom bottom",
      scrub: 0.6,
    },
  });

  const heroST = tl.scrollTrigger;
  if (heroST) killRefs.push(() => heroST.kill());

  tl.fromTo(
    "#bulge",
    { opacity: 0, scale: 0 },
    { opacity: 1, scale: 1, duration: 20, ease: "power1.in" },
    0
  );
  tl.fromTo("#wrinkle", { opacity: 0 }, { opacity: 0.6, duration: 14 }, 8);
  tl.to("#lightFocus", { opacity: 1, duration: 22 }, 4);
  tl.to("#lnDesign", { y: "-1.6vh", duration: 26 }, 4);
  tl.to("#lnExp", { y: "1.6vh", duration: 26 }, 4);
  tl.to(
    ["#lnDesign", "#lnConnects", "#lnExp"],
    { letterSpacing: "0.03em", duration: 26 },
    4
  );
  tl.to("#wrinkle", { opacity: 0, duration: 10 }, 30);
  tl.to("#bulge", { opacity: 0, duration: 10 }, 30);

  tl.fromTo(
    "#tearShadow",
    { opacity: 0, scale: 0.3 },
    { opacity: 1, scale: 1, duration: 20 },
    24
  );
  tl.fromTo(
    "#hole",
    { opacity: 0, scale: 0.1, rotation: -6 },
    { opacity: 1, scale: 0.55, rotation: 0, duration: 22, ease: "power2.out" },
    24
  );

  const reach = 1.05;
  tl.fromTo(
    "#hand",
    {
      opacity: 0,
      y: "9vmin",
      scale: 0.22,
      rotation: -9,
      filter: "blur(12px) drop-shadow(0 20px 24px rgba(20,16,12,0.35))",
    },
    {
      opacity: 1,
      y: "-1.5vmin",
      scale: reach,
      rotation: 2,
      filter: "blur(0px) drop-shadow(0 46px 56px rgba(20,16,12,0.5))",
      duration: 34,
      ease: "power1.inOut",
    },
    40
  );
  tl.to("#hole", { scale: 0.86, duration: 30, ease: "power1.inOut" }, 44);
  tl.to(["#lnThat", "#lnPeople"], { color: "#F4EFE6", duration: 14 }, 46);
  tl.to("#hole", { scale: 0.95, duration: 14 }, 70);
  tl.to("#hand", { y: "-3vmin", scale: reach * 1.06, duration: 14 }, 70);
  tl.to("#lnDesign", { y: "-2.6vh", duration: 14 }, 70);
  tl.to("#lnExp", { y: "2.6vh", duration: 14 }, 70);

  if (portalOn) {
    tl.to(
      "#hand",
      {
        scale: reach * 0.82,
        y: "2vmin",
        opacity: 0,
        filter: "blur(8px) drop-shadow(0 20px 24px rgba(20,16,12,0.3))",
        duration: 12,
        ease: "power1.in",
      },
      85
    );
    tl.to(
      ["#typoBack", "#typoFront"],
      { letterSpacing: "0.12em", opacity: 0, duration: 10 },
      86
    );
    tl.fromTo(
      "#portal",
      { clipPath: "circle(0% at 50% 52%)" },
      { clipPath: "circle(148% at 50% 52%)", duration: 15, ease: "power2.in" },
      85
    );
    tl.to(
      ["#heroHeader", "#sideLabels", "#bottomUI"],
      { opacity: 0, duration: 8 },
      90
    );
  }
}
