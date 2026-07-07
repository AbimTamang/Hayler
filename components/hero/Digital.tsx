"use client";
import { useRef } from "react";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";

export default function Digital() {
  const secRef = useRef(null);
  const nextTextRef = useRef(null);
  const pageTextRef = useRef(null);

  useGSAP(
    () => {
      gsap.set(nextTextRef.current, { x: -30 });
      gsap.set(pageTextRef.current, { x: 30 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: secRef.current,
          start: "top 80%",
          end: "center bottom",
          scrub: 1,
        },
      });

      tl.to(nextTextRef.current, { x: "-40vw", ease: "none" }, 0);
      tl.to(pageTextRef.current, { x: "40vw", ease: "none" }, 0);
    },
    { scope: secRef },
  );

  return (
    <div ref={secRef} className="w-full h-screen relative overflow-hidden">
      <div className="flex w-full">
        <div className="flex-1 h-px bg-neutral-300 mx-3" />
        <div className="flex-1 h-px bg-neutral-300 mx-3" />
        <div className="flex-1 h-px bg-neutral-300 mx-3" />
      </div>

      {/* Top row */}
      <div className="relative flex justify-center px-11 pt-6 font-[My-font1]">
        <h1 ref={nextTextRef} className="absolute text-black text-4xl">
          Next
        </h1>
        <h1 ref={pageTextRef} className="absolute text-black text-4xl">
          Page
        </h1>
      </div>

      {/* Center content */}
      <div className="flex flex-col items-center justify-center h-[80%] gap-6">
        <h2 className="text-black text-9xl font-bold text-center font-[My-font1]">
          Digital <br />
          Experiences
        </h2>

        <p className="text-sm text-neutral-700">Explore the case studies</p>
      </div>
    </div>
  );
}
