"use client";

import { useAboutPreview } from "@/hooks/dashboard/useAboutPreview";
import { useTranslations } from "next-intl";
import { TextAnimate } from "../ui/text-animate";
import { AuroraText } from "../ui/aurora-text";
import { InteractiveHoverButton } from "../ui/interactive-hover-button";
import { useCommon } from "@/store/useCommon";
import Link from "next/link";

type SupportedLang = "en" | "jp" | "hi" | "bn";

function SubInfo() {
  const { language } = useCommon();
  const { data: description, isLoading } = useAboutPreview();
  const t = useTranslations();

  const lang = (language as SupportedLang) || "en";
  const paragraphs = description?.[lang]?.split("/n").filter(Boolean) ?? [];

  return (
    <div className="w-full h-full flex flex-col gap-6 sm:gap-8 md:pt-150 lg:gap-12">
      {/* Heading */}
      <div className="w-full">
        <h2 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-white">
          Hi <AuroraText>there</AuroraText>!
        </h2>
      </div>

      {/* Bio Paragraphs */}
      <div className="w-full flex flex-col gap-3.5 sm:gap-4">
        {isLoading ? (
          <div className="flex flex-col gap-3 animate-pulse">
            <div className="h-4 w-full rounded bg-white/10" />
            <div className="h-4 w-11/12 rounded bg-white/10" />
            <div className="h-4 w-4/5 rounded bg-white/10" />
          </div>
        ) : (
          paragraphs.map((item, idx) => (
            <TextAnimate
              key={`${lang}-${idx}`}
              by={lang === "jp" ? "line" : "word"}
              startOnView
              duration={1.0}
              animation="blurIn"
              as="p"
              className="text-gray-400 text-sm sm:text-[15px] md:text-[16px] leading-relaxed wrap-break-word"
            >
              {item}
            </TextAnimate>
          ))
        )}
      </div>

      {/* CTA Buttons */}
      <div className="w-full flex flex-wrap items-center gap-3 sm:gap-5 pt-2">
        <Link href="https://calendly.com/bhuniasougata237">
          <InteractiveHoverButton className="cursor-target text-sm sm:text-base">
            Book a meeting
          </InteractiveHoverButton>
        </Link>
        <Link href="\Sougata_Bhunia_Resume_New.pdf" download="Sougata_Bhunia">
          <InteractiveHoverButton className="cursor-target text-sm sm:text-base">
            Download Resume
          </InteractiveHoverButton>
        </Link>
      </div>
    </div>
  );
}

export default SubInfo;
