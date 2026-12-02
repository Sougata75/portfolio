"use client";

import { useProjectFetch } from "@/hooks/dashboard/useProjectFetch";
import { useCommon } from "@/store/useCommon";
import { ProjectInterface } from "@/typescript/interface/project.interface";
import { GitHubLogoIcon } from "@radix-ui/react-icons";
import {
  ExternalLink,
  Globe,
  Lock,
  Pencil,
  Trash2,
  FolderOpen,
  ImageIcon,
  Eye,
  View,
} from "lucide-react";
import { useEffect } from "react";

function ProjectsPreview() {
  const { data: projects, isLoading } = useProjectFetch();
  const {openEditDialog,openProjectPreview} = useCommon();

  const totalCount = projects?.length ?? 0;
  const publicCount = projects?.filter((p: ProjectInterface) => p.isPublic).length ?? 0;
  const prodCount = projects?.filter((p: ProjectInterface) => p.isProduction).length ?? 0;

  // 1. Minimalist Loading Skeleton
  if (isLoading) {
    return (
      <div className="w-full flex flex-col gap-4 pb-10">
        <div className="grid grid-cols-3 gap-3 mb-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-20 rounded-2xl bg-neutral-100 animate-pulse" />
          ))}
        </div>
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="w-full h-32 rounded-2xl border border-neutral-100 bg-neutral-50/70 animate-pulse"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col gap-6 pb-12 pr-1">
      {/* Top Stat Strip */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-2xl border border-neutral-100 bg-neutral-50/70 px-4 py-3.5">
          <p className="text-[10px] md:text-xs font-medium text-neutral-500">Total Projects</p>
          <p className="text-2xl font-semibold text-neutral-900 mt-1">{totalCount}</p>
        </div>
        <div className="rounded-2xl border border-neutral-100 bg-neutral-50/70 px-4 py-3.5">
          <p className="text-[10px] md:text-xs font-medium text-neutral-500">Public</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <p className="text-2xl font-semibold text-neutral-900">{publicCount}</p>
          </div>
        </div>
        <div className="rounded-2xl border border-neutral-100 bg-neutral-50/70 px-4 py-3.5">
          <p className="text-[10px] md:text-xs font-medium text-neutral-500">In Production</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="h-2 w-2 rounded-full bg-blue-500" />
            <p className="text-2xl font-semibold text-neutral-900">{prodCount}</p>
          </div>
        </div>
      </div>

      {/* Section Label */}
      <div className="flex items-center justify-between border-b border-neutral-100 pb-2.5">
        <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
          Case Studies
        </span>
        <span className="text-xs text-neutral-400">
          Showing {totalCount} {totalCount === 1 ? "item" : "items"}
        </span>
      </div>

      {/* 2. Empty State */}
      {!projects || projects.length === 0 ? (
        <div className="w-full flex-1 flex flex-col items-center justify-center py-16 px-6 rounded-2xl border border-dashed border-neutral-200 bg-neutral-50/40 text-center">
          <div className="h-12 w-12 rounded-2xl bg-white border border-neutral-200 flex items-center justify-center text-neutral-400 mb-3 shadow-xs">
            <FolderOpen className="w-5 h-5" />
          </div>
          <p className="text-sm font-semibold text-neutral-800">No projects added yet</p>
          <p className="text-xs text-neutral-500 mt-1 max-w-xs">
            Fill out the case study form on the right to publish your first project.
          </p>
        </div>
      ) : (
        /* 3. Project Cards List */
        <div className="w-full h-full overflow-y-auto noBar flex flex-col pb-35 md:pb-0 gap-3.5">
          {projects.map((project) => (
            <div
              key={project.id}
              className="cursor-target group w-full rounded-2xl border border-neutral-300 bg-white p-4 transition-all duration-300 hover:border-neutral-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col sm:flex-row gap-4 items-start sm:items-center"
            >
              {/* Thumbnail */}
              <div className="relative w-full sm:w-36 h-28 sm:h-24 shrink-0 rounded-xl overflow-hidden bg-neutral-100 border border-neutral-100">
                {project.preview_image ? (
                  <img
                    src={project.preview_image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-neutral-300">
                    <ImageIcon className="w-6 h-6" />
                  </div>
                )}
              </div>

              {/* Project Details */}
              <div className="flex-1 min-w-0 w-full flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <h3 className="text-base font-semibold text-neutral-900 truncate">
                      {project.title}
                    </h3>

                    {/* Visibility Pill */}
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium shrink-0 ${
                        project.isPublic
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-neutral-100 text-neutral-600"
                      }`}
                    >
                      {project.isPublic ? (
                        <Globe className="w-3 h-3" />
                      ) : (
                        <Lock className="w-3 h-3" />
                      )}
                      {project.isPublic ? "Public" : "Private"}
                    </span>

                    {/* Production Badge */}
                    {project.isProduction && (
                      <span className="hidden xl:inline-flex items-center rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-blue-700 shrink-0">
                        Live
                      </span>
                    )}
                  </div>

                  {/* Quick Actions */}
                  <div className="flex items-center gap-1 shrink-0">
                    {project.git_url && (
                      <a
                        href={project.git_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="GitHub Repository"
                        className="cursor-target p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 transition-colors"
                      >
                        <GitHubLogoIcon className="w-4 h-4" />
                      </a>
                    )}
                    {project.live_url && (
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Live Site"
                        className="cursor-target p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                    <button
                      onClick={() => openProjectPreview(project)}
                      type="button"
                      title="Edit Project"
                      className="cursor-target p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 transition-colors"
                    >
                      <View className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => openEditDialog(project)}
                      type="button"
                      title="Edit Project"
                      className="cursor-target p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 transition-colors"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      title="Delete Project"
                      className="cursor-target p-1.5 rounded-lg text-neutral-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Overview Snippet */}
                <p className="text-xs text-neutral-500 line-clamp-2 leading-relaxed">
                  {project.overview}
                </p>

                {/* Tech Stack Pills */}
                {project.tech_stack && project.tech_stack.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {project.tech_stack.slice(0, 4).map((tech, idx) => (
                      <span
                        key={`${tech}-${idx}`}
                        className="rounded-md bg-neutral-100/80 px-2 py-0.5 text-[11px] font-medium text-neutral-600"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.tech_stack.length > 4 && (
                      <span className="rounded-md bg-neutral-50 border border-neutral-200/70 px-2 py-0.5 text-[11px] font-medium text-neutral-400">
                        +{project.tech_stack.length - 4}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProjectsPreview;