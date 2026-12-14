"use client";

import React, { useRef, useState } from "react";
import { RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { NodeGroupNote, Locale } from "@/types/portfolio";

interface NodeGraphViewerProps {
  imageSrc?: string;
  groups: NodeGroupNote[];
  locale: Locale;
  labels: {
    zoomIn: string;
    zoomOut: string;
    resetZoom: string;
    dragToPan: string;
  };
}

export default function NodeGraphViewer({
  imageSrc,
  groups,
  locale,
  labels,
}: NodeGraphViewerProps) {
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const isPanningRef = useRef(false);
  const startPointRef = useRef({ x: 0, y: 0 });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isPanningRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    startPointRef.current = { x: e.clientX - offset.x, y: e.clientY - offset.y };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isPanningRef.current) return;
    setOffset({
      x: e.clientX - startPointRef.current.x,
      y: e.clientY - startPointRef.current.y,
    });
  };

  const handlePointerUp = () => {
    isPanningRef.current = false;
  };

  const resetView = () => {
    setScale(1);
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div className="overflow-hidden rounded-xl border border-[#272730] bg-[#16161B]">
      {/* Viewer Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#272730] bg-[#1B1B21] px-4 py-2.5">
        <span className="font-mono text-xs text-zinc-400">{labels.dragToPan}</span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setScale((s) => Math.max(0.7, Number((s - 0.25).toFixed(2))))}
            title={labels.zoomOut}
            className="cursor-pointer rounded border border-[#2D2D38] bg-[#141418] p-1.5 text-zinc-300 hover:border-zinc-500 hover:text-white"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <span className="min-w-[48px] text-center font-mono text-xs text-zinc-300">
            {Math.round(scale * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setScale((s) => Math.min(2.5, Number((s + 0.25).toFixed(2))))}
            title={labels.zoomIn}
            className="cursor-pointer rounded border border-[#2D2D38] bg-[#141418] p-1.5 text-zinc-300 hover:border-zinc-500 hover:text-white"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={resetView}
            title={labels.resetZoom}
            className="ml-1 cursor-pointer rounded border border-[#2D2D38] bg-[#141418] px-2 py-1 font-mono text-[11px] text-zinc-300 hover:border-zinc-500 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Pannable / Zoomable Canvas */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative h-[360px] w-full cursor-grab overflow-hidden bg-[#1D1D22] active:cursor-grabbing touch-none sm:h-[420px]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #25252d 1px, transparent 1px), linear-gradient(to bottom, #25252d 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      >
        <div
          className="flex h-full w-full items-center justify-center transition-transform duration-75"
          style={{
            transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
          }}
        >
          {imageSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={imageSrc}
              alt="Nuke Node Graph"
              draggable={false}
              className="max-h-full max-w-full select-none object-contain"
            />
          ) : (
            /* Nuke-style Schematic Node Graph Preview */
            <svg viewBox="0 0 820 380" className="h-full w-full max-w-[820px] select-none p-4">
              {/* Vertical B-Pipe Spine */}
              <line x1="410" y1="20" x2="410" y2="355" stroke="#9ca3af" strokeWidth="2.5" />

              {groups.map((group, idx) => {
                const y = 30 + idx * 82;
                return (
                  <g key={group.id}>
                    {/* Backdrop Box */}
                    <rect
                      x="140"
                      y={y}
                      width="540"
                      height="66"
                      rx="6"
                      fill={group.backdropColor}
                      fillOpacity="0.16"
                      stroke={group.backdropColor}
                      strokeOpacity="0.65"
                      strokeWidth="1.5"
                    />
                    <text
                      x="154"
                      y={y + 18}
                      fill="#f4f4f6"
                      fontSize="11"
                      fontFamily="monospace"
                      fontWeight="bold"
                    >
                      {group.title}
                    </text>

                    {/* Side A-Pipe branch */}
                    <line
                      x1="255"
                      y1={y + 42}
                      x2="410"
                      y2={y + 42}
                      stroke="#71717a"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="195"
                      y={y + 28}
                      width="78"
                      height="24"
                      rx="4"
                      fill="#27272a"
                      stroke="#52525b"
                    />
                    <text
                      x="234"
                      y={y + 44}
                      fill="#d4d4d8"
                      fontSize="10"
                      fontFamily="monospace"
                      textAnchor="middle"
                    >
                      {idx === 0 ? "Read_Plate" : idx === 1 ? "Key / Roto" : "Grade / FX"}
                    </text>

                    {/* Main B-Pipe Node */}
                    <rect
                      x="365"
                      y={y + 28}
                      width="90"
                      height="24"
                      rx="4"
                      fill="#3f3f46"
                      stroke={group.backdropColor}
                      strokeWidth="1.5"
                    />
                    <text
                      x="410"
                      y={y + 44}
                      fill="#ffffff"
                      fontSize="10"
                      fontFamily="monospace"
                      textAnchor="middle"
                    >
                      {idx === groups.length - 1 ? "Write_Out" : "Merge (Over)"}
                    </text>

                    {/* Short Note */}
                    <text
                      x="472"
                      y={y + 44}
                      fill="#a1a1aa"
                      fontSize="10"
                      fontFamily="sans-serif"
                    >
                      {group.description[locale].slice(0, 32)}
                      {group.description[locale].length > 32 ? "..." : ""}
                    </text>
                  </g>
                );
              })}
            </svg>
          )}
        </div>
      </div>
    </div>
  );
}
