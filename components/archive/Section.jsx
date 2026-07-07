"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useHoverPreview } from "./useHoverPreview";

const projects = [
  {
    title: "Neo Action Pro",
    category: "Branding",
    year: "2026",
    img: "/images/hero/Camera.jpeg",
  },
  {
    title: "Thorned",
    category: "Video",
    year: "2026",
    img: "/video/02hero.mp4",
  },
  {
    title: "Pure Motion",
    category: "Photography",
    year: "2026",
    img: "/images/hero/Watch.jpeg",
  },
  {
    title: "Arctic Flame",
    category: "Photography",
    year: "2026",
    img: "/images/hero/04hero.jpg",
  },
  {
    title: "Yolk",
    category: "Branding",
    year: "2026",
    img: "/images/hero/05hero.jpg",
  },
  {
    title: "Mono Block",
    category: "Web Design",
    year: "2026",
    img: "/images/hero/06hero.jpg",
  },
  {
    title: "Kinetic",
    category: "Photography",
    year: "2026",
    img: "/images/hero/07hero.jpg",
  },
  {
    title: "Expedition",
    category: "Video",
    year: "2025",
    img: "/images/hero/08hero.jpg",
  },
];

const ITEM_HEIGHT = 100;
const FADE_DISTANCE = 2.5;
const LENGTH = projects.length;
const LOOPS = 50;
const SCROLL_PER_STEP = 400;

const mod = (n, m) => ((n % m) + m) % m;

const wrappedOffset = (i, position) => {
  let raw = mod(i - position, LENGTH);
  if (raw > LENGTH / 2) raw -= LENGTH;
  return raw;
};

function ChevronUpIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="18 15 12 9 6 15" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

export default function ArchiveList() {
  const [activeIndex, setActiveIndex] = useState(0);

  const sectionRef = useRef(null);
  const rowRefs = useRef({});
  const lastIndexRef = useRef(0);
  const stRef = useRef(null);

  const { isHovering, hoveredIsVideo, textRefs, imageRef, videoRef } =
    useHoverPreview({ items: projects, activeIndex, scopeRef: sectionRef });

  const current = projects[activeIndex];

  const applyPositions = (rawPosition) => {
    projects.forEach((_, i) => {
      const node = rowRefs.current[i];
      if (!node) return;

      const offset = wrappedOffset(i, rawPosition);
      const dist = Math.abs(offset);
      const opacity = dist >= FADE_DISTANCE ? 0 : 1 - dist / FADE_DISTANCE;

      gsap.set(node, {
        top: `calc(50% + ${offset * ITEM_HEIGHT - ITEM_HEIGHT / 2}px)`,
        opacity,
        zIndex: dist < 0.5 ? 40 : 10,
      });
    });
  };

  useGSAP(
    () => {
      applyPositions(0);

      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: `+=${LENGTH * SCROLL_PER_STEP * LOOPS}`,
        pin: true,
        scrub: 1,
        onUpdate: (self) => {
          const raw = self.progress * LENGTH * LOOPS;
          applyPositions(raw);

          const idx = mod(Math.round(raw), LENGTH);
          if (idx !== lastIndexRef.current) {
            lastIndexRef.current = idx;
            setActiveIndex(idx);
          }
        },
      });

      stRef.current = st;
    },
    { scope: sectionRef },
  );

  const step = (direction) => {
    const st = stRef.current;
    if (!st) return;

    const targetScroll = window.scrollY + direction * SCROLL_PER_STEP;
    const clamped = Math.min(Math.max(targetScroll, st.start), st.end);

    const proxy = { y: window.scrollY };
    gsap.to(proxy, {
      y: clamped,
      duration: 0.6,
      ease: "power2.out",
      onUpdate: () => window.scrollTo(0, proxy.y),
    });
  };

  return (
    <div
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-white"
    >
      <div className="absolute inset-0 bottom-16">
        {projects.map((project, i) => (
          <div
            key={i}
            ref={(el) => (rowRefs.current[i] = el)}
            className="pointer-events-none absolute left-0 flex w-full items-center justify-center overflow-hidden text-8xl font-semibold font-[My-font1] "
            style={{ height: ITEM_HEIGHT }}
          >
            <span
              ref={(el) => (textRefs.current[i] = el)}
              className="pointer-events-auto inline-block w-fit cursor-pointer text-neutral-200"
            >
              {project.title}
            </span>
          </div>
        ))}

        <div
          className={`pointer-events-none absolute left-1/2 top-1/2 z-30 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-lg shadow-2xl transition-all duration-500 ease-out ${
            isHovering ? "scale-100 opacity-100" : "scale-90 opacity-0"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={imageRef}
            alt=""
            className="h-full w-full object-cover"
            style={{ display: hoveredIsVideo ? "none" : "block" }}
          />
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            className="h-full w-full object-cover"
            style={{ display: hoveredIsVideo ? "block" : "none" }}
          />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 grid h-16 grid-cols-3 items-center px-8 text-sm text-neutral-800">
        <span>Scroll or Drag</span>

        <span className="flex items-center justify-self-center gap-3">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous project"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-300 text-neutral-600 transition hover:border-neutral-800 hover:text-neutral-900"
          >
            <ChevronUpIcon />
          </button>
          <span>Navigate</span>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next project"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-300 text-neutral-600 transition hover:border-neutral-800 hover:text-neutral-900"
          >
            <ChevronDownIcon />
          </button>
        </span>

        <span className="justify-self-end">
          {current.category}, {current.year}
        </span>
      </div>
    </div>
  );
}
