"use client";
import { useProjectUpload } from "@/hooks/dashboard/useProjectUpload";
import { ProjectPayloadSchema } from "@/services/validation/project.validation";
import { ProjectAddInterface } from "@/typescript/interface/project.interface";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

function NewProjects() {

  const {mutate: uploadFunc, isPending} = useProjectUpload();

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

  const onSubmit = (data:ProjectAddInterface) => {
    uploadFunc(data,{
      onSuccess: () => {
        toast.success("Project added successfuly");
        reset();
      },
      onError: () => {
        toast.error("Failed to upload the project");
      }
    });
  }
 
  return (
    <div className="w-full h-full overflow-y-auto noBar pb-10">
      <form className="w-full flex flex-col gap-6" onSubmit={handleSubmit(onSubmit)}>
        {/* Project Name */}
        <div className="w-full flex flex-col gap-2">
          <label className="text-sm font-medium text-neutral-700">
            Project Name
          </label>
          <input
            type="text"
            className="cursor-target w-full rounded-xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm text-neutral-900 transition-all placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-neutral-100"
            placeholder="e.g. Developer Portfolio v2"
            {...register("title")}
          />
        </div>

        {/* Overview */}
        <div className="w-full flex flex-col gap-2">
          <label className="text-sm font-medium text-neutral-700">
            Overview
          </label>
          <textarea
            rows={4}
            className="cursor-target w-full resize-y rounded-xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm text-neutral-900 transition-all placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-neutral-100"
            placeholder="A brief summary of the project..."
            {...register("overview")}
          />
        </div>

        {/* Problem Statement */}
        <div className="w-full flex flex-col gap-2">
          <label className="text-sm font-medium text-neutral-700">
            Problem Statement
          </label>
          <textarea
            rows={4}
            className="cursor-target w-full resize-y rounded-xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm text-neutral-900 transition-all placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-neutral-100"
            placeholder="What issue does this project solve?"
            {...register("problem_statement")}
          />
        </div>

        {/* Decisions */}
        <div className="w-full flex flex-col gap-2">
          <label className="text-sm font-medium text-neutral-700">
            Architectural Decisions
          </label>
          <textarea
            rows={4}
            className="cursor-target w-full resize-y rounded-xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm text-neutral-900 transition-all placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-neutral-100"
            placeholder="What architechtural probems you faced and decisions you make?"
            {...register("decision")}
          />
        </div>

        {/* key Features */}
        <div className="w-full flex flex-col gap-2">
          <label className="text-sm font-medium text-neutral-700">
            Key Features
          </label>
          <textarea
            rows={4}
            className="cursor-target w-full resize-y rounded-xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm text-neutral-900 transition-all placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-neutral-100"
            placeholder="What issue does this project solve?"
            {...register("key_features")}
          />
        </div>

        <div className="w-full flex flex-col gap-2">
          <label className="text-sm font-medium text-neutral-700">
            Implementaions
          </label>
          <input
            type="text"
            className="cursor-target w-full rounded-xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm text-neutral-900 transition-all placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-neutral-100"
            placeholder="React, Next.js, Tailwind..."
            {...register("implements")}
          />
        </div>

        {/* Outcome & Roadmap */}
        <div className="w-full flex flex-col gap-2">
          <label className="text-sm font-medium text-neutral-700">
            Outcome & Roadmap
          </label>
          <textarea
            rows={4}
            className="cursor-target w-full resize-y rounded-xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm text-neutral-900 transition-all placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-neutral-100"
            placeholder="What is you project outcome & what type of features you want to add in future?"
            {...register("outcome")}
          />
        </div>

        {/* Two-Column Grid for URLs */}
        <div className="grid grid-cols-2 gap-4">
          <div className="w-full flex flex-col gap-2">
            <label className="text-sm font-medium text-neutral-700">
              GitHub URL
            </label>
            <input
              type="url"
              className="cursor-target w-full rounded-xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm text-neutral-900 transition-all placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-neutral-100"
              placeholder="https://github.com/..."
              {...register("git_url")}
            />
          </div>
          <div className="w-full flex flex-col gap-2">
            <label className="text-sm font-medium text-neutral-700">
              Live URL
            </label>
            <input
              type="url"
              className="cursor-target w-full rounded-xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm text-neutral-900 transition-all placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-neutral-100"
              placeholder="https://..."
              {...register("live_url")}
            />
          </div>
        </div>

        {/* Tech Stack */}
        <div className="w-full flex flex-col gap-2">
          <label className="text-sm font-medium text-neutral-700">
            Tech Stack
          </label>
          <input
            type="text"
            className="cursor-target w-full rounded-xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm text-neutral-900 transition-all placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-neutral-100"
            placeholder="React, Next.js, Tailwind..."
            {...register("stack")}
          />
        </div>

        {/* Preview Image */}
        <div className="w-full flex flex-col gap-2">
          <label className="text-sm font-medium text-neutral-700">
            Preview Image
          </label>
          <input
            type="file"
            className="cursor-target w-full rounded-xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm text-neutral-900 transition-all placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-neutral-100"
            {...register("preview")}
          />
        </div>

        {/* Submit Button (Optional, but needed eventually) */}
        <div className="mt-4 pt-4 border-t border-neutral-100">
          <button
            disabled = {isPending}
            type="submit"
            className={`${isPending? "bg-neutral-700":"bg-neutral-900"} cursor-target w-full rounded-xl px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-800`}
          >
            Save Project
          </button>
        </div>
      </form>
    </div>
  );
}

export default NewProjects;
