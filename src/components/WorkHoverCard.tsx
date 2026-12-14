"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";

interface WorkHoverCardProps {
  href: string;
  title: string;
  mainTitle: string;
  subTitle: string | null;
  thumbSrc: string;
  afterVideoSrc?: string;
}

/** Thumbnail card that shows a static frame at rest and plays the After composite video on hover. */
export default function WorkHoverCard({
  href,
  title,
  mainTitle,
  subTitle,
  thumbSrc,
  afterVideoSrc,
}: WorkHoverCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    void video.play().catch(() => {});
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    video.currentTime = 0;
  };

  const handleClick = () => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
  };

  return (
    <Link
      href={href}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      className="group relative block aspect-video w-full overflow-hidden rounded-xl border border-[#272730] bg-[#18181D] shadow-lg transition-colors hover:border-zinc-500"
    >
      {/* Static After-Frame Thumbnail */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={thumbSrc}
        alt={title}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* Hover Video Layer (Final/After Composite) */}
      {afterVideoSrc && (
        <video
          ref={videoRef}
          src={afterVideoSrc}
          loop
          muted
          playsInline
          preload="none"
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* 60% Black Overlay + Centered White Title & Subtitle */}
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 px-3 text-center transition-colors group-hover:bg-black/45 sm:px-5">
        <h3 className="text-lg font-bold tracking-tight text-white sm:text-2xl">
          {mainTitle}
        </h3>
        {subTitle && (
          <p className="mt-1.5 text-xs font-medium text-white/90 sm:text-sm">
            {subTitle}
          </p>
        )}
      </div>
    </Link>
  );
}
