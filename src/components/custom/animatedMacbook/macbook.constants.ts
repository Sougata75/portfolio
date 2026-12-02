export type MacBookFinish = "space-black" | "silver" | "midnight";

export interface FinishPalette {
  lidOuter: string;
  lidBorder: string;
  deckBg: string;
  deckLip: string;
  keyBg: string;
  trackpadBg: string;
  hingeBg: string;
}

export const MACBOOK_FINISHES: Record<MacBookFinish, FinishPalette> = {
  "space-black": {
    lidOuter: "from-[#222327] via-[#151619] to-[#0f1012]",
    lidBorder: "border-white/12",
    deckBg: "from-[#1e1f23] via-[#17181b] to-[#111214]",
    deckLip: "from-[#2b2d33] via-[#1a1b1f] to-[#0d0e10]",
    keyBg: "bg-[#0a0a0c] border-white/8 text-neutral-400",
    trackpadBg: "bg-black/28 border-white/6",
    hingeBg: "bg-[#09090b]",
  },
  midnight: {
    lidOuter: "from-[#202736] via-[#141925] to-[#0d111a]",
    lidBorder: "border-sky-200/12",
    deckBg: "from-[#1c2331] via-[#151b26] to-[#0f141d]",
    deckLip: "from-[#2a3346] via-[#171d29] to-[#0c1017]",
    keyBg: "bg-[#090c12] border-sky-200/8 text-slate-400",
    trackpadBg: "bg-black/30 border-sky-200/8",
    hingeBg: "bg-[#07090e]",
  },
  silver: {
    lidOuter: "from-[#e4e6eb] via-[#cfd3da] to-[#b8bdc6]",
    lidBorder: "border-white/60",
    deckBg: "from-[#dfe2e7] via-[#cfd3da] to-[#bcc1ca]",
    deckLip: "from-[#eceef2] via-[#c7ccd4] to-[#9ea4ae]",
    keyBg: "bg-[#141518] border-black/30 text-neutral-300",
    trackpadBg: "bg-black/6 border-black/12",
    hingeBg: "bg-[#1a1b1e]",
  },
};

export interface KeySpec {
  label?: string;
  span?: number;
}

export const KEYBOARD_ROWS: KeySpec[][] = [
  Array.from({ length: 14 }, (_, i) => ({
    label: i === 0 ? "esc" : i === 13 ? "⏻" : "",
    span: i === 0 ? 1.4 : 1,
  })),
  [
    { span: 1 }, { span: 1 }, { span: 1 }, { span: 1 }, { span: 1 },
    { span: 1 }, { span: 1 }, { span: 1 }, { span: 1 }, { span: 1 },
    { span: 1 }, { span: 1 }, { span: 1 }, { span: 1.6 },
  ],
  [
    { span: 1.5 }, { span: 1 }, { span: 1 }, { span: 1 }, { span: 1 },
    { span: 1 }, { span: 1 }, { span: 1 }, { span: 1 }, { span: 1 },
    { span: 1 }, { span: 1 }, { span: 1 }, { span: 1.1 },
  ],
  [
    { span: 1.8 }, { span: 1 }, { span: 1 }, { span: 1 }, { span: 1 },
    { span: 1 }, { span: 1 }, { span: 1 }, { span: 1 }, { span: 1 },
    { span: 1 }, { span: 1 }, { span: 1.8 },
  ],
  [
    { span: 2.3 }, { span: 1 }, { span: 1 }, { span: 1 }, { span: 1 },
    { span: 1 }, { span: 1 }, { span: 1 }, { span: 1 }, { span: 1 },
    { span: 1 }, { span: 2.3 },
  ],
  [
    { span: 1.1 }, { span: 1.1 }, { span: 1.1 }, { span: 1.4 },
    { span: 5.2 },
    { span: 1.4 }, { span: 1.1 }, { span: 1.1 }, { span: 1.1 },
  ],
];