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
          Our <br />
          Studio
        </h1>
      </div>

      <div className="fade-in absolute top-[80vh] left-0 w-full px-10 font-[My-font1] text-5xl">
        <p>Toronto</p>
      </div>

      <div className="fade-in absolute right-[10vh] top-[70vh] max-w-[440px] font-[My-font2] text-xl">
        <p>
          A multidisciplinary studio based in Berlin, working with brands,
          agencies, founders and creative teams across Europe and North America
        </p>
      </div>

      {/* Divider lines */}
      <div className="fade-in absolute top-[88vh] left-0 w-full px-10 flex gap-6">
        <div className="flex-1 h-px bg-neutral-300" />
        <div className="flex-1 h-px bg-neutral-300" />
        <div className="flex-1 h-px bg-neutral-300" />
      </div>

      <div className="fade-in absolute bottom-0 left-0 w-full flex justify-between p-8 font-[My-font2]">
        <p>Scroll to Explore</p>
        <p>Small Team, Big work</p>
        <p>Established 2020</p>
      </div>
    </div>
  );
}
