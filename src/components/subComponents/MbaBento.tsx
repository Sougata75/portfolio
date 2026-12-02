import { EDUCATION_IMAGES } from "@/services/json/academics";
import { GraduationCap, Layers, MapPin } from "lucide-react";
import { useTranslations } from "next-intl";


const FOCUS_AREAS = [
  "Operations Strategy",
  "Systems Architecture",
  "Process Optimization",
  "Business Workflows",
];

export default function MbaBento() {

    const t = useTranslations();

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
      {/* Main Narrative Tile */}
      <div className="md:col-span-7 flex flex-col justify-between rounded-2xl border border-white/10 bg-white/2.5 p-6 transition-colors duration-300 hover:border-cyan-400/35">
        <div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-cyan-300">
              <GraduationCap className="size-3.5" />
              Major: Operations Management
            </span>
            <span className="font-mono text-[11px] text-neutral-500">
              2024 — 2026
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Master in Business Administration (MBA)
          </h3>

          {/* Swap with your MBA university name (cut off at bottom of screenshot) */}
          <p className="mt-1.5 flex items-center gap-1.5 text-xs sm:text-sm font-medium text-neutral-300">
            <MapPin className="size-3.5 shrink-0 text-cyan-400/80" />
            <span>Mahakaushal University Jabalpur, India</span>
          </p>

          <p className="mt-4 text-sm leading-relaxed text-neutral-400">
            {t("academics.mba")}
          </p>
        </div>
      </div>

      {/* Tall Architectural Visual Tile */}
      <div className="group md:col-span-5 relative min-h-55 overflow-hidden rounded-2xl border border-white/10 bg-neutral-900">
        <img
          src={EDUCATION_IMAGES.mbaArchitecture}
          alt="Modern geometric glass architecture"
          loading="lazy"
          className="size-full object-cover grayscale-40 brightness-75 contrast-110 transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0 group-hover:brightness-90"
        />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/85 via-black/20 to-cyan-500/10" />
        <div className="absolute inset-x-4 bottom-4 flex items-end justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-cyan-400">
              Field of Study
            </p>
            <p className="text-sm font-semibold text-white">
              Operations Management
            </p>
          </div>
          <Layers className="size-4 text-white/60" />
        </div>
      </div>

      {/* Bottom-Left Mindset Bento Tile */}
      <div className="md:col-span-4 flex flex-col justify-between rounded-2xl border border-white/10 bg-linear-to-br from-cyan-500/8 via-white/2 to-transparent p-5">
        <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-400">
          Core Philosophy
        </span>
        <p className="my-3 text-2xl font-bold tracking-tight text-white">
          Code as an <span className="text-cyan-400">Asset</span>
        </p>
        <p className="text-xs leading-relaxed text-neutral-400">
          Aligning engineering architecture directly with business efficiency.
        </p>
      </div>

      {/* Bottom-Right Wide Visual + Focus Pills Tile */}
      <div className="group md:col-span-8 relative min-h-35 overflow-hidden rounded-2xl border border-white/10 bg-neutral-950 p-5 flex flex-col justify-between">
        <img
          src={EDUCATION_IMAGES.mbaAbstract}
          alt="Abstract dark digital waves"
          loading="lazy"
          className="pointer-events-none absolute inset-0 size-full object-cover opacity-30 transition-transform duration-700 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-[#111111]/95 via-[#111111]/75 to-transparent" />

        <div className="relative z-10">
          <p className="font-mono text-[10px] uppercase tracking-widest text-neutral-400">
            Key Domains
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {FOCUS_AREAS.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/15 bg-black/50 px-3 py-1 text-xs font-medium text-neutral-200 backdrop-blur-md transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}