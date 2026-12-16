/*
From Uiverse.io by Smit-Prajapati - https://uiverse.io/Smit-Prajapati/quick-panther-98
MIT License, Copyright (c) Smit-Prajapati (Smit Prajapati)
*/
"use client";

import React, { useEffect, useId, useRef, useState } from "react";

export interface StepGliderItem {
  id: string;
  label: string;
}

interface StepGliderNavProps {
  items: StepGliderItem[];
  activeIndex: number;
  onSelect: (index: number) => void;
  ariaLabel?: string;
  breakAfterIndex?: number;
}

export default function StepGliderNav({
  items,
  activeIndex,
  onSelect,
  ariaLabel = "Step navigation",
  breakAfterIndex,
}: StepGliderNavProps) {
  const groupId = useId();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const labelRefs = useRef<(HTMLLabelElement | null)[]>([]);
  const [indicator, setIndicator] = useState<{
    left: number;
    top: number;
    width: number;
  }>({
    left: 0,
    top: 0,
    width: 0,
  });

  useEffect(() => {
    const updateIndicator = () => {
      const el = labelRefs.current[activeIndex];
      if (el) {
        setIndicator({
          left: el.offsetLeft,
          top: el.offsetTop + el.offsetHeight - 2,
          width: el.offsetWidth,
        });
      }
    };
    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [activeIndex, items]);

  const renderItem = (item: StepGliderItem, idx: number) => {
    const inputId = `${groupId}-step-${item.id}`;
    const isActive = idx === activeIndex;
    const isHovered = idx === hoveredIdx;

    return (
      <React.Fragment key={item.id}>
        <input
          id={inputId}
          name={`${groupId}-radio`}
          type="radio"
          checked={isActive}
          onChange={() => onSelect(idx)}
          className="sr-only"
        />
        <label
          ref={(el) => {
            labelRefs.current[idx] = el;
          }}
          htmlFor={inputId}
          onMouseEnter={() => setHoveredIdx(idx)}
          onMouseLeave={() => setHoveredIdx(null)}
          className="relative shrink-0 cursor-pointer select-none whitespace-nowrap py-3.5 text-sm transition-colors duration-300 sm:text-base"
          style={{
            color: isActive ? "#f59e0b" : isHovered ? "#fbbf24" : "#71717a",
            fontWeight: isActive ? 600 : 400,
          }}
        >
          {item.label}
        </label>
      </React.Fragment>
    );
  };

  const splitAt =
    breakAfterIndex !== undefined &&
    breakAfterIndex >= 0 &&
    breakAfterIndex < items.length - 1
      ? breakAfterIndex + 1
      : null;

  return (
    <nav
      aria-label={ariaLabel}
      className="sticky top-16 z-30 mb-8 border-b border-[#272730]/80 bg-[#111114]/95 backdrop-blur-md"
    >
      <div className="relative">
        {splitAt !== null ? (
          <div className="flex flex-col">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1 sm:flex-nowrap sm:justify-between sm:gap-x-4">
              {items.slice(0, splitAt).map((item, idx) => renderItem(item, idx))}
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1 sm:flex-nowrap sm:justify-between sm:gap-x-4">
              {items
                .slice(splitAt)
                .map((item, offset) => renderItem(item, splitAt + offset))}
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 sm:gap-x-8">
            {items.map((item, idx) => renderItem(item, idx))}
          </div>
        )}

        {/* Horizontal Glowing Amber Glider */}
        {indicator.width > 0 && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[2px]"
            style={{
              left: `${indicator.left}px`,
              top: `${indicator.top}px`,
              width: `${indicator.width}px`,
              background:
                "linear-gradient(90deg, rgba(0,0,0,0) 0%, #f59e0b 50%, rgba(0,0,0,0) 100%)",
              transition:
                "left 0.45s cubic-bezier(0.37, 1.4, 0.66, 1), top 0.35s ease, width 0.35s ease",
            }}
          >
            {/* Amber Blur Glow */}
            <span
              className="absolute left-1/2 top-0 -translate-x-1/2"
              style={{
                width: "70%",
                height: "6px",
                background: "#f59e0b",
                filter: "blur(8px)",
              }}
            />
            {/* Upward Soft Gradient Wash */}
            <span
              className="absolute bottom-0 left-0 w-full"
              style={{
                height: "36px",
                background:
                  "linear-gradient(0deg, rgba(245,158,11,0.12) 0%, rgba(0,0,0,0) 100%)",
              }}
            />
          </div>
        )}
      </div>
    </nav>
  );
}
