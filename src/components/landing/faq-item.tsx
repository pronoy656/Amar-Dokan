"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * One FAQ row with a smooth height animation both ways.
 * Native <details> snaps open/closed instantly, so this uses a
 * grid-template-rows 0fr -> 1fr transition instead, which animates
 * to the answer's natural height without measuring it in JS.
 */
export function FaqItem({
  tag,
  tint,
  openTint,
  question,
  answer,
  revealDelay,
}: {
  tag: string;
  tint: string;
  openTint: string;
  question: string;
  answer: string;
  revealDelay: number;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div
      data-reveal="right"
      data-reveal-delay={revealDelay}
      className={cn(
        "rounded-[22px] border border-neutral-200/70 bg-white px-5 py-5 shadow-[0_12px_32px_-22px_rgba(60,50,20,0.35)] transition-colors duration-300 sm:px-6",
        open && openTint,
      )}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full cursor-pointer items-center gap-3 text-left sm:gap-4"
      >
        <span className="flex-1">
          <span
            className={cn(
              "mb-1.5 inline-block rounded-full px-3 py-1 text-xs font-bold text-neutral-700",
              tint,
            )}
          >
            {tag}
          </span>
          <span className="block text-base leading-snug font-extrabold text-neutral-900 sm:text-[17px]">
            {question}
          </span>
        </span>
        <span
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-full text-neutral-800 transition-transform duration-300",
            tint,
            open && "rotate-45",
          )}
        >
          <Plus className="size-4" />
        </span>
      </button>
      <div
        id={panelId}
        className={cn(
          "grid transition-[grid-template-rows] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <p
            className={cn(
              "pt-3 text-[15px] leading-[1.8] font-medium text-neutral-600 transition-opacity duration-300 motion-reduce:transition-none sm:pr-[52px]",
              open ? "opacity-100" : "opacity-0",
            )}
          >
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}
