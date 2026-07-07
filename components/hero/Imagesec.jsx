"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";

const NUM_STRIPS = 4;

const SplitImage = ({ src, alt, refsArray }) => (
  <div className="flex w-full h-full">
    {Array.from({ length: NUM_STRIPS }).map((_, i) => (
      <div key={i} className="relative flex-1 h-full overflow-hidden">
        <div
          ref={(el) => (refsArray.current[i] = el)}
          className="absolute h-full"
          style={{ width: `${NUM_STRIPS * 100}%`, left: `-${i * 100}%` }}
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </div>
    ))}
  </div>
);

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

const Imagesec = () => {
  const sectionRef = useRef(null);

  const strips1 = useRef([]);
  const strips2 = useRef([]);

  // number flip refs
  const num1FrontRef = useRef(null);
  const num1BackRef = useRef(null);
  const num2FrontRef = useRef(null);
  const num2BackRef = useRef(null);

  // label flip refs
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
      // intro reveal for image strips
      const allStrips = [...strips1.current, ...strips2.current];
      gsap.set(allStrips, { yPercent: 100 });

      gsap.to(allStrips, {
        yPercent: 0,
        duration: 1.2,
        ease: "power4.out",
        stagger: 0.08,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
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

  // scale each strip's own image individually — layout never moves, no seam growth
  const zoomIn = contextSafe((elements) => {
    gsap.to(elements, { scale: 1.05, duration: 0.6, ease: "power3.out" });
  });

  const zoomOut = contextSafe((elements) => {
    gsap.to(elements, { scale: 1, duration: 0.6, ease: "power3.out" });
  });

  const handleEnter1 = () => {
    zoomIn(strips1.current);
    flipIn(num1FrontRef.current, num1BackRef.current);
    flipIn(label1aFrontRef.current, label1aBackRef.current);
    flipIn(label1bFrontRef.current, label1bBackRef.current);
  };

  const handleLeave1 = () => {
    zoomOut(strips1.current);
    flipOut(num1FrontRef.current, num1BackRef.current);
    flipOut(label1aFrontRef.current, label1aBackRef.current);
    flipOut(label1bFrontRef.current, label1bBackRef.current);
  };

  const handleEnter2 = () => {
    zoomIn(strips2.current);
    flipIn(num2FrontRef.current, num2BackRef.current);
    flipIn(label2aFrontRef.current, label2aBackRef.current);
    flipIn(label2bFrontRef.current, label2bBackRef.current);
  };

  const handleLeave2 = () => {
    zoomOut(strips2.current);
    flipOut(num2FrontRef.current, num2BackRef.current);
    flipOut(label2aFrontRef.current, label2aBackRef.current);
    flipOut(label2bFrontRef.current, label2bBackRef.current);
  };

  return (
    <section
      ref={sectionRef}
      className="flex w-full min-h-screen bg-white text-black p-4 md:p-8 gap-8"
    >
      {/* Image 1 */}
      <div className="w-1/2 flex flex-col justify-between">
        <h1 className="flex justify-end">
          <FlipText
            frontRef={num1FrontRef}
            backRef={num1BackRef}
            front="01"
            back="2026"
          />
        </h1>

        <div
          className="relative w-full h-[90vh] overflow-hidden"
          onMouseEnter={handleEnter1}
          onMouseLeave={handleLeave1}
        >
          <SplitImage
            src="/images/hero/04hero.jpg"
            alt="1st image"
            refsArray={strips1}
          />
        </div>

        <div className="flex justify-between">
          <FlipText
            frontRef={label1aFrontRef}
            backRef={label1aBackRef}
            front="Artic Frame"
            back="→ArticFrame"
          />
          <FlipText
            frontRef={label1bFrontRef}
            backRef={label1bBackRef}
            front="Photography"
            back="Case Study"
          />
        </div>
      </div>

      {/* Image 2 */}
      <div className="relative flex-1 flex flex-col justify-end pb-10 top-[6vh]">
        <span className="flex justify-end mb-4 text-base">
          <FlipText
            frontRef={num2FrontRef}
            backRef={num2BackRef}
            front="02"
            back="2026"
          />
        </span>

        <div
          className="relative w-[30vw] h-[60vh] ml-auto overflow-hidden"
          onMouseEnter={handleEnter2}
          onMouseLeave={handleLeave2}
        >
          <SplitImage
            src="/images/hero/05hero.jpg"
            alt="shoes"
            refsArray={strips2}
          />
        </div>

        <div className="flex justify-between text-base mt-4 w-[30vw] ml-auto">
          <FlipText
            frontRef={label2aFrontRef}
            backRef={label2aBackRef}
            front="Yolk"
            back="→Yolk"
          />
          <FlipText
            frontRef={label2bFrontRef}
            backRef={label2bBackRef}
            front="Branding"
            back="Case Study"
          />
        </div>
      </div>
    </section>
  );
};

export default Imagesec;
