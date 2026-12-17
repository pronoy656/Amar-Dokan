"use client";

import { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";

export function VideoButton() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).has("video")) setOpen(true);
  }, []);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    videoRef.current?.play().catch(() => {});
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#F6D34A] px-9 py-4 text-center text-base font-bold text-neutral-900 transition duration-300 hover:-translate-y-0.5 hover:bg-[#f2c93c]"
      >
        <span className="flex size-7 items-center justify-center rounded-full bg-neutral-900 text-white">
          <Play className="size-3.5 fill-current" />
        </span>
        ভিডিও দেখুন
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="আমার দোকান পরিচিতি ভিডিও"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-neutral-950/80 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative w-full max-w-[400px] overflow-hidden rounded-[28px] bg-black shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="ভিডিও বন্ধ করুন"
              onClick={() => setOpen(false)}
              className="absolute top-3 right-3 z-10 flex size-9 items-center justify-center rounded-full bg-black/55 text-white transition hover:bg-black/80"
            >
              <X className="size-5" />
            </button>
            <video
              ref={videoRef}
              src="/videos/amar-dokan-marketing.mp4"
              controls
              playsInline
              className="aspect-[9/16] max-h-[86vh] w-full object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
