"use client";

import React from "react";
import {
  Code,
  Database,
  Folder,
  Globe,
  Layers3,
  Leaf,
  Plus,
  Server,
  Share,
  Terminal,
} from "lucide-react";

const TRAFFIC_LIGHTS = ["bg-[#ff5f56]", "bg-[#ffbd2e]", "bg-[#27c93f]"];

// 11 cols x 7 rows = 77 tactile 3D cubes; warm lit cluster near center-bottom
const CUBES = Array.from({ length: 77 }, (_, i) => i);
const WARM_LIT_CUBES = new Set([37, 38, 48, 49, 50, 59, 60, 61, 70, 71]);
const SOFT_LIT_CUBES = new Set([26, 27, 36, 39, 47, 51, 58, 62, 69, 72]);

function TechBadge({
  icon,
  label,
  badgeBg,
}: {
  icon: React.ReactNode;
  label: string;
  badgeBg: string;
}) {
  return (
    <span className="inline-flex items-center gap-1 align-middle whitespace-nowrap">
      <span
        className={`inline-flex size-3.5 items-center justify-center rounded-full shadow-sm ${badgeBg}`}
      >
        {icon}
      </span>
      <span className="font-bold text-white">{label}</span>
    </span>
  );
}

function Backend() {
  return (
    <div className="w-[90%] h-[85%] flex flex-col bg-[#09090b] rounded-md border border-white/10 shadow-xl shadow-black/40 overflow-hidden select-none">
      {/* Dark Safari Browser Top Bar */}
      <div className="w-full h-6 shrink-0 bg-[#16161a] border-b border-white/10 flex justify-between items-center px-2">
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

        <div className="flex-1 mx-4 max-w-52 bg-[#0d0d10] px-2 py-0.5 text-[7px] text-neutral-400 text-center truncate rounded-xs border border-white/10">
          https://sougata-bhunia.dev/backend
        </div>

        <div className="flex gap-2 items-center text-neutral-500">
          <Share size={9} />
          <Plus size={9} />
          <Layers3 size={9} />
        </div>
      </div>

      {/* Interactive 3D Cube Grid Viewport */}
      <div className="relative flex-1 min-h-0 w-full overflow-hidden bg-[#060608] flex flex-col items-center justify-center px-5 py-3">
        {/* Background 3D Beveled Cubes */}
        <div
          style={{
            transform: "perspective(420px) rotateX(28deg) scale(1.28)",
          }}
          className="absolute inset-0 grid grid-cols-11 grid-rows-7 gap-1 p-1"
        >
          {CUBES.map((idx) => {
            const isHot = WARM_LIT_CUBES.has(idx);
            const isWarm = SOFT_LIT_CUBES.has(idx);

            return (
              <div
                key={idx}
                className={`rounded-[3px] border border-b-[3px] transition-all duration-300 hover:bg-orange-500/45 hover:border-orange-400/70 hover:shadow-[0_0_12px_rgba(249,115,22,0.6)] hover:-translate-y-0.5 ${
                  isHot
                    ? "bg-[#3d170f] border-orange-500/40 border-b-[#1a0905] shadow-[0_0_10px_rgba(234,88,12,0.35)]"
                    : isWarm
                      ? "bg-[#23100c] border-orange-500/20 border-b-[#0e0605]"
                      : "bg-[#121216] border-white/6 border-b-[#050507]"
                }`}
              />
            );
          })}
        </div>

        {/* Soft Edge Vignette (pointer-events-none so cubes remain hoverable) */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(5,5,7,0.88)_95%)]" />

        {/* Foreground Content (Matches Aceternity Inline Badge Layout) */}
        <div className="pointer-events-none relative z-10 flex max-w-88 flex-col items-center text-center gap-2.5">
          {/* Status Pill */}
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-black/70 px-2.5 py-0.5 font-mono text-[6.5px] uppercase tracking-widest text-amber-300 backdrop-blur-md">
            <span className="size-1.5 rounded-full bg-amber-400 animate-pulse" />
            03 // Backend · Actively Learning
          </span>

          {/* Bold Inline-Icon Statement */}
          <h3 className="text-[11px] sm:text-[12px] font-semibold tracking-tight leading-[1.65] text-neutral-200 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
            Building APIs &amp; data layers with{" "}
            <TechBadge
              label="Node.js"
              badgeBg="bg-emerald-500 text-neutral-950"
              icon={<Server size={8} />}
            />
            ,{" "}
            <TechBadge
              label="Express.js"
              badgeBg="bg-white text-neutral-950"
              icon={<Terminal size={8} />}
            />
            ,{" "}
            <TechBadge
              label="PostgreSQL"
              badgeBg="bg-sky-500 text-white"
              icon={<Database size={8} />}
            />{" "}
            and{" "}
            <TechBadge
              label="MongoDB"
              badgeBg="bg-green-500 text-neutral-950"
              icon={<Leaf size={8} />}
            />
            .
          </h3>

          {/* Subtext */}
          <p className="max-w-72 text-[7.5px]! leading-relaxed! text-neutral-400">
            Transitioning from frontend architecture into full-stack systems—learning
            RESTful routing, authentication, relational schemas, and document modeling.
          </p>

          {/* Dual Bottom Pills */}
          <div className="pointer-events-auto mt-0.5 flex items-center gap-2">
            <span className="rounded-full bg-white px-2.5 py-1 text-[7px] font-semibold text-neutral-950 shadow-sm">
              MERN + SQL Track
            </span>
            <span className="rounded-full border border-white/15 bg-black/65 px-2.5 py-1 text-[7px] font-medium text-neutral-200 backdrop-blur-md">
              REST APIs &amp; Auth
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Backend;