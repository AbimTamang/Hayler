"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { gsap, useGSAP } from "@/lib/gsap";

const SWAP_DURATION = 0.3;
const SWAP_EASE = "power2.out";
const FILL_DURATION = 0.25;


function useSwapHover(skip) {
  const labelRef = useRef(null);
  const duplicateRef = useRef(null);
  const tween = useRef(null);

  useGSAP(() => {
    if (skip) return;
    tween.current = gsap.to([labelRef.current, duplicateRef.current], {
      yPercent: -100,
      duration: SWAP_DURATION,
      ease: SWAP_EASE,
      paused: true,
    });
  }, [skip]);

  return {
    labelRef,
    duplicateRef,
    onMouseEnter: () => tween.current?.play(),
    onMouseLeave: () => tween.current?.reverse(),
  };
}
function useFadeIn() {
  const ref = useRef(null);
  const tween = useRef(null);

  useGSAP(() => {
    gsap.set(ref.current, { opacity: 0, y: -4, pointerEvents: "none" });
    tween.current = gsap.to(ref.current, {
      opacity: 1,
      y: 0,
      pointerEvents: "auto",
      duration: 0.18,
      ease: "power1.out",
      paused: true,
    });
  }, []);

  return {
    ref,
    play: () => tween.current?.play(),
    reverse: () => tween.current?.reverse(),
  };
}

function NavItem({ href, label, active }) {
  const swap = useSwapHover(active);

  return (
    <Link
      href={href}
      onMouseEnter={swap.onMouseEnter}
      onMouseLeave={swap.onMouseLeave}
      className={`relative block overflow-hidden rounded transition-colors duration-200 ${
        active ? "bg-black" : "hover:bg-black"
      }`}
    >
      <span className="relative block px-4 py-1.5 text-xs font-semibold leading-[1.4em]">
        <span
          ref={swap.labelRef}
          className={`block ${active ? "text-white" : "text-black"}`}
        >
          {label}
        </span>

        {!active && (
          <span
            ref={swap.duplicateRef}
            aria-hidden="true"
            className="absolute left-4 top-full block text-white"
          >
            {label}
          </span>
        )}
      </span>
    </Link>
  );
}

function WorksNavItem({ active }) {
  const swap = useSwapHover(active);
  const dropdown = useFadeIn();

  const handleEnter = () => {
    swap.onMouseEnter();
    dropdown.play();
  };
  const handleLeave = () => {
    swap.onMouseLeave();
    dropdown.reverse();
  };

  return (
    <div
      className="relative"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <span
        className={`relative block overflow-hidden rounded cursor-default transition-colors duration-200 ${
          active ? "bg-black" : "hover:bg-black"
        }`}
      >
        <span className="relative block px-4 py-1.5 text-xs font-semibold leading-[1.4em]">
          <span
            ref={swap.labelRef}
            className={`block ${active ? "text-white" : "text-black"}`}
          >
            Works
          </span>
          {!active && (
            <span
              ref={swap.duplicateRef}
              aria-hidden="true"
              className="absolute left-4 top-full block text-white"
            >
              Works
            </span>
          )}
        </span>
      </span>

      <div
        ref={dropdown.ref}
        className="absolute top-full left-0 bg-black text-white rounded-md py-2 px-4 min-w-[160px]"
      >
        <Link href="/work/caseStudy" className="block py-2 text-sm">
          Case Studies
        </Link>
        <Link href="/work/portfolio" className="block py-2 text-sm">
          Portfolio
        </Link>
      </div>
    </div>
  );
}

function GetStartedButton() {
  const swap = useSwapHover(false);
  const fillRef = useRef(null);
  const fillTween = useRef(null);

  useGSAP(() => {
    gsap.set(fillRef.current, { scaleY: 0 });
    fillTween.current = gsap.to(fillRef.current, {
      scaleY: 1,
      duration: FILL_DURATION,
      ease: "power2.out",
      paused: true,
    });
  }, []);

  const handleEnter = () => {
    swap.onMouseEnter();
    fillTween.current?.play();
  };
  const handleLeave = () => {
    swap.onMouseLeave();
    fillTween.current?.reverse();
  };

  return (
    <Link
      href="/get-started"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className="relative block overflow-hidden rounded-full border border-black"
    >
      <span
        ref={fillRef}
        className="absolute inset-0 -z-10 bg-black origin-bottom"
      />

      <span className="relative block px-6 py-2.5 text-xs font-semibold leading-[1.4em]">
        <span ref={swap.labelRef} className="block text-black">
          Get Started
        </span>
        <span
          ref={swap.duplicateRef}
          aria-hidden="true"
          className="absolute left-6 top-full block text-white"
        >
          Get Started
        </span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const isActive = (href) => pathname === href;
  const isWorksActive = pathname.startsWith("/work");

  return (
    <nav className="w-full fixed left-0 z-50 flex items-center justify-between px-6 py-4 top-[2vh]">
      <Link href="/" className="relative w-10 h-10 block">
        <Image
          src="/images/hero/Logo.png"
          alt="Logo"
          fill
          className="object-contain"
          priority
        />
      </Link>

      <div className="flex items-center gap-1 bg-white/10 backdrop-blur-md px-2 py-1.5 rounded-md">
        <NavItem href="/" label="Index" active={isActive("/")} />
        <WorksNavItem active={isWorksActive} />
        <NavItem href="/studio" label="Studio" active={isActive("/studio")} />
        <NavItem
          href="/archive"
          label="Archive"
          active={isActive("/archive")}
        />
        <NavItem
          href="/contact"
          label="Contact"
          active={isActive("/contact")}
        />
      </div>

      <GetStartedButton />
    </nav>
  );
}
