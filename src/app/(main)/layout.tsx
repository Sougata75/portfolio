"use client";

import { HamburgerMenu } from "@/components/wensity/animated-hamburger-menu";
import Header from "@/layouts/Header";
import SideBarMobile from "@/layouts/SideBarMobile";
import { languages } from "@/services/json/language.options";
import { setUserLocale } from "@/services/json/locale";
import { useCommon } from "@/store/useCommon";
import React, { startTransition, useEffect } from "react";

function layout({ children }: { children: React.ReactNode }) {
  const {
    languageBar,
    languageBarOpen,
    language,
    languageChanger,
    menuOpener,
    menuOpenFunction,
  } = useCommon();

  const handleLanguageChange = (newLang: string) => {
    languageChanger(newLang);
  };

  useEffect(() => {
    startTransition(() => {
      setUserLocale(language);
    });
  }, [language]);

  return (
    <div className="relative w-full h-screen md:p-5 flex justify-center items-center bg-black/92.5 overflow-hidden scroll-smooth">
      <div className="absolute top-0 md:top-5 z-50 hidden md:flex flex-col items-center gap-5">
        <div
          className={`${languageBar ? "w-80 h-10" : "w-20 h-0"} transition-all duration-500 bg-white flex justify-around rounded-b-2xl`}
        >
          {languages.map((item) => (
            <button
              onClick={() => handleLanguageChange(item)}
              key={item}
              className={`${languageBar ? "block" : "hidden"} ${item === language ? "text-blue-600" : "text-black"} transition-all duration-1000 uppercase font-semibold cursor-target`}
            >
              {item}
            </button>
          ))}
        </div>
        <button
          onClick={() => languageBarOpen()}
          className="text-white uppercase cursor-target block"
        >
          {language}
        </button>
      </div>

      <div
        className={`${languageBar ? "translate-x-0" : "translate-x-10"} md:hidden transition-all duration-500 absolute top-20 right-0 w-10 h-50 rounded-l-2xl flex flex-col justify-around bg-white z-50`}
      >
        {languages.map((item) => (
          <button
            onClick={() => handleLanguageChange(item)}
            key={item}
            className={`${languageBar ? "block" : "hidden"} ${item === language ? "text-blue-600" : "text-black"} transition-all duration-1000 uppercase font-semibold cursor-target`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="absolute top-0 right-0 w-full bg-black/20 backdrop-blur-2xl px-5 py-2 z-30 md:hidden flex justify-between gap-5">
        <div>
          <HamburgerMenu
            className="text-white"
            open={menuOpener}
            onOpenChange={() => menuOpenFunction()}
            variant="loop"
          />
        </div>

        <button
          onClick={() => languageBarOpen()}
          className="text-white uppercase cursor-target block"
        >
          {language}
        </button>
      </div>

      <div
        onClick={() => menuOpenFunction()}
        className={`${menuOpener ? " block z-40" : "z-0 hidden pointer-events-none"} transition-all duration-500 absolute top-0 left-0 w-full h-full backdrop-blur-xs`}
      ></div>

      <div
        className={`${menuOpener ? "translate-x-0" : "-translate-x-150"} transition-all duration-500 absolute left-0 top-0 h-full w-45 bg-black/50 backdrop-blur-md z-50`}
      >
        <SideBarMobile />
      </div>

      <div className="w-full h-full flex md:border border-gray-700 border-dashed overflow-hidden">
        <div className="w-[10%] hidden md:block h-full shrink-0">
          <Header />
        </div>
        <div className="w-full md:w-[90%] h-full min-h-0">{children}</div>
      </div>
    </div>
  );
}

export default layout;
