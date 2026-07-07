"use client";

import React, { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export default function Portfolio() {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      gsap.from(".fade-in", {
        opacity: 0,
        y: 30,
        duration: 1,
        stagger: 0.2,
        ease: "power2.out",
      });
    },
    { scope: containerRef },
  );

  return (
    <div ref={containerRef} className="relative h-[100vh] w-full">
      <div className="fade-in relative font-[My-font1] text-[115px] top-[26vh] px-10 leading-none">
        <h1>
          Digital <br />
          Experiences
        </h1>
      </div>

      <div className="fade-in absolute top-[80vh] left-0 w-full px-10 font-[My-font1] text-5xl">
        <p>2020 - 2026</p>
      </div>

      <div className="fade-in absolute right-[10vh] top-[70vh] max-w-[440px] font-[My-font2] text-xl">
        <p>
          Bold ideas come to life through collaboration with teams who dare to
          go big. Trusted worldwide to create moments that stay with people.
        </p>
      </div>

      {/* Divider lines */}
      <div className="fade-in absolute top-[88vh] left-0 w-full px-10 flex gap-6">
        <div className="flex-1 h-px bg-neutral-300" />
        <div className="flex-1 h-px bg-neutral-300" />
        <div className="flex-1 h-px bg-neutral-300" />
      </div>
    </div>
  );
}
