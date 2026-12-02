"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { useCommon } from "@/store/useCommon";
import { ProjectAddInterface } from "@/typescript/interface/project.interface";
import { ProjectPayloadSchema } from "@/services/validation/project.validation";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Pencil,
  Layers,
  FileText,
  Code2,
  ImageIcon,
  Globe,
  Rocket,
  Link as LinkIcon,
  Upload,
} from "lucide-react";
import { useProjectUpdate } from "@/hooks/dashboard/useProjectUpdate";
import { toast } from "sonner";

const inputClass =
  "cursor-target w-full rounded-xl border border-neutral-200 bg-neutral-50/50 px-4 py-2.5 text-sm text-neutral-900 transition-all placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-neutral-100";

const textareaClass = `${inputClass} resize-y leading-relaxed`;

const labelClass = "text-xs font-semibold text-neutral-700";

function ProjectEditDialog() {
  const { editDialog, editData, openEditDialog } = useCommon();
  const { mutate: projectUpdateFunc, isPending } = useProjectUpdate();

  const {
    register,
    reset,
    formState: { errors },
    handleSubmit,
  } = useForm<ProjectAddInterface>({
    resolver: zodResolver(ProjectPayloadSchema),
    defaultValues: {
      title: "",
      overview: "",
      problem_statement: "",
      decision: "",
      key_features: "",
      implements: "",
      outcome: "",
      git_url: "",
      live_url: "",
      stack: "",
      preview: null,
      isPublic: false,
      isProduction: false,
    },
  });

  useEffect(() => {
    if (editData) {
      reset({
        title: editData.title ?? "",
        overview: editData.overview ?? "",
        problem_statement: editData.problem_statement ?? "",
        decision: editData.decisions ?? "",
        key_features: editData.key_features ?? "",
        implements: Array.isArray(editData.tech_implements)
          ? editData.tech_implements.join(", ")
          : (editData.tech_implements ?? ""),
        outcome: editData.outcome_roadmap ?? "",
        git_url: editData.git_url ?? "",
        live_url: editData.live_url ?? "",
        stack: Array.isArray(editData.tech_stack)
          ? editData.tech_stack.join(", ")
          : (editData.tech_stack ?? ""),
        preview: null,
        isPublic: Boolean(editData.isPublic),
        isProduction: Boolean(editData.isProduction),
      });
    }
  }, [editData, editDialog, reset]);

  const onSubmit = (data: ProjectAddInterface) => {
    if (!editData) return;

    projectUpdateFunc(
        { id: editData.id, data },
        {
            onSuccess: () => {
                toast.success("Project updated");
                openEditDialog();
            },
            onError: (error) => {
                toast.error(error.message);
            }
        }
    );
  };

  return (
    <Dialog open={editDialog} onOpenChange={() => openEditDialog()}>
      <DialogContent
        className="sm:max-w-4xl w-[92vw] h-[88vh] p-0 gap-0 overflow-hidden rounded-3xl border border-neutral-200 bg-white flex flex-col shadow-2xl"
        style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
      >
        {/* Sticky Header */}
        <DialogHeader className="px-6 md:px-8 py-5 border-b border-neutral-100 bg-white shrink-0 text-left space-y-0">
          <div className="flex items-center gap-3.5 pr-8">
            <div className="h-10 w-10 rounded-2xl bg-neutral-100 border border-neutral-200/70 flex items-center justify-center text-neutral-700 shrink-0">
              <Pencil className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                Edit Case Study
              </span>
              <DialogTitle className="text-xl font-semibold text-neutral-900 truncate">
                {editData?.title || "Update Project"}
              </DialogTitle>
              <DialogDescription className="text-xs text-neutral-500 mt-0.5">
                Modify your project details, technical notes, and visibility
                settings.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {/* Form Wrapper (Scrollable Body + Sticky Footer) */}
        <form
          className="flex-1 min-h-0 flex flex-col"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="flex-1 overflow-y-auto noBar px-6 md:px-8 py-6 bg-neutral-50/40 flex flex-col gap-6">
            {/* Section 1: General Info & Visibility */}
            <section className="rounded-2xl border border-neutral-200/70 bg-white p-5 md:p-6 flex flex-col gap-5">
              <div className="flex items-center gap-2 border-b border-neutral-100 pb-3">
                <Layers className="w-4 h-4 text-neutral-500" />
                <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-900">
                  General Information
                </h3>
              </div>

              <div className="flex flex-col gap-2">
                <label className={labelClass}>Project Name</label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder="e.g. Developer Portfolio v2"
                  {...register("title")}
                />
                {errors.title && (
                  <span className="text-xs text-red-500">
                    {errors.title.message}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <label className={labelClass}>Overview</label>
                <textarea
                  rows={3}
                  className={textareaClass}
                  placeholder="A brief summary of the project..."
                  {...register("overview")}
                />
              </div>

              {/* Status Toggles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <label className="cursor-target flex items-center justify-between gap-3 rounded-xl border border-neutral-200/80 bg-neutral-50/50 px-4 py-3 transition-colors hover:bg-neutral-50">
                  <div className="flex items-center gap-2.5">
                    <Globe className="w-4 h-4 text-emerald-600 shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-neutral-800">
                        Public Visibility
                      </p>
                      <p className="text-[11px] text-neutral-500">
                        Display on your public portfolio
                      </p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-neutral-300 accent-neutral-900"
                    {...register("isPublic")}
                  />
                </label>

                <label className="cursor-target flex items-center justify-between gap-3 rounded-xl border border-neutral-200/80 bg-neutral-50/50 px-4 py-3 transition-colors hover:bg-neutral-50">
                  <div className="flex items-center gap-2.5">
                    <Rocket className="w-4 h-4 text-blue-600 shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-neutral-800">
                        Production Ready
                      </p>
                      <p className="text-[11px] text-neutral-500">
                        Mark as live and deployed
                      </p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-neutral-300 accent-neutral-900"
                    {...register("isProduction")}
                  />
                </label>
              </div>
            </section>

            {/* Section 2: Case Study Details */}
            <section className="rounded-2xl border border-neutral-200/70 bg-white p-5 md:p-6 flex flex-col gap-5">
              <div className="flex items-center gap-2 border-b border-neutral-100 pb-3">
                <FileText className="w-4 h-4 text-neutral-500" />
                <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-900">
                  Case Study Breakdown
                </h3>
              </div>

              <div className="flex flex-col gap-2">
                <label className={labelClass}>Problem Statement</label>
                <textarea
                  rows={3}
                  className={textareaClass}
                  placeholder="What issue does this project solve?"
                  {...register("problem_statement")}
                />
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <label className={labelClass}>Architectural Decisions</label>
                  <span className="text-[11px] text-neutral-400">
                    Separate bullets with /n
                  </span>
                </div>
                <textarea
                  rows={4}
                  className={textareaClass}
                  placeholder="What architectural problems did you face and what decisions did you make?"
                  {...register("decision")}
                />
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <label className={labelClass}>Key Features</label>
                  <span className="text-[11px] text-neutral-400">
                    Separate bullets with /n
                  </span>
                </div>
                <textarea
                  rows={4}
                  className={textareaClass}
                  placeholder="Highlight the primary features and capabilities..."
                  {...register("key_features")}
                />
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <label className={labelClass}>Outcome & Roadmap</label>
                  <span className="text-[11px] text-neutral-400">
                    Separate bullets with /n
                  </span>
                </div>
                <textarea
                  rows={4}
                  className={textareaClass}
                  placeholder="Current results and upcoming features..."
                  {...register("outcome")}
                />
              </div>
            </section>

            {/* Section 3: Tech Stack & Links */}
            <section className="rounded-2xl border border-neutral-200/70 bg-white p-5 md:p-6 flex flex-col gap-5">
              <div className="flex items-center gap-2 border-b border-neutral-100 pb-3">
                <Code2 className="w-4 h-4 text-neutral-500" />
                <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-900">
                  Stack & Links
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className={labelClass}>Tech Stack</label>
                  <input
                    type="text"
                    className={inputClass}
                    placeholder="Next.js, TypeScript, Tailwind..."
                    {...register("stack")}
                  />
                  <span className="text-[11px] text-neutral-400">
                    Comma-separated values
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <label className={labelClass}>Implementations</label>
                  <input
                    type="text"
                    className={inputClass}
                    placeholder="RBAC, Stripe Checkout, Zustand..."
                    {...register("implements")}
                  />
                  <span className="text-[11px] text-neutral-400">
                    Comma-separated highlights
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                <div className="flex flex-col gap-2">
                  <label className={`${labelClass} flex items-center gap-1.5`}>
                    <LinkIcon className="w-3.5 h-3.5 text-neutral-400" />
                    GitHub URL
                  </label>
                  <input
                    type="url"
                    className={inputClass}
                    placeholder="https://github.com/..."
                    {...register("git_url")}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className={`${labelClass} flex items-center gap-1.5`}>
                    <LinkIcon className="w-3.5 h-3.5 text-neutral-400" />
                    Live URL
                  </label>
                  <input
                    type="url"
                    className={inputClass}
                    placeholder="https://..."
                    {...register("live_url")}
                  />
                </div>
              </div>
            </section>

            {/* Section 4: Preview Image */}
            <section className="rounded-2xl border border-neutral-200/70 bg-white p-5 md:p-6 flex flex-col gap-4 mb-2">
              <div className="flex items-center gap-2 border-b border-neutral-100 pb-3">
                <ImageIcon className="w-4 h-4 text-neutral-500" />
                <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-900">
                  Cover Thumbnail
                </h3>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                {/* Current Thumbnail Preview */}
                <div className="w-full sm:w-40 h-24 shrink-0 rounded-xl overflow-hidden border border-neutral-200 bg-neutral-100">
                  {editData?.preview_image ? (
                    <img
                      src={editData.preview_image}
                      alt={editData.title || "Current thumbnail"}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-neutral-400 gap-1">
                      <ImageIcon className="w-5 h-5" />
                      <span className="text-[10px]">No image</span>
                    </div>
                  )}
                </div>

                {/* File Input */}
                <div className="flex-1 w-full flex flex-col gap-2">
                  <label className={`${labelClass} flex items-center gap-1.5`}>
                    <Upload className="w-3.5 h-3.5 text-neutral-400" />
                    Replace Preview Image
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    className="cursor-target w-full rounded-xl border border-dashed border-neutral-300 bg-neutral-50/50 px-3.5 py-2.5 text-xs text-neutral-600 file:mr-3 file:rounded-lg file:border-0 file:bg-neutral-900 file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-white hover:file:bg-neutral-800 transition-all"
                    {...register("preview")}
                  />
                  <p className="text-[11px] text-neutral-400">
                    Leave empty to keep the current thumbnail. Max size 5MB.
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Sticky Footer */}
          <div className="px-6 md:px-8 py-4 border-t border-neutral-100 bg-white flex items-center justify-end gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openEditDialog()}
              className="cursor-target rounded-xl border border-neutral-200 bg-white px-5 py-2.5 text-xs font-semibold text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-neutral-900"
            >
              Cancel
            </button>
            <button
              disabled = {isPending}
              type="submit"
              className="cursor-target rounded-xl bg-neutral-900 px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-neutral-800"
            >
              Save Changes
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default ProjectEditDialog;
