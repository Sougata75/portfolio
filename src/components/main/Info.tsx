"use client";

import { LazyMotion, domAnimation, m } from "motion/react";
import Tilt3D from "../custom/Tilt3D";
import SubInfo from "../subComponents/SubInfo";
import { useCommon } from "@/store/useCommon";

const HELLO_CHARS = "ソウガタ".split("");

const containerVariant = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariant = {
  hidden: { opacity: 0, x: -60, rotate: -4 },
  visible: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

function Info() {

  const {setCurrentSection} = useCommon();

  return (
    <LazyMotion features={domAnimation}>
      <m.section
        variants={containerVariant}
        initial="hidden"
        whileInView="visible"
        onViewportEnter={() => setCurrentSection("#info")}
        viewport={{ amount: 0.15, once: false }}
        id="info"
        className="relative w-full min-h-full overflow-x-clip py-8 pt-16 md:pt-0 md:py-16 px-6 sm:px-10 md:px-16 flex items-center"
      >
        {/* Vertical Japanese Watermark (matches Home.tsx) */}
        {/* <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-1/2 -translate-y-1/3 right-2 sm:right-6 md:right-8 z-0"
        >
          <h2 className="hidden md:block text-white/10 lg:text-white/20 text-5xl sm:text-7xl xl:text-9xl font-bold [writing-mode:vertical-rl] tracking-widest">
            インフォ
          </h2>
        </div> */}

        <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-10 items-center">
          {/* Left: Custom 3D Mouse-Tracking Portrait */}
          <m.div
            variants={cardVariant}
            className="relative flex items-center justify-center pl-4 sm:pl-6 lg:pl-0"
          >
            <Tilt3D
              maxTilt={5}
              scale={1.03}
              glass={false}
              glassClassName="rounded-4xl"
              className="bg-black/30 border-2 border-white/50 shadow-2xl shadow-cyan-400"
            >
              {/* Scales proportionally from mobile up to desktop (12:17 ratio) */}
              <div
                className="w-65 sm:w-85 md:w-95 xl:w-120 aspect-12/17 overflow-hidden bg-no-repeat grayscale-25"
                style={{
                  backgroundImage: `url('/self-2.png')`,
                  backgroundSize: "135%",
                  backgroundPosition: "50% 20%",
                }}
              />

              {/* Katakana scales down cleanly so it stays inside the phone viewport */}
              <h2 className="pointer-events-none absolute flex flex-col text-white text-4xl sm:text-5xl xl:text-7xl textShadow top-10 sm:top-16 xl:top-25 left-0 -translate-x-5 sm:-translate-x-6 xl:-translate-x-8 transform-[translateZ(50px)] drop-shadow-[0_12px_24px_rgba(0,0,0,0.85)] select-none leading-tight">
                {HELLO_CHARS.map((item, idx) => (
                  <span key={`${item}-${idx}`}>{item}</span>
                ))}
              </h2>
            </Tilt3D>
          </m.div>

          {/* Right: Bio / About Content */}
          <div className="w-full flex flex-col justify-center">
            <div className="w-full lg:w-[90%] xl:w-[82%]">
              <SubInfo />
            </div>
          </div>
        </div>
      </m.section>
    </LazyMotion>
  );
}

export default Info;