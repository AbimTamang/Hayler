"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";

const STRIP_COUNT = 4;

function SplitImage({ src, alt, stripRefs }) {
  return (
    <div className="flex w-full h-full">
      {Array.from({ length: STRIP_COUNT }).map((_, i) => (
        <div key={i} className="relative flex-1 h-full overflow-hidden">
          <div
            ref={(el) => (stripRefs.current[i] = el)}
            className="absolute h-full"
            style={{
              width: `${STRIP_COUNT * 100}%`,
              left: `-${i * 100}%`,
            }}
          >
            <Image src={src} alt={alt} fill className="object-cover" />
          </div>
        </div>
      ))}
    </div>
  );
}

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

const SecondImage = () => {
  const sectionRef = useRef(null);
  const image1Strips = useRef([]);
  const image2Strips = useRef([]);
  const starRef = useRef(null);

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
      const strips = [...image1Strips.current, ...image2Strips.current];

      gsap.set(strips, { yPercent: 100 });

      gsap.to(strips, {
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

  // scale each strip's own image individually — layout never moves, no seam growth
  const zoomIn = contextSafe((stripsRef) => {
    gsap.to(stripsRef.current, {
      scale: 1.08,
      duration: 0.6,
      ease: "power3.out",
    });
  });

  const zoomOut = contextSafe((stripsRef) => {
    gsap.to(stripsRef.current, {
      scale: 1,
      duration: 0.6,
      ease: "power3.out",
    });
  });

  const handleEnter1 = () => {
    zoomIn(image1Strips);
    flipIn(num1FrontRef.current, num1BackRef.current);
    flipIn(label1aFrontRef.current, label1aBackRef.current);
    flipIn(label1bFrontRef.current, label1bBackRef.current);
  };

  const handleLeave1 = () => {
    zoomOut(image1Strips);
    flipOut(num1FrontRef.current, num1BackRef.current);
    flipOut(label1aFrontRef.current, label1aBackRef.current);
    flipOut(label1bFrontRef.current, label1bBackRef.current);
  };

  const handleEnter2 = () => {
    zoomIn(image2Strips);
    flipIn(num2FrontRef.current, num2BackRef.current);
    flipIn(label2aFrontRef.current, label2aBackRef.current);
    flipIn(label2bFrontRef.current, label2bBackRef.current);
  };

  const handleLeave2 = () => {
    zoomOut(image2Strips);
    flipOut(num2FrontRef.current, num2BackRef.current);
    flipOut(label2aFrontRef.current, label2aBackRef.current);
    flipOut(label2bFrontRef.current, label2bBackRef.current);
  };

  return (
    <div
      ref={sectionRef}
      className="flex flex-col items-center h-[100vh] w-full font-[My-font2]"
    >
      <div className="w-[40vw] flex justify-between items-start gap-8">
        <div className="w-1/2">
          <p className="text-right mb-4">
            <FlipText
              frontRef={num1FrontRef}
              backRef={num1BackRef}
              front="03"
              back="2026"
            />
          </p>

          <div
            className="relative h-[40vh] w-full overflow-hidden"
            onMouseEnter={handleEnter1}
            onMouseLeave={handleLeave1}
          >
            <SplitImage
              src="/images/hero/06hero.jpg"
              alt="Mono Block"
              stripRefs={image1Strips}
            />
          </div>

          <div className="flex justify-between mt-4">
            <FlipText
              frontRef={label1aFrontRef}
              backRef={label1aBackRef}
              front="Mono Block"
              back="→MonoBlack"
            />
            <FlipText
              frontRef={label1bFrontRef}
              backRef={label1bBackRef}
              front="Web Design"
              back="Case Study"
            />
          </div>
        </div>

        <div className="w-1/2">
          <p className="text-right mb-4">
            <FlipText
              frontRef={num2FrontRef}
              backRef={num2BackRef}
              front="04"
              back="2026"
            />
          </p>

          <div
            className="relative h-[40vh] w-full overflow-hidden"
            onMouseEnter={handleEnter2}
            onMouseLeave={handleLeave2}
          >
            <SplitImage
              src="/images/hero/07hero.jpg"
              alt="Kinetic"
              stripRefs={image2Strips}
            />
          </div>

          <div className="flex justify-between mt-4">
            <FlipText
              frontRef={label2aFrontRef}
              backRef={label2aBackRef}
              front="Kinetic"
              back="→Kinetic"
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

      <div className="relative w-[40vw] h-[30vh] bottom-[10vh] flex items-end justify-center">
        <Image
          ref={starRef}
          src="/images/hero/star.png"
          alt=""
          width={60}
          height={60}
        />
      </div>
      <div className="font-bold">
        <span className="font-bold text-3xl">See all projects </span>
        <sup className="text-2xl">(08)</sup>
      </div>
    </div>
  );
};

export default SecondImage;
