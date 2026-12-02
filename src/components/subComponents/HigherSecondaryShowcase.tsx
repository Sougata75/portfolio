import { EDUCATION_IMAGES } from "@/services/json/academics";
import { Cpu, MapPin } from "lucide-react";
import { useTranslations } from "next-intl";

export default function HigherSecondaryShowcase() {

    const t = useTranslations();

  return (
    <div className="group overflow-hidden rounded-2xl border border-white/10 bg-[#121214]">
      {/* Cinematic Full-Bleed Visual Header */}
      <div className="relative min-h-68 sm:min-h-74 w-full overflow-hidden flex flex-col justify-between p-5 sm:p-7">
        <img
          src={EDUCATION_IMAGES.hsCircuit}
          alt="Dark hardware circuit macro"
          loading="lazy"
          className="absolute inset-0 size-full object-cover grayscale-35 brightness-50 transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0 group-hover:brightness-60"
        />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#121214] via-[#121214]/55 to-black/30" />

        {/* Top HUD Row */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-neutral-200 backdrop-blur-md">
            <Cpu className="size-3.5 text-cyan-400" />
            Vocational IT &amp; ETCM
          </span>

          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] text-neutral-300">
              2019 — 2021
            </span>
            <span className="rounded-lg border border-cyan-400/35 bg-black/70 px-3 py-1 font-mono text-xs font-semibold text-cyan-300 backdrop-blur-md">
              79.4%
            </span>
          </div>
        </div>

        {/* Bottom Overlay Copy */}
        <div className="relative z-10 mt-10 max-w-2xl">
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Higher Secondary Education
          </h3>
          <p className="mt-1 flex items-center gap-1.5 text-xs sm:text-sm font-medium text-cyan-300/90">
            <MapPin className="size-3.5 shrink-0" />
            <span>Balyagobindapur Jnan-Karma Vidyapith, Egra, WB, India</span>
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-neutral-300">
            {t("academics.hs")}
          </p>
        </div>
      </div>

      {/* Bottom 3-Column Spec Strip + Accent Thumbnail */}
      <div className="grid grid-cols-1 sm:grid-cols-12 border-t border-white/10">
        <div className="sm:col-span-4 border-b sm:border-b-0 sm:border-r border-white/10 p-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
            Field of Study
          </p>
          <p className="mt-1 text-sm font-medium text-neutral-200">
            Vocational IT &amp; ETCM
          </p>
        </div>

        <div className="sm:col-span-5 border-b sm:border-b-0 sm:border-r border-white/10 p-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
            Institution
          </p>
          <p className="mt-1 text-sm font-medium text-neutral-200">
            Balyagobindapur Jnan-Karma Vidyapith
          </p>
        </div>

        <div className="sm:col-span-3 relative min-h-18 overflow-hidden">
          <img
            src={EDUCATION_IMAGES.hsCyber}
            alt="Digital network systems visual"
            loading="lazy"
            className="size-full object-cover opacity-70 grayscale-30"
          />
          <div className="absolute inset-0 bg-linear-to-r from-[#121214]/70 to-transparent flex items-center justify-center">
            <span className="font-mono text-[11px] tracking-widest text-cyan-300">
              EGRA • WB
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}