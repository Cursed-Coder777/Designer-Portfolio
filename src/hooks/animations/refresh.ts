import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { KillFn } from "./shared";

export function setupRefresh(killRefs: KillFn[]): void {
  const doRefresh = () => {
    ScrollTrigger.refresh();
  };
  doRefresh();

  const to1 = setTimeout(doRefresh, 500);
  const to2 = setTimeout(doRefresh, 1500);
  const to3 = setTimeout(doRefresh, 3000);
  window.addEventListener("load", doRefresh);

  const fontRefresh = () => {
    if (document.fonts?.ready) document.fonts.ready.then(doRefresh);
  };
  fontRefresh();

  ["hole", "hand"].forEach((id) => {
    const img = document.getElementById(id) as HTMLImageElement | null;
    if (img?.decode) img.decode().then(doRefresh).catch(() => {});
  });

  killRefs.push(() => {
    clearTimeout(to1);
    clearTimeout(to2);
    clearTimeout(to3);
    window.removeEventListener("load", doRefresh);
  });
}
