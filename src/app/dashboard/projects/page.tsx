"use client";

import NewProjects from "@/components/dashboard/NewProjects";
import PreviewDialog from "@/components/dashboard/PreviewDialog";
import ProjectEditDialog from "@/components/dashboard/ProjectEditDialog";
import ProjectsPreview from "@/components/dashboard/ProjectsPreview";
import { useCommon } from "@/store/useCommon";
import React from "react";

function page() {

  const {projectPageTab, projectPageTabChanger} = useCommon();

  return (
    <div className="w-full h-full flex flex-wrap justify-center md:justify-between">

      <div className="w-[90%] md:hidden flex justify-between px-2.5 py-2 bg-black/20 mt-5 rounded-full relative">
      <div className={`${projectPageTab === "preview"? "left-2":"left-[47.5%]"} absolute bg-black w-[50%] top-1.5 bottom-1.5 z-0 h-[80%] rounded-full transition-all duration-500`}></div>
      <button onClick={() => projectPageTabChanger("preview")} className={`${projectPageTab === "preview"? "text-white":"text-black"} w-[50%] py-2 z-10`}>Preview</button>
      <button onClick={() => projectPageTabChanger("new")} className={`${projectPageTab === "new"? "text-white":"text-black"} w-[50%] py-2 z-10`}>New</button>
      </div>

      {/*Left box*/}
      <div className={`${projectPageTab === "preview"? "block md:block":"hidden md:block"} w-full md:w-[60%] h-full p-5 md:pt-8 flex flex-col justify-between rounded-tl-4xl`}>
        <div className="w-full mb-2">
          <h2 className="text-2xl font-semibold text-neutral-900">
            Projects
          </h2>
          <p className="text-sm text-neutral-500 mt-1">
            View & manage existing projects
          </p>
        </div>
          <ProjectsPreview/>
      </div>

      {/* Right box */}
      <div className=" md:w-[40%] h-[95%] md:h-full flex flex-col pb-20 md:pb-0 p-8 md:p-10 border-l border-neutral-100 bg-gray-100 rounded-tr-4xl">
        <div className="w-full mb-8">
          <h2 className="text-2xl font-semibold text-neutral-900">
            Add New Project
          </h2>
          <p className="text-sm text-neutral-500 mt-1">
            Fill out the details below to create a new case study.
          </p>
        </div>
        <NewProjects />
      </div>

      <ProjectEditDialog/>
      <PreviewDialog/>
    </div>
  );
}

export default page;
