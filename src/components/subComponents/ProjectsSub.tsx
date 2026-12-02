import { ProjectInterface } from "@/typescript/interface/project.interface";
import { ArrowUpRight, FolderGit2, Layers } from "lucide-react";
import { InteractiveHoverButton } from "../ui/interactive-hover-button";
import { useCommon } from "@/store/useCommon";
import { TypingAnimation } from "../ui/typing-animation";

function ProjectsSub({ item,indexLevel }: { item: ProjectInterface, indexLevel:string }) {

  const {openProjectPreview} = useCommon();
  const visibleTech = item.tech_stack?.slice(0, 5) ?? [];
  const extraTechCount = Math.max(0, (item.tech_stack?.length ?? 0) - 5);
  

  return (
    <div className="lg:col-span-6 w-full h-full flex flex-col gap-4">
      {/* Top Meta Row */}
      <div className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-wider text-neutral-500">
        <span>{indexLevel} // CASE</span>
        {item.isProduction ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-0.5 text-[10px] font-medium uppercase text-cyan-300">
            <span className="size-1.5 rounded-full bg-cyan-400" />
            Deployed
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-green-400/25 bg-green-400/10 px-2.5 py-0.5 text-[10px] font-medium uppercase text-green-400">
            <span className="size-1.5 rounded-full bg-green-400 animate-pulse" />
            In Production
          </span>
        )}
        {item.git_url && (
          <a
            href={item.git_url}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto inline-flex items-center gap-1.5 text-neutral-400 hover:text-white transition-colors cursor-target"
          >
            <FolderGit2 className="size-3.5 text-cyan-400" />
            <span>Source</span>
          </a>
        )}
      </div>

      {/* Title */}
      <h3 className="text-white text-2xl sm:text-3xl font-bold tracking-tight flex items-center gap-4">
        <span className="rounded-full w-8 sm:w-10 h-1 bg-cyan-400 shrink-0" />
        <TypingAnimation>{item.title}</TypingAnimation>
      </h3>

      {/* Overview */}
      <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
        {item.overview}
      </p>

      {/* Compact Challenge / Architecture Callout from Schema */}
      {(item.problem_statement || item.key_features) && (
        <div className="rounded-xl border border-white/10 bg-white/2 px-4 py-3 text-xs sm:text-sm text-neutral-300">
          <div className="mb-1 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-cyan-400">
            <Layers className="size-3" />
            <span>
              {item.problem_statement ? "Core Challenge" : "Key Highlights"}
            </span>
          </div>
          <p className="line-clamp-2 text-neutral-400 leading-relaxed">
            {item.problem_statement || item.key_features}
          </p>
        </div>
      )}

      {/* Tech Stack Pills */}
      {visibleTech.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          {visibleTech.map((tech, idx) => (
            <span
              key={`${item.id}-${tech}-${idx}`}
              className="rounded-md border border-white/10 bg-white/4 px-2.5 py-1 text-xs font-medium text-neutral-300"
            >
              {tech}
            </span>
          ))}
          {extraTechCount > 0 && (
            <span className="rounded-md border border-cyan-400/30 bg-cyan-400/15 px-2.5 py-1 font-mono text-xs font-medium text-cyan-300">
              +{extraTechCount}
            </span>
          )}
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-4 pt-3">
        <InteractiveHoverButton
          onClick={() => openProjectPreview(item)}
          className="cursor-target"
        >
          Case Study
        </InteractiveHoverButton>

        {item.live_url && (
          <a
            href={item.live_url}
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-target inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/3 px-5 py-2.5 text-sm font-medium text-neutral-200 hover:border-cyan-400/50 hover:text-cyan-300 transition-colors"
          >
            <span>Live Preview</span>
            <ArrowUpRight className="size-4" />
          </a>
        )}
      </div>
    </div>
  );
}

export default ProjectsSub;
