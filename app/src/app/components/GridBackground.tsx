"use client";

import { useEffect, useRef } from "react";

// A fixed engineering grid behind the whole page. A second, brighter copy of
// the grid is masked to a soft circle that follows the mouse, so the lines
// light up around the cursor. Touch and coarse pointers get the static grid.

const SPOTLIGHT_RADIUS_PX = 260;
const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";

function gridLines(color: string): string {
  return [
    `linear-gradient(to right, ${color} 1px, transparent 1px)`,
    `linear-gradient(to bottom, ${color} 1px, transparent 1px)`,
  ].join(", ");
}

const BASE_STYLE: React.CSSProperties = {
  backgroundImage: gridLines("var(--grid-line)"),
  backgroundSize: "var(--grid-size) var(--grid-size)",
};

const SPOTLIGHT_MASK = `radial-gradient(${SPOTLIGHT_RADIUS_PX}px circle at var(--cursor-x, -999px) var(--cursor-y, -999px), black, transparent)`;

const SPOTLIGHT_STYLE: React.CSSProperties = {
  backgroundImage: gridLines("var(--grid-line-lit)"),
  backgroundSize: "var(--grid-size) var(--grid-size)",
  maskImage: SPOTLIGHT_MASK,
  WebkitMaskImage: SPOTLIGHT_MASK,
};

export default function GridBackground() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const spotlight = spotlightRef.current;
    if (!spotlight || !window.matchMedia(FINE_POINTER_QUERY).matches) return;

    let frame = 0;
    let x = 0;
    let y = 0;

    const paint = () => {
      frame = 0;
      spotlight.style.setProperty("--cursor-x", `${x}px`);
      spotlight.style.setProperty("--cursor-y", `${y}px`);
    };

    const handleMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      spotlight.style.opacity = "1";
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const handleLeave = () => {
      spotlight.style.opacity = "0";
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", handleLeave);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.documentElement.removeEventListener("pointerleave", handleLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <div className="absolute inset-0" style={BASE_STYLE} />
      <div
        ref={spotlightRef}
        className="absolute inset-0 opacity-0 transition-opacity duration-300"
        style={SPOTLIGHT_STYLE}
      />
    </div>
  );
}
