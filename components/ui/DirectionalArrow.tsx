import * as React from "react";

export type ArrowDirection = "up-right" | "right" | "left" | "down";

interface DirectionalArrowProps {
  direction?: ArrowDirection;
  className?: string;
}

export function DirectionalArrow({
  direction = "right",
  className = "w-4 h-4",
}: DirectionalArrowProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.85}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={`inline-block shrink-0 ${className}`}
    >
      {direction === "up-right" && (
        <>
          <path d="M5 19L19 5" />
          <path d="M7 5H19V17" />
        </>
      )}
      {direction === "right" && (
        <>
          <path d="M4 12H19" />
          <path d="M12 5L19 12L12 19" />
        </>
      )}
      {direction === "left" && (
        <>
          <path d="M20 12H5" />
          <path d="M12 5L5 12L12 19" />
        </>
      )}
      {direction === "down" && (
        <>
          <path d="M12 4V19" />
          <path d="M5 12L12 19L19 12" />
        </>
      )}
    </svg>
  );
}
