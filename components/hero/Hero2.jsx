"use client";

import { useRef } from "react";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";

const HEADLINE_LINES = [
  "A solution",
  "that goes above",
  "touch and",
  "imagination..",
];

const Hero2 = () => {
  const containerRef = useRef(null);
  const lineRefs = useRef([]);
  const paraRef = useRef(null);
  const buttonGroupRef = useRef(null);

  useGSAP(() => {
    gsap.set(lineRefs.current, { yPercent: -120 });
    gsap.set([paraRef.current, buttonGroupRef.current], {
      opacity: 0,
      y: 30,
    });

    const tl = gsap.timeline({
      paused: true,
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });

    tl.to(lineRefs.current, {
      yPercent: 0,
      duration: 1.6,
      ease: "power4.out",
      stagger: 0.25,
    })
      .to(
        paraRef.current,
        { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
        "-=0.8",
      )
      .to(
        buttonGroupRef.current,
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
        "-=0.7",
      );

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className="relative h-screen w-full bg-white">
      <div className="absolute text-black text-7xl font-bold top-40 left-20 font-[My-font1]">
        {HEADLINE_LINES.map((line, i) => (
          <div key={line} className="overflow-hidden leading-[1.1]">
            <div ref={(el) => (lineRefs.current[i] = el)}>{line}</div>
          </div>
        ))}
      </div>

      <div className="absolute text-black text-sm w-[20vw] right-[50vh] bottom-[5vh] font-[My-font2]">
        <p ref={paraRef}>
          We are multi award winning global creative production studio that
          blends multidisciplinary talents and fields of expertise under a roof
        </p>

        <div ref={buttonGroupRef} className="flex gap-2 mt-3">
          <button className="bg-black text-white px-3 py-1 text-xs rounded-md border w-auto h-auto">
            Readmore
          </button>
          <button className="bg-black text-white px-3 py-1 text-xs rounded-md border w-auto h-auto">
            →
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero2;
