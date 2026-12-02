"use client";

import { useForm } from "react-hook-form";
import { AuroraText } from "../ui/aurora-text";
import { MessageFormData } from "@/typescript/interface/message.interface";
import { zodResolver } from "@hookform/resolvers/zod";
import { MessageSendSchema } from "@/services/validation/message.validation";
import { useMessageSend } from "@/hooks/main/useMessageSend";
import { toast } from "sonner";

function MessageForm() {

  const {mutate:sendMessage, isPending} = useMessageSend();
 
  const {register, reset, handleSubmit, formState:{errors}} = useForm<MessageFormData>({
    resolver: zodResolver(MessageSendSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: ""
    }
  });

  const onSubmit = (data:MessageFormData) => {
    sendMessage(data, {
      onSuccess: () => {
        toast.success("Message send successfuly");
        reset();
      },
      onError: () => {
        toast.error("Failed to send the message");
      }
    }) 
  }

  return (
    <div className="flex size-full flex-col justify-between p-6 sm:p-10 lg:p-12">
      {/* Header (aligned to match the left Contact Details column) */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-neutral-500">
            Direct Message // メッセージ
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-2 py-0.5">
            <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-cyan-300">
              ~24h Reply
            </span>
          </span>
        </div>

        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          Send a <AuroraText>Message</AuroraText>
        </h2>

        <p className="mt-1 max-w-md text-xs sm:text-sm leading-relaxed text-neutral-400">
          Drop a quick note about a role, collaboration, or project idea and
          I&apos;ll get back to you promptly.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 flex flex-1 flex-col gap-4">
        {/* Name & Email Row */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              className="font-mono text-[10px] uppercase tracking-wider text-neutral-400"
            >
              Your Name
            </label>
            <input
              {...register("name")}
              type="text"
              required
              placeholder="John Doe"
              className="cursor-target w-full rounded-xl border border-white/10 bg-white/3 px-4 py-3 text-sm text-white placeholder:text-neutral-600 outline-none backdrop-blur-md transition-all duration-300 focus:border-cyan-400/50 focus:bg-white/6 focus:ring-2 focus:ring-cyan-400/15"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              className="font-mono text-[10px] uppercase tracking-wider text-neutral-400"
            >
              Email Address
            </label>
            <input
              {...register("email")}
              type="email"
              required
              placeholder="you@example.com"
              className="cursor-target w-full rounded-xl border border-white/10 bg-white/3 px-4 py-3 text-sm text-white placeholder:text-neutral-600 outline-none backdrop-blur-md transition-all duration-300 focus:border-cyan-400/50 focus:bg-white/6 focus:ring-2 focus:ring-cyan-400/15"
            />
          </div>
        </div>

        {/* Subject */}
        <div className="flex flex-col gap-1.5">
          <label
            className="font-mono text-[10px] uppercase tracking-wider text-neutral-400"
          >
            Subject
          </label>
          <input
            {...register("subject")}
            type="text"
            required
            placeholder="Frontend Role / Project Collaboration"
            className="cursor-target w-full rounded-xl border border-white/10 bg-white/3 px-4 py-3 text-sm text-white placeholder:text-neutral-600 outline-none backdrop-blur-md transition-all duration-300 focus:border-cyan-400/50 focus:bg-white/6 focus:ring-2 focus:ring-cyan-400/15"
          />
        </div>

        {/* Message */}
        <div className="flex flex-1 flex-col gap-1.5">
          <label
            className="font-mono text-[10px] uppercase tracking-wider text-neutral-400"
          >
            Message
          </label>
          <textarea
            {...register("message")}
            required
            rows={4}
            placeholder="Tell me a bit about what you're building or looking for..."
            className="cursor-target min-h-30 w-full flex-1 resize-none rounded-xl border border-white/10 bg-white/3 px-4 py-3 text-sm text-white placeholder:text-neutral-600 outline-none backdrop-blur-md transition-all duration-300 focus:border-cyan-400/50 focus:bg-white/6 focus:ring-2 focus:ring-cyan-400/15"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isPending}
          className="cursor-target group mt-1 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 bg-white px-5 py-3.5 text-sm font-semibold text-neutral-950 transition-all duration-300 hover:bg-cyan-50 hover:shadow-[0_0_25px_-5px_rgba(34,211,238,0.45)] disabled:cursor-not-allowed disabled:opacity-60"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}

export default MessageForm;