"use client";

import {
  Box,
  Cloud,
  Code,
  Folder,
  GitBranch,
  Globe,
  Layers3,
  Plus,
  Share,
  Zap,
} from "lucide-react";
import Aurora from "@/components/Aurora";
import GlassIcons from "@/components/GlassIcons";

const TRAFFIC_LIGHTS = ["bg-[#ff5f56]", "bg-[#ffbd2e]", "bg-[#27c93f]"];

const DEVOPS_ITEMS = [
  {
    icon: <Box className="size-4.5 text-white" />,
    color: "blue",
    label: "Docker",
  },
  {
    icon: <Cloud className="size-4.5 text-white" />,
    color: "orange",
    label: "AWS S3",
  },
  {
    icon: <Zap className="size-4.5 text-white" />,
    color: "red",
    label: "Redis",
  },
  {
    icon: <GitBranch className="size-4.5 text-white" />,
    color: "green",
    label: "Git",
  },
];

const SKILL_STATUS = [
  { name: "Docker", status: "Learning", learning: true },
  { name: "AWS S3", status: "Learning", learning: true },
  { name: "Redis", status: "Learning", learning: true },
  { name: "Git", status: "Core", learning: false },
];

function Devops() {
  return (
    <div className="w-[90%] h-[85%] flex flex-col bg-[#06070b] rounded-md border border-white/10 shadow-xl shadow-black/40 overflow-hidden select-none">
      {/* Dark Safari Browser Top Bar */}
      <div className="w-full h-6 shrink-0 bg-[#14151a] border-b border-white/10 flex justify-between items-center px-2">
        <div className="flex gap-3 items-center">
          <div className="flex gap-1 items-center">
            {TRAFFIC_LIGHTS.map((color) => (
              <span key={color} className={`size-1.5 rounded-full ${color}`} />
            ))}
          </div>

          <div className="flex gap-2 items-center text-neutral-500">
            <Folder size={10} />
            <Code size={10} />
            <Globe size={9} />
          </div>
        </div>

        <div className="flex-1 mx-4 max-w-52 bg-[#0c0d11] px-2 py-0.5 text-[7px] text-neutral-400 text-center truncate rounded-xs border border-white/10">
          https://sougata-bhunia.dev/devops
        </div>

        <div className="flex gap-2 items-center text-neutral-500">
          <Share size={9} />
          <Plus size={9} />
          <Layers3 size={9} />
        </div>
      </div>

      {/* Aurora + GlassIcons Content Area */}
      <div className="relative flex-1 min-h-0 w-full overflow-hidden bg-[#06070b] px-4 py-2.5 flex flex-col justify-between">
        {/* React Bits Aurora Shader Background */}
        <div className="pointer-events-none absolute inset-0 z-0 opacity-90">
          <Aurora
            colorStops={["#5227FF", "#7cff67", "#00d3f2"]}
            amplitude={1.0}
            blend={0.55}
            speed={0.8}
          />
        </div>

        {/* Subtle Bottom Vignette for Text & Status Contrast */}
        <div className="pointer-events-none absolute inset-0 z-0 bg-linear-to-b from-transparent via-[#06070b]/35 to-[#06070b]/95" />

        {/* Mini Page Header */}
        <div className="relative z-10 flex items-center justify-between shrink-0">
          <div>
            <p className="font-mono text-[6.5px]! uppercase tracking-widest text-white/65">
              04 // DevOps &amp; Tooling
            </p>
            <h3 className="text-[11px] font-bold tracking-tight text-white leading-tight">
              Cloud, Caching &amp; Containers
            </h3>
          </div>

          <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/35 bg-black/50 px-2 py-0.5 font-mono text-[6px] uppercase tracking-wider text-amber-300 backdrop-blur-md">
            <span className="size-1 rounded-full bg-amber-400 animate-pulse" />
            Exploring &amp; Learning
          </span>
        </div>

        {/* React Bits GlassIcons (Scaled for the Compact MacBook Viewport) */}
        <div className="relative z-10 flex flex-1 min-h-0 items-center justify-center">
          <div className="scale-[0.52] origin-center">
            <GlassIcons
              items={DEVOPS_ITEMS}
              className="grid-cols-4! py-0! gap-12!"
            />
          </div>
        </div>

        {/* Compact Bottom Status Strip */}
        <div className="relative z-10 flex flex-wrap items-center justify-center gap-1.5 shrink-0">
          {SKILL_STATUS.map((item) => (
            <span
              key={item.name}
              className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-black/55 px-2 py-0.5 text-[6.5px] font-medium text-neutral-200 backdrop-blur-md"
            >
              <span>{item.name}</span>
              <span className="text-white/25">·</span>
              <span
                className={
                  item.learning
                    ? "font-mono text-[6px] uppercase text-amber-300"
                    : "font-mono text-[6px] uppercase text-emerald-300"
                }
              >
                {item.status}
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Devops;