"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

interface NukePluginHoverCardProps {
  href: string;
  title: string;
  thumbImages?: string[];
}

/** Plugin card that auto-cycles thumbnail images like a GIF beneath a semi-transparent black overlay. */
export default function NukePluginHoverCard({
  href,
  title,
  thumbImages,
}: NukePluginHoverCardProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const count = thumbImages?.length ?? 0;

  useEffect(() => {
    if (count <= 1) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % count);
    }, 1000);
    return () => clearInterval(timer);
  }, [count]);

  return (
    <Link
      href={href}
      className="group relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl border border-[#272730] bg-black shadow-lg transition-colors hover:border-zinc-500"
    >
      {/* Auto-Cycling Background Frames */}
      {thumbImages &&
        thumbImages.map((src, idx) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={src}
            src={src}
            alt={title}
            className={`absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
              idx === activeIdx ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

      {/* 60% Black Overlay + Centered White Title (matching WorkHoverCard) */}
      <div
        className={`relative z-10 flex h-full w-full items-center justify-center px-4 text-center transition-colors sm:px-5 ${
          count > 0
            ? "bg-black/60 group-hover:bg-black/45"
            : "bg-black"
        }`}
      >
        <h3 className="text-lg font-bold tracking-tight text-white sm:text-2xl">
          {title}
        </h3>
      </div>
    </Link>
  );
}
