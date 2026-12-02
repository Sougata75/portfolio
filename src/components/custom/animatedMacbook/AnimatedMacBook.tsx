"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import {
  MACBOOK_FINISHES,
  type MacBookFinish,
} from "./macbook.constants";
import MacBookKeyboard from "./MacBookKeyboard";

interface AnimatedMacBookProps {
  /** Image URL displayed on the screen */
  src?: string;
  alt?: string;
  /** Optional custom React UI rendered inside the screen instead of an image */
  children?: React.ReactNode;
  /** "hover" opens on hover/tap; "open" or "closed" locks the lid state */
  mode?: "hover" | "open" | "closed";
  finish?: MacBookFinish;
  /** Lid angle in degrees when open (default: 112 -> subtle ergonomic tilt) */
  openAngle?: number;
  className?: string;
}

export default function AnimatedMacBook({
  src,
  alt = "Project preview",
  children,
  mode = "hover",
  finish = "space-black",
  openAngle = 112,
  className = "",
}: AnimatedMacBookProps) {
  const [hovered, setHovered] = useState(false);

  const isOpen =
    mode === "open" ? true : mode === "closed" ? false : hovered;

  const palette = MACBOOK_FINISHES[finish];
  // -180deg = folded flat over keyboard; -180 + openAngle = upright open lid
  const lidRotateX = isOpen ? -(180 - openAngle) : -179;

  return (
    <div
      onMouseEnter={() => mode === "hover" && setHovered(true)}
      onMouseLeave={() => mode === "hover" && setHovered(false)}
      onClick={() => mode === "hover" && setHovered((prev) => !prev)}
      className={`relative flex w-full items-center justify-center select-none py-20 ${
        mode === "hover" ? "cursor-pointer" : ""
      } ${className}`}
    >
      {/* Responsive scale wrapper keeps 3D proportions crisp on mobile */}
      <div className="flex h-64 sm:h-96 md:h-120 w-full items-end justify-center pb-6">
        <div
          style={{ perspective: "1500px" }}
          className="origin-bottom scale-[0.55] sm:scale-[0.78] md:scale-95 lg:scale-100"
        >
          {/* Ambient Desk Shadow */}
          <motion.div
            animate={{
              opacity: isOpen ? 0.75 : 0.45,
              scaleX: isOpen ? 1.04 : 0.94,
            }}
            transition={{ duration: 0.6 }}
            className="pointer-events-none absolute -bottom-5 left-1/2 h-12 w-125 -translate-x-1/2 rounded-full bg-black/90 blur-2xl"
          />

          {/* Tilted Base Deck (Reference Plane for the Hinge) */}
          <div
            style={{
              transform: "rotateX(62deg)",
              transformStyle: "preserve-3d",
            }}
            className={`relative h-76 w-132 rounded-2xl border bg-linear-to-b shadow-2xl ${palette.lidBorder} ${palette.deckBg}`}
          >
            {/* Hinged Display Lid */}
            <motion.div
              initial={false}
              animate={{ rotateX: lidRotateX }}
              transition={{
                type: "spring",
                stiffness: 115,
                damping: 20,
                mass: 0.9,
              }}
              style={{
                transformOrigin: "bottom center",
                transformStyle: "preserve-3d",
                z: 2,
              }}
              className="absolute inset-x-0 bottom-full h-84 w-full"
            >
              {/* INNER FACE: Display Bezel, Notch & Screen */}
              <div
                style={{
                  transform: "translateZ(1px)",
                  backfaceVisibility: "hidden",
                }}
                className={`absolute inset-0 overflow-hidden rounded-t-2xl rounded-b-lg border bg-[#060608] p-2.5 shadow-2xl ${palette.lidBorder}`}
              >
                {/* Camera Notch */}
                <div className="absolute top-2.5 left-1/2 z-30 flex h-4.5 w-24 -translate-x-1/2 items-center justify-center rounded-b-lg bg-[#060608]">
                  <span className="size-1.5 rounded-full bg-[#1a2234] ring-1 ring-white/10" />
                </div>

                {/* Screen Viewport (Powers On When Lid Opens) */}
                <div className="relative size-full overflow-hidden rounded-lg bg-[#040405]">
                  <motion.div
                    initial={false}
                    animate={{
                      opacity: isOpen ? 1 : 0,
                      filter: isOpen ? "brightness(.90)" : "brightness(0.15)",
                    }}
                    transition={{
                      duration: 0.55,
                      delay: isOpen ? 0.18 : 0,
                      ease: "easeOut",
                    }}
                    className="size-full"
                  >
                    {children ? (
                      children
                    ) : (
                      <div className="w-full h-full bg-cover bg-no-repeat bg-center" style={{backgroundImage:`url(${src})`}}></div>
                    )}
                  </motion.div>

                  {/* Subtle Diagonal Glass Reflection */}
                  <div className="pointer-events-none absolute inset-0 z-20 bg-linear-to-tr from-transparent via-white/4 to-white/10" />
                </div>
              </div>

              {/* OUTER FACE: Closed Aluminum Lid Cover */}
              <div
                style={{
                  transform: "rotateX(180deg) translateZ(1px)",
                  backfaceVisibility: "hidden",
                }}
                className={`absolute inset-0 flex items-center justify-center rounded-2xl border bg-linear-to-br shadow-inner ${palette.lidBorder} ${palette.lidOuter}`}
              >
                {/* Minimal Reflective Center Emblem */}
                <div className="size-10 rounded-full border border-white/8 bg-white/3 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]" />
                <span className="absolute bottom-5 font-mono text-[10px] tracking-[0.25em] uppercase text-white/25">
                  Hover to Open
                </span>
              </div>
            </motion.div>

            {/* Keyboard Deck, Trackpad & 3D Front Lip */}
            <MacBookKeyboard palette={palette} isOpen={isOpen} />
          </div>
        </div>
      </div>
    </div>
  );
}