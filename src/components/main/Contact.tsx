"use client";

import React, { useState } from "react";
import { useGetContact } from "@/hooks/dashboard/useGetContact";
import { useCommon } from "@/store/useCommon";
import { domAnimation, LazyMotion, m } from "motion/react";
import { AuroraText } from "../ui/aurora-text";
import {
  DiscordLogoIcon,
  GitHubLogoIcon,
  LinkedInLogoIcon,
  TwitterLogoIcon,
} from "@radix-ui/react-icons";
import { ArrowUpRight, Check, Copy, Mail, Phone } from "lucide-react";
import MessageForm from "../subComponents/MessageForm";

function Contact() {
  const { setCurrentSection } = useCommon();
  const { data: contactDetails } = useGetContact();
  const [copied, setCopied] = useState<"email" | "phone" | null>(null);

  const handleCopy = (text: string, type: "email" | "phone") => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  const containerVariant = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const socials = [
    {
      name: "LinkedIn",
      href: contactDetails?.linkedin,
      icon: (
        <LinkedInLogoIcon className="size-5 transition-transform duration-300 group-hover:scale-110" />
      ),
      hoverClass:
        "hover:border-blue-500/50 hover:text-blue-400 hover:shadow-[0_0_20px_-5px_rgba(59,130,246,0.3)]",
    },
    {
      name: "GitHub",
      href: contactDetails?.github,
      icon: (
        <GitHubLogoIcon className="size-5 transition-transform duration-300 group-hover:scale-110" />
      ),
      hoverClass:
        "hover:border-white/50 hover:text-white hover:shadow-[0_0_20px_-5px_rgba(255,255,255,0.2)]",
    },
    {
      name: "Twitter / X",
      href: contactDetails?.twiter || contactDetails?.twiter,
      icon: (
        <TwitterLogoIcon className="size-5 transition-transform duration-300 group-hover:scale-110" />
      ),
      hoverClass:
        "hover:border-sky-400/50 hover:text-sky-400 hover:shadow-[0_0_20px_-5px_rgba(56,189,248,0.3)]",
    },
    {
      name: "Discord",
      href: contactDetails?.discord,
      icon: (
        <DiscordLogoIcon className="size-5 transition-transform duration-300 group-hover:scale-110" />
      ),
      hoverClass:
        "hover:border-indigo-400/50 hover:text-indigo-400 hover:shadow-[0_0_20px_-5px_rgba(99,102,241,0.3)]",
    },
  ];

  const email = contactDetails?.email || "bhuniasougata237@gmail.com";
  const phone = contactDetails?.contactNumber || "+91 7908317775";

  return (
    <LazyMotion features={domAnimation}>
      <m.section
        variants={containerVariant}
        initial="hidden"
        whileInView="visible"
        onViewportEnter={() => setCurrentSection("#contact")}
        viewport={{ amount: 0.15, once: false }}
        id="contact"
        className="relative flex md:h-screen w-full items-center justify-center overflow-x-clip py-8  md:py-24 "
      >
        <div className="flex h-full md:h-[50%] min-h-145 w-full md:w-[85%] flex-wrap rounded-3xl backdrop-blur-md">
          {/* Left Side: Contact Details */}
          <div className="flex flex-col justify-between p-4 sm:p-10 w-full md:w-[50%] md:border-r md:border-neutral-800/80 lg:p-12">
            {/* Top: Header & Status */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-neutral-500">
                  // Get In Touch
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2 py-0.5">
                  <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_6px_#34d399]" />
                  <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-emerald-300">
                    Available
                  </span>
                </span>
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Contact <AuroraText>Details</AuroraText>
              </h2>

              <p className="mt-1 max-w-md text-xs sm:text-sm leading-relaxed text-neutral-400">
                Have a role, project idea, or just want to connect? Reach out
                directly via email, phone, or find me across social platforms.
              </p>
            </div>

            {/* Middle: Interactive Contact Info Cards */}
            <div className="my-8 flex flex-col gap-3.5">
              {/* Email Card */}
              <div className="group relative flex items-center justify-between rounded-2xl border border-white/10 bg-white/3 p-4 backdrop-blur-md transition-all duration-300 hover:border-cyan-400/40 hover:bg-white/6">
                <a
                  href={`mailto:${email}`}
                  className="flex min-w-0 flex-1 items-center gap-3.5"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-black/40 text-neutral-300 transition-colors group-hover:text-cyan-300">
                    <Mail className="size-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                      Direct Email
                    </span>
                    <p className="truncate text-sm sm:text-base font-medium text-white transition-colors group-hover:text-cyan-200">
                      {email}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-1 pl-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(email, "email")}
                    title="Copy Email"
                    className="cursor-target rounded-lg p-2 text-neutral-400 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    {copied === "email" ? (
                      <Check className="size-4 text-emerald-400" />
                    ) : (
                      <Copy className="size-4" />
                    )}
                  </button>
                  <a
                    href={`mailto:${email}`}
                    title="Send Email"
                    className="cursor-target rounded-lg p-2 text-neutral-400 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </div>

              {/* Phone Card */}
              <div className="group relative flex items-center justify-between rounded-2xl border border-white/10 bg-white/3 p-4 backdrop-blur-md transition-all duration-300 hover:border-cyan-400/40 hover:bg-white/6">
                <a
                  href={`tel:${phone}`}
                  className="flex min-w-0 flex-1 items-center gap-3.5"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-black/40 text-neutral-300 transition-colors group-hover:text-cyan-300">
                    <Phone className="size-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                      Phone / WhatsApp
                    </span>
                    <p className="truncate text-sm sm:text-base font-medium text-white transition-colors group-hover:text-cyan-200">
                      {phone}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-1 pl-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(phone, "phone")}
                    title="Copy Phone"
                    className="cursor-target rounded-lg p-2 text-neutral-400 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    {copied === "phone" ? (
                      <Check className="size-4 text-emerald-400" />
                    ) : (
                      <Copy className="size-4" />
                    )}
                  </button>
                  <a
                    href={`tel:${phone}`}
                    title="Call Phone"
                    className="cursor-target rounded-lg p-2 text-neutral-400 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom: Socials Dock */}
            <div className="flex flex-col gap-3">
              <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                Find Me Online
              </span>
              <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href || "#"}
                    target="_blank"
                    rel="noreferrer"
                    className={`cursor-target group flex h-13 flex-col items-center justify-center rounded-xl border border-white/10 bg-white/3 text-neutral-400 backdrop-blur-md transition-all duration-300 ${social.hoverClass}`}
                    aria-label={social.name}
                  >
                    {social.icon}
                    <span className="mt-1 font-mono text-[9px] tracking-wider text-neutral-500 transition-colors group-hover:text-neutral-300">
                      {social.name.split(" ")[0]}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Empty for now */}
          <div className="w-full md:w-[50%] ">
            <MessageForm />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-5 hidden items-center justify-center gap-3 font-mono text-lg tracking-wide text-neutral-400 md:flex">
          <span>© 2026 Sougata Bhunia</span>
          <span className="text-neutral-700">·</span>
          <span>Next.js, Tailwind &amp; Motion</span>
        </div>
      </m.section>
    </LazyMotion>
  );
}

export default Contact;
