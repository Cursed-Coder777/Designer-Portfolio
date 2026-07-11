import Hero from "@/components/sections/Hero";
import SelectedWork from "@/components/sections/SelectedWork";
import Philosophy from "@/components/sections/Philosophy";
import dynamic from "next/dynamic";
import FilmGrain from "@/components/shared/FilmGrain";
import PageAnimations from "@/components/PageAnimations";

const Process = dynamic(() => import("@/components/sections/Process"), {
  ssr: true,
});
const Capabilities = dynamic(() => import("@/components/sections/Capabilities"), {
  ssr: true,
});
const ImageReveal = dynamic(() => import("@/components/sections/ImageReveal"), {
  ssr: true,
});
const Manifesto = dynamic(() => import("@/components/sections/Manifesto"), {
  ssr: true,
});
const Recognition = dynamic(() => import("@/components/sections/Recognition"), {
  ssr: true,
});
const Studio = dynamic(() => import("@/components/sections/Studio"), {
  ssr: true,
});
const Frames = dynamic(() => import("@/components/sections/Frames"), {
  ssr: true,
});
const Testimonials = dynamic(() => import("@/components/sections/Testimonials"), {
  ssr: true,
});
const Voices = dynamic(() => import("@/components/sections/Voices"), {
  ssr: true,
});
const Puzzle = dynamic(() => import("@/components/sections/Puzzle"), {
  ssr: true,
});
const Footer = dynamic(() => import("@/components/sections/Footer"), {
  ssr: true,
});

export default function Home() {
  return (
    <>
      <div
        className="font-sans antialiased"
        style={{
          background: "#EAE5E0",
          color: "#17140F",
        }}
      >
        <Hero />
        <SelectedWork />
        <Philosophy />
        <Process />
        <Capabilities />
        <ImageReveal />
        <Manifesto />
        <Recognition />
        <Studio />
        <Frames />
        <Testimonials />
        <Voices />
        <Puzzle />
        <Footer />
        <FilmGrain />
      </div>
      <PageAnimations />
    </>
  );
}
