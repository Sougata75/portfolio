"use client";

import { LazyMotion, domAnimation, m } from "motion/react";
import React from "react";

interface MagneticSectionProps {
  id: string;
  children: React.ReactNode;
  scrollRoot?: React.RefObject<HTMLElement | null>;
  className?: string;
}

export function MagneticPages({
  id,
  children,
  scrollRoot,
  className = "",
}: MagneticSectionProps) {
  return (
    <LazyMotion features={domAnimation}>
      <m.section
        id={id}
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{
          root: scrollRoot,
          amount: 0.2,
        }}
        transition={{
          type: "spring",
          stiffness: 110,
          damping: 20,
          mass: 0.8,
        }}
        className={`md:snap-start h-full flex flex-col justify-center ${className}`}
      >
        {children}
      </m.section>
    </LazyMotion>
  );
}
