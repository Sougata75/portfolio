"use client";

import AboutPreview from "@/components/dashboard/AboutPreview";
import NewAbout from "@/components/dashboard/NewAbout";
import { useAboutPreview } from "@/hooks/dashboard/useAboutPreview";
import { useCommon } from "@/store/useCommon";
import { Lock } from "lucide-react";

function page() {
  const { projectPageTab, projectPageTabChanger } = useCommon();
  const { data: description } = useAboutPreview();

  return (
    <div className="w-full h-full flex flex-wrap justify-center md:justify-between">
      <div className="w-[90%] md:hidden flex justify-between px-2.5 py-2 bg-black/20 mt-5 rounded-full relative">
        <div
          className={`${projectPageTab === "preview" ? "left-2" : "left-[47.5%]"} absolute bg-black w-[50%] top-1.5 bottom-1.5 z-0 h-[80%] rounded-full transition-all duration-500`}
        ></div>
        <button
          onClick={() => projectPageTabChanger("preview")}
          className={`${projectPageTab === "preview" ? "text-white" : "text-black"} w-[50%] py-2 z-10`}
        >
          Preview
        </button>
        <button
          onClick={() => projectPageTabChanger("new")}
          className={`${projectPageTab === "new" ? "text-white" : "text-black"} w-[50%] py-2 z-10`}
        >
          New
        </button>
      </div>

      {/*Left box*/}
      <div
        className={`${projectPageTab === "preview" ? "block md:block" : "hidden md:block"} w-full md:w-[60%] h-full p-5 md:pt-8 flex flex-col justify-between rounded-tl-4xl`}
      >
        <div className="w-full mb-2">
          <h2 className="text-2xl font-semibold text-neutral-900">Settings</h2>
          <p className="text-sm text-neutral-500 mt-1">
            Change & manage your about description
          </p>
        </div>
        <div className="w-full h-[93%] pt-5 md:pt-10">
          <AboutPreview />
        </div>
      </div>

      {/* Right box */}
      <div className=" relative md:w-[40%] h-[95%] md:h-full flex flex-col pb-20 md:pb-0 p-8 md:p-10 border-l border-neutral-100 bg-gray-100 rounded-tr-4xl">
        {/* Locked Overlay when a description already exists */}
        <div
          className={`${
            description
              ? "flex z-50 opacity-100 pointer-events-auto"
              : "hidden z-0 opacity-0 pointer-events-none"
          } absolute inset-0 items-center justify-center rounded-r-4xl bg-white/60 backdrop-blur-[3px] p-6 transition-all duration-300`}
        >
          <div className="flex max-w-70 flex-col items-center rounded-2xl border border-neutral-200/80 bg-white/95 px-6 py-7 text-center shadow-xl shadow-black/5">
            <div className="mb-3.5 flex h-11 w-11 items-center justify-center rounded-full bg-neutral-100 text-neutral-800 ring-1 ring-neutral-200">
              <Lock className="h-5 w-5" />
            </div>

            <h3 className="text-base font-semibold tracking-tight text-neutral-900">
              Description Already Exists
            </h3>

            <p className="mt-1.5 text-xs leading-relaxed text-neutral-500">
              Only one active bio is allowed. Edit or delete your current
              description to create a new one.
            </p>

            {/* Uncomment once your Edit / Delete handlers are wired up */}

            <div className="mt-5 flex w-full items-center gap-2">
              <button
                type="button"
                // onClick={handleEdit}
                className="cursor-target flex-1 rounded-lg bg-neutral-900 px-3 py-2 text-xs font-medium text-white hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                Edit Current
              </button>
              <button
                type="button"
                // onClick={handleDelete}
                className="cursor-target rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-100 transition-colors cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>

        {/*Form component*/}
        <div className="w-full mb-8">
          <h2 className="text-2xl font-semibold text-neutral-900">
            Add New Description
          </h2>
          <p className="text-sm text-neutral-500 mt-1">
            Fill out the details below to add new about description.
          </p>
        </div>
        <NewAbout />
      </div>
    </div>
  );
}

export default page;
