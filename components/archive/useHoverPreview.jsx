"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const isVideo = (src) => /\.(mp4|webm|mov|m4v)$/i.test(src);

export function useHoverPreview({ items, activeIndex, scopeRef }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const textRefs = useRef({});
  const imageRef = useRef(null);
  const videoRef = useRef(null);

  const isHovering = hoveredIndex !== null;
  const hoveredIsVideo = isHovering && isVideo(items[hoveredIndex].img);

  // listeners: swap media + set hoveredIndex on enter/leave
  useGSAP(
    () => {
      const cleanupFns = [];

      items.forEach((item, index) => {
        const textEl = textRefs.current[index];
        if (!textEl) return;

        const onMouseEnter = () => {
          if (isVideo(item.img)) {
            const video = videoRef.current;
            if (video) {
              if (video.src !== window.location.origin + item.img) {
                video.src = item.img;
              }
              video.currentTime = 0;
              video.play().catch(() => {
                // autoplay can be rejected — safe to ignore
              });
            }
          } else if (imageRef.current) {
            imageRef.current.src = item.img;
          }
          setHoveredIndex(index);
        };

        const onMouseLeave = () => {
          if (isVideo(item.img) && videoRef.current) {
            videoRef.current.pause();
          }
          setHoveredIndex((prev) => (prev === index ? null : prev));
        };

        textEl.addEventListener("mouseenter", onMouseEnter);
        textEl.addEventListener("mouseleave", onMouseLeave);

        cleanupFns.push(() => {
          textEl.removeEventListener("mouseenter", onMouseEnter);
          textEl.removeEventListener("mouseleave", onMouseLeave);
        });
      });

      return () => cleanupFns.forEach((fn) => fn());
    },
    { scope: scopeRef },
  );

  // color: centered (active) item always dark, hovered item also dark
  useGSAP(
    () => {
      items.forEach((_, i) => {
        const text = textRefs.current[i];
        if (!text) return;

        const isFocused = i === hoveredIndex || i === activeIndex;

        gsap.to(text, {
          color: isFocused ? "#000000" : "#d4d4d4",
          duration: 0.3,
          ease: "power2.out",
        });
      });
    },
    { scope: scopeRef, dependencies: [hoveredIndex, activeIndex] },
  );

  return {
    hoveredIndex,
    isHovering,
    hoveredIsVideo,
    textRefs,
    imageRef,
    videoRef,
  };
}
