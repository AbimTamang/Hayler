"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const PANEL_COUNT = 4;

export default function Loader() {
  const [hidden, setHidden] = useState(false);
  const countRef = useRef(null);
  const panelRefs = useRef([]);
  const counter = useRef({ value: 0 });

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.to(counter.current, {
      value: 100,
      duration: 2,
      ease: "power3.out",
      onUpdate: () => {
        countRef.current.textContent = String(
          Math.floor(counter.current.value),
        ).padStart(3, "0");
      },
    });

    tl.to(panelRefs.current, {
      yPercent: -100,
      duration: 1,
      ease: "power4.inOut",
      stagger: 0.1,
      onComplete: () => setHidden(true),
    });
  }, []);

  if (hidden) return null;

  return (
    <div className="fixed inset-0 z-[999] flex">
      {Array.from({ length: PANEL_COUNT }).map((_, i) => (
        <div
          key={i}
          ref={(el) => (panelRefs.current[i] = el)}
          className="relative flex-1 h-full bg-[#a78bfa]"
        />
      ))}

      <p className="absolute bottom-10 left-10 text-xl text-black font-[My-font2]">
        Page is Loading.
      </p>

      <div
        ref={countRef}
        className="absolute bottom-10 right-10 text-8xl font-extrabold leading-none text-black"
      >
        000
      </div>
    </div>
  );
}
