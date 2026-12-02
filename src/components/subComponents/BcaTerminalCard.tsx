import { EDUCATION_IMAGES } from "@/services/json/academics";
import { Award, MapPin, Terminal } from "lucide-react";
import { useTranslations } from "next-intl";


const CORE_STACK = ["Software Dev", "Data Structures", "Web Apps", "CS"];

export default function BcaTerminalCard() {

    const t = useTranslations();

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0f] shadow-2xl shadow-black/60">
      {/* Window Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-white/2 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-white/20" />
            <span className="size-2.5 rounded-full bg-white/20" />
            <span className="size-2.5 rounded-full bg-cyan-400/80" />
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-neutral-400">
            <Terminal className="size-3.5 text-cyan-400" />
            ~/academics/bca-degree.tsx
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] text-neutral-500">
            2021 — 2024
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-md border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-cyan-300">
            <Award className="size-3" />
            7.1 CGPA
          </span>
        </div>
      </div>

      {/* Split Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-5 sm:p-7 items-center">
        {/* Left: Engineering Details */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div>
            <p className="font-mono text-xs text-cyan-400">
              {"// Major: Computer Science"}
            </p>
            <h3 className="mt-1.5 text-xl sm:text-2xl font-bold tracking-tight text-white">
              Bachelor of Computer Applications (BCA)
            </h3>
            <p className="mt-1.5 flex items-center gap-1.5 text-xs sm:text-sm font-medium text-neutral-300">
              <MapPin className="size-3.5 shrink-0 text-cyan-400/80" />
              <span>Swami Vivekanand University, Sagar, MP, India</span>
            </p>
          </div>

          <p className="text-sm leading-relaxed text-neutral-400">
           {t("academics.bca")}
          </p>

          {/* Compact Code-Style Summary */}
          <div className="rounded-xl border border-white/10 bg-black/40 p-3.5 font-mono text-xs leading-6 text-neutral-400">
            <div>
              <span className="text-cyan-400">const</span>{" "}
              <span className="text-white">major</span> ={" "}
              <span className="text-emerald-400">
                &quot;Computer Science&quot;
              </span>
              ;
            </div>
            <div>
              <span className="text-cyan-400">const</span>{" "}
              <span className="text-white">focus</span> = [
              {CORE_STACK.map((item, idx) => (
                <span key={item}>
                  <span className="text-neutral-200">&quot;{item}&quot;</span>
                  {idx < CORE_STACK.length - 1 ? ", " : ""}
                </span>
              ))}
              ];
            </div>
          </div>
        </div>

        {/* Right: Layered Dual Coding Visuals */}
        <div className="lg:col-span-6 relative">
          <div className="group relative aspect-16/11 w-full overflow-hidden rounded-xl border border-white/10 bg-neutral-900">
            <img
              src={EDUCATION_IMAGES.bcaCode}
              alt="Dark code editor screen"
              loading="lazy"
              className="size-full object-cover brightness-85 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-linear-to-tr from-black/70 via-transparent to-cyan-400/10" />
          </div>

          {/* Floating Secondary Inset */}
          <div className="hidden sm:block absolute -bottom-4 -right-3 w-40 aspect-16/10 overflow-hidden rounded-lg border border-white/20 bg-neutral-950 shadow-2xl shadow-black">
            <img
              src={EDUCATION_IMAGES.bcaWorkspace}
              alt="Minimalist developer laptop workspace"
              loading="lazy"
              className="size-full object-cover grayscale-30 brightness-90"
            />
          </div>
        </div>
      </div>
    </div>
  );
}