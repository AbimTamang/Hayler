"use client";

import React, { useRef, useState } from "react";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";

export default function SkillsList() {
  const skills = [
    "Ajax Page Load",
    "Visual Editor",
    "GSAP Powered",
    "Theme Options Panel",
    "Gutenberg Blocks",
    "Dual Logo",
    "Custom Page Color",
    "Custom Fonts",
    "Live Demo Import",
    "Multiple Portfolio Grids",
    "Child Theme Ready",
    "SEO Optimized",
    "Fully Responsive",
    "Detailed Documentation",
    "Video Tutorials",
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  // Refs = ways to grab the actual HTML elements so GSAP can move/measure them
  const sectionRef = useRef(null); // the whole section (this gets pinned)
  const windowRef = useRef(null); // the small visible box (everything else is hidden)
  const listRef = useRef(null); // the tall list that slides up inside the box

  useGSAP(
    () => {
      const windowEl = windowRef.current;
      const listEl = listRef.current;

      // How far the list needs to travel so the last item reaches the bottom
      const distanceToScroll = listEl.scrollHeight - windowEl.clientHeight;

      if (distanceToScroll <= 0) return; // nothing to scroll, stop here

      gsap.to(listEl, {
        y: -distanceToScroll, // move the list upward
        ease: "none", // no easing = moves exactly with the scroll
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top+=100", // wait until section clears the fixed nav before pinning
          end: "+=200%", // stay pinned for 2x this section's own height
          scrub: true,
          pin: true,
          onUpdate: (self) => {
            const index = Math.round(self.progress * (skills.length - 1));
            setActiveIndex(index);
          },
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <div
      ref={sectionRef}
      className="w-full min-h-screen px-30 flex items-center font-[My-font1]"
    >
      <div className="flex justify-between items-center w-full">
        {/* Left side label */}
        <p className="text-2xl text-black font-[My-font1]">
          Services, skills and expertise
        </p>

        {/* The visible window - anything outside this box is hidden.
            IMPORTANT: this must stay SMALLER than the list's total height,
            otherwise there's nothing left to scroll through (that's what
            broke it at 100vh). */}
        <div
          ref={windowRef}
          style={{
            height: "500px",
            overflow: "hidden",
            maskImage:
              "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)",
          }}
        >
          <ul ref={listRef}>
            {skills.map((skill, index) => {
              const isActive = index === activeIndex;

              return (
                <li key={skill} className="flex items-center gap-4">
                  <span
                    className={`font-[My-font1] ${
                      isActive
                        ? "text-5xl font-bold text-black"
                        : "text-5xl font-bold text-neutral-300"
                    }`}
                  >
                    {skill}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
