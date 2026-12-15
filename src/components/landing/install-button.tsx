"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Download, Share, SquarePlus } from "lucide-react";
import { cn } from "@/lib/utils";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

/**
 * PWA install button. Captures Chrome's beforeinstallprompt and fires
 * the native install dialog on click. Where no prompt exists (iOS
 * Safari, or criteria not met yet) it shows short Bangla instructions
 * instead. Note: browsers only offer install on HTTPS or localhost.
 */
export function InstallButton({
  variant = "hero",
  className,
}: {
  variant?: "nav" | "hero" | "section";
  className?: string;
}) {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(
    null,
  );
  const [installed, setInstalled] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const wrapRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as { standalone?: boolean }).standalone === true;
    if (standalone) setInstalled(true);

    const onPrompt = (event: Event) => {
      event.preventDefault();
      setDeferred(event as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setInstalled(true);
      setDeferred(null);
      setShowHelp(false);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  useEffect(() => {
    if (!showHelp) return;
    const onClick = (event: MouseEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) {
        setShowHelp(false);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [showHelp]);

  async function handleClick() {
    if (installed) return;
    if (deferred) {
      await deferred.prompt();
      const choice = await deferred.userChoice;
      if (choice.outcome === "accepted") setInstalled(true);
      setDeferred(null);
      return;
    }
    setShowHelp((open) => !open);
  }

  return (
    <span ref={wrapRef} className="relative flex sm:inline-flex">
      <button
        type="button"
        onClick={handleClick}
        aria-expanded={showHelp}
        className={cn(
          "inline-flex items-center gap-2 rounded-full font-bold whitespace-nowrap transition",
          variant === "nav" &&
            "border border-neutral-300 bg-white/70 px-4 py-2 text-sm text-neutral-800 hover:bg-white",
          variant === "hero" &&
            "w-full justify-center border-2 border-neutral-900 bg-white px-7 py-[14px] text-base text-neutral-900 sm:w-auto shadow-[0_14px_30px_-14px_rgba(60,50,20,0.5)] hover:-translate-y-0.5",
          variant === "section" &&
            "bg-neutral-900 px-8 py-4 text-base text-white shadow-[0_16px_32px_-14px_rgba(60,50,20,0.6)] hover:-translate-y-0.5 hover:bg-neutral-800",
          installed && "cursor-default opacity-80 hover:translate-y-0",
          className,
        )}
      >
        {installed ? (
          <>
            <Check className="size-4.5" /> Install করা আছে
          </>
        ) : (
          <>
            <Download className="size-4.5" />
            {variant === "nav" ? "App Install" : "App Install করুন"}
          </>
        )}
      </button>

      {showHelp && !installed && (
        <span className="absolute top-full left-1/2 z-50 mt-3 block w-[min(18rem,calc(100vw-2.5rem))] -translate-x-1/2 rounded-3xl border border-neutral-200 bg-white p-5 text-left shadow-[0_28px_56px_-24px_rgba(60,50,20,0.5)]">
          <span className="block text-base font-extrabold text-neutral-900">
            কীভাবে install করবেন
          </span>
          <span className="mt-3 flex items-start gap-2.5 text-sm leading-relaxed font-medium text-neutral-600">
            <Download className="mt-0.5 size-4 shrink-0 text-[#0E7A5F]" />
            <span>
              <b className="text-neutral-800">Android (Chrome):</b> ওপরের
              ডানদিকের ⋮ menu থেকে <b className="text-neutral-800">Install app</b>{" "}
              চাপুন।
            </span>
          </span>
          <span className="mt-2.5 flex items-start gap-2.5 text-sm leading-relaxed font-medium text-neutral-600">
            <Share className="mt-0.5 size-4 shrink-0 text-[#0E7A5F]" />
            <span>
              <b className="text-neutral-800">iPhone (Safari):</b> Share বোতাম
              চেপে{" "}
              <b className="text-neutral-800">
                <SquarePlus className="inline size-3.5" /> হোম স্ক্রিনে যোগ করুন
              </b>{" "}
              বেছে নিন।
            </span>
          </span>
        </span>
      )}
    </span>
  );
}
