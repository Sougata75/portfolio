"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { useCommon } from "@/store/useCommon";
import {
  ExternalLink,
  Globe,
  Lock,
  Layers,
  AlertCircle,
  Cpu,
  CheckCircle2,
  Rocket,
  Sparkles,
  ImageIcon,
} from "lucide-react";
import { GitHubLogoIcon } from "@radix-ui/react-icons";

function BulletItem({
  text,
  dotColor = "bg-cyan-400",
}: {
  text: string;
  dotColor?: string;
}) {
  const trimmed = text.trim();
  const startsWithBullet = /^[•\-*]/.test(trimmed);
  const cleanText = trimmed.replace(/^[•\-*]\s*/, "");

  const colonIndex = cleanText.indexOf(":");
  const hasLabel = colonIndex > 0 && colonIndex < 45;

  if (!startsWithBullet && !hasLabel) {
    return (
      <p className="text-sm text-neutral-400 leading-relaxed">{cleanText}</p>
    );
  }

  return (
    <div className="flex items-start gap-3">
      <span
        className={`mt-2 size-1.5 shrink-0 rounded-full ${dotColor}`}
      />
      <p className="text-sm text-neutral-400 leading-relaxed">
        {hasLabel ? (
          <>
            <span className="font-semibold text-white">
              {cleanText.slice(0, colonIndex + 1)}
            </span>
            {cleanText.slice(colonIndex + 1)}
          </>
        ) : (
          cleanText
        )}
      </p>
    </div>
  );
}

