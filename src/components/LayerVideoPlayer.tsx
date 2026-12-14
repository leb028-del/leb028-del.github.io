"use client";

import React, { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

interface LayerVideoPlayerProps {
  src: string;
}

/** Looping layer breakdown video with a compact bottom-left play/pause toggle. */
export default function LayerVideoPlayer({ src }: LayerVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
    } else {
      video.pause();
    }
  };

  return (
    <div className="relative h-full w-full">
      <video
        ref={videoRef}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        className="h-full w-full object-cover"
      />
      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? "Pause video" : "Play video"}
        className="absolute bottom-2.5 left-2.5 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/65 text-zinc-100 backdrop-blur-sm transition hover:bg-black/85"
      >
        {isPlaying ? (
          <Pause className="h-3.5 w-3.5" />
        ) : (
          <Play className="h-3.5 w-3.5 translate-x-[0.5px]" />
        )}
      </button>
    </div>
  );
}
