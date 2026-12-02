"use client"

import { useContactadd } from "@/hooks/dashboard/useContactadd";
import { useGetContact } from "@/hooks/dashboard/useGetContact";
import { ContactSchema } from "@/services/validation/contact.validation";
import { ContactFormInterface } from "@/typescript/interface/contact.interface";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form"
import { toast } from "sonner";


function NewContact() {

    const {mutate:addContact, isPending} = useContactadd();

    const {register, reset, handleSubmit, formState:{errors}} = useForm<ContactFormInterface>({
        resolver: zodResolver(ContactSchema),
        defaultValues: {
            email: "",
            contactNumber: "",
            linkedin: "",
            github: "",
            twiter: "",
            discord: ""
        }
    });

    const onSubmit = (data: ContactFormInterface) => {
        addContact(data, {
            onSuccess: () => {
                toast.success("Contact details successfully added");
                reset
            },
            onError: () => {
                toast.error("Failed to add contact details")
            }
        })
    }

  return (
    <div className="w-full h-full overflow-y-auto noBar pb-10">
      <form className="w-full flex flex-col gap-6" onSubmit={handleSubmit(onSubmit)}>
        {/* Email */}
        <div className="w-full flex flex-col gap-2">
          <label className="text-sm font-medium text-neutral-700">
            Email
          </label>
          <input
            type="email"
            className="cursor-target w-full rounded-xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm text-neutral-900 transition-all placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-neutral-100"
            placeholder="example123@gmail.com"
            {...register("email")}
          />
        </div>

        {/* Contact Number */}
        <div className="w-full flex flex-col gap-2">
          <label className="text-sm font-medium text-neutral-700">
            Contact Number
          </label>
          <input
            type="text"
            className="cursor-target w-full resize-y rounded-xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm text-neutral-900 transition-all placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-neutral-100"
            placeholder="+91 123456790"
            {...register("contactNumber")}
          />
        </div>

        {/* Linkedin */}
        <div className="w-full flex flex-col gap-2">
          <label className="text-sm font-medium text-neutral-700">
            Linkedin
          </label>
          <input
            type="url"
            className="cursor-target w-full resize-y rounded-xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm text-neutral-900 transition-all placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-neutral-100"
            placeholder="https://linkedin/..."
            {...register("linkedin")}
          />
        </div>

        {/* Github */}
        <div className="w-full flex flex-col gap-2">
          <label className="text-sm font-medium text-neutral-700">
            Github
          </label>
          <input
            type="url"
            className="cursor-target w-full resize-y rounded-xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm text-neutral-900 transition-all placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-neutral-100"
            placeholder="https://github/..."
            {...register("github")}
          />
        </div>

        {/* Twiter */}
        <div className="w-full flex flex-col gap-2">
          <label className="text-sm font-medium text-neutral-700">
            Twiter ( X )
          </label>
          <input
            type="url"
            className="cursor-target w-full resize-y rounded-xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm text-neutral-900 transition-all placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-neutral-100"
            placeholder="https://twiter/..."
            {...register("twiter")}
          />
        </div>

        {/* Discord */}
        <div className="w-full flex flex-col gap-2">
          <label className="text-sm font-medium text-neutral-700">
            Discord
          </label>
          <input
            type="url"
            className="cursor-target w-full rounded-xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm text-neutral-900 transition-all placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-neutral-100"
            placeholder="https://discord/..."
            {...register("discord")}
          />
        </div>


        {/* Submit Button (Optional, but needed eventually) */}
        <div className="mt-4 pt-4 border-t border-neutral-100">
          <button
            disabled= {isPending}
            type="submit"
            className={`${isPending? "bg-neutral-700":"bg-neutral-900"} cursor-target w-full rounded-xl px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-800`}
          >
            Save Contacts
          </button>
        </div>
      </form>
    </div>
  )
}

export default NewContact