function PreviewDialog() {
  const { projectPreviewDialog, openProjectPreview, previewData } = useCommon();

  const formattedDecision = previewData?.decisions
    ?.split(/\/n|\n/)
    .map((item) => item.trim())
    .filter(Boolean);

  const formattedKeyFeatures = previewData?.key_features
    ?.split(/\/n|\n/)
    .map((item) => item.trim())
    .filter(Boolean);

  const formattedOutcome = previewData?.outcome_roadmap
    ?.split(/\/n|\n/)
    .map((item) => item.trim())
    .filter(Boolean);

  return (
    <Dialog
      open={projectPreviewDialog}
      onOpenChange={() => openProjectPreview()}
    >
      <DialogContent className="w-[94vw] sm:max-w-4xl lg:max-w-5xl h-[90vh] md:h-[85vh] p-0 gap-0 overflow-hidden rounded-3xl border border-white/12 bg-[#111111] text-white flex flex-col shadow-2xl shadow-black/80">
        {/* Top Cyan Accent Hairline */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-cyan-400/50 to-transparent z-20" />

        {/* Fixed Header */}
        <DialogHeader className="px-6 md:px-8 py-5 border-b border-white/10 bg-[#141416] shrink-0 text-left space-y-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pr-8">
            <div className="flex flex-col gap-1.5 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-cyan-400">
                  01 // Case Study
                </span>
                <span className="text-white/20">•</span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                    previewData?.isPublic
                      ? "border-emerald-400/25 bg-emerald-400/10 text-emerald-300"
                      : "border-white/10 bg-white/5 text-neutral-400"
                  }`}
                >
                  {previewData?.isPublic ? (
                    <Globe className="size-3" />
                  ) : (
                    <Lock className="size-3" />
                  )}
                  {previewData?.isPublic ? "Public" : "Private"}
                </span>
                {previewData?.isProduction ? 
                (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-0.5 text-[11px] font-medium text-cyan-300">
                    <span className="size-1.5 rounded-full bg-cyan-400" />
                    Deployed
                  </span>
                ):
                (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-green-400/25 bg-cyan-green/10 px-2.5 py-0.5 text-[11px] font-medium text-green-300">
                    <span className="size-1.5 rounded-full bg-green-400 animate-pulse" />
                    In Production
                  </span>
                )
                }
              </div>

              <DialogTitle className="text-xl sm:text-2xl font-bold tracking-tight text-white truncate">
                {previewData?.title || "Untitled Project"}
              </DialogTitle>
            </div>

            {/* Action Links */}
            <div className="flex items-center gap-2.5 shrink-0">
              {previewData?.git_url && (
                <a
                  href={previewData.git_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-target inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/3 px-4 py-2 text-xs font-medium text-neutral-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
                >
                  <GitHubLogoIcon className="size-3.5" />
                  GitHub
                </a>
              )}
              {previewData?.live_url && (
                <a
                  href={previewData.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-target inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-black transition-colors hover:bg-cyan-400"
                >
                  <ExternalLink className="size-3.5" />
                  Live Demo
                </a>
              )}
            </div>
          </div>
        </DialogHeader>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto noBar px-6 md:px-8 py-6 flex flex-col gap-6 bg-[#111111]">
          {/* Preview Banner & Tech Stack */}
          <div className="flex flex-col gap-4">
            <div className="w-full h-56 md:h-72 rounded-2xl overflow-hidden border border-white/10 bg-[#0c0c0e]">
              {previewData?.preview_image ? (
                <img
                  src={previewData.preview_image}
                  alt={previewData.title}
                  className="size-full object-cover"
                />
              ) : (
                <div className="size-full flex flex-col items-center justify-center text-neutral-500 gap-2">
                  <ImageIcon className="size-8" />
                  <span className="text-xs font-mono">
                    No preview image uploaded
                  </span>
                </div>
              )}
            </div>

            {previewData?.tech_stack && previewData.tech_stack.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {previewData.tech_stack.map((tech, idx) => (
                  <span
                    key={`${tech}-${idx}`}
                    className="rounded-md border border-white/10 bg-white/3 px-3 py-1 text-xs font-medium text-neutral-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* 1. Overview & Problem Statement */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {previewData?.overview && (
              <section className="rounded-2xl border border-white/10 bg-white/2 p-5 flex flex-col gap-3">
                <div className="flex items-center gap-2 text-white">
                  <Layers className="size-4 text-cyan-400" />
                  <h3 className="text-xs font-semibold uppercase tracking-widest">
                    Overview
                  </h3>
                </div>
                <p className="text-sm text-neutral-400 leading-relaxed whitespace-pre-line">
                  {previewData.overview}
                </p>
              </section>
            )}

            {previewData?.problem_statement && (
              <section className="rounded-2xl border border-white/10 bg-white/2 p-5 flex flex-col gap-3">
                <div className="flex items-center gap-2 text-white">
                  <AlertCircle className="size-4 text-cyan-400" />
                  <h3 className="text-xs font-semibold uppercase tracking-widest">
                    Problem Statement
                  </h3>
                </div>
                <p className="text-sm text-neutral-400 leading-relaxed whitespace-pre-line">
                  {previewData.problem_statement}
                </p>
              </section>
            )}
          </div>

          {/* 2. Key Features & Implementations */}
          {((formattedKeyFeatures && formattedKeyFeatures.length > 0) ||
            (previewData?.tech_implements &&
              previewData.tech_implements.length > 0)) && (
            <section className="rounded-2xl border border-white/10 bg-white/2 p-6 flex flex-col gap-5">
              <div className="flex items-center gap-2 text-white border-b border-white/10 pb-3.5">
                <CheckCircle2 className="size-4 text-cyan-400" />
                <h3 className="text-xs font-semibold uppercase tracking-widest">
                  Key Features &amp; Implementations
                </h3>
              </div>

              {formattedKeyFeatures && formattedKeyFeatures.length > 0 && (
                <div className="flex flex-col gap-3">
                  {formattedKeyFeatures.map((item, idx) => (
                    <BulletItem
                      key={`feature-${idx}`}
                      text={item}
                      dotColor="bg-cyan-400"
                    />
                  ))}
                </div>
              )}

              {previewData?.tech_implements &&
                previewData.tech_implements.length > 0 && (
                  <div className="pt-4 border-t border-white/10 flex flex-col gap-2.5">
                    <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-neutral-400">
                      <Sparkles className="size-3.5 text-cyan-400" />
                      <span>Highlighted Implementations</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {previewData.tech_implements.map((impl, idx) => (
                        <span
                          key={`${impl}-${idx}`}
                          className="rounded-lg border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-300"
                        >
                          {impl}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
            </section>
          )}

          {/* 3. Architectural Decisions */}
          {formattedDecision && formattedDecision.length > 0 && (
            <section className="rounded-2xl border border-white/10 bg-white/2 p-6 flex flex-col gap-4">
              <div className="flex items-center gap-2 text-white border-b border-white/10 pb-3.5">
                <Cpu className="size-4 text-cyan-400" />
                <h3 className="text-xs font-semibold uppercase tracking-widest">
                  Architectural Decisions
                </h3>
              </div>
              <div className="flex flex-col gap-3">
                {formattedDecision.map((item, idx) => (
                  <BulletItem
                    key={`decision-${idx}`}
                    text={item}
                    dotColor="bg-neutral-300"
                  />
                ))}
              </div>
            </section>
          )}

          {/* 4. Outcome & Roadmap */}
          {formattedOutcome && formattedOutcome.length > 0 && (
            <section className="rounded-2xl border border-white/10 bg-white/2 p-6 flex flex-col gap-4 mb-2">
              <div className="flex items-center gap-2 text-white border-b border-white/10 pb-3.5">
                <Rocket className="size-4 text-cyan-400" />
                <h3 className="text-xs font-semibold uppercase tracking-widest">
                  Outcome &amp; Roadmap
                </h3>
              </div>
              <div className="flex flex-col gap-3">
                {formattedOutcome.map((item, idx) => (
                  <BulletItem
                    key={`outcome-${idx}`}
                    text={item}
                    dotColor="bg-cyan-400"
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default PreviewDialog;