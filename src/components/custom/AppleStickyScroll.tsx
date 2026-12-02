"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ProjectInterface } from "@/typescript/interface/project.interface";

interface AppleStickyScrollProps {
  projects: ProjectInterface[];
  /** Scroll distance per project in vh (default: 105) */
  travel?: number;
  /** Route prefix for the detailed case study page (default: "/projects") */
  caseStudyBasePath?: string;
  /** Accent color for dashes and subtle highlights (default: "#00d3f2") */
  accentColor?: string;
  /** Optional explicit scroll container ref; auto-detects overflow-y parent if omitted */
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
  imagePosition?: "left" | "right";
  className?: string;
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

function getFrameRange(index: number, total: number) {
  if (total <= 1) {
    return {
      input: [0, 1],
      opacity: [1, 1],
      y: [0, 0],
      scale: [1, 1],
      blur: ["blur(0px)", "blur(0px)"],
    };
  }

  const step = 1 / (total - 1);
  const center = index * step;
  const hold = step * 0.22;

  if (index === 0) {
    return {
      input: [0, hold, step - hold],
      opacity: [1, 1, 0],
      y: [0, 0, -28],
      scale: [1, 1.03, 1.08],
      blur: ["blur(0px)", "blur(0px)", "blur(6px)"],
    };
  }

  if (index === total - 1) {
    return {
      input: [1 - step + hold, 1 - hold, 1],
      opacity: [0, 1, 1],
      y: [28, 0, 0],
      scale: [0.95, 1, 1.03],
      blur: ["blur(6px)", "blur(0px)", "blur(0px)"],
    };
  }

  return {
    input: [
      center - step + hold,
      center - hold,
      center + hold,
      center + step - hold,
    ],
    opacity: [0, 1, 1, 0],
    y: [28, 0, 0, -28],
    scale: [0.95, 1, 1.03, 1.08],
    blur: ["blur(6px)", "blur(0px)", "blur(0px)", "blur(6px)"],
  };
}

interface FrameLayerProps {
  project: ProjectInterface;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reducedMotion: boolean;
  accentColor: string;
  caseStudyBasePath: string;
}

function ImageLayer({
  project,
  index,
  total,
  progress,
  reducedMotion,
}: Omit<FrameLayerProps, "accentColor" | "caseStudyBasePath">) {
  const range = getFrameRange(index, total);

  const opacity = useTransform(progress, range.input, range.opacity);
  const scale = useTransform(
    progress,
    range.input,
    reducedMotion ? range.scale.map(() => 1) : range.scale
  );
  const filter = useTransform(
    progress,
    range.input,
    reducedMotion ? range.blur.map(() => "blur(0px)") : range.blur
  );

  return (
    <motion.div
      style={{ opacity, scale, filter }}
      className="absolute inset-0 will-change-[transform,opacity,filter]"
    >
      <img
        src={project.preview_image}
        alt={project.title}
        className="h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/45 via-transparent to-black/10" />
    </motion.div>
  );
}

function CopyLayer({
  project,
  index,
  total,
  progress,
  reducedMotion,
  accentColor,
  caseStudyBasePath,
}: FrameLayerProps) {
  const range = getFrameRange(index, total);

  const opacity = useTransform(progress, range.input, range.opacity);
  const y = useTransform(
    progress,
    range.input,
    reducedMotion ? range.y.map(() => 0) : range.y
  );
  const filter = useTransform(
    progress,
    range.input,
    reducedMotion ? range.blur.map(() => "blur(0px)") : range.blur
  );

  // Ensures only the currently visible project's buttons receive clicks
  const pointerEvents = useTransform(opacity, (v) =>
    v > 0.5 ? "auto" : "none"
  );
  const zIndex = useTransform(opacity, (v) => (v > 0.5 ? 20 : 0));

  const indexLabel = `${String(index + 1).padStart(2, "0")} / ${String(
    total
  ).padStart(2, "0")}`;

  return (
    <motion.div
      style={{ opacity, y, filter, pointerEvents, zIndex }}
      className="absolute inset-0 flex flex-col justify-center will-change-[transform,opacity,filter]"
    >
      {/* Index + Production Status */}
      <div className="mb-3 flex items-center gap-3 text-xs font-mono tracking-widest text-neutral-500">
        <span>{indexLabel}</span>
        {project.isProduction && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Production
          </span>
        )}
      </div>

      {/* Accent Dash + Title */}
      <div className="flex items-center gap-3 sm:gap-4">
        <span
          className="h-[2.5px] w-6 sm:w-8 shrink-0 rounded-full"
          style={{ backgroundColor: accentColor }}
        />
        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
          {project.title}
        </h3>
      </div>

      {/* Overview */}
      <p className="mt-3 sm:mt-4 text-sm sm:text-[15px] lg:text-base leading-relaxed text-neutral-400 line-clamp-5 sm:line-clamp-none">
        {project.overview}
      </p>

      {/* Tech Stack Pills */}
      {project.tech_stack && project.tech_stack.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech_stack.map((tech, idx) => (
            <span
              key={`${project.id}-tech-${idx}`}
              className="rounded-full border border-white/10 bg-white/4 px-3 py-1 text-[11px] sm:text-xs font-medium text-neutral-300"
            >
              {tech}
            </span>
          ))}
        </div>
      )}

      {/* Action Buttons: Live Project + Detailed Case Study */}
      <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
        {project.live_url && (
          <a
            href={project.live_url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-black transition-all duration-300 hover:bg-cyan-400"
          >
            <span>Live Project</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        )}

        <Link
          href={`${caseStudyBasePath}/${project.id}`}
          className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/3 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-all duration-300 hover:border-cyan-400/60 hover:bg-cyan-400/10 hover:text-cyan-300"
        >
          <span>Case Study</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.div>
  );
}

