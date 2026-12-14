"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/**
 * Floating mobile-only scroll-to-top button pinned to the bottom-right corner.
 */
export default function MobileScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 200);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
      className="fixed right-4 bottom-5 z-40 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#2D2D38] bg-[#141418]/90 text-amber-400 shadow-[0_6px_20px_rgba(0,0,0,0.5)] backdrop-blur-md transition-colors hover:border-amber-400 hover:bg-[#1C1C24] active:scale-95 md:hidden"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
