"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { UnderlineAnimation } from "@/components/wensity/underline-animation";
import { sideBarRoutesForMobile } from "@/services/json/routes";
import { cn } from "@/lib/utils";
import { useCommon } from "@/store/useCommon";

function SideBarMobile() {
  const {authDialogOpen,logInData,getAccessToken, currentSection, setCurrentSection} = useCommon();
  const navigation = useRouter();

  return (
    <aside className="flex size-full flex-col justify-between border-r border-white/10 bg-[#0d0e12]/95 px-3 py-6 pt-15 text-white backdrop-blur-md select-none">
      {/* Top Section: Brand Logo + Navigation */}
      <div className="flex flex-col items-center gap-8">
        <div
          onClick={() => {
          if(logInData){
            navigation.push("/dashboard");
          }else{
            authDialogOpen();
          }
         }}
          className="size-7 bg-center bg-contain bg-no-repeat transition-transform duration-300 group-hover:scale-105"
          style={{ backgroundImage: `url('/loggo.png')` }}
        />

        {/* Nav Links */}
        <nav
          aria-label="Mobile Navigation"
          className="flex w-full flex-col gap-2"
        >
          {sideBarRoutesForMobile.map((item, idx) => {
            const isActive = currentSection === item.path;
            const indexLabel = String(idx + 1).padStart(2, "0");

            return (
              <Link
                key={item.path}
                href={item.path}
                className={cn(
                  "group flex items-center gap-5 rounded-lg px-2 py-2 transition-colors cursor-target",
                  isActive
                    ? "bg-white/8 text-white"
                    : "text-neutral-400 hover:bg-white/4 hover:text-white",
                )}
              >
                <span className="font-mono text-[9px] tracking-widest text-neutral-500 transition-colors group-hover:text-cyan-400">
                  {indexLabel}
                </span>
                <UnderlineAnimation className="w-fit text-[13px] font-semibold tracking-tight">
                  {item.pathName}
                </UnderlineAnimation>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Availability Indicator */}
      <div className="flex flex-col items-center gap-2 pt-4 border-t border-white/10">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2 py-1">
          <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_6px_#34d399]" />
          <span className="font-mono text-[8px] font-semibold uppercase tracking-wider text-emerald-300">
            Open
          </span>
        </div>
        <span className="font-mono text-[8px] uppercase tracking-widest text-neutral-600">
          SB · DEV
        </span>
      </div>
    </aside>
  );
}

export default SideBarMobile;
