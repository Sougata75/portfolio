"use client";

import { UnderlineAnimation } from "@/components/wensity/underline-animation";
import { sideBarRoutes } from "@/services/json/routes";
import { useCommon } from "@/store/useCommon";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

function Header() {

  const {authDialogOpen,logInData,getAccessToken, currentSection, setCurrentSection} = useCommon();
  const navigation = useRouter();

  useEffect(() => {
       const accessToken = localStorage.getItem("userAccessToken");

       if(accessToken){
       document.cookie = `userAccessToken=${accessToken}; path=/`;
       getAccessToken(accessToken as string);
       }

  },[])

  return (
    <aside className="w-full h-full flex flex-col items-center justify-between py-20 -translate-x-10 select-none">
      {/* Top Monogram */}
      <div 
         onClick={() => {
          if(logInData){
            navigation.push("/dashboard");
          }else{
            authDialogOpen();
          }
         }}
         className="w-10 h-10 bg-cover bg-center bg-no-repeat cursor-target" 
         style={{backgroundImage:`url('/loggo.png')`}}
      ></div>

      {/* Centered Vertical Navigation (keeps -rotate-90 so UnderlineAnimation slides cleanly) */}
      <nav className="flex-1 flex items-center justify-center">
        <div className="-rotate-90 flex items-center gap-6 whitespace-nowrap">
          {sideBarRoutes.map((item) => (
            <UnderlineAnimation
              onClick={() => setCurrentSection(item.path)}
              key={item.path}
              href={item.path}
              className={`${item.path === currentSection? "text-cyan-400":"text-gray-400"} hover:text-white text-[15px] font-semibold cursor-target transition-colors`}
              color="#00d3f2"
              thickness={3}
              variant="slide"
            >
              {item.pathName}
            </UnderlineAnimation>
          ))}
        </div>
      </nav>

      {/* Compact Vertical Availability Pill */}
      <div className="inline-flex flex-col items-center gap-2.5 px-2 py-3 rounded-full bg-emerald-500/10 border border-emerald-500/25">
        <span className="text-[11px] font-semibold tracking-wider uppercase text-emerald-400 [writing-mode:vertical-rl] rotate-180 leading-none">
          Available
        </span>
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
        </span>
      </div>
    </aside>
  );
}

export default Header;