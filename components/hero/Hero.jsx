"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";

const SLIDES = [
  { type: "image", src: "/images/hero/Camera.jpeg", title: "Neo actions" },
  { type: "video", src: "/video/02hero.mp4", title: "Thorned" },
  { type: "image", src: "/images/hero/Watch.jpeg", title: "Pure Motion" },
];

const SLIDE_DURATION_MS = 5000;
const SWIPE_THRESHOLD = 100;

// one extra slide at the end, cloned from the first — lets the track slide
// past the last real slide before silently snapping back to index 0
const SLIDES_WITH_CLONE = [...SLIDES, SLIDES[0]];

export default function Hero() {
  const [slide, setSlide] = useState(0); // can briefly equal SLIDES.length (the clone)
  const activeSlide = slide % SLIDES.length;

  const trackRef = useRef(null);
  const titleRef = useRef(null);
  const dragFillRef = useRef(null);
  const dragStartX = useRef(null);

  const next = () => setSlide((s) => s + 1);
  const prev = () => setSlide((s) => (s === 0 ? SLIDES.length - 1 : s - 1));

  // slide the track, then snap invisibly back to 0 if we landed on the clone
  useGSAP(() => {
    gsap.to(trackRef.current, {
      xPercent: -slide * 100,
      duration: 1,
      ease: "power3.out",
    });

    if (slide === SLIDES.length) {
      gsap.delayedCall(1, () => {
        gsap.set(trackRef.current, { xPercent: 0 });
        setSlide(0);
      });
    }
  }, [slide]);

  // title enter animation + progress bar width, both keyed off the slide
  useGSAP(() => {
    gsap.from(titleRef.current, {
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    });
    gsap.to(dragFillRef.current, {
      width: `${((activeSlide + 1) / SLIDES.length) * 100}%`,
      duration: 0.8,
      ease: "power3.out",
    });
  }, [slide]);

  // auto-advance
  useEffect(() => {
    const timer = setTimeout(next, SLIDE_DURATION_MS);
    return () => clearTimeout(timer);
  }, [slide]);

  // ---- drag / swipe (mouse + touch share the same logic) ----
  const getX = (e) => (e.touches ? e.touches[0].clientX : e.clientX);

  const onDragStart = (e) => {
    dragStartX.current = getX(e);
  };

  const onDragMove = (e) => {
    if (dragStartX.current === null) return;
    const deltaPercent =
      ((getX(e) - dragStartX.current) / window.innerWidth) * 100;
    gsap.set(trackRef.current, { xPercent: -slide * 100 + deltaPercent });
  };

  const onDragEnd = (e) => {
    if (dragStartX.current === null) return;
    const delta = getX(e) - dragStartX.current;
    dragStartX.current = null;

    if (delta < -SWIPE_THRESHOLD) next();
    else if (delta > SWIPE_THRESHOLD) prev();
    else gsap.to(trackRef.current, { xPercent: -slide * 100, duration: 0.6 });
  };

  return (
    <div
      className="relative w-full h-screen bg-black overflow-hidden cursor-grab active:cursor-grabbing select-none"
      onMouseDown={onDragStart}
      onMouseMove={onDragMove}
      onMouseUp={onDragEnd}
      onMouseLeave={onDragEnd}
      onTouchStart={onDragStart}
      onTouchMove={onDragMove}
      onTouchEnd={onDragEnd}
    >
      <div ref={trackRef} className="flex h-full">
        {SLIDES_WITH_CLONE.map((s, i) =>
          s.type === "image" ? (
            <div key={i} className="relative w-full h-full flex-shrink-0">
              <Image
                fill
                priority
                src={s.src}
                alt={s.title}
                className="object-cover pointer-events-none"
              />
            </div>
          ) : (
            <div key={i} className="relative w-full h-full flex-shrink-0">
              <video
                src={s.src}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover pointer-events-none"
              />
            </div>
          ),
        )}
      </div>

      <h1
        ref={titleRef}
        key={slide}
        style={{ fontFamily: "My-font1" }}
        className={`absolute top-[40vh] left-20 text-8xl font-bold uppercase z-20 pointer-events-none ${
          SLIDES[activeSlide].title === "Pure Motion"
            ? "text-black"
            : "text-white"
        }`}
      >
        {SLIDES[activeSlide].title}
      </h1>

      <div className="absolute bottom-[15vh] left-0 right-0 px-10 z-20">
        <div className="flex justify-between mb-1">
          {SLIDES.map((_, i) => (
            <h2
              key={i}
              onClick={() => setSlide(i)}
              className={`text-4xl font-bold cursor-pointer ${
                i === activeSlide ? "text-white" : "text-white/25"
              }`}
            >
              {String(i + 1).padStart(2, "0")}.
            </h2>
          ))}
        </div>

        <div className="flex gap-2">
          {SLIDES.map((_, i) => (
            <div key={i} className="flex-1 h-[2px] bg-white/15 overflow-hidden">
              {i === activeSlide && (
                <div
                  key={slide}
                  className="h-full bg-white animate-loader-fill"
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 flex justify-between items-center px-10 py-5 text-white text-xs tracking-widest z-20 bg-gradient-to-t from-black/50 to-transparent">
        <div className="relative inline-block overflow-hidden">
          <span className="text-white/40 whitespace-nowrap">
            Drag to Explore
          </span>
          <div
            ref={dragFillRef}
            className="absolute inset-0 overflow-hidden"
            style={{ width: "0%" }}
          >
            <span className="text-white whitespace-nowrap">
              Drag to Explore
            </span>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <button onClick={prev}>←</button>
          <span>Navigate</span>
          <button onClick={next}>→</button>
        </div>
        <span>Featured Project</span>
      </div>
    </div>
  );
}
