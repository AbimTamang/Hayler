"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import Image from "next/image";

export default function HoverImageTrail({
  items = [],
  renderItem,
  imageClassName = "",
  itemClassName = "",
  imageWidth = 160,
  imageHeight = 224,
  fixedX = 80,
}) {
  const containerRef = useRef(null);
  const itemRefs = useRef([]);
  const imageRefs = useRef([]);

  useEffect(() => {
    imageRefs.current.forEach((img) => {
      if (img) gsap.set(img, { opacity: 0, scale: 0 });
    });

    const hideAll = () => {
      imageRefs.current.forEach((img) => {
        if (!img) return;
        gsap.killTweensOf(img);
        gsap.to(img, {
          scale: 0,
          opacity: 0,
          duration: 0.3,
          ease: "power2.in",
        });
      });
    };

    const cleanupFns = [];

    itemRefs.current.forEach((el, index) => {
      if (!el) return;

      const image = imageRefs.current[index];
      if (!image) return;

      const yTo = gsap.quickTo(image, "y", { duration: 0.4, ease: "power3" });

      const onMouseMove = (e) => {
        const rect = el.getBoundingClientRect();
        yTo(e.clientY - rect.top);
      };

      const onMouseEnter = () => {
        imageRefs.current.forEach((img, i) => {
          if (i !== index && img) {
            gsap.killTweensOf(img);
            gsap.set(img, { opacity: 0, scale: 0 });
          }
        });

        gsap.killTweensOf(image);
        gsap.set(image, { x: fixedX });
        gsap.to(image, {
          scale: 1,
          opacity: 1,
          duration: 0.4,
          ease: "power2.out",
        });
      };

      const onMouseLeave = () => {
        gsap.killTweensOf(image);
        gsap.to(image, {
          scale: 0,
          opacity: 0,
          duration: 0.3,
          ease: "power2.in",
        });
      };

      el.addEventListener("mousemove", onMouseMove);
      el.addEventListener("mouseenter", onMouseEnter);
      el.addEventListener("mouseleave", onMouseLeave);

      cleanupFns.push(() => {
        el.removeEventListener("mousemove", onMouseMove);
        el.removeEventListener("mouseenter", onMouseEnter);
        el.removeEventListener("mouseleave", onMouseLeave);
      });
    });

    // Safety net: if the cursor leaves the whole list in any way
    // that doesn't cleanly fire a per-row mouseleave, hide everything.
    const container = containerRef.current;
    if (container) {
      container.addEventListener("mouseleave", hideAll);
      cleanupFns.push(() =>
        container.removeEventListener("mouseleave", hideAll),
      );
    }

    return () => cleanupFns.forEach((fn) => fn());
  }, [items, fixedX]);

  return (
    <div ref={containerRef}>
      {items.map((item, index) => (
        <div
          key={item.text + index}
          ref={(el) => (itemRefs.current[index] = el)}
          className={`relative cursor-pointer ${itemClassName}`}
        >
          {renderItem ? renderItem(item, index) : <div>{item.text}</div>}

          <div
            ref={(el) => (imageRefs.current[index] = el)}
            className={`hover-trail-image pointer-events-none absolute left-0 top-0 rounded-lg z-30 shadow-2xl -translate-y-1/2 overflow-hidden ${imageClassName}`}
            style={{
              width: imageWidth,
              height: imageHeight,
              opacity: 0,
              transform: "scale(0)",
            }}
          >
            <Image
              src={item.img}
              alt={item.text}
              fill
              className="object-cover"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