interface StickyStageProps {
  projects: ProjectInterface[];
  travel: number;
  containerRef?: React.RefObject<HTMLElement | null>;
  imagePosition: "left" | "right";
  accentColor: string;
  caseStudyBasePath: string;
  className?: string;
}

function StickyStage({
  projects,
  travel,
  containerRef,
  imagePosition,
  accentColor,
  caseStudyBasePath,
  className = "",
}: StickyStageProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: trackRef,
    container: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 34,
    mass: 0.2,
  });

  const activeProgress = reducedMotion ? scrollYProgress : smoothProgress;
  const totalHeightVh = Math.max(100, projects.length * travel);

  return (
    <div
      ref={trackRef}
      style={{ height: `${totalHeightVh}vh` }}
      className={`relative w-full ${className}`}
    >
      <div className="sticky top-0 flex h-svh w-full items-center justify-center px-6 sm:px-10 md:px-16">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-6 sm:gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
          {/* Pinned Preview Image Frame */}
          <div
            className={`relative w-full overflow-hidden rounded-2xl border border-white/10 bg-neutral-900 shadow-2xl shadow-black/70 aspect-16/10 md:aspect-[4/4.4] max-h-[32vh] md:max-h-[70vh] ${
              imagePosition === "right" ? "md:order-2" : "md:order-1"
            }`}
          >
            {projects.map((project, idx) => (
              <ImageLayer
                key={project.id}
                project={project}
                index={idx}
                total={projects.length}
                progress={activeProgress}
                reducedMotion={reducedMotion}
              />
            ))}
          </div>

          {/* Scrubbed Project Details Stack */}
          <div
            className={`relative min-h-80 sm:min-h-90 md:min-h-100 w-full ${
              imagePosition === "right" ? "md:order-1" : "md:order-2"
            }`}
          >
            {projects.map((project, idx) => (
              <CopyLayer
                key={project.id}
                project={project}
                index={idx}
                total={projects.length}
                progress={activeProgress}
                reducedMotion={reducedMotion}
                accentColor={accentColor}
                caseStudyBasePath={caseStudyBasePath}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AppleStickyScroll({
  projects,
  travel = 105,
  caseStudyBasePath = "/projects",
  accentColor = "#00d3f2",
  scrollContainerRef,
  imagePosition = "left",
  className = "",
}: AppleStickyScrollProps) {
  const probeRef = useRef<HTMLDivElement>(null);
  const autoContainerRef = useRef<HTMLElement | null>(null);
  const [resolvedKey, setResolvedKey] = useState<string>("init");

  useEffect(() => {
    if (scrollContainerRef) {
      setResolvedKey("external");
      return;
    }

    const found = findScrollParent(probeRef.current);
    autoContainerRef.current = found;
    setResolvedKey(found ? "embedded" : "window");
  }, [scrollContainerRef]);

  if (!projects || projects.length === 0) return null;

  const activeContainerRef =
    scrollContainerRef ??
    (resolvedKey === "embedded" ? autoContainerRef : undefined);

  return (
    <div ref={probeRef} className="relative w-full">
      <StickyStage
        key={`${resolvedKey}-${projects.length}`}
        projects={projects}
        travel={travel}
        containerRef={activeContainerRef}
        imagePosition={imagePosition}
        accentColor={accentColor}
        caseStudyBasePath={caseStudyBasePath}
        className={className}
      />
    </div>
  );
}