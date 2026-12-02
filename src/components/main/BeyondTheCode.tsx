"use client";

import dynamic from "next/dynamic";
import { domAnimation, LazyMotion, m } from "motion/react";
import { StickyScroll } from "../ui/sticky-scroll-reveal";
import { AuroraText } from "../ui/aurora-text";
import {
  Disc3,
  Film,
  Gamepad2,
  Gauge,
  Globe2,
  Headphones,
  Languages,
  Sparkles,
} from "lucide-react";

const GradientWaves = dynamic(() => import("../GradientWaves"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-linear-to-br from-cyan-950/70 via-[#090c14] to-indigo-950/70" />
  ),
});

const Hyperspeed = dynamic(() => import("../Hyperspeed"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-linear-to-br from-fuchsia-950/60 via-[#0c0914] to-purple-950/60" />
  ),
});

const Lightfall = dynamic(() => import("../Lightfall"), {
  ssr: false,
  loading: () => <div className="size-full rounded-full bg-emerald-950/20" />,
});

const Aurora = dynamic(() => import("../Aurora"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-linear-to-br from-rose-950/60 via-[#110a0d] to-amber-950/50" />
  ),
});

const content = [
  {
    title: "Lossless Audio",
    description:
      "Music is my daily reset between deep coding sessions. I appreciate studio-accurate, natural sound signatures with clear vocal layering and instrument separation—listening to high-resolution lossless audio and instrument-dense tracks to stay in flow.",
    content: (
      <div className="relative flex size-full flex-col justify-between overflow-hidden bg-[#090c14] text-white select-none">
        <GradientWaves className="pointer-events-none absolute inset-0 size-full " />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/80 via-black/25 to-black/35" />

        <div className="absolute w-full h-full top-0 left-0 p-2 md:p-10 z-10 flex flex-col justify-between gap-2 shrink-0">
          <div className="w-full flex justify-between">
            <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-cyan-400/35 bg-black/55 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-cyan-300 backdrop-blur-md">
              <Headphones className="size-3.5 shrink-0" />
              <span>Hi-Res Lossless</span>
            </span>
            <span className="shrink-0 whitespace-nowrap rounded-full border border-white/10 bg-black/55 px-2.5 py-1 font-mono text-[10px] text-neutral-300 backdrop-blur-md">
              24-bit / 96kHz
            </span>
          </div>

          <div className="w-full flex shrink-0 items-center justify-between gap-3 rounded-2xl border border-white/15 bg-black/55 px-4 py-3.5 backdrop-blur-md">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-300">
                <Disc3 className="size-5 animate-spin animation-duration:6s" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">
                  Studio Separation
                </p>
                <p className="truncate text-xs text-neutral-300">
                  Instruments · Vocals · Natural Tuning
                </p>
              </div>
            </div>
            <span className="size-2.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "Racing & Tactical Gaming",
    description:
      "From open-world driving sims to squad-based tactical matches, gaming sharpens split-second decision making, teamwork, and spatial awareness. I also enjoy manually tuning graphics settings to squeeze smooth, native high-FPS performance out of hardware.",
    content: (
      <div className="relative flex size-full flex-col justify-between overflow-hidden bg-[#0c0914] p-6 text-white select-none">
        <Hyperspeed className="absolute inset-0 size-full" />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-black/35" />

        <div className="relative z-10 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-fuchsia-400/35 bg-black/50 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-fuchsia-300 backdrop-blur-md">
            <Gamepad2 className="size-3.5" />
            Telemetry
          </span>
          <span className="rounded-full border border-emerald-400/25 bg-black/50 px-2.5 py-1 font-mono text-[10px] text-emerald-400 backdrop-blur-md">
            ● 90 FPS NATIVE
          </span>
        </div>

        <div className="relative z-10 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-white/15 bg-black/55 p-3.5 backdrop-blur-md">
            <div className="flex items-center gap-1.5 text-fuchsia-300">
              <Gauge className="size-3.5" />
              <span className="font-mono text-[10px] uppercase">Precision</span>
            </div>
            <p className="mt-1 text-sm font-bold text-white">Sim Racing</p>
            <p className="text-xs text-neutral-300">Lines &amp; Tuning</p>
          </div>

          <div className="rounded-2xl border border-white/15 bg-black/55 p-3.5 backdrop-blur-md">
            <div className="flex items-center gap-1.5 text-violet-300">
              <Sparkles className="size-3.5" />
              <span className="font-mono text-[10px] uppercase">Reflex</span>
            </div>
            <p className="mt-1 text-sm font-bold text-white">Tactical Squad</p>
            <p className="text-xs text-neutral-300">Comms &amp; Strategy</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "Japanese & Global Craft",
    description:
      "Beyond programming languages, I actively study Japanese on the JLPT track—practicing kanji, grammar, and conversational fluency. Navigating multiple languages gives me a deeper perspective on building accessible, cross-cultural user experiences.",
    content: (
      <div className="relative flex size-full flex-col justify-between overflow-hidden p-6 text-white select-none">
        <div className="w-full h-full top-0 left-0 absolute">
          <Lightfall colors={["#ffffff","#40ffaa","#4079ff","#ffd93d","#ff6b6b","#06b6d4","#f97316","#ec4899"]} className="inset-0! max-w-none! opacity-95" />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/75 via-transparent to-black/35" />

        <div className="relative z-10 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-black/50 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-emerald-300 backdrop-blur-md">
            <Languages className="size-3.5" />
            JLPT Track
          </span>
          <Globe2 className="size-4 text-emerald-400/80" />
        </div>

        <div className="relative z-10 rounded-2xl border border-white/15 bg-black/60 p-4 backdrop-blur-md">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-300">
            NIHONGO // 言語
          </p>
          <p className="mt-1 text-xl font-bold tracking-tight text-white">
            日本語を勉強中
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {["English", "日本語 (N4)", "Hindi", "Bengali"].map((lang) => (
              <span
                key={lang}
                className="rounded-md border border-white/10 bg-white/10 px-2 py-0.5 font-mono text-[10px] text-neutral-200"
              >
                {lang}
              </span>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "Anime & Visual Storytelling",
    description:
      "Emotional dramas and well-crafted fantasy anime inspire how I think about pacing, micro-interactions, and atmosphere. Great storytelling—just like great frontend engineering—is all about timing, contrast, and knowing when to keep things subtle.",
    content: (
      <div className="relative flex size-full flex-col justify-between overflow-hidden bg-[#110a0d] p-6 text-white select-none">
        <div className="pointer-events-none absolute inset-0 opacity-85">
          <Aurora
            colorStops={["#f43f5e", "#f59e0b", "#8b5cf6"]}
            amplitude={1.0}
            blend={0.55}
            speed={0.7}
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/80 via-black/25 to-black/35" />

        <div className="relative z-10 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/35 bg-black/50 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-rose-300 backdrop-blur-md">
            <Film className="size-3.5" />
            Visual Craft
          </span>
          <span className="rounded-full border border-amber-400/25 bg-black/45 px-2.5 py-1 font-mono text-[10px] text-amber-300 backdrop-blur-md">
            24 FPS // CINEMA
          </span>
        </div>

        <div className="relative z-10 rounded-2xl border border-white/15 bg-black/55 p-4 backdrop-blur-md">
          <p className="text-sm font-semibold text-white">
            Atmosphere &amp; Pacing
          </p>
          <p className="mt-1 text-xs leading-relaxed text-neutral-300">
            Translating framing, color mood, and narrative rhythm into
            expressive web interfaces.
          </p>
          <p className="mt-2.5 font-mono text-[10px] text-rose-300">
            DRAMA · FANTASY · SLICE OF LIFE
          </p>
        </div>
      </div>
    ),
  },
];

function BeyondTheCode() {
  const containerVariant = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  return (
    <LazyMotion features={domAnimation}>
      <m.section
        variants={containerVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ amount: 0.15, once: false }}
        id="beyond"
        className="relative w-full overflow-x-clip py-16 md:py-24 px-4 sm:px-10 md:px-16 flex flex-col items-center"
      >
        <div className="mb-10 w-full max-w-7xl text-center lg:text-left">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-neutral-500">
           // Life Outside The IDE
          </span>
          <h2 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Beyond <AuroraText>The</AuroraText> Code
          </h2>
        </div>

        <div className="w-full">
          <StickyScroll content={content} />
        </div>
      </m.section>
    </LazyMotion>
  );
}

export default BeyondTheCode;
