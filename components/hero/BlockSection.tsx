"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";

const MARQUEE_WORDS = ["Our clients", "Partnership", "Relations"];

export default function BlockSection() {
  const sectionRef = useRef(null);
  const blockLeftRef = useRef(null);
  const blockRightRef = useRef(null);
  const marqueeTrackRef = useRef(null);

  useGSAP(() => {
    // --- parallax blocks ---
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

    tl.to(blockLeftRef.current, { y: -300, ease: "none" }, 0).to(
      blockRightRef.current,
      { y: -350, ease: "none" },
      0,
    );

    // --- text marquee: scrolls left forever ---
    gsap.timeline({ repeat: -1 }).to(marqueeTrackRef.current, {
      xPercent: -50,
      duration: 15,
      ease: "linear",
    });
  }, []);

  return (
    <div ref={sectionRef} className="relative h-[210vh] w-full overflow-hidden">
      {/* left block - moves */}
      <div
        ref={blockLeftRef}
        className="absolute left-0 top-[20vh] bg-black w-[25vw] h-[170vh]"
      ></div>

      {/* center block - stays fixed in place */}
      <div className="absolute bg-black h-[150vh] w-[30vw] left-[52vh]"></div>

      {/* right block - moves */}
      <div
        ref={blockRightRef}
        className="absolute right-0 top-[30vh] bg-black w-[50vw] h-[180vh]"
      ></div>

      {/* text marquee */}
      <div className="relative z-10 w-full overflow-hidden py-6 top-[30vh]">
        <div ref={marqueeTrackRef} className="flex w-max whitespace-nowrap">
          {[...Array(2)].map((_, dupIndex) => (
            <div key={dupIndex} className="flex items-center">
              {MARQUEE_WORDS.map((word, i) => (
                <div key={`${dupIndex}-${i}`} className="flex items-center">
                  <span className="text-white font-bold text-6xl md:text-8xl px-8">
                    {word}
                  </span>
                  <span className="text-white text-4xl md:text-6xl">✦</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* client logos - static grid */}
      <div className="relative z-10 h-[90vh] w-full px-8 py-4 top-[30vh]">
        <div className="grid h-[80vh] grid-cols-4 gap-6">
          {/* Column 1 */}
          <div className="flex flex-col gap-4">
            <div className="relative h-1/2 w-full bg-[#0D0D0D]">
              <Image
                fill
                src="/images/hero/client-01.png"
                alt=""
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative h-1/2 w-full bg-[#0D0D0D]">
              <Image
                fill
                src="/images/hero/client-02.png"
                alt=""
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-4">
            <div className="relative h-1/2 w-full bg-[#0D0D0D]">
              <Image
                fill
                src="/images/hero/client-03.png"
                alt=""
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative h-1/2 w-full bg-[#0D0D0D]">
              <Image
                fill
                src="/images/hero/client-04.png"
                alt=""
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col gap-4">
            <div className="relative h-1/2 w-full bg-[#0D0D0D]">
              <Image
                fill
                src="/images/hero/client-05.png"
                alt=""
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative h-1/2 w-full bg-[#0D0D0D]">
              <Image
                fill
                src="/images/hero/client-06.png"
                alt=""
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Column 4 */}
          <div className="flex flex-col gap-4">
            <div className="relative h-1/2 w-full bg-[#0D0D0D]">
              <Image
                fill
                src="/images/hero/client-07.png"
                alt=""
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative h-1/2 w-full bg-[#0D0D0D]">
              <Image
                fill
                src="/images/hero/client-08.png"
                alt=""
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
