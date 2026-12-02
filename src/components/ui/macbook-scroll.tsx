"use client";

import React, { useEffect, useRef, useState } from "react";
import { MotionValue, motion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";
import {
  IconBrightnessDown,
  IconBrightnessUp,
  IconCaretDownFilled,
  IconCaretLeftFilled,
  IconCaretRightFilled,
  IconCaretUpFilled,
  IconChevronUp,
  IconCommand,
  IconMicrophone,
  IconMinus,
  IconMoon,
  IconPlayerSkipForward,
  IconPlayerTrackNext,
  IconPlayerTrackPrev,
  IconPlus,
  IconSearch,
  IconTable,
  IconVolume,
  IconVolume2,
  IconVolume3,
  IconWorld,
} from "@tabler/icons-react";

export type MacbookColor =
  | "space-black"
  | "space-gray"
  | "silver"
  | "midnight"
  | "starlight"
  | "rose-gold";

interface ColorTheme {
  label: string;
  swatch: string;
  baseBg: string;
  baseBorder: string;
  lidBackBg: string;
  lidInsetShadow: string;
  lidRimBorder: string;
  notchBg: string;
  trackpadShadow: string;
  speakerDot: string;
  logoColor: string;
}

const MACBOOK_COLORS: Record<MacbookColor, ColorTheme> = {
  "space-black": {
    label: "Space Black",
    swatch: "#1b1c1f",
    baseBg: "bg-[#1b1c1f]",
    baseBorder: "border-white/10",
    lidBackBg: "bg-[#141518]",
    lidInsetShadow: "0px 2px 0px 2px #26272b inset",
    lidRimBorder: "border-white/12",
    notchBg: "from-[#1b1c1f] to-[#050505]",
    trackpadShadow: "0px 0px 1px 1px rgba(255,255,255,0.12) inset",
    speakerDot: "#08080a",
    logoColor: "text-white/60",
  },
  "space-gray": {
    label: "Space Gray",
    swatch: "#52555a",
    baseBg: "bg-[#3a3c40]",
    baseBorder: "border-white/15",
    lidBackBg: "bg-[#2e3034]",
    lidInsetShadow: "0px 2px 0px 2px #4a4d52 inset",
    lidRimBorder: "border-white/15",
    notchBg: "from-[#3a3c40] to-[#111214]",
    trackpadShadow: "0px 0px 1px 1px rgba(0,0,0,0.45) inset",
    speakerDot: "#16171a",
    logoColor: "text-white/75",
  },
  silver: {
    label: "Silver",
    swatch: "#d8dce2",
    baseBg: "bg-[#d4d7dc]",
    baseBorder: "border-white/60",
    lidBackBg: "bg-[#cfd3d9]",
    lidInsetShadow: "0px 2px 0px 2px #eef0f3 inset",
    lidRimBorder: "border-neutral-300/60",
    notchBg: "from-[#d4d7dc] to-[#7c8087]",
    trackpadShadow: "0px 0px 1px 1px rgba(0,0,0,0.22) inset",
    speakerDot: "#3a3d42",
    logoColor: "text-neutral-700",
  },
  midnight: {
    label: "Midnight",
    swatch: "#1c2638",
    baseBg: "bg-[#1a2232]",
    baseBorder: "border-sky-200/12",
    lidBackBg: "bg-[#131a27]",
    lidInsetShadow: "0px 2px 0px 2px #26334a inset",
    lidRimBorder: "border-sky-200/15",
    notchBg: "from-[#1a2232] to-[#080c14]",
    trackpadShadow: "0px 0px 1px 1px rgba(186,230,253,0.14) inset",
    speakerDot: "#090d14",
    logoColor: "text-sky-100/65",
  },
  starlight: {
    label: "Starlight",
    swatch: "#e5dfd3",
    baseBg: "bg-[#ddd6c8]",
    baseBorder: "border-amber-50/60",
    lidBackBg: "bg-[#d5cebf]",
    lidInsetShadow: "0px 2px 0px 2px #f2ede3 inset",
    lidRimBorder: "border-stone-300/60",
    notchBg: "from-[#ddd6c8] to-[#878073]",
    trackpadShadow: "0px 0px 1px 1px rgba(0,0,0,0.22) inset",
    speakerDot: "#444038",
    logoColor: "text-stone-700",
  },
  "rose-gold": {
    label: "Rose Gold",
    swatch: "#d6b4ae",
    baseBg: "bg-[#cfaaa4]",
    baseBorder: "border-rose-100/45",
    lidBackBg: "bg-[#c69f99]",
    lidInsetShadow: "0px 2px 0px 2px #e5c6c0 inset",
    lidRimBorder: "border-rose-200/40",
    notchBg: "from-[#cfaaa4] to-[#785a55]",
    trackpadShadow: "0px 0px 1px 1px rgba(0,0,0,0.25) inset",
    speakerDot: "#42302d",
    logoColor: "text-rose-950/75",
  },
};

const COLOR_KEYS = Object.keys(MACBOOK_COLORS) as MacbookColor[];
const MIN_SCALE = 0.5;
const MAX_SCALE = 1.6;
const SCALE_STEP = 0.1;

export interface MacbookScrollProps {
  /** Optional image fallback if no custom screen is passed */
  src?: string;
  /** Pass your own separate screen component here (or via children) */
  screen?: React.ReactNode;
  children?: React.ReactNode;
  showGradient?: boolean;
  title?: string | React.ReactNode;
  badge?: React.ReactNode;
  /** Custom logo on the closed lid */
  lidLogo?: React.ReactNode;
  /** Initial scale multiplier (0.5 to 1.6, default: 1) */
  scale?: number;
  /** MacBook finish color (default: "space-black") */
  color?: MacbookColor;
  /** Show interactive +/- size and color switcher controls (default: false) */
  showControls?: boolean;
}

function findScrollParent(el: HTMLElement | null): HTMLElement | null {
  let parent = el?.parentElement ?? null;
  while (
    parent &&
    parent !== document.body &&
    parent !== document.documentElement
  ) {
    const { overflowY } = window.getComputedStyle(parent);
    if (
      overflowY === "auto" ||
      overflowY === "scroll" ||
      overflowY === "overlay"
    ) {
      return parent;
    }
    parent = parent.parentElement;
  }
  return null;
}

const MacbookScrollInner = ({
  src,
  screen,
  children,
  showGradient,
  title,
  badge,
  lidLogo,
  scale = 1,
  color = "space-black",
  showControls = false,
  scrollContainerRef,
}: MacbookScrollProps & {
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [userScale, setUserScale] = useState(
    Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale))
  );
  const [activeColor, setActiveColor] = useState<MacbookColor>(color);
  const [viewportFactor, setViewportFactor] = useState(1);

  useEffect(() => {
    setUserScale(Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale)));
  }, [scale]);

  useEffect(() => {
    setActiveColor(color);
  }, [color]);

  useEffect(() => {
    const updateViewport = () => {
      const w = window.innerWidth;
      if (w < 640) setViewportFactor(0.58);
      else if (w < 768) setViewportFactor(0.75);
      else setViewportFactor(1);
    };
    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  const incrementSize = () =>
    setUserScale((prev) =>
      Math.min(MAX_SCALE, Math.round((prev + SCALE_STEP) * 10) / 10)
    );

  const decrementSize = () =>
    setUserScale((prev) =>
      Math.max(MIN_SCALE, Math.round((prev - SCALE_STEP) * 10) / 10)
    );

  const { scrollYProgress } = useScroll({
    target: ref,
    container: scrollContainerRef,
    offset: ["start start", "end start"],
  });

  const isMobile = viewportFactor < 1;
  const effectiveScale = Number((viewportFactor * userScale).toFixed(3));
  const theme = MACBOOK_COLORS[activeColor];
  const customScreen = screen ?? children;

  const scaleX = useTransform(
    scrollYProgress,
    [0, 0.3],
    [1.2, isMobile ? 1.05 : 1.45]
  );
  const scaleY = useTransform(
    scrollYProgress,
    [0, 0.3],
    [0.6, isMobile ? 1.05 : 1.45]
  );
  const translate = useTransform(
    scrollYProgress,
    [0, 1],
    [0, isMobile ? 900 : 1200]
  );
  const rotate = useTransform(scrollYProgress, [0.1, 0.12, 0.3], [-28, -28, 0]);
  const textTransform = useTransform(scrollYProgress, [0, 0.3], [0, 90]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div
      ref={ref}
      className="relative flex min-h-[160vh] md:min-h-[200vh] w-full flex-col items-center justify-start pt-14 md:pt-32 pb-24"
    >
      {/* Optional Live Controls: Size +/- and Color Picker */}
      {showControls && (
        <div className="relative z-40 mb-8 flex flex-wrap items-center justify-center gap-4 rounded-full border border-white/12 bg-[#141417]/90 px-4 py-2 backdrop-blur-md shadow-xl">
          {/* Size Decrement / Increment */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={decrementSize}
              disabled={userScale <= MIN_SCALE}
              aria-label="Decrease MacBook size"
              className="flex size-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-cyan-400/60 hover:text-cyan-300 disabled:opacity-35 cursor-pointer"
            >
              <IconMinus className="size-3.5" />
            </button>
            <span className="w-12 text-center font-mono text-xs text-neutral-300">
              {Math.round(userScale * 100)}%
            </span>
            <button
              type="button"
              onClick={incrementSize}
              disabled={userScale >= MAX_SCALE}
              aria-label="Increase MacBook size"
              className="flex size-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-cyan-400/60 hover:text-cyan-300 disabled:opacity-35 cursor-pointer"
            >
              <IconPlus className="size-3.5" />
            </button>
          </div>

          <span className="h-4 w-px bg-white/15" />

          {/* Color Finish Swatches */}
          <div className="flex items-center gap-2">
            {COLOR_KEYS.map((key) => {
              const swatchTheme = MACBOOK_COLORS[key];
              const isSelected = activeColor === key;
              return (
                <button
                  key={key}
                  type="button"
                  title={swatchTheme.label}
                  aria-label={`Select ${swatchTheme.label} finish`}
                  onClick={() => setActiveColor(key)}
                  style={{ backgroundColor: swatchTheme.swatch }}
                  className={cn(
                    "size-5 rounded-full border transition-transform cursor-pointer",
                    isSelected
                      ? "scale-120 border-cyan-400 ring-2 ring-cyan-400/40"
                      : "border-white/25 hover:scale-110"
                  )}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* Title */}
      <motion.h2
        style={{ translateY: textTransform, opacity: textOpacity }}
        className="mb-14 w-full px-2 text-center text-2xl sm:text-3xl font-bold text-white"
      >
        {title || (
          <span>
            This Macbook is built with Tailwindcss. <br /> No kidding.
          </span>
        )}
      </motion.h2>

      {/* Layout-safe wrapper: reserves scaled height without pushing width to 512px */}
      <div
        style={{ height: `${Math.round(544 * effectiveScale)}px` }}
        className="relative w-full"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2">
          <div
            style={{
              transform: `scale(${effectiveScale})`,
              transformOrigin: "top center",
            }}
            className="flex flex-col items-center perspective-midrange transition-transform duration-300 ease-out"
          >
            {/* Lid */}
            <Lid
              src={src}
              screen={customScreen}
              lidLogo={lidLogo}
              theme={theme}
              scaleX={scaleX}
              scaleY={scaleY}
              rotate={rotate}
              translate={translate}
            />

            {/* Base Area */}
            <div
              className={cn(
                "relative -z-10 h-88 w-lg overflow-hidden rounded-2xl border transition-colors duration-300",
                theme.baseBg,
                theme.baseBorder
              )}
            >
              {/* Above keyboard hinge bar */}
              <div className="relative h-10 w-full">
                <div className="absolute inset-x-0 mx-auto h-4 w-[80%] bg-[#050505]" />
              </div>

              <div className="relative flex">
                <div className="mx-auto h-full w-[10%] overflow-hidden">
                  <SpeakerGrid dotColor={theme.speakerDot} />
                </div>
                <div className="mx-auto h-full w-[80%]">
                  <Keypad />
                </div>
                <div className="mx-auto h-full w-[10%] overflow-hidden">
                  <SpeakerGrid dotColor={theme.speakerDot} />
                </div>
              </div>

              <Trackpad shadow={theme.trackpadShadow} />

              <div
                className={cn(
                  "absolute inset-x-0 bottom-0 mx-auto h-2 w-20 rounded-tl-3xl rounded-tr-3xl bg-linear-to-t",
                  theme.notchBg
                )}
              />

              {showGradient && (
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-50 h-40 w-full bg-linear-to-t from-[#111111] via-[#111111] to-transparent" />
              )}
              {badge && <div className="absolute bottom-4 left-4">{badge}</div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const MacbookScroll = (props: MacbookScrollProps) => {
  const probeRef = useRef<HTMLDivElement>(null);
  const autoContainerRef = useRef<HTMLElement | null>(null);
  const [resolvedKey, setResolvedKey] = useState("init");

  useEffect(() => {
    const found = findScrollParent(probeRef.current);
    autoContainerRef.current = found;
    setResolvedKey(found ? "embedded" : "window");
  }, []);

  return (
    <div ref={probeRef} className="relative w-full overflow-x-clip">
      <MacbookScrollInner
        key={resolvedKey}
        {...props}
        scrollContainerRef={
          resolvedKey === "embedded" ? autoContainerRef : undefined
        }
      />
    </div>
  );
};

export const Lid = ({
  scaleX,
  scaleY,
  rotate,
  translate,
  src,
  screen,
  lidLogo,
  theme,
}: {
  scaleX: MotionValue<number>;
  scaleY: MotionValue<number>;
  rotate: MotionValue<number>;
  translate: MotionValue<number>;
  src?: string;
  screen?: React.ReactNode;
  lidLogo?: React.ReactNode;
  theme: ColorTheme;
}) => {
  return (
    <div className="relative perspective-midrange">
      {/* Closed Back Lid Shell */}
      <div
        style={{
          transform: "perspective(800px) rotateX(-25deg) translateZ(0px)",
          transformOrigin: "bottom",
          transformStyle: "preserve-3d",
        }}
        className={cn(
          "relative h-48 w-lg rounded-2xl border p-2 transition-colors duration-300",
          theme.lidBackBg,
          theme.lidRimBorder
        )}
      >
        <div
          style={{ boxShadow: theme.lidInsetShadow }}
          className={cn(
            "absolute inset-0 flex items-center justify-center rounded-lg transition-colors duration-300",
            theme.lidBackBg
          )}
        >
          <span className={theme.logoColor}>
            {lidLogo ?? <AceternityLogo />}
          </span>
        </div>
      </div>

      {/* Animated Display Bezel & Screen */}
      <motion.div
        style={{
          scaleX,
          scaleY,
          rotateX: rotate,
          translateY: translate,
          transformStyle: "preserve-3d",
          transformOrigin: "top",
        }}
        className={cn(
          "absolute inset-0 h-96 w-lg rounded-lg shadow-2xl shadow-black/70",
          theme.lidRimBorder
        )}
      >
        <div className="relative size-full overflow-hidden rounded-lg bg-[#0c0d10]">
          {screen ? (
            screen
          ) : src ? (
            <img
              src={src}
              alt="MacBook screen"
              className="size-full object-cover object-top-left"
            />
          ) : null}
        </div>
      </motion.div>
    </div>
  );
};

export const Trackpad = ({ shadow }: { shadow: string }) => (
  <div
    className="mx-auto my-1 h-32 w-[40%] rounded-xl"
    style={{ boxShadow: shadow }}
  />
);

export const Keypad = () => (
  <div className="mx-1 h-full translate-z-0 rounded-md bg-[#050505] p-1 will-change-transform">
    {/* First Row */}
    <div className="mb-0.5 flex w-full shrink-0 gap-0.5">
      <KBtn
        className="w-10 items-end justify-start pb-0.5 pl-1"
        childrenClassName="items-start"
      >
        esc
      </KBtn>
      {[
        [IconBrightnessDown, "F1"],
        [IconBrightnessUp, "F2"],
        [IconTable, "F3"],
        [IconSearch, "F4"],
        [IconMicrophone, "F5"],
        [IconMoon, "F6"],
        [IconPlayerTrackPrev, "F7"],
        [IconPlayerSkipForward, "F8"],
        [IconPlayerTrackNext, "F9"],
        [IconVolume3, "F10"],
        [IconVolume2, "F11"],
        [IconVolume, "F12"],
      ].map(([Icon, label]) => {
        const KeyIcon = Icon as React.ComponentType<{ className?: string }>;
        return (
          <KBtn key={label as string}>
            <KeyIcon className="size-1.5" />
            <span className="mt-1 inline-block">{label as string}</span>
          </KBtn>
        );
      })}
      <KBtn>
        <div className="size-4 rounded-full bg-linear-to-b from-neutral-900 from-20% via-black via-50% to-neutral-900 to-95% p-px">
          <div className="size-full rounded-full bg-black" />
        </div>
      </KBtn>
    </div>

    {/* Second Row */}
    <div className="mb-0.5 flex w-full shrink-0 gap-0.5">
      {[
        ["~", "`"],
        ["!", "1"],
        ["@", "2"],
        ["#", "3"],
        ["$", "4"],
        ["%", "5"],
        ["^", "6"],
        ["&", "7"],
        ["*", "8"],
        ["(", "9"],
        [")", "0"],
        ["—", "_"],
        ["+", "="],
      ].map(([top, bottom]) => (
        <KBtn key={bottom}>
          <span className="block">{top}</span>
          <span className="block">{bottom}</span>
        </KBtn>
      ))}
      <KBtn
        className="w-10 items-end justify-end pr-1 pb-0.5"
        childrenClassName="items-end"
      >
        delete
      </KBtn>
    </div>

    {/* Third Row */}
    <div className="mb-0.5 flex w-full shrink-0 gap-0.5">
      <KBtn
        className="w-10 items-end justify-start pb-0.5 pl-1"
        childrenClassName="items-start"
      >
        tab
      </KBtn>
      {["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"].map((k) => (
        <KBtn key={k}>
          <span className="block">{k}</span>
        </KBtn>
      ))}
      <KBtn>
        <span className="block">{"{"}</span>
        <span className="block">{"["}</span>
      </KBtn>
      <KBtn>
        <span className="block">{"}"}</span>
        <span className="block">{"]"}</span>
      </KBtn>
      <KBtn>
        <span className="block">{"|"}</span>
        <span className="block">{"\\"}</span>
      </KBtn>
    </div>

    {/* Fourth Row */}
    <div className="mb-0.5 flex w-full shrink-0 gap-0.5">
      <KBtn
        className="w-11.25 items-end justify-start pb-0.5 pl-1"
        childrenClassName="items-start"
      >
        caps lock
      </KBtn>
      {["A", "S", "D", "F", "G", "H", "J", "K", "L"].map((k) => (
        <KBtn key={k}>
          <span className="block">{k}</span>
        </KBtn>
      ))}
      <KBtn>
        <span className="block">:</span>
        <span className="block">;</span>
      </KBtn>
      <KBtn>
        <span className="block">&quot;</span>
        <span className="block">&apos;</span>
      </KBtn>
      <KBtn
        className="w-11.5 items-end justify-end pr-1 pb-0.5"
        childrenClassName="items-end"
      >
        return
      </KBtn>
    </div>

    {/* Fifth Row */}
    <div className="mb-0.5 flex w-full shrink-0 gap-0.5">
      <KBtn
        className="w-14.5 items-end justify-start pb-0.5 pl-1"
        childrenClassName="items-start"
      >
        shift
      </KBtn>
      {["Z", "X", "C", "V", "B", "N", "M"].map((k) => (
        <KBtn key={k}>
          <span className="block">{k}</span>
        </KBtn>
      ))}
      <KBtn>
        <span className="block">&lt;</span>
        <span className="block">,</span>
      </KBtn>
      <KBtn>
        <span className="block">&gt;</span>
        <span className="block">.</span>
      </KBtn>
      <KBtn>
        <span className="block">?</span>
        <span className="block">/</span>
      </KBtn>
      <KBtn
        className="w-14.5 items-end justify-end pr-1 pb-0.5"
        childrenClassName="items-end"
      >
        shift
      </KBtn>
    </div>

    {/* Sixth Row */}
    <div className="mb-0.5 flex w-full shrink-0 gap-0.5">
      <KBtn childrenClassName="h-full justify-between py-1">
        <div className="flex w-full justify-end pr-1">
          <span className="block">fn</span>
        </div>
        <div className="flex w-full justify-start pl-1">
          <IconWorld className="size-1.5" />
        </div>
      </KBtn>
      <KBtn childrenClassName="h-full justify-between py-1">
        <div className="flex w-full justify-end pr-1">
          <IconChevronUp className="size-1.5" />
        </div>
        <div className="flex w-full justify-start pl-1">
          <span className="block">control</span>
        </div>
      </KBtn>
      <KBtn childrenClassName="h-full justify-between py-1">
        <div className="flex w-full justify-end pr-1">
          <OptionKey className="size-1.5" />
        </div>
        <div className="flex w-full justify-start pl-1">
          <span className="block">option</span>
        </div>
      </KBtn>
      <KBtn className="w-8" childrenClassName="h-full justify-between py-1">
        <div className="flex w-full justify-end pr-1">
          <IconCommand className="size-1.5" />
        </div>
        <div className="flex w-full justify-start pl-1">
          <span className="block">command</span>
        </div>
      </KBtn>
      <KBtn className="w-32.75" />
      <KBtn className="w-8" childrenClassName="h-full justify-between py-1">
        <div className="flex w-full justify-start pl-1">
          <IconCommand className="size-1.5" />
        </div>
        <div className="flex w-full justify-start pl-1">
          <span className="block">command</span>
        </div>
      </KBtn>
      <KBtn childrenClassName="h-full justify-between py-1">
        <div className="flex w-full justify-start pl-1">
          <OptionKey className="size-1.5" />
        </div>
        <div className="flex w-full justify-start pl-1">
          <span className="block">option</span>
        </div>
      </KBtn>
      <div className="mt-0.5 flex h-6 w-19.5 flex-col items-center justify-end rounded-lg p-[0.5px]">
        <KBtn className="h-3 w-6">
          <IconCaretUpFilled className="size-1.5" />
        </KBtn>
        <div className="flex">
          <KBtn className="h-3 w-6">
            <IconCaretLeftFilled className="size-1.5" />
          </KBtn>
          <KBtn className="h-3 w-6">
            <IconCaretDownFilled className="size-1.5" />
          </KBtn>
          <KBtn className="h-3 w-6">
            <IconCaretRightFilled className="size-1.5" />
          </KBtn>
        </div>
      </div>
    </div>
  </div>
);

export const KBtn = ({
  className,
  children,
  childrenClassName,
  backlit = true,
}: {
  className?: string;
  children?: React.ReactNode;
  childrenClassName?: string;
  backlit?: boolean;
}) => (
  <div
    className={cn(
      "translate-z-0 rounded-lg p-[0.5px] will-change-transform",
      backlit && "bg-white/20 shadow-xl shadow-white/20"
    )}
  >
    <div
      className={cn(
        "flex size-6 items-center justify-center rounded-[3.5px] bg-[#0A090D]",
        className
      )}
      style={{
        boxShadow:
          "0px -0.5px 2px 0 #0D0D0F inset, -0.5px 0px 2px 0 #0D0D0F inset",
      }}
    >
      <div
        className={cn(
          "flex w-full flex-col items-center justify-center text-[5px] text-neutral-200",
          childrenClassName,
          backlit && "text-white"
        )}
      >
        {children}
      </div>
    </div>
  </div>
);

export const SpeakerGrid = ({ dotColor = "#08080A" }: { dotColor?: string }) => (
  <div
    className="mt-2 flex h-40 gap-0.5 px-px"
    style={{
      backgroundImage: `radial-gradient(circle, ${dotColor} 0.5px, transparent 0.5px)`,
      backgroundSize: "3px 3px",
    }}
  />
);

export const OptionKey = ({ className }: { className: string }) => (
  <svg
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 32 32"
    className={className}
  >
    <rect
      stroke="currentColor"
      strokeWidth={2}
      x="18"
      y="5"
      width="10"
      height="2"
    />
    <polygon
      stroke="currentColor"
      strokeWidth={2}
      points="10.6,5 4,5 4,7 9.4,7 18.4,27 28,27 28,25 19.6,25"
    />
  </svg>
);

const AceternityLogo = () => (
  <svg
    width="66"
    height="65"
    viewBox="0 0 66 65"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="size-3"
  >
    <path
      d="M8 8.05571C8 8.05571 54.9009 18.1782 57.8687 30.062C60.8365 41.9458 9.05432 57.4696 9.05432 57.4696"
      stroke="currentColor"
      strokeWidth="15"
      strokeMiterlimit="3.86874"
      strokeLinecap="round"
    />
  </svg>
);