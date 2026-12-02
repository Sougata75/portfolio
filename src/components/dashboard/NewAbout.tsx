"use client";

import { useAboutDescription } from "@/hooks/dashboard/useAboutDescription";
import { useAboutPreview } from "@/hooks/dashboard/useAboutPreview";
import { DescriptionPayloadSchema } from "@/services/validation/about.descriptionValidation";
import { DescriptionInterface } from "@/typescript/interface/about.descriptionInterface";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";



function NewAbout() {

    const {mutate: descriptionFunc, isPending} = useAboutDescription();

  const {
    register,
    reset,
    formState: { errors },
    handleSubmit,
  } = useForm<DescriptionInterface>({
    resolver: zodResolver(DescriptionPayloadSchema),
    defaultValues: {
      dscEn: "",
      dscJp: "",
      dscHi: "",
      dscBn: "",
    },
  });

  const onSubmit = (data:DescriptionInterface) => {
    descriptionFunc(data,{
      onSuccess: () => {
        toast.success("Description added successfuly");
        reset();
      },
      onError: () => {
        toast.error("Failed to upload description");
      }
    });
  }
 
  return (
    <div className="relative w-full h-full overflow-y-auto noBar pb-10">
      <form className="w-full flex flex-col gap-6" onSubmit={handleSubmit(onSubmit)}>

        {/*Description en*/}
        <div className="w-full flex flex-col gap-2">
          <label className="text-sm font-medium text-neutral-700">
            Description (English)
          </label>
          <textarea
            rows={4}
            className="cursor-target w-full resize-y rounded-xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm text-neutral-900 transition-all placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-neutral-100"
            placeholder="Add your description here. Use '/n' for separate sections"
            {...register("dscEn")}
          />
        </div>

        {/*Description jp*/}
        <div className="w-full flex flex-col gap-2">
          <label className="text-sm font-medium text-neutral-700">
            Description (Japanese)
          </label>
          <textarea
            rows={4}
            className="cursor-target w-full resize-y rounded-xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm text-neutral-900 transition-all placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-neutral-100"
            placeholder="Add your description here. Use '/n' for separate sections"
            {...register("dscJp")}
          />
        </div>

        {/*Description en*/}
        <div className="w-full flex flex-col gap-2">
          <label className="text-sm font-medium text-neutral-700">
            Description (Hindi)
          </label>
          <textarea
            rows={4}
            className="cursor-target w-full resize-y rounded-xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm text-neutral-900 transition-all placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-neutral-100"
            placeholder="Add your description here. Use '/n' for separate sections"
            {...register("dscHi")}
          />
        </div>

        {/*Description en*/}
        <div className="w-full flex flex-col gap-2">
          <label className="text-sm font-medium text-neutral-700">
            Description (Bengali)
          </label>
          <textarea
            rows={4}
            className="cursor-target w-full resize-y rounded-xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm text-neutral-900 transition-all placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-neutral-100"
            placeholder="Add your description here. Use '/n' for separate sections"
            {...register("dscBn")}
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

export default NewAbout;
