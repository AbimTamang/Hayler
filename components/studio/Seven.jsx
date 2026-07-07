"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Digital() {
  const containerRef = useRef(null);
  const nextRef = useRef(null);
  const pageRef = useRef(null);

  useEffect(() => {
    gsap.set(nextRef.current, { x: 200, opacity: 0 });
    gsap.set(pageRef.current, { x: -200, opacity: 0 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 75%",
        toggleActions: "play none none reverse",
      },
    });

    tl.to([nextRef.current, pageRef.current], {
      x: 0,
      opacity: 1,
      ease: "power2.out",
      duration: 1,
    });
  }, []);

  return (
    <div ref={containerRef} className="w-full h-screen relative">
      <div className="flex w-full">
        <div className="flex-1 h-px bg-neutral-300 mx-3" />
        <div className="flex-1 h-px bg-neutral-300 mx-3" />
        <div className="flex-1 h-px bg-neutral-300 mx-3" />
      </div>

      {/* Top row */}
      <div className="flex justify-between px-11 pt-6 font-[My-font1]">
        <h1 ref={nextRef} className="text-black text-4xl">
          Next
        </h1>
        <h1 ref={pageRef} className="text-black text-4xl">
          Page
        </h1>
      </div>

      {/* Center content */}
      <div className="flex flex-col items-center justify-center h-[80%] gap-6">
        <h2 className="text-black text-9xl font-bold text-center font-[My-font1]">
          Lets Connect
        </h2>

        <p className="text-m text-black">Contact Studio</p>
      </div>
    </div>
  );
}
