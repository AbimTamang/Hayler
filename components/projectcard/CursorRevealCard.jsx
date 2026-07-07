"use client";

import Image from "next/image";
import { useCursorReveal } from "./useCursorReveal";

export default function CursorRevealCard({
  media,
  title,
  category,
  badgeLabel = "Discover",
  mediaClassName = "h-[420px] w-full",
  className = "",
}) {
  const { badgeRef, titleRef, handleEnter, handleMove } = useCursorReveal();

  return (
    <div className={`group relative select-none ${className}`}>
      <div
        className={`relative overflow-hidden bg-neutral-800 ${mediaClassName}`}
        onMouseEnter={handleEnter}
        onMouseMove={handleMove}
      >
        {media.type === "video" ? (
          <video
            src={media.src}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <Image
            src={media.src}
            alt={media.alt || title || ""}
            fill
            draggable={false}
            className="object-cover"
          />
        )}

        <div className="absolute inset-0 bg-black/0 opacity-0 transition group-hover:bg-black/30 group-hover:opacity-100" />

        <div
          ref={badgeRef}
          className="pointer-events-none absolute left-0 top-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        >
          <span className="whitespace-nowrap rounded-md bg-white px-6 py-2.5 text-sm font-semibold text-black">
            {badgeLabel}
          </span>
        </div>
      </div>

      {(title || category) && (
        <div className="relative mt-4 h-16 overflow-hidden">
          <div
            ref={titleRef}
            className="pointer-events-none absolute left-0 top-0 whitespace-nowrap text-center opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          >
            {title && <h3 className="text-2xl font-bold">{title}</h3>}
            {category && (
              <span className="text-sm text-neutral-400">{category}</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
