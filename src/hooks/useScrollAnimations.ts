"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { KillFn } from "./animations/shared";

import { setupHero } from "./animations/hero";
import { setupSelectedWork } from "./animations/selectedWork";
import { setupFooter } from "./animations/footer";
import { setupPhilosophy } from "./animations/philosophy";
import { setupProcess } from "./animations/process";
import { setupCapabilities } from "./animations/capabilities";
import { setupImageReveal } from "./animations/imageReveal";
import { setupManifesto } from "./animations/manifesto";
import { setupRecognition } from "./animations/recognition";
import { setupStudio } from "./animations/studio";
import { setupFrames } from "./animations/frames";
import { setupTestimonials } from "./animations/testimonials";
import { setupVoices } from "./animations/voices";
import { setupPuzzle } from "./animations/puzzle";
import { setupRefresh } from "./animations/refresh";

gsap.registerPlugin(ScrollTrigger);

export default function useScrollAnimations() {
  const inited = useRef(false);

  useEffect(() => {
    if (inited.current) return;
    inited.current = true;

    const heroWrap = document.getElementById("heroWrap");
    if (!heroWrap) return;

    const killRefs: KillFn[] = [];

    setupHero(killRefs);
    setupSelectedWork(killRefs);
    setupFooter(killRefs);
    setupPhilosophy(killRefs);
    setupProcess(killRefs);
    setupCapabilities(killRefs);
    setupImageReveal(killRefs);
    setupManifesto(killRefs);
    setupRecognition(killRefs);
    setupStudio(killRefs);
    setupFrames(killRefs);
    setupTestimonials(killRefs);
    setupVoices(killRefs);
    setupPuzzle(killRefs);
    setupRefresh(killRefs);

    return () => {
      killRefs.forEach((fn) => fn());
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);
}
