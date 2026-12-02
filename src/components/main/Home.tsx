"use client";

import { LazyMotion, domAnimation, m } from "motion/react";
import { useTranslations } from "next-intl";
import DisplacementSphere from "../DisplacementSphere";
import { HyperText } from "../ui/hyper-text";
import { TypingAnimation } from "../ui/typing-animation";
import { AuroraText } from "../ui/aurora-text";
import { useCommon } from "@/store/useCommon";

const KATAKANA_SET = "ソウガタブニア".split("");

const containerVariant = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

function Home() {
  const t = useTranslations();
  const {setCurrentSection} = useCommon();

  return (
    <LazyMotion features={domAnimation}>
      <m.section
        variants={containerVariant}
        initial="hidden"
        whileInView="visible"
        onViewportEnter={() => setCurrentSection("#home")}
        viewport={{ amount: 0.2, once: false }}
        id="home"
        className="relative w-full h-full min-h-svh overflow-hidden"
      >
        {/* 3D Background */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <DisplacementSphere />
        </div>

        {/* Vertical Japanese Watermark (stays centered & upright on all screen heights) */}
        {/* <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-1/2 -translate-y-1/2 right-2 sm:right-6 md:right-8 z-0"
        >
          <h2 className="hidden md:block text-white/10 md:text-white/20 text-5xl sm:text-7xl lg:text-9xl font-bold [writing-mode:vertical-rl] tracking-widest">
            ホーム
          </h2>
        </div> */}

        {/* Foreground Hero Typography */}
        <div className="relative z-10 w-full h-full flex flex-col justify-center px-6 sm:px-12 md:pl-20 lg:pl-40 pb-12 md:pb-20">
          <m.div variants={itemVariant}>
            <HyperText
              characterSet={KATAKANA_SET}
              duration={1500}
              as="h3"
              startOnView
              className="text-gray-400 font-medium text-base sm:text-xl md:text-2xl lg:text-3xl mb-2"
            >
              Sougata Bhunia
            </HyperText>
          </m.div>

          <m.div
            variants={itemVariant}
            className="flex items-center gap-1.5 sm:gap-2.5 md:gap-3"
          >
            <h4 className="text-white/80 md:translate-y-2 text-[10px] sm:text-xs md:text-sm lg:text-base tracking-widest uppercase leading-none [writing-mode:vertical-rl] rotate-180 select-none shrink-0">
              Software
            </h4>

            <TypingAnimation
              as="h1"
              className="text-white text-5xl sm:text-7xl md:text-8xl lg:text-9xl leading-none pr-3 sm:pr-6 lg:pr-10 shrink-0"
            >
              Engineer
            </TypingAnimation>

            <hr className="border-0 h-px bg-white/40 flex-1 max-w-15 sm:max-w-35 md:max-w-50 lg:max-w-[30%]" />
          </m.div>

          <m.div variants={itemVariant}>
            <h1 className="text-white/50 text-4xl sm:text-6xl md:text-7xl lg:text-8xl pt-2 sm:pt-4 lg:pt-5 pl-6 sm:pl-20 md:pl-36 lg:pl-60 leading-none">
              + <AuroraText>{t("title")}</AuroraText>
            </h1>
          </m.div>
        </div>
      </m.section>
    </LazyMotion>
  );
}

export default Home;
