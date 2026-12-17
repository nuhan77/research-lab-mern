"use client";

import { forwardRef, type HTMLAttributes } from "react";

/**
 * A scrollable container with a custom thin scrollbar that fits
 * inside the rounded corners of its container.
 */
export const ModalScrollbar = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement> & { maxHeight?: string }
>(({ children, maxHeight = "calc(90vh - 160px)", className = "", ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={`
        modal-scrollbar
        max-h-[${maxHeight}]
        overflow-y-auto
        pr-1
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
});

ModalScrollbar.displayName = "ModalScrollbar";

/**
 * Global styles for the custom scrollbar.
 * Injected once via the Modal component.
 */
export const modalScrollbarStyles = `
  .modal-scrollbar {
    scrollbar-width: thin;
    scrollbar-color: var(--border-primary) transparent;
  }
  .modal-scrollbar::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }
  .modal-scrollbar::-webkit-scrollbar-track {
    background: transparent;
    border-radius: 3px;
  }
  .modal-scrollbar::-webkit-scrollbar-thumb {
    background-color: var(--border-primary);
    border-radius: 3px;
    border: 2px solid transparent;
    background-clip: content-box;
  }
  .modal-scrollbar::-webkit-scrollbar-thumb:hover {
    background-color: var(--text-tertiary);
  }
  .modal-scrollbar::-webkit-scrollbar-corner {
    background: transparent;
  }
`;

/**
 * Injects the scrollbar styles into the document head.
 * Call once in the Modal component.
 */
export function injectModalScrollbarStyles() {
  if (typeof document === "undefined") return;
  if (document.getElementById("modal-scrollbar-styles")) return;
  const style = document.createElement("style");
  style.id = "modal-scrollbar-styles";
  style.textContent = modalScrollbarStyles;
  document.head.appendChild(style);
}