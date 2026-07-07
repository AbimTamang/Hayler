"use client";
import React, { useRef } from "react";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";

export default function Portfolio() {
  const containerRef = useRef();
  const headingRef = useRef();
  const helloRef = useRef();
  const paraRef = useRef();
  const dividerRef = useRef();
  const footerRef = useRef();

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      tl.from(headingRef.current, {
        opacity: 0,
        y: 60,
        ease: "power2.in",
        duration: 1,
      })
        .from(
          helloRef.current,
          {
            opacity: 0,
            y: 40,
            ease: "power2.in",
            duration: 0.8,
          },
          "-=0.5",
        )
        .from(
          paraRef.current,
          {
            opacity: 0,
            y: 40,
            ease: "power2.in",
            duration: 0.8,
          },
          "-=0.6",
        )
        .from(
          dividerRef.current,
          {
            scaleX: 0,
            transformOrigin: "left center",
            ease: "power2.in",
            duration: 0.8,
          },
          "-=0.4",
        )
        .from(
          footerRef.current,
          {
            opacity: 0,
            y: 20,
            ease: "power2.in",
            duration: 0.6,
          },
          "-=0.4",
        );
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      className="relative h-[100vh] w-full bg-black text-white"
    >
      <div className="relative font-[My-font1] text-[110px] top-[26vh] px-10 leading-none">
        <h1 ref={headingRef}>
          Let's <br />
          Connect
        </h1>
      </div>

      <div className="absolute top-[80vh] left-0 w-full px-10 font-[My-font1] text-5xl">
        <p ref={helloRef}>Hello</p>
      </div>

      <div className="absolute right-[10vh] top-[60vh] max-w-[440px] font-[My-font2] text-xl">
        <p ref={paraRef}>
          Bold ideas come to life through collaboration with teams who dare to
          go big. Trusted worldwide to create moments that stay with people.
        </p>
      </div>

      {/* Divider lines */}
      <div
        ref={dividerRef}
        className="absolute top-[88vh] left-0 w-full px-10 flex gap-6"
      >
        <div className="flex-1 h-px bg-neutral-300" />
        <div className="flex-1 h-px bg-neutral-300" />
        <div className="flex-1 h-px bg-neutral-300" />
      </div>

      <div
        ref={footerRef}
        className="absolute bottom-0 left-0 w-full flex justify-between p-8 font-[My-font2]"
      >
        <p>Scroll to Explore</p>
        <p>@hellowearehayler.com</p>
        <p>Contact Us</p>
      </div>
    </div>
  );
}
