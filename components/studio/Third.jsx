"use client";

import { useRef } from "react";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";
import ImageTrail from "@/components/imageTrial/ImageTrial";

const words = [
  "Art Direction",
  "Strategy",
  "Visual Identity",
  "Graphic Design",
  "Marketing",
  "Video Motion",
  "Narrative",
];

const trailImages = [
  "/hover/service01.png",
  "/hover/service02.png",
  "/hover/service03.png",
];

export default function Second() {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const lines = gsap.utils.toArray(".word-line");

      gsap.set(lines, { yPercent: 110, opacity: 0 });

      gsap.to(lines, {
        yPercent: 0,
        opacity: 1,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 40%",
          end: "bottom 80%",
          toggleActions: "play none none reverse",
        },
      });
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-screen bg-black text-white overflow-hidden"
      style={{
        backgroundImage: `conic-gradient(#2a2a2a 25%, transparent 25% 50%, #2a2a2a 50% 75%, transparent 75%)`,
        backgroundSize: "12px 12px",
      }}
    >
      <div className="w-full h-px bg-neutral-700" />

      <div className="flex items-center justify-between px-10 py-6 text-sm">
        <div>What We Do</div>
        <div>How We Work</div>
      </div>

      <div className="w-full h-px bg-neutral-700" />

      <div className="relative flex flex-col items-center justify-center gap-8 py-24">
        {words.map((word) => (
          <div key={word} className="overflow-hidden">
            <div className="word-line font-extrabold leading-none text-6xl">
              {word}
            </div>
          </div>
        ))}

        <div className="absolute inset-0">
          <ImageTrail items={trailImages} variant={4} />
        </div>
      </div>

      <div className="w-full h-px bg-neutral-700" />
      <div className="flex items-center justify-between px-10 py-5 text-sm">
        <div>What We Do</div>
        <div>How We Work</div>
      </div>
    </div>
  );
}
