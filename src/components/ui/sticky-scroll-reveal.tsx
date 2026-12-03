"use client";

import React, { useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export const StickyScroll = ({
  content,
  contentClassName,
}: {
  content: {
    title: string;
    description: string;
    content?: React.ReactNode;
  }[];
  contentClassName?: string;
}) => {
  const [activeCard, setActiveCard] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    container: ref,
    offset: ["start start", "end end"],
  });

  const cardLength = content.length;

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (cardLength <= 1) return;
    const cardsBreakpoints = content.map((_, index) => index / (cardLength - 1));
    const closestBreakpointIndex = cardsBreakpoints.reduce(
      (acc, breakpoint, index) => {
        const distance = Math.abs(latest - breakpoint);
        if (distance < Math.abs(latest - cardsBreakpoints[acc])) {
          return index;
        }
        return acc;
      },
      0
    );
    setActiveCard(closestBreakpointIndex);
  });

  return (
    <div
      ref={ref}
      className="relative mx-auto flex h-[68vh] min-h-152 max-h-200 w-full md:max-w-[95%] justify-between gap-10 lg:gap-16 overflow-y-auto noBar rounded-3xl px-2 sm:px-10 lg:px-14 md:py-10 backdrop-blur-sm"
    >
      {/* Left Scrollable Narrative Column */}
      <div className="relative flex w-full lg:w-[46%] items-start">
        <div className="w-full max-w-xl">
          {content.map((item, index) => (
            <div
              key={item.title + index}
              onClick={() => setActiveCard(index)}
              className="my-16 lg:my-28 first:mt-10 cursor-pointer"
            >
              <motion.h3
                initial={{ opacity: 0.3 }}
                animate={{ opacity: activeCard === index ? 1 : 0.3 }}
                transition={{ duration: 0.3 }}
                className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-100"
              >
                {item.title}
              </motion.h3>
              <motion.p
                initial={{ opacity: 0.3 }}
                animate={{ opacity: activeCard === index ? 1 : 0.3 }}
                transition={{ duration: 0.3 }}
                className="mt-4 text-sm sm:text-base lg:text-lg leading-relaxed text-neutral-400"
              >
                {item.description}
              </motion.p>

              {/* Mobile Inline Card */}
              <div className="mt-6 h-64 w-full overflow-hidden rounded-2xl border border-white/12 lg:hidden">
                {item.content}
              </div>
            </div>
          ))}
          {/* <div className="h-24 lg:h-44" /> */}
        </div>
      </div>

      {/* Right Sticky Visual Showcase (Desktop) */}
      <div
        className={cn(
          "sticky top-8 hidden lg:block h-112 xl:h-full w-[54%] shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-neutral-950 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)]",
          contentClassName
        )}
      >
        {content[activeCard]?.content ?? null}
      </div>
    </div>
  );
};