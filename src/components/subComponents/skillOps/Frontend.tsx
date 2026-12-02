"use client";

import React from "react";
import { motion } from "motion/react";
import {
  Code,
  Folder,
  Globe,
  Layers,
  Layers3,
  Plus,
  Share,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";

const TRAFFIC_LIGHTS = ["bg-[#ff5f56]", "bg-[#ffbd2e]", "bg-[#27c93f]"];

const PILLARS = [
  {
    icon: Layers,
    label: "Frameworks",
    items: "React.js · Next.js · React Native",
  },
  {
    icon: Workflow,
    label: "State & Cache",
    items: "Redux Toolkit · Zustand · TanStack · Context",
  },
  {
    icon: Zap,
    label: "UI & Motion",
    items: "Tailwind CSS · Motion · MUI · Shadcn",
  },
];

interface SkillMarkProps {
  children: React.ReactNode;
  variant?: "highlight" | "underline";
  color: string;
  delay?: number;
}

/** Pure Motion highlight/underline that never drifts inside scaled 3D containers */
function SkillMark({
  children,
  variant = "highlight",
  color,
  delay = 0,
}: SkillMarkProps) {
  return (
    <span className="relative inline-block px-0.5 font-semibold text-neutral-950 whitespace-nowrap">
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.4, delay, ease: "easeOut" }}
        style={{ backgroundColor: color, transformOrigin: "left center" }}
        className={
          variant === "highlight"
            ? "pointer-events-none absolute inset-x-0 bottom-0.5 h-[72%] z-0 rounded-xs"
            : "pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] z-0 rounded-full"
        }
      />
      <span className="relative z-10">{children}</span>
    </span>
  );
}

function Frontend() {
  return (
    <div className="w-[90%] h-[85%] flex flex-col bg-white rounded-md shadow-xl shadow-black/25 overflow-hidden select-none">
      {/* Browser Top Bar */}
      <div className="w-full h-6 shrink-0 bg-neutral-100 border-b border-neutral-200/80 flex justify-between items-center px-2">
        <div className="flex gap-3 items-center">
          <div className="flex gap-1 items-center">
            {TRAFFIC_LIGHTS.map((color) => (
              <span key={color} className={`size-1.5 rounded-full ${color}`} />
            ))}
          </div>

          <div className="flex gap-2 items-center text-neutral-400">
            <Folder size={10} />
            <Code size={10} />
            <Globe size={9} />
          </div>
        </div>

        <div className="flex-1 mx-4 max-w-52 bg-white px-2 py-0.5 text-[7px] text-neutral-500 text-center truncate rounded-xs border border-neutral-200">
          https://sougata-bhunia.dev/frontend
        </div>

        <div className="flex gap-2 items-center text-neutral-400">
          <Share size={9} />
          <Plus size={9} />
          <Layers3 size={9} />
        </div>
      </div>

      {/* Editorial Dot-Grid Page Body */}
      <div className="flex-1 min-h-0 w-full bg-white bg-[radial-gradient(#e5e7eb_0.75px,transparent_0.75px)] bg-size-[10px_10px] px-4 py-2.5 flex flex-col justify-between gap-2 overflow-hidden">
        {/* Top Header */}
        <div className="flex items-end justify-between border-b border-neutral-200/80 pb-1.5 shrink-0">
          <div>
            <p className="font-mono text-[6.5px]! uppercase tracking-widest text-neutral-400">
              02 // Frontend Engineering
            </p>
            <h3 className="text-[11px] font-bold tracking-tight text-neutral-900 leading-tight">
              Interfaces Built for Speed &amp; Clarity
            </h3>
          </div>

          <span className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-1.5 py-0.5 text-[6.5px] font-semibold text-sky-700">
            <Sparkles size={7} />
            Primary Stack
          </span>
        </div>

        {/* Highlighted Narrative Prose */}
        <div className="flex flex-col gap-2">
          <p className="text-[8.5px]! leading-[1.8]! text-neutral-700">
            I build responsive web and mobile products with{" "}
            <SkillMark color="#bae6fd" delay={0.05}>
              React.js
            </SkillMark>
            ,{" "}
            <SkillMark variant="underline" color="#0284c7" delay={0.12}>
              Next.js
            </SkillMark>
            , and{" "}
            <SkillMark color="#e0e7ff" delay={0.18}>
              React Native
            </SkillMark>
            —combining utility-first design in{" "}
            <SkillMark color="#a5f3fc" delay={0.24}>
              Tailwind CSS
            </SkillMark>{" "}
            with{" "}
            <SkillMark variant="underline" color="#f59e0b" delay={0.3}>
              Framer Motion
            </SkillMark>{" "}
            and{" "}
            <span className="font-semibold text-neutral-900">Material UI</span>.
          </p>

          <p className="text-[8.5px]! leading-[1.8]! text-neutral-700">
            For predictable data flows, I orchestrate client state across{" "}
            <SkillMark color="#ede9fe" delay={0.36}>
              Redux Toolkit
            </SkillMark>
            ,{" "}
            <SkillMark variant="underline" color="#eab308" delay={0.42}>
              Zustand
            </SkillMark>
            , and{" "}
            <SkillMark variant="underline" color="#f97316" delay={0.48}>
              Context API
            </SkillMark>
            , while using{" "}
            <SkillMark color="#bbf7d0" delay={0.54}>
              TanStack Query
            </SkillMark>{" "}
            for server caching and background sync.
          </p>
        </div>

        {/* Bottom 3-Column Architecture Strip */}
        <div className="grid grid-cols-3 gap-1.5 pt-0.5 shrink-0">
          {PILLARS.map(({ icon: Icon, label, items }) => (
            <div
              key={label}
              className="rounded-sm border border-neutral-200/90 bg-white/95 px-2 py-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
            >
              <div className="flex items-center gap-1 text-neutral-900">
                <Icon size={8} className="text-sky-600 shrink-0" />
                <span className="text-[7px] font-bold tracking-tight">
                  {label}
                </span>
              </div>
              <p className="mt-0.5 text-[6px]! leading-snug! text-neutral-500">
                {items}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Frontend;