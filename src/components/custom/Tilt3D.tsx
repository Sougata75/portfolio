"use client";

import React, { useEffect, useRef } from "react";

interface Tilt3DProps {
  children: React.ReactNode;
  className?: string;
  /** Maximum tilt angle in degrees (default: 10) */
  maxTilt?: number;
  /** Hover scale multiplier (default: 1.03) */
  scale?: number;
  /** CSS perspective distance in px (default: 1000) */
  perspective?: number;
  /** Enable glass slab surface, beveled rim, and moving light beam (default: true) */
  glass?: boolean;
  /** Border radius class for the glass slab so it matches your card */
  glassClassName?: string;
}

export default function Tilt3D({
  children,
  className = "",
  maxTilt = 10,
  scale = 1.03,
  perspective = 1000,
  glass = true,
  glassClassName = "rounded-4xl",
}: Tilt3DProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);
  const rimRef = useRef<HTMLDivElement>(null);

  const rafId = useRef<number | null>(null);
  const target = useRef({ rx: 0, ry: 0, s: 1, active: 0 });
  const current = useRef({ rx: 0, ry: 0, s: 1, active: 0 });

  const startLoop = () => {
    if (rafId.current !== null) return;

    const safeMaxTilt = maxTilt || 1;

    const tick = () => {
      const c = current.current;
      const t = target.current;
      const ease = 0.1;

      c.rx += (t.rx - c.rx) * ease;
      c.ry += (t.ry - c.ry) * ease;
      c.s += (t.s - c.s) * ease;
      c.active += (t.active - c.active) * ease;

      if (cardRef.current) {
        cardRef.current.style.transform = `rotateX(${c.rx.toFixed(3)}deg) rotateY(${c.ry.toFixed(3)}deg) scale3d(${c.s.toFixed(4)}, ${c.s.toFixed(4)}, 1)`;
      }

      // Normalized rotation (-1 to 1) keeps the light beam locked to the 3D tilt physics
      const nx = c.ry / safeMaxTilt;
      const ny = c.rx / safeMaxTilt;

      if (beamRef.current) {
        // Sweep the diagonal light beam sideways across the glass slab as it tilts
        const shiftX = nx * 24 - ny * 6;
        beamRef.current.style.transform = `translate3d(${shiftX.toFixed(2)}%, 0, 0)`;
        beamRef.current.style.opacity = (0.14 + c.active * 0.86).toFixed(3);
      }

      if (rimRef.current) {
        // Subtle specular shift along the glass edge thickness
        const angle = 135 + nx * 45 - ny * 25;
        rimRef.current.style.background = `linear-gradient(${angle.toFixed(1)}deg, rgba(255,255,255,${(0.28 + c.active * 0.22).toFixed(2)}) 0%, rgba(255,255,255,0.06) 35%, rgba(255,255,255,0.02) 70%, rgba(255,255,255,${(0.12 + c.active * 0.12).toFixed(2)}) 100%)`;
      }

      const isSettled =
        Math.abs(t.rx - c.rx) < 0.01 &&
        Math.abs(t.ry - c.ry) < 0.01 &&
        Math.abs(t.s - c.s) < 0.0005 &&
        Math.abs(t.active - c.active) < 0.005;

      if (isSettled) {
        rafId.current = null;
        return;
      }

      rafId.current = requestAnimationFrame(tick);
    };

    rafId.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    return () => {
      if (rafId.current !== null) cancelAnimationFrame(rafId.current);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = outerRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    target.current = {
      rx: (0.5 - py) * maxTilt * 2,
      ry: (px - 0.5) * maxTilt * 2,
      s: scale,
      active: 1,
    };

    startLoop();
  };

  const handleMouseLeave = () => {
    target.current = { rx: 0, ry: 0, s: 1, active: 0 };
    startLoop();
  };

  return (
    <div
      ref={outerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: `${perspective}px` }}
      className="inline-block"
    >
      <div
        ref={cardRef}
        style={{ transformStyle: "preserve-3d" }}
        className={`relative will-change-transform ${className}`}
      >
        {children}

        {/* Glass Slab Layer (sits right over the photo; elements with translateZ > 10px float above it) */}
        {glass && (
          <div
            aria-hidden="true"
            style={{ transform: "translateZ(6px)" }}
            className={`pointer-events-none absolute inset-0 z-10 overflow-hidden ${glassClassName}`}
          >
            {/* Subtle resting glass tint + thick beveled inner edge */}
            <div
              className={`absolute inset-0 bg-leaner-to-br from-white/8 via-transparent to-black/20 shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.45),inset_0_-1px_2px_rgba(0,0,0,0.65),inset_1px_0_1px_rgba(255,255,255,0.18),inset_-1px_0_1px_rgba(255,255,255,0.08)] ${glassClassName}`}
            />

            {/* Dynamic specular edge sheen that rotates with tilt */}
            <div
              ref={rimRef}
              className={`absolute inset-0 p-[1.5px] opacity-80 ${glassClassName}`}
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.05) 40%, rgba(255,255,255,0.02) 70%, rgba(255,255,255,0.12) 100%)",
                WebkitMask:
                  "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                WebkitMaskComposite: "xor",
                maskComposite: "exclude",
              }}
            />

            {/* Sideways-sweeping glass light beam (wide primary reflection + thin crisp secondary streak) */}
            <div
              ref={beamRef}
              className="absolute -inset-x-full inset-y-0 will-change-transform opacity-15"
              style={{
                background:
                  "linear-gradient(112deg, transparent 41%, rgba(255,255,255,0.03) 45%, rgba(255,255,255,0.18) 48.5%, rgba(255,255,255,0.34) 50%, rgba(255,255,255,0.12) 52%, transparent 54.5%, rgba(255,255,255,0.09) 56.5%, rgba(255,255,255,0.15) 57.5%, transparent 59.5%)",
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}