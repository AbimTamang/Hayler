"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import CursorRevealCard from "@/components/projectcard/CursorRevealCard";

const projects = [
  {
    title: "Neo Action",
    category: "Branding",
    type: "image",
    src: "/images/hero/Camera.jpeg",
  },
  {
    title: "Thorned",
    category: "Video",
    type: "video",
    src: "/video/02hero.mp4",
  },
  {
    title: "Pure Motion",
    category: "Branding",
    type: "image",
    src: "/images/hero/watch.jpeg",
  },
  {
    title: "Arctic Flame",
    category: "Branding",
    type: "image",
    src: "/images/hero/04hero.jpg",
  },
  {
    title: "Yolk",
    category: "Branding",
    type: "image",
    src: "/images/hero/05hero.jpg",
  },
  {
    title: "Mono Block",
    category: "Branding",
    type: "image",
    src: "/images/hero/06hero.jpg",
  },
  {
    title: "Kinetic",
    category: "Branding",
    type: "image",
    src: "/images/hero/07hero.jpg",
  },
  {
    title: "Expedition",
    category: "Video",
    type: "image",
    src: "/images/hero/08hero.jpg",
  },
];
const loopedProjects = [...projects, ...projects, ...projects];

const CARD_WIDTH = 340;
const GAP = 24;
const STEP = CARD_WIDTH + GAP;

export default function CaseStudies() {
  const trackRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const scrollStartX = useRef(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollLeft = STEP * projects.length;
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const oneSetWidth = STEP * projects.length;

    function handleScroll() {
      if (!track) return;
      if (track.scrollLeft < oneSetWidth * 0.5) {
        track.scrollLeft += oneSetWidth;
      } else if (track.scrollLeft > oneSetWidth * 1.5) {
        track.scrollLeft -= oneSetWidth;
      }
    }

    track.addEventListener("scroll", handleScroll);
    return () => track.removeEventListener("scroll", handleScroll);
  }, []);

  function goLeft() {
    trackRef.current?.scrollBy({ left: -STEP, behavior: "smooth" });
  }
  function goRight() {
    trackRef.current?.scrollBy({ left: STEP, behavior: "smooth" });
  }
  function handleMouseDown(e) {
    setIsDragging(true);
    dragStartX.current = e.pageX;
    scrollStartX.current = trackRef.current?.scrollLeft ?? 0;
  }
  function handleMouseMove(e) {
    if (!isDragging || !trackRef.current) return;
    const distanceMoved = e.pageX - dragStartX.current;
    trackRef.current.scrollLeft = scrollStartX.current - distanceMoved;
  }
  function handleMouseUp() {
    setIsDragging(false);
  }

  return (
    <section className="w-full bg-black text-white py-16 px-8">
      <h2 className="text-sm text-neutral-500 mb-6">Case Studies</h2>

      <div
        ref={trackRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        className="flex gap-6 overflow-x-auto pb-4 cursor-grab [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {loopedProjects.map((project, i) => (
          <Link
            key={i}
            href="#"
            draggable={false}
            className="shrink-0 w-[340px]"
          >
            <CursorRevealCard
              media={{
                type: project.type,
                src: project.src,
                alt: project.title,
              }}
              title={project.title}
              category={project.category}
            />
          </Link>
        ))}
      </div>

      <div className="mt-10 border-t border-white/10 pt-6">
        <div className="flex items-center justify-between text-sm text-neutral-400">
          <span>Drag to Explore</span>
          <div className="flex items-center gap-4">
            <button
              onClick={goLeft}
              aria-label="Previous"
              className="transition-colors hover:text-white"
            >
              ←
            </button>
            <span className="text-white">Navigate</span>
            <button
              onClick={goRight}
              aria-label="Next"
              className="transition-colors hover:text-white"
            >
              →
            </button>
          </div>
          <Link href="#" className="transition-colors hover:text-white">
            Case Studies
          </Link>
        </div>
      </div>
    </section>
  );
}
