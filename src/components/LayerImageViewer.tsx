"use client";

import React, { useEffect, useState } from "react";
import { X, ZoomIn } from "lucide-react";

interface LayerImageViewerProps {
  src: string;
  alt: string;
  fit?: "cover" | "contain";
}

/** Layer breakdown image with a compact bottom-left zoom button and lightbox modal. */
export default function LayerImageViewer({
  src,
  alt,
  fit = "cover",
}: LayerImageViewerProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <>
      <div className="relative h-full w-full bg-black">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          className={`h-full w-full ${
            fit === "contain" ? "object-contain" : "object-cover"
          }`}
        />
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Zoom image"
          className="absolute bottom-2.5 left-2.5 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/65 text-zinc-100 backdrop-blur-sm transition hover:bg-black/85"
        >
          <ZoomIn className="h-3.5 w-3.5" />
        </button>
      </div>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close image preview"
            className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/70 text-zinc-100 transition hover:bg-black"
          >
            <X className="h-4 w-4" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-[92vw] rounded-lg border border-white/10 object-contain shadow-2xl"
          />
        </div>
      )}
    </>
  );
}
