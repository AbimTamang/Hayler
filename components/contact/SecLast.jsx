"use client";
import React, { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";

gsap.registerPlugin(ScrollTrigger);

export default function SecLast() {
  const containerRef = useRef(null);

  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const line3Ref = useRef(null);

  const item1Ref = useRef(null);
  const item2Ref = useRef(null);
  const item3Ref = useRef(null);
  const item4Ref = useRef(null);
  const linkRef = useRef(null);

  useGSAP(
    () => {
      const lines = [line1Ref.current, line2Ref.current, line3Ref.current];
      const items = [
        item1Ref.current,
        item2Ref.current,
        item3Ref.current,
        item4Ref.current,
        linkRef.current,
      ];

      gsap.set(lines, { yPercent: 110, opacity: 0 });
      gsap.set(items, { y: 24, opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      tl.to(lines, {
        yPercent: 0,
        opacity: 1,
        ease: "power2.out",
        duration: 1,
        stagger: 0.15,
      }).to(
        items,
        {
          y: 0,
          opacity: 1,
          ease: "power2.out",
          duration: 0.8,
          stagger: 0.1,
        },
        "-=0.4",
      );
    },
    { scope: containerRef },
  );

  return (
    <div ref={containerRef} className="relative h-screen w-full">
      <div className="font-[My-font1] left-0 text-7xl mt-30 px-15 font-bold">
        <h1>
          <span className="block overflow-hidden">
            <span ref={line1Ref} className="block">
              We're always
            </span>
          </span>
          <span className="block overflow-hidden">
            <span ref={line2Ref} className="block">
              Looking for creative
            </span>
          </span>
          <span className="block overflow-hidden">
            <span ref={line3Ref} className="block">
              folks to join us
            </span>
          </span>
        </h1>
      </div>

      <div className="absolute bottom-15 right-15 w-[45%] font-[My-font1]">
        <div
          ref={item1Ref}
          className="border-b border-neutral-300 flex items-center justify-between py-6"
        >
          <span className="text-2xl font-bold">Motion Artist</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-200 text-xl">
            +
          </span>
        </div>

        <div
          ref={item2Ref}
          className="border-b border-neutral-300 flex items-center justify-between py-6"
        >
          <span className="text-2xl font-bold">Web Designer</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-200 text-xl">
            +
          </span>
        </div>

        <div
          ref={item3Ref}
          className="border-b border-neutral-300 flex items-center justify-between py-6"
        >
          <span className="text-2xl font-bold">Front-End Developer</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-200 text-xl">
            +
          </span>
        </div>

        <div
          ref={item4Ref}
          className="border-b border-neutral-300 flex items-center justify-between py-6"
        >
          <span className="text-2xl font-bold">SEO Specialist</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-200 text-xl">
            +
          </span>
        </div>

        <Link
          ref={linkRef}
          href="mailto:jobs@hayler.com"
          className="mt-10 block text-3xl font-extrabold underline"
        >
          jobs@hayler.com
        </Link>
      </div>
    </div>
  );
}
