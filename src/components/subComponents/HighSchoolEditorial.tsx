import { EDUCATION_IMAGES } from "@/services/json/academics";
import { BookOpen, MapPin } from "lucide-react";
import { useTranslations } from "next-intl";


const TAGS = ["Analytical Thinking", "Computer Basics", "Problem Solving"];

export default function HighSchoolEditorial() {

    const t = useTranslations();

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/1.5 p-5 sm:p-7">
      {/* Subtle Top Editorial Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-neutral-400">
          <BookOpen className="size-3.5 text-cyan-400" />
          2014 — 2019 • Secondary Education
        </span>
        <span className="select-none text-sm tracking-widest text-white/25">
          原点
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Left: Moody Overlapping Editorial Frames */}
        <div className="md:col-span-5 relative pb-6 pr-4">
          <div className="group aspect-4/5 w-full overflow-hidden rounded-xl border border-white/10 bg-neutral-900">
            <img
              src={EDUCATION_IMAGES.schoolLibrary}
              alt="Moody classic library aisles"
              loading="lazy"
              className="size-full object-cover grayscale-60 brightness-75 transition-all duration-700 group-hover:scale-105 group-hover:grayscale-20 group-hover:brightness-90"
            />
          </div>

          <div className="absolute bottom-0 right-0 w-32 sm:w-36 aspect-4/3 overflow-hidden rounded-lg border border-white/20 bg-neutral-950 shadow-2xl shadow-black">
            <img
              src={EDUCATION_IMAGES.schoolDesk}
              alt="Minimalist study notebooks"
              loading="lazy"
              className="size-full object-cover grayscale-50 brightness-80"
            />
          </div>
        </div>

        {/* Right: Editorial Narrative */}
        <div className="md:col-span-7 flex flex-col gap-4">
          <div>
            <h3 className="flex items-center gap-3 text-xl sm:text-2xl font-bold tracking-tight text-white">
              <span className="h-1 w-7 rounded-full bg-cyan-400" />
              High School
            </h3>
            <p className="mt-1.5 flex items-center gap-1.5 pl-10 text-sm font-medium text-neutral-300">
              <MapPin className="size-3.5 shrink-0 text-cyan-400/80" />
              <span>Bonai Basanti Vidyapeeth, Sabang, WB, India</span>
            </p>
            <p className="mt-0.5 pl-10 font-mono text-[11px] text-neutral-500">
              Field of Study: Secondary Education (General Foundations)
            </p>
          </div>

          <blockquote className="border-l-2 border-cyan-400/50 pl-4 text-sm leading-relaxed text-neutral-400">
            {t("academics.sch")}
          </blockquote>

          <div className="flex flex-wrap gap-2 pt-1">
            {TAGS.map((item) => (
              <span
                key={item}
                className="rounded-md border border-white/10 bg-white/3 px-2.5 py-1 font-mono text-[11px] text-neutral-400"
              >
                #{item.toLowerCase().replace(/\s+/g, "-")}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}