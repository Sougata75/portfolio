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

// Helper to render split items cleanly without double bullets and bolding "Title: description"
function BulletItem({
  text,
  dotColor = "bg-neutral-900",
}: {
  text: string;
  dotColor?: string;
}) {
  const trimmed = text.trim();
  const startsWithBullet = /^[•\-*]/.test(trimmed);
  const cleanText = trimmed.replace(/^[•\-*]\s*/, "");

  // If a line in Outcome & Roadmap is an intro paragraph (no bullet & no "Label:"), render as plain prose
  const colonIndex = cleanText.indexOf(":");
  const hasLabel = colonIndex > 0 && colonIndex < 45;

  if (!startsWithBullet && !hasLabel) {
    return (
      <p className="text-sm text-neutral-600 leading-relaxed">{cleanText}</p>
    );
  }

  return (
    <div className="flex items-start gap-3">
      <span
        className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${dotColor}`}
      />
      <p className="text-sm text-neutral-600 leading-relaxed">
        {hasLabel ? (
          <>
            <span className="font-semibold text-neutral-900">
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
      <DialogContent
        className="min-w-[60%] h-[90vh] md:h-[85vh] p-0 gap-0 overflow-hidden rounded-3xl border border-neutral-200 bg-white flex flex-col shadow-2xl"
        style={{ fontFamily: "system-ui" }}
      >
        {/* Fixed Header */}
        <DialogHeader className="px-6 md:px-8 py-5 border-b border-neutral-100 bg-white shrink-0 text-left space-y-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pr-8">
            <div className="flex flex-col gap-1.5 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                  Case Study Preview
                </span>
                <span className="text-neutral-300">•</span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                    previewData?.isPublic
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-neutral-100 text-neutral-600"
                  }`}
                >
                  {previewData?.isPublic ? (
                    <Globe className="w-3 h-3" />
                  ) : (
                    <Lock className="w-3 h-3" />
                  )}
                  {previewData?.isPublic ? "Public" : "Private"}
                </span>
                {previewData?.isProduction && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-medium text-blue-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                    Production
                  </span>
                )}
              </div>

              <DialogTitle className="text-2xl font-semibold text-neutral-900 truncate">
                {previewData?.title || "Untitled Project"}
              </DialogTitle>
            </div>

            {/* Action Links */}
            <div className="flex items-center gap-2 shrink-0">
              {previewData?.git_url && (
                <a
                  href={previewData.git_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-target inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 bg-white px-3.5 py-2 text-xs font-medium text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-neutral-900"
                >
                  <GitHubLogoIcon className="w-3.5 h-3.5" />
                  GitHub
                </a>
              )}
              {previewData?.live_url && (
                <a
                  href={previewData.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-target inline-flex items-center gap-1.5 rounded-xl bg-neutral-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-neutral-800"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Live Demo
                </a>
              )}
            </div>
          </div>
        </DialogHeader>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto noBar px-6 md:px-8 py-6 flex flex-col gap-7 bg-neutral-50/40">
          {/* Preview Banner & Tech Stack */}
          <div className="flex flex-col gap-4">
            <div className="w-full h-56 md:h-68 rounded-2xl overflow-hidden border border-neutral-200/80 bg-neutral-100">
              {previewData?.preview_image ? (
                <img
                  src={previewData.preview_image}
                  alt={previewData.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-neutral-400 gap-2">
                  <ImageIcon className="w-8 h-8" />
                  <span className="text-xs">No preview image uploaded</span>
                </div>
              )}
            </div>

            {previewData?.tech_stack && previewData.tech_stack.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {previewData.tech_stack.map((tech, idx) => (
                  <span
                    key={`${tech}-${idx}`}
                    className="rounded-lg border border-neutral-200/80 bg-white px-2.5 py-1 text-xs font-medium text-neutral-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* 1. Overview & Problem Statement (Unsplit Prose) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {previewData?.overview && (
              <section className="rounded-2xl border border-neutral-200/70 bg-white p-5 flex flex-col gap-2.5">
                <div className="flex items-center gap-2 text-neutral-900">
                  <Layers className="w-4 h-4 text-neutral-500" />
                  <h3 className="text-sm font-semibold uppercase tracking-wider">
                    Overview
                  </h3>
                </div>
                <p className="text-sm text-neutral-600 leading-relaxed whitespace-pre-line">
                  {previewData.overview}
                </p>
              </section>
            )}

            {previewData?.problem_statement && (
              <section className="rounded-2xl border border-neutral-200/70 bg-white p-5 flex flex-col gap-2.5">
                <div className="flex items-center gap-2 text-neutral-900">
                  <AlertCircle className="w-4 h-4 text-neutral-500" />
                  <h3 className="text-sm font-semibold uppercase tracking-wider">
                    Problem Statement
                  </h3>
                </div>
                <p className="text-sm text-neutral-600 leading-relaxed whitespace-pre-line">
                  {previewData.problem_statement}
                </p>
              </section>
            )}
          </div>

          {/* 2. Key Features & Implementations (Paired Together) */}
          {((formattedKeyFeatures && formattedKeyFeatures.length > 0) ||
            (previewData?.tech_implements &&
              previewData.tech_implements.length > 0)) && (
            <section className="rounded-2xl border border-neutral-200/70 bg-white p-6 flex flex-col gap-5">
              <div className="flex items-center gap-2 text-neutral-900 border-b border-neutral-100 pb-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <h3 className="text-sm font-semibold uppercase tracking-wider">
                  Key Features & Implementations
                </h3>
              </div>

              {/* Key Features List */}
              {formattedKeyFeatures && formattedKeyFeatures.length > 0 && (
                <div className="flex flex-col gap-3">
                  {formattedKeyFeatures.map((item, idx) => (
                    <BulletItem
                      key={`feature-${idx}`}
                      text={item}
                      dotColor="bg-emerald-500"
                    />
                  ))}
                </div>
              )}

              {/* Highlighted Implementations Strip */}
              {previewData?.tech_implements &&
                previewData.tech_implements.length > 0 && (
                  <div className="pt-4 border-t border-neutral-100 flex flex-col gap-2.5">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-500">
                      <Sparkles className="w-3.5 h-3.5 text-neutral-400" />
                      <span>Highlighted Implementations</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {previewData.tech_implements.map((impl, idx) => (
                        <span
                          key={`${impl}-${idx}`}
                          className="rounded-lg bg-emerald-50/70 border border-emerald-200/60 px-2.5 py-1 text-xs font-medium text-emerald-800"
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
            <section className="rounded-2xl border border-neutral-200/70 bg-white p-6 flex flex-col gap-4">
              <div className="flex items-center gap-2 text-neutral-900 border-b border-neutral-100 pb-3">
                <Cpu className="w-4 h-4 text-neutral-600" />
                <h3 className="text-sm font-semibold uppercase tracking-wider">
                  Architectural Decisions
                </h3>
              </div>
              <div className="flex flex-col gap-3">
                {formattedDecision.map((item, idx) => (
                  <BulletItem
                    key={`decision-${idx}`}
                    text={item}
                    dotColor="bg-neutral-800"
                  />
                ))}
              </div>
            </section>
          )}

          {/* 4. Outcome & Roadmap */}
          {formattedOutcome && formattedOutcome.length > 0 && (
            <section className="rounded-2xl border border-neutral-200/70 bg-white p-6 flex flex-col gap-4 mb-2">
              <div className="flex items-center gap-2 text-neutral-900 border-b border-neutral-100 pb-3">
                <Rocket className="w-4 h-4 text-blue-600" />
                <h3 className="text-sm font-semibold uppercase tracking-wider">
                  Outcome & Roadmap
                </h3>
              </div>
              <div className="flex flex-col gap-3">
                {formattedOutcome.map((item, idx) => (
                  <BulletItem
                    key={`outcome-${idx}`}
                    text={item}
                    dotColor="bg-blue-500"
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