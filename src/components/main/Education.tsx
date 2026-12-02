"use client";

import { LazyMotion, domAnimation, m } from "motion/react";
import { Timeline, type TimelineEntry } from "../ui/timeline";
import MbaBento from "../subComponents/MbaBento";
import BcaTerminalCard from "../subComponents/BcaTerminalCard";
import HigherSecondaryShowcase from "../subComponents/HigherSecondaryShowcase";
import HighSchoolEditorial from "../subComponents/HighSchoolEditorial";
import { useCommon } from "@/store/useCommon";

const containerVariant = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const ACADEMICS: TimelineEntry[] = [
  { title: "2026", content: <MbaBento /> },
  { title: "2024", content: <BcaTerminalCard /> },
  { title: "2021", content: <HigherSecondaryShowcase /> },
  { title: "2019", content: <HighSchoolEditorial /> },
];

export default function Education() {

  const {setCurrentSection} = useCommon();

  return (
    <LazyMotion features={domAnimation}>
      <m.section
        variants={containerVariant}
        initial="hidden"
        whileInView="visible"
        onViewportEnter={() => setCurrentSection("#education")}
        viewport={{ amount: 0.15, once: false }}
        id="education"
        className="relative w-full min-h-screen py-8 md:py-16 px-4 sm:px-8 md:px-16 flex items-center"
      >
        {/* Vertical Japanese Watermark (matches Home.tsx) */}
        {/* <div
          aria-hidden="true"
          className="h-[39%] pointer-events-none select-none absolute top-1/2 -translate-y-1/3 right-2 sm:right-6 md:right-8 z-0"
        >
          <h2 className="hidden md:block text-white/10 lg:text-white/20 text-5xl sm:text-7xl xl:text-9xl font-bold [writing-mode:vertical-rl] tracking-widest">
            エデュケーション
          </h2>
        </div> */}

        <div className="relative w-full overflow-x-clip">
          <Timeline
            data={ACADEMICS}
            heading="Education & Academic Journey"
            subheading="From foundational studies in Purba Medinipur to computer applications and operations management."
          />
        </div>
      </m.section>
    </LazyMotion>
  );
}