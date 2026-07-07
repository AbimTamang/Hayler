"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export default function Second() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const rows = sectionRef.current.querySelectorAll(".word-row");

      rows.forEach((row, i) => {
        const direction = i % 2 === 0 ? 1 : -1;

        gsap.fromTo(
          row,
          { xPercent: direction * 60 },
          {
            xPercent: 0,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "top 20%",
              scrub: 1,
            },
          },
        );
      });
    },
    { scope: sectionRef },
  );

  return (
    <div ref={sectionRef} className="relative w-full h-screen overflow-hidden">
      <div className="flex flex-col gap-2 pt-20 font-[My-font1] text-6xl">
        {/* Row 1 */}
        <div className="word-row flex justify-between w-full pl-0 pr-10">
          <div className="word">A</div>
          <div className="word">world</div>
          <div className="word">wide</div>
          <div className="word">team</div>
        </div>

        {/* Row 2 */}
        <div className="word-row flex justify-between w-full pl-16 pr-10">
          <div className="word">of</div>
          <div className="word">experienced</div>
          <div className="word">and</div>
        </div>

        {/* Row 3 */}
        <div className="word-row flex justify-between w-full pl-32 pr-10">
          <div className="word">skilled</div>
          <div className="word">professionals</div>
          <div className="word">at</div>
        </div>

        {/* Row 4 */}
        <div className="word-row flex justify-between w-full pl-48 pr-10">
          <div className="word">your</div>
          <div className="word">personal</div>
          <div className="word">service</div>
        </div>
      </div>
    </div>
  );
}
