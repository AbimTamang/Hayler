"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const team = [
  {
    name: "Lukas Martin",
    number: "01",
    src: "/images/studio/team1.jpg",
    wrapperClass: "absolute top-10 left-10 w-[30vw]",
    imageClass: "relative h-[80vh] w-full",
  },
  {
    name: "Emma Müller",
    number: "02",
    src: "/images/studio/team2.jpg",
    wrapperClass: "absolute top-[41vh] left-[75vh] w-[18vw]",
    imageClass: "relative h-[45vh] w-[15vw]",
  },
  {
    name: "Olivia Smith",
    number: "03",
    src: "/images/studio/team3.jpg",
    wrapperClass: "absolute top-[90vh] w-[30vw] right-80",
    imageClass: "relative h-[90vh] w-full",
  },
  {
    name: "Mark Spencer",
    number: "04",
    src: "/images/studio/team4.jpg",
    wrapperClass: "absolute top-[90vh] right-20",
    imageClass: "relative h-[40vh] w-[15vw]",
  },
  {
    name: "charlotte Dunn",
    number: "05",
    src: "/images/studio/team5.jpg",
    wrapperClass: "absolute top-[190vh] left-0 px-10",
    imageClass: "relative h-[90vh] w-[30vw]",
  },
  {
    name: "Rick harrison",
    number: "06",
    src: "/images/studio/team6.jpg",
    wrapperClass: "absolute top-[190vh] left-[70vh] px-10",
    imageClass: "relative h-[40vh] w-[15vw]",
  },
  {
    name: "Hannah Pen",
    number: "07",
    src: "/images/studio/team7.jpg",
    wrapperClass: "absolute top-[190vh] right-0 px-10",
    imageClass: "relative h-[40vh] w-[15vw]",
  },
];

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

export default function TeamGrid() {
  const containerRef = useRef(null);

  const introLineRefs = useRef([]);
  const cardRefs = useRef([]);
  const imageRefs = useRef([]);
  const captionRefs = useRef([]);

  const nameFrontRefs = useRef([]);
  const nameBackRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const textLines = introLineRefs.current.filter(Boolean);
      const cards = cardRefs.current.filter(Boolean);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      });

      tl.from(textLines, {
        opacity: 0,
        y: 30,
        ease: "power3.out",
        duration: 0.7,
        stagger: 0.12,
      });

      cards.forEach((card, i) => {
        const image = imageRefs.current[i];
        const caption = captionRefs.current[i];

        const cardTl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });

        cardTl
          .from(image, {
            opacity: 0,
            y: 50,
            scale: 1.03,
            ease: "power3.out",
            duration: 0.9,
          })
          .from(
            caption,
            {
              opacity: 0,
              y: 15,
              ease: "power3.out",
              duration: 0.4,
            },
            "-=0.35",
          );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleEnter = (i) => {
    gsap.to(imageRefs.current[i], {
      scale: 1.05,
      duration: 0.6,
      ease: "power3.out",
    });
    gsap.to(nameFrontRefs.current[i], {
      rotateX: -180,
      duration: 0.6,
      ease: "power3.inOut",
    });
    gsap.to(nameBackRefs.current[i], {
      rotateX: 0,
      duration: 0.6,
      ease: "power3.inOut",
    });
  };

  const handleLeave = (i) => {
    gsap.to(imageRefs.current[i], {
      scale: 1,
      duration: 0.6,
      ease: "power3.out",
    });
    gsap.to(nameFrontRefs.current[i], {
      rotateX: 0,
      duration: 0.6,
      ease: "power3.inOut",
    });
    gsap.to(nameBackRefs.current[i], {
      rotateX: 180,
      duration: 0.6,
      ease: "power3.inOut",
    });
  };

  return (
    <div ref={containerRef} className="w-full h-[300vh]">
      <div className="flex justify-end ">
        <div className="flex flex-col items-start font-[My-font1] text-6xl leading-tight pt-20 pl-10 pr-20">
          <p ref={(el) => (introLineRefs.current[0] = el)}>Seven people</p>
          <p ref={(el) => (introLineRefs.current[1] = el)}>details obsessed</p>
          <p ref={(el) => (introLineRefs.current[2] = el)}>one vision...</p>
        </div>
      </div>

      <div className="relative  h-[90vh] w-[full]">
        {team.map((member, i) => (
          <div
            key={member.number}
            ref={(el) => (cardRefs.current[i] = el)}
            className={member.wrapperClass}
          >
            <div
              className={`${member.imageClass} overflow-hidden`}
              onMouseEnter={() => handleEnter(i)}
              onMouseLeave={() => handleLeave(i)}
            >
              <div
                ref={(el) => (imageRefs.current[i] = el)}
                className="relative w-full h-full"
              >
                <Image
                  fill
                  src={member.src}
                  alt={member.name}
                  className="object-cover"
                />
              </div>
            </div>

            <div
              ref={(el) => (captionRefs.current[i] = el)}
              className="flex justify-between mt-2 px-1"
            >
              <FlipText
                frontRef={(el) => (nameFrontRefs.current[i] = el)}
                backRef={(el) => (nameBackRefs.current[i] = el)}
                front={member.name}
                back={`→ ${member.name}`}
              />
              <p>{member.number}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
