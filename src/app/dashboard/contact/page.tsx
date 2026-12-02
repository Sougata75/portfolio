"use client";

import Messages from "@/components/dashboard/Messages";
import NewContact from "@/components/dashboard/NewContact";
import { useGetContact } from "@/hooks/dashboard/useGetContact";
import { useCommon } from "@/store/useCommon";
import { Lock } from "lucide-react";

function page() {
  const { projectPageTab, projectPageTabChanger } = useCommon();
  const {data:contactDetails} = useGetContact();

  return (
    <div className="w-full h-full flex flex-wrap justify-center md:justify-between">
      <div className="relative mt-5 flex w-[90%] items-center rounded-full bg-black/15 p-1 md:hidden">
        {/* Sliding Active Pill */}
        <div
          className={`pointer-events-none absolute top-1 bottom-1 left-1 z-0 w-[calc((100%-0.5rem)/3)] rounded-full bg-black transition-transform duration-300 ease-out ${
            projectPageTab === "preview"
              ? "translate-x-0"
              : projectPageTab === "message"
                ? "translate-x-full"
                : "translate-x-[200%]"
          }`}
        />

        <button
          type="button"
          onClick={() => projectPageTabChanger("preview")}
          className={`relative z-10 flex-1 py-2 text-sm font-medium transition-colors duration-300 cursor-pointer ${
            projectPageTab === "preview" ? "text-white" : "text-black/80"
          }`}
        >
          Preview
        </button>

        <button
          type="button"
          onClick={() => projectPageTabChanger("message")}
          className={`relative z-10 flex-1 py-2 text-sm font-medium transition-colors duration-300 cursor-pointer ${
            projectPageTab === "message" ? "text-white" : "text-black/80"
          }`}
        >
          Message
        </button>

        <button
          type="button"
          onClick={() => projectPageTabChanger("new")}
          className={`relative z-10 flex-1 py-2 text-sm font-medium transition-colors duration-300 cursor-pointer ${
            projectPageTab === "new" ? "text-white" : "text-black/80"
          }`}
        >
          New
        </button>
      </div>

      {/*Left box*/}
      <div
        className={`${projectPageTab === "preview" ? "block md:block" : "hidden md:block"} w-full md:w-[30%] h-full p-5 md:pt-8 flex flex-col justify-between rounded-tl-4xl`}
      >
        <div className="w-full mb-2">
          <h2 className="text-2xl font-semibold text-neutral-900">Contact</h2>
          <p className="text-sm text-neutral-500 mt-1">
            Manage & update you contact
          </p>
        </div>
        {}
      </div>

      <div
        className={`${projectPageTab === "message" ? "block md:block" : "hidden md:block"} bg-neutral-50 w-full md:w-[30%] h-full p-5 md:pt-8 flex flex-col justify-between rounded-tl-4xl`}
      >
        <div className="w-full mb-2">
          <h2 className="text-2xl font-semibold text-neutral-900">Messages</h2>
          <p className="text-sm text-neutral-500 mt-1">
            View all recived messages
          </p>
        </div>
        <Messages/>
      </div>

      {/* Right box */}
      <div className=" relative md:w-[40%] h-[95%] md:h-full flex flex-col pb-20 md:pb-0 p-8 md:p-10 border-l border-neutral-100 bg-gray-100 rounded-tr-4xl">

        {/* Locked Overlay when a description already exists */}
        <div
          className={`${
            contactDetails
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

        <div className="w-full mb-8">
          <h2 className="text-2xl font-semibold text-neutral-900">
            Add New Contact Details
          </h2>
          <p className="text-sm text-neutral-500 mt-1">
            Fill out the details below to add a new contact details.
          </p>
        </div>
        <NewContact />
      </div>
    </div>
  );
}

export default page;
