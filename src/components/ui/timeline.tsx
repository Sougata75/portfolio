"use client";

import { useScroll, useTransform, motion } from "motion/react";
import React, { useEffect, useRef, useState } from "react";
import { AuroraText } from "./aurora-text";

export interface TimelineEntry {
  title: string;
  content: React.ReactNode;
}

interface TimelineProps {
  data: TimelineEntry[];
  heading?: string;
  subheading?: string;
}

function findScrollParent(el: HTMLElement | null): HTMLElement | null {
  let parent = el?.parentElement ?? null;
  while (
    parent &&
    parent !== document.body &&
    parent !== document.documentElement
  ) {
    const { overflowY } = window.getComputedStyle(parent);
    if (
      overflowY === "auto" ||
      overflowY === "scroll" ||
      overflowY === "overlay"
    ) {
      return parent;
    }
    parent = parent.parentElement;
  }
  return null;
}

function TimelineInner({
  data,
  heading,
  subheading,
  scrollContainerRef,
}: TimelineProps & {
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const updateHeight = () => {
      setHeight(el.getBoundingClientRect().height);
    };

    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(el);

    return () => observer.disconnect();
  }, [data]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    container: scrollContainerRef,
    offset: ["start 25%", "end 85%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div
      className="relative w-full font-sans md:px-10"
      ref={containerRef}
    >
      <div className="w-full md:w-[80%] mx-auto py-14 md:py-20 px-4 md:px-8 lg:px-10">
        <h2 className="text-2xl md:text-4xl font-bold mb-4 text-white max-w-4xl">
          Education & <AuroraText>Academic</AuroraText> Journey
        </h2>
        <p className="text-neutral-400 text-sm md:text-base max-w-md">
          {subheading}
        </p>
      </div>

      <div ref={ref} className="relative w-full md:w-[80%] mx-auto pb-20">
        {data.map((item, index) => (
          <div
            key={`${item.title}-${index}`}
            className="flex justify-start pt-10 md:pt-36 md:gap-10"
          >
            <div className="sticky flex flex-col md:flex-row z-40 items-center top-32 self-start max-w-xs lg:max-w-sm md:w-full">
              <div className="h-10 absolute left-3 w-10 rounded-full bg-[#111111] flex items-center justify-center">
                <div className="h-4 w-4 rounded-full bg-neutral-800 border border-neutral-600 p-2" />
              </div>
              <h3 className="hidden md:block text-xl md:pl-20 md:text-5xl font-bold text-neutral-500">
                {item.title}
              </h3>
            </div>

            <div className="relative pl-20 pr-4 md:pl-4 w-full">
              <h3 className="md:hidden block text-2xl mb-4 text-left font-bold text-neutral-500">
                {item.title}
              </h3>
              {item.content}
            </div>
          </div>
        ))}

        {/* Vertical Track + Animated Gradient Beam */}
        <div
          style={{ height: `${height}px` }}
          className="absolute left-8 top-0 overflow-hidden w-0.5 bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-0% via-neutral-700 to-transparent to-99% mask-[linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0 w-0.5 bg-linear-to-t from-indigo-600 via-sky-500 to-transparent from-0% via-15% rounded-full"
          />
        </div>
      </div>
    </div>
  );
}

export const Timeline = ({
  data,
  heading = "Changelog from my educational journey",
  subheading = "Milestones across computer applications, business operations, and software engineering.",
}: TimelineProps) => {
  const probeRef = useRef<HTMLDivElement>(null);
  const autoContainerRef = useRef<HTMLElement | null>(null);
  const [resolvedKey, setResolvedKey] = useState("init");

  useEffect(() => {
    const found = findScrollParent(probeRef.current);
    autoContainerRef.current = found;
    setResolvedKey(found ? "embedded" : "window");
  }, []);

  return (
    <div ref={probeRef} className="relative w-full">
      <TimelineInner
        key={resolvedKey}
        data={data}
        heading={heading}
        subheading={subheading}
        scrollContainerRef={
          resolvedKey === "embedded" ? autoContainerRef : undefined
        }
      />
    </div>
  );
};