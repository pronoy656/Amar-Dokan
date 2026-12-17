"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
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
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    videoRef.current?.play().catch(() => {});
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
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

      {open &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="আমার দোকান পরিচিতি ভিডিও"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-neutral-950/80 p-4 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          >
            <div
              className="relative aspect-video max-h-[90dvh] w-[min(896px,94vw,calc(90dvh*16/9))] overflow-hidden rounded-[24px] bg-black shadow-2xl"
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
                src="/videos/amar-dokan-walkthrough-v4.mp4"
                controls
                playsInline
                className="h-full w-full object-contain"
              />
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

/** Inline story-video card: poster-style overlay, plays in place. */
export function StoryVideo() {
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[28px] bg-neutral-950 shadow-[0_28px_56px_-28px_rgba(60,50,20,0.55)] ring-1 ring-black/10">
      <video
        ref={ref}
        src="/videos/amar-dokan-marketing-horizontal.mp4"
        controls={playing}
        playsInline
        preload="metadata"
        className="h-full w-full object-contain"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {!playing && (
        <button
          type="button"
          aria-label="গল্পের ভিডিও চালান"
          onClick={() => ref.current?.play().catch(() => {})}
          className="group absolute inset-0 flex flex-col items-center justify-center gap-4 bg-neutral-950/35 transition hover:bg-neutral-950/45"
        >
          <span className="flex size-16 items-center justify-center rounded-full bg-[#F6D34A] text-neutral-900 shadow-xl transition group-hover:scale-105 sm:size-20">
            <Play className="size-7 fill-current sm:size-8" />
          </span>
          <span className="rounded-full bg-black/55 px-4 py-1.5 text-sm font-bold text-white backdrop-blur-sm">
            গল্পটা দেখুন · ২ মিনিট ৩১ সেকেন্ড
          </span>
        </button>
      )}
    </div>
  );
}
