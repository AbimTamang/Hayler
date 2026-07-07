"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export function useCursorReveal({ duration = 0.4, ease = "power3" } = {}) {
  const badgeRef = useRef(null);
  const titleRef = useRef(null);

  const badgeQuickTo = useRef({ x: null, y: null });
  const titleQuickTo = useRef(null);

  useGSAP(() => {
    if (badgeRef.current) {
      badgeQuickTo.current = {
        x: gsap.quickTo(badgeRef.current, "x", { duration, ease }),
        y: gsap.quickTo(badgeRef.current, "y", { duration, ease }),
      };
    }
    if (titleRef.current) {
      titleQuickTo.current = gsap.quickTo(titleRef.current, "x", {
        duration,
        ease,
      });
    }
  }, []);

  function handleEnter(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (badgeRef.current) {
      gsap.set(badgeRef.current, { x, y, xPercent: -50, yPercent: -50 });
    }
    if (titleRef.current) {
      gsap.set(titleRef.current, { x, xPercent: -50 });
    }
  }

  function handleMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    badgeQuickTo.current.x?.(x);
    badgeQuickTo.current.y?.(y);
    titleQuickTo.current?.(x);
  }

  return { badgeRef, titleRef, handleEnter, handleMove };
}
