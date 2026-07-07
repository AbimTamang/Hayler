"use client";

import { useState, useEffect, useRef } from "react";

export const CustomCursor = () => {
  const mousePosition = useRef({ x: 0, y: 0 });
  const boxPosition = useRef({ x: 0, y: 0 });

  const [renderPos, setRenderPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  // Smoothness factor (lower = smoother/more trailing, higher = faster/snappier)
  const BOX_SMOOTHNESS = 0.15;

  useEffect(() => {
    const handleMouseMove = (e) => {
      mousePosition.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => setIsHovering(false);

    window.addEventListener("mousemove", handleMouseMove);

    const interactiveElements = document.querySelectorAll(
      "a, button, img, input, textarea, select",
    );
    interactiveElements.forEach((element) => {
      element.addEventListener("mouseenter", handleMouseEnter);
      element.addEventListener("mouseleave", handleMouseLeave);
    });

    const animate = () => {
      const lerp = (start, end, factor) => start + (end - start) * factor;

      boxPosition.current.x = lerp(
        boxPosition.current.x,
        mousePosition.current.x,
        BOX_SMOOTHNESS,
      );
      boxPosition.current.y = lerp(
        boxPosition.current.y,
        mousePosition.current.y,
        BOX_SMOOTHNESS,
      );

      setRenderPos({
        x: boxPosition.current.x,
        y: boxPosition.current.y,
      });

      requestAnimationFrame(animate);
    };

    const animationId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      interactiveElements.forEach((element) => {
        element.removeEventListener("mouseenter", handleMouseEnter);
        element.removeEventListener("mouseleave", handleMouseLeave);
      });
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-50">
      {/* Smaller Soft-Rounded Purple Square */}
      <div
        className="absolute bg-[#b388ff] rounded-[4px]" // Slight rounding optimized for a smaller box
        style={{
          width: isHovering ? "20px" : "14px", // Compact default and hover sizes
          height: isHovering ? "20px" : "14px",
          transform: "translate(-50%, -50%)",
          left: `${renderPos.x}px`,
          top: `${renderPos.y}px`,
          transition: "width 0.2s ease, height 0.2s ease",
        }}
      />
    </div>
  );
};
