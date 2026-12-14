import React from "react";

/**
 * Renders inline `==keyword==` segments with the provided Tailwind highlight classes.
 */
export function renderHighlightedText(
  text: string,
  highlightClass: string
): React.ReactNode {
  const parts = text.split(/(==[^=]+==)/g);
  if (parts.length === 1) return text;

  return parts.map((part, idx) =>
    part.startsWith("==") && part.endsWith("==") ? (
      <span key={idx} className={highlightClass}>
        {part.slice(2, -2)}
      </span>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
}
