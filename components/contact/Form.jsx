"use client";
import React, { useRef } from "react";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";

export default function BlockSection() {
  const containerRef = useRef();
  const leftRef = useRef();
  const centerRef = useRef();
  const rightRef = useRef();

  useGSAP(
    () => {
      const lines = gsap.utils.toArray(".mask-line");

      gsap.set(lines, { yPercent: 110, opacity: 0 });

      gsap.to(lines, {
        yPercent: 0,
        opacity: 1,
        ease: "power2.in",
        duration: 1,
        stagger: 0.15,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      });

      // ---- parallax blocks ----
      gsap.to(leftRef.current, {
        yPercent: -12,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(centerRef.current, {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(rightRef.current, {
        yPercent: -22,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      className="relative h-[200vh] w-full overflow-hidden"
    >
      {/* left block */}
      <div
        ref={leftRef}
        className="absolute -top-[10vh] left-0 bg-black w-[25vw] h-[220vh]"
      ></div>

      {/* center block */}
      <div
        ref={centerRef}
        className="absolute -top-[10vh] bg-black h-[170vh] w-[30vw] left-[25vw]"
      ></div>

      {/* right block */}
      <div
        ref={rightRef}
        className="absolute -top-[15vh] right-0 bg-black w-[50vw] h-[280vh]"
      ></div>

      {/* ---- overlay content ---- */}
      <div className="relative z-10 h-full w-full top-[10vh]">
        {/* heading */}
        <div className="absolute top-[6vh] left-[3vw] max-w-3xl">
          <h1 className="text-white font-semibold text-6xl md:text-7xl leading-[1.05]">
            <span className="block overflow-hidden">
              <span className="mask-line block">Each project</span>
            </span>
            <span className="block overflow-hidden">
              <span className="mask-line block">starts with curiosity</span>
            </span>
            <span className="block overflow-hidden">
              <span className="mask-line block">and solutions...</span>
            </span>
          </h1>
        </div>

        {/* contact form */}
        <form className="absolute top-[55vh] right-[5vw] w-[45vw] max-w-2xl flex flex-col gap-10">
          <div className="grid grid-cols-2 gap-10">
            <div className="overflow-hidden">
              <div className="mask-line">
                <label className="text-white text-sm">What's your name</label>
                <input
                  type="text"
                  className="w-full bg-transparent border-b border-white/30 text-white py-2 mt-2 focus:outline-none focus:border-white"
                />
              </div>
            </div>
            <div className="overflow-hidden">
              <div className="mask-line">
                <label className="text-white text-sm">Your email</label>
                <input
                  type="email"
                  className="w-full bg-transparent border-b border-white/30 text-white py-2 mt-2 focus:outline-none focus:border-white"
                />
              </div>
            </div>
          </div>

          <div className="overflow-hidden">
            <div className="mask-line">
              <label className="text-white text-sm">
                Tell us about your project
              </label>
              <input
                type="text"
                className="w-full bg-transparent border-b border-white/30 text-white py-2 mt-2 focus:outline-none focus:border-white"
              />
            </div>
          </div>

          <div className="overflow-hidden">
            <div className="mask-line flex items-center gap-3">
              <div className="bg-white text-black w-9 h-9 flex items-center justify-center font-semibold rounded-sm">
                1
              </div>
              <span className="text-white">+</span>
              <div className="bg-white text-black w-9 h-9 flex items-center justify-center font-semibold rounded-sm">
                3
              </div>
              <span className="text-white">=</span>
              <input
                type="text"
                className="bg-white text-black w-9 h-9 text-center rounded-sm focus:outline-none"
              />
              <span className="text-white text-sm ml-2">
                * Captcha Validation
              </span>
            </div>
          </div>

          <div className="overflow-hidden">
            <button
              type="submit"
              className="mask-line self-start border border-white text-white px-8 py-3 text-sm font-medium hover:bg-white hover:text-black transition-colors"
            >
              Send Mail
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
