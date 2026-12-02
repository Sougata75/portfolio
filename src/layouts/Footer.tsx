"use client";

import React, { useRef } from "react";
import { ArrowUp } from "lucide-react";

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

function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  const handleBackToTop = () => {
    const scrollParent = findScrollParent(footerRef.current);
    if (scrollParent) {
      scrollParent.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer
      ref={footerRef}
      className="relative block md:hidden w-full border-t border-white/10 bg-[#090a0d] px-6 py-8 text-white"
    >
      {/* Subtle top accent glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-px w-2/3 bg-linear-to-r from-transparent via-cyan-400/40 to-transparent" />

      <div className="mx-auto flex max-w-md flex-col items-center gap-5 text-center md:max-w-7xl md:flex-row md:justify-between md:text-left">
        {/* Back to Top Button */}
        <button
          type="button"
          onClick={handleBackToTop}
          aria-label="Scroll back to top"
          className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-xs font-medium text-neutral-200 backdrop-blur-md transition-all duration-200 hover:border-cyan-400/40 hover:bg-white/10 hover:text-white active:scale-95 md:order-2"
        >
          <span>Back to top</span>
          <span className="flex size-5 items-center justify-center rounded-full bg-white/10 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:bg-cyan-400/20 group-hover:text-cyan-300">
            <ArrowUp className="size-3" />
          </span>
        </button>

        {/* Mobile Divider */}
        <div className="h-px w-16 bg-white/10 md:hidden" />

        {/* Tech Stack & Copyright */}
        <div className="flex flex-col items-center gap-1.5 md:order-1 md:items-start">
          <p className="text-xs font-medium leading-relaxed text-neutral-400">
            Engineered with <span className="text-white">Next.js</span>,{" "}
            <span className="text-white">Tailwind CSS</span> &amp;{" "}
            <span className="text-white">Framer Motion</span>
          </p>
          <p className="font-mono text-[11px] tracking-wide text-neutral-500">
            © 2026 Sougata Bhunia. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;