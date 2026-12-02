"use client";

import { domAnimation, LazyMotion, m } from "motion/react";
import { MacbookScroll } from "../ui/macbook-scroll";
import SkillScreen from "../subComponents/SkillScreen";
import { AuroraText } from "../ui/aurora-text";
import { ContainerScroll } from "../ui/container-scroll-animation";
import { useCommon } from "@/store/useCommon";

const containerVariant = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

function Expertise() {

  const {setCurrentSection} = useCommon();

  return (
    <LazyMotion features={domAnimation}>
      <m.section
        variants={containerVariant}
        initial="hidden"
        whileInView="visible"
        onViewportEnter={() => setCurrentSection("#expertise")}
        viewport={{ amount: 0.15, once: false }}
        id="expertise"
        className="relative w-full h-[120%] md:h-[200%] overflow-x-clip overflow-y-hidden py-8 pt-16 md:pt-0 md:py-16 px-4 md:px-16 flex items-center"
      >
        {/* Desktop */}
        <div className="w-full h-full hidden md:block overflow-x-clip">
          <MacbookScroll
            title={
              <div className="flex flex-col gap-4 pb-24">
                <span className="text-4xl text-white">
                  Technical Stack // <AuroraText>スキル</AuroraText>
                </span>
                <span className="text-2xl text-gray-500">
                  Scroll to open. Click the dock to explore.
                </span>
              </div>
            }
            color="space-black"
            scale={1.6}
            screen={<SkillScreen />}
          />
        </div>

        {/* Mobile */}
        {/* <div className="w-full md:hidden hidden overflow-x-clip scale-125">
          <ContainerScroll 
             titleComponent={
              <div className="flex flex-col gap-2 pb-4">
                <span className="text-2xl text-white">
                  Technical Stack // <AuroraText>スキル</AuroraText>
                </span>
                <span className="text-sm text-gray-500">
                  Scroll to open. Click the dock to explore.
                </span>
              </div>
             }
             >
            <SkillScreen/>
          </ContainerScroll>
        </div> */}

        <div className="w-full h-full block md:hidden overflow-x-clip">
          <MacbookScroll
            title={
              <div className="flex flex-col gap-4 pb-10 md:pb-24">
                <span className="text-4xl text-white">
                  Technical Stack // <AuroraText>スキル</AuroraText>
                </span>
                <span className="text-2xl text-gray-500">
                  Scroll to open. Click the dock to explore.
                </span>
              </div>
            }
            color="space-black"
            scale={0.8}
            screen={<SkillScreen />}
          />
        </div>
        
      </m.section>
    </LazyMotion>
  );
}

export default Expertise;