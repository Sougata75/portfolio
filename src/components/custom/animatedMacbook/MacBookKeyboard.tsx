import {
  KEYBOARD_ROWS,
  type FinishPalette,
} from "./macbook.constants";

interface MacBookKeyboardProps {
  palette: FinishPalette;
  isOpen: boolean;
}

export default function MacBookKeyboard({
  palette,
  isOpen,
}: MacBookKeyboardProps) {
  return (
    <>
      {/* Hinge Bar */}
      <div
        className={`mx-auto h-2.5 w-[72%] rounded-b-md ${palette.hingeBg} shadow-inner`}
      />

      {/* Recessed Keyboard + Speaker Grilles */}
      <div className="mt-2.5 flex items-stretch gap-3 px-6">
        {/* Left Speaker Grille */}
        <div className="hidden sm:block w-5 rounded-md bg-[radial-gradient(rgba(255,255,255,0.12)_0.6px,transparent_0.6px)] bg-size-[3.5px_3.5px] opacity-55" />

        {/* Backlit Keyboard Well */}
        <div className="relative flex-1 rounded-lg bg-black/55 p-1.5 shadow-[inset_0_2px_6px_rgba(0,0,0,0.85)] ring-1 ring-white/5">
          {/* Subtle keyboard backlight glow when open */}
          <div
            className={`pointer-events-none absolute inset-0 rounded-lg bg-cyan-400/6 blur-xs transition-opacity duration-700 ${
              isOpen ? "opacity-100" : "opacity-0"
            }`}
          />

          <div className="relative flex flex-col gap-1">
            {KEYBOARD_ROWS.map((row, rowIdx) => (
              <div key={rowIdx} className="flex gap-1">
                {row.map((key, keyIdx) => (
                  <div
                    key={`${rowIdx}-${keyIdx}`}
                    style={{ flexGrow: key.span ?? 1 }}
                    className={`flex h-4.5 items-center justify-center rounded-[3px] border text-[6px] font-mono select-none shadow-[0_1px_0_rgba(0,0,0,0.8)] transition-shadow duration-500 ${
                      palette.keyBg
                    } ${
                      isOpen
                        ? "shadow-[0_1px_0_rgba(0,0,0,0.9),0_0_5px_rgba(255,255,255,0.08)]"
                        : ""
                    }`}
                  >
                    {key.label}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Right Speaker Grille */}
        <div className="hidden sm:block w-5 rounded-md bg-[radial-gradient(rgba(255,255,255,0.12)_0.6px,transparent_0.6px)] bg-size-[3.5px_3.5px] opacity-55" />
      </div>

      {/* Force Touch Trackpad */}
      <div className="mt-3 flex justify-center">
        <div
          className={`h-23 w-46 rounded-lg border shadow-[inset_0_1px_3px_rgba(0,0,0,0.5)] ${palette.trackpadBg}`}
        />
      </div>

      {/* Front Aluminum Lip + Thumb Notch (3D Deck Thickness) */}
      <div
        style={{ transform: "rotateX(-90deg)", transformOrigin: "top center" }}
        className={`absolute inset-x-0 top-full h-4.5 -translate-y-2.5 rounded-b-xl border-x border-b border-white/10 bg-linear-to-b ${palette.deckLip} shadow-xl`}
      >
        {/* Center Thumb Cutout */}
        <div className="mx-auto h-2.5 w-18 rounded-b-full bg-black/55 shadow-[inset_0_1px_2px_rgba(0,0,0,0.9)]" />
      </div>
    </>
  );
}