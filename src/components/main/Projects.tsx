"use client";

import { useProjectFetch } from "@/hooks/dashboard/useProjectFetch";
import { LazyMotion, domAnimation, m } from "motion/react";
import AnimatedMacBook from "../custom/animatedMacbook/AnimatedMacBook";
import { ProjectInterface } from "@/typescript/interface/project.interface";
import ProjectsSub from "../subComponents/ProjectsSub";
import { useCommon } from "@/store/useCommon";
import { AuroraText } from "../ui/aurora-text";


const containerVariant = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariant = {
  hidden: { opacity: 1, width: "100%" },
  visible: {
    opacity: 1,
    width: "0%",
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};


function Projects() {

  const {setCurrentSection} = useCommon();

  const { data: project, isLoading } = useProjectFetch();
  const visibleProjects = (project as ProjectInterface[] | undefined)?.filter(
    (item) => item.isPublic !== false
  );

  return (
    <LazyMotion features={domAnimation}>
      <m.section
        variants={containerVariant}
        initial="hidden"
        whileInView="visible"
        onViewportEnter={() => setCurrentSection("#projects")}
        viewport={{ amount: 0.15, once: false }}
        id="projects"
        className="relative w-full min-h-screen bg-linear-to-t py-16 px-4 sm:px-8 md:px-16 flex flex-col gap-20 md:gap-30 justify-center"
      >
        <div className="w-full flex flex-col items-center gap-4 pt-10">
          <h2 className="text-white text-3xl md:text-4xl text-center">
            Crafted Systems & <AuroraText>Applications</AuroraText>
          </h2>
          <p className="text-neutral-400 text-sm md:text-lg text-center font-semibold">
            Production-grade full-stack platforms, dynamic dashboards, and modular interfaces designed for scale.
          </p>
        </div>

        {/* Projects Main Container */}
        <div className="relative z-10 w-full flex flex-col gap-20 md:gap-28 md:pr-28 lg:pr-40">
          {isLoading && (
            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-10 items-center animate-pulse">
              <div className="h-80 rounded-2xl bg-white/5" />
              <div className="flex flex-col gap-4">
                <div className="h-4 w-28 rounded bg-white/10" />
                <div className="h-8 w-2/3 rounded bg-white/10" />
                <div className="h-20 w-full rounded bg-white/10" />
              </div>
            </div>
          )}

          {visibleProjects?.map((item, index) => {
            const indexLabel = String(index + 1).padStart(2, "0");
            

            return (
              <m.div
                key={item.id}
                className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Left: 3D MacBook + Floating Katakana */}
                <div className="h-full lg:col-span-6 relative w-full flex justify-center items-center">
                  <m.div variants={itemVariant} className="absolute z-50 -translate-y-10 h-[95%] bg-cyan-400 top-0 left-0"></m.div>
                  <AnimatedMacBook
                    src={item.preview_image}
                    alt={item.title}
                    mode="open"
                    finish="space-black"
                  />
                  <div className="pointer-events-none select-none absolute bottom-16 sm:bottom-36 text-white text-4xl sm:text-5xl xl:text-6xl font-extrabold textShadow">
                    プロジェクト
                  </div>
                </div>

                {/* Right: Editorial Project Details */}
                <ProjectsSub item={item} indexLevel={indexLabel}/>
              </m.div>
            );
          })}
        </div>
      </m.section>
    </LazyMotion>
  );
}

export default Projects;