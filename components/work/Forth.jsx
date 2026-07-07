"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";

function StripReveal({ children, stripCount, className = "", mediaRef }) {
  const wrapRef = useRef(null);
  const stripRefs = useRef([]);

  useGSAP(
    () => {
      gsap.to(stripRefs.current, {
        scaleY: 0,
        duration: 0.8,
        stagger: 0.1,
        scrollTrigger: {
          trigger: wrapRef.current,
          start: "top 90%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: wrapRef },
  );

  return (
    <div ref={wrapRef} className={`relative overflow-hidden ${className}`}>
      <div ref={mediaRef} className="w-full h-full">
        {children}
      </div>

      {Array.from({ length: stripCount }).map((_, i) => (
        <div
          key={i}
          ref={(el) => (stripRefs.current[i] = el)}
          className="absolute top-0 h-full bg-white origin-top"
          style={{
            width: `${100 / stripCount}%`,
            left: `${(100 / stripCount) * i}%`,
          }}
        />
      ))}
    </div>
  );
}

// Flip text: two stacked layers, flips like a card on the X axis
const FlipText = ({ frontRef, backRef, front, back, className = "" }) => (
  <span className={`relative inline-block [perspective:400px] ${className}`}>
    <span ref={frontRef} className="block [backface-visibility:hidden]">
      {front}
    </span>
    <span
      ref={backRef}
      className="absolute inset-0 [backface-visibility:hidden]"
      style={{ transform: "rotateX(180deg)" }}
    >
      {back}
    </span>
  </span>
);

export default function Forth() {
  const sectionRef = useRef(null);
  const starRef = useRef(null);

  const media1Ref = useRef(null);
  const media2Ref = useRef(null);

  const num1FrontRef = useRef(null);
  const num1BackRef = useRef(null);
  const num2FrontRef = useRef(null);
  const num2BackRef = useRef(null);

  const label1aFrontRef = useRef(null);
  const label1aBackRef = useRef(null);
  const label1bFrontRef = useRef(null);
  const label1bBackRef = useRef(null);

  const label2aFrontRef = useRef(null);
  const label2aBackRef = useRef(null);
  const label2bFrontRef = useRef(null);
  const label2bBackRef = useRef(null);

  const { contextSafe } = useGSAP(
    () => {
      // spin the star forever
      gsap.to(starRef.current, {
        rotation: 360,
        duration: 6,
        ease: "linear",
        repeat: -1,
      });
    },
    { scope: sectionRef },
  );

  const flipIn = contextSafe((frontEl, backEl) => {
    gsap.to(frontEl, { rotateX: -180, duration: 0.6, ease: "power3.inOut" });
    gsap.to(backEl, { rotateX: 0, duration: 0.6, ease: "power3.inOut" });
  });

  const flipOut = contextSafe((frontEl, backEl) => {
    gsap.to(frontEl, { rotateX: 0, duration: 0.6, ease: "power3.inOut" });
    gsap.to(backEl, { rotateX: 180, duration: 0.6, ease: "power3.inOut" });
  });

  const zoomIn = contextSafe((el) => {
    gsap.to(el, { scale: 1.05, duration: 0.6, ease: "power3.out" });
  });

  const zoomOut = contextSafe((el) => {
    gsap.to(el, { scale: 1, duration: 0.6, ease: "power3.out" });
  });

  const handleEnter1 = () => {
    zoomIn(media1Ref.current);
    flipIn(num1FrontRef.current, num1BackRef.current);
    flipIn(label1aFrontRef.current, label1aBackRef.current);
    flipIn(label1bFrontRef.current, label1bBackRef.current);
  };

  const handleLeave1 = () => {
    zoomOut(media1Ref.current);
    flipOut(num1FrontRef.current, num1BackRef.current);
    flipOut(label1aFrontRef.current, label1aBackRef.current);
    flipOut(label1bFrontRef.current, label1bBackRef.current);
  };

  const handleEnter2 = () => {
    zoomIn(media2Ref.current);
    flipIn(num2FrontRef.current, num2BackRef.current);
    flipIn(label2aFrontRef.current, label2aBackRef.current);
    flipIn(label2bFrontRef.current, label2bBackRef.current);
  };

  const handleLeave2 = () => {
    zoomOut(media2Ref.current);
    flipOut(num2FrontRef.current, num2BackRef.current);
    flipOut(label2aFrontRef.current, label2aBackRef.current);
    flipOut(label2bFrontRef.current, label2bBackRef.current);
  };

  return (
    <div ref={sectionRef} className="flex flex-col items-center mt-20">
      <div className="flex justify-center gap-8">
        {/* Image 03 */}
        <div className="flex flex-col">
          <span className="text-right text-sm mb-2">
            <FlipText
              frontRef={num1FrontRef}
              backRef={num1BackRef}
              front="03"
              back="2026"
            />
          </span>

          <div onMouseEnter={handleEnter1} onMouseLeave={handleLeave1}>
            <StripReveal
              stripCount={4}
              className="w-[20vw] h-[40vh]"
              mediaRef={media1Ref}
            >
              <Image
                fill
                src="/images/hero/07hero.jpg"
                alt="06hero"
                className="object-cover"
                sizes="20vw"
              />
            </StripReveal>
          </div>

          <div className="flex justify-between mt-2 text-sm">
            <FlipText
              frontRef={label1aFrontRef}
              backRef={label1aBackRef}
              front="Pure Motion"
              back="Case Study"
            />
            <FlipText
              frontRef={label1bFrontRef}
              backRef={label1bBackRef}
              front="Photography"
              back="Case Study"
            />
          </div>
        </div>

        {/* Image 04 */}
        <div className="flex flex-col">
          <span className="text-right text-sm mb-2">
            <FlipText
              frontRef={num2FrontRef}
              backRef={num2BackRef}
              front="04"
              back="2026"
            />
          </span>

          <div onMouseEnter={handleEnter2} onMouseLeave={handleLeave2}>
            <StripReveal
              stripCount={4}
              className="w-[20vw] h-[40vh]"
              mediaRef={media2Ref}
            >
              <Image
                fill
                src="/images/hero/08hero.jpg"
                alt="07hero"
                className="object-cover"
                sizes="20vw"
              />
            </StripReveal>
          </div>

          <div className="flex justify-between mt-2 text-sm">
            <FlipText
              frontRef={label2aFrontRef}
              backRef={label2aBackRef}
              front="Arctic Flame"
              back="Case Study"
            />
            <FlipText
              frontRef={label2bFrontRef}
              backRef={label2bBackRef}
              front="Photography"
              back="Case Study"
            />
          </div>
        </div>
      </div>

      <div className="relative w-8 h-16 mt-16">
        <Image
          ref={starRef}
          fill
          src="/images/hero/star.png"
          alt="star icon"
          className="object-contain"
        />
      </div>
    </div>
  );
}
