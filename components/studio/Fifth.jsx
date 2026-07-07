"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Fifth() {
  const containerRef = useRef(null);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const line3Ref = useRef(null);

  useEffect(() => {
    const lines = [line1Ref.current, line2Ref.current, line3Ref.current];

    gsap.set(lines, { yPercent: 110, opacity: 0 });

    gsap.to(lines, {
      yPercent: 0,
      opacity: 1,
      ease: "power2.in",
      duration: 1,
      stagger: 0.15,
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 75%",
      },
    });
  }, []);

  return (
    <div
      ref={containerRef}
      className="flex flex-col justify-center items-center h-screen w-full mt-32 p-[4.5rem] text-center"
    >
      <div className="overflow-hidden">
        <h1 ref={line1Ref} className="text-6xl font-bold font-[My-font1]">
          We are committed to delivering
        </h1>
      </div>
      <div className="overflow-hidden">
        <h1 ref={line2Ref} className="text-6xl font-bold font-[My-font1]">
          exceptional design solutions that
        </h1>
      </div>
      <div className="overflow-hidden">
        <h1 ref={line3Ref} className="text-6xl font-bold font-[My-font1]">
          highlight your style.
        </h1>
      </div>
    </div>
  );
}
