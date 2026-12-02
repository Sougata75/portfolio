"use client";

import {
  Code,
  Folder,
  Globe,
  Layers3,
  Plus,
  Share,
  Sparkles,
} from "lucide-react";

interface LanguageSpec {
  code: string;
  name: string;
  version: string;
  summary: string;
  highlights: string[];
  badgeStyle: string;
  barColor: string;
  level: string;
}

const LANGUAGES: LanguageSpec[] = [
  {
    code: "JS",
    name: "JavaScript",
    version: "ES6+",
    summary:
      "Async workflows, closures, DOM orchestration, and clean data manipulation.",
    highlights: ["Async/Await", "ES2024", "DSA"],
    badgeStyle: "bg-amber-400/20 text-amber-700 border-amber-400/40",
    barColor: "bg-amber-400",
    level: "w-[92%]",
  },
  {
    code: "TS",
    name: "TypeScript",
    version: "Strict",
    summary:
      "End-to-end type safety, reusable generics, and scalable app contracts.",
    highlights: ["Generics", "Type Guards", "Interfaces"],
    badgeStyle: "bg-blue-500/15 text-blue-700 border-blue-500/30",
    barColor: "bg-blue-500",
    level: "w-[88%]",
  },
  {
    code: "H5",
    name: "HTML5",
    version: "Semantic",
    summary:
      "Accessible document architecture, clean form flows, and SEO foundations.",
    highlights: ["Semantic DOM", "A11y", "SEO"],
    badgeStyle: "bg-orange-500/15 text-orange-700 border-orange-500/30",
    barColor: "bg-orange-500",
    level: "w-[95%]",
  },
  {
    code: "C3",
    name: "CSS3",
    version: "Modern",
    summary:
      "Responsive Grid/Flex layouts, custom properties, and GPU 3D transforms.",
    highlights: ["Grid & Flex", "3D CSS", "Keyframes"],
    badgeStyle: "bg-sky-500/15 text-sky-700 border-sky-500/30",
    barColor: "bg-sky-500",
    level: "w-[90%]",
  },
];

const TRAFFIC_LIGHTS = ["bg-[#ff5f56]", "bg-[#ffbd2e]", "bg-[#27c93f]"];

function Languages() {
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
          https://sougata-bhunia.dev/languages
        </div>

        <div className="flex gap-2 items-center text-neutral-400">
          <Share size={9} />
          <Plus size={9} />
          <Layers3 size={9} />
        </div>
      </div>

      {/* Browser Page Content */}
      <div className="flex-1 min-h-0 w-full bg-neutral-50/70 px-3 py-2.5 flex flex-col gap-2 overflow-hidden">
        {/* Mini Page Header */}
        <div className="flex items-end justify-between border-b border-neutral-200/70 pb-1.5 shrink-0">
          <div>
            <p className="font-mono text-[6.5px] uppercase tracking-widest text-neutral-400">
              01 // Core Stack
            </p>
            <h3 className="text-[11px] font-bold tracking-tight text-neutral-900 leading-tight">
              Programming Languages
            </h3>
          </div>

          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 text-[6.5px] font-semibold text-emerald-700">
            <Sparkles size={7} />
            4 Core Languages
          </span>
        </div>

        {/* 2x2 Language Bento Grid */}
        <div className="flex-1 min-h-0 grid grid-cols-2 grid-rows-2 gap-2">
          {LANGUAGES.map((lang) => (
            <div
              key={lang.name}
              className="group flex flex-col justify-between rounded-md border border-neutral-200/90 bg-white p-2 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-200 hover:border-neutral-300 hover:shadow-sm"
            >
              {/* Card Top Row */}
              <div className="flex items-center justify-between gap-1">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span
                    className={`flex size-5 shrink-0 items-center justify-center rounded-sm border font-mono text-[7.5px] font-bold ${lang.badgeStyle}`}
                  >
                    {lang.code}
                  </span>
                  <span className="truncate text-[9.5px] font-bold text-neutral-900">
                    {lang.name}
                  </span>
                </div>

                <span className="shrink-0 rounded-xs bg-neutral-100 px-1 py-0.5 font-mono text-[6px] font-medium text-neutral-500">
                  {lang.version}
                </span>
              </div>

              {/* Short Description */}
              <p className="text-[7px] leading-snug text-neutral-500 line-clamp-2">
                {lang.summary}
              </p>

              {/* Micro Tags + Proficiency Bar */}
              <div className="flex flex-col gap-1.5">
                <div className="flex flex-wrap gap-1">
                  {lang.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-xs border border-neutral-200/80 bg-neutral-50 px-1 py-0.5 text-[6px] font-medium text-neutral-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="h-0.5 w-full overflow-hidden rounded-full bg-neutral-100">
                  <div className={`h-full rounded-full ${lang.barColor} ${lang.level}`} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Languages;