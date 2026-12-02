"use client";
import { useTranslations } from "next-intl";
import TechText from "./TechText";

function TypingTechText() {
  const t = useTranslations();

  return (
    <div className="w-full h-full">
      <TechText
        text={t("banner.title")}
        
        fontWeight={800}
        fontSize={200}
        reveal="letter"
        dashLength={4}
        dashGap={2}
        specks={15}
        intro="type"
        introDuration={4}
        clickKick
        guides={false}
        fontFamily=""
        letterSpacing={-0.05}
        accentColor="gray"
        reach={200}
        softness={0.7}
        lineStyle="dashed"
        strokeWidth={1.5}
        speed={0.4}
        bounce={0.8}
        selection
        labels
        color="white"
        align="center"
        draggable
        sweep
      />
    </div>
  );
}

export default TypingTechText;
