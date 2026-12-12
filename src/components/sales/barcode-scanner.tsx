"use client";

import { useEffect, useRef, useState } from "react";
import { CameraOff, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { isRepeatScan, normalizeBarcode } from "@/lib/barcode";

// BarcodeDetector is not in TypeScript's DOM lib yet, so declare the
// minimal shape we use instead of reaching for `any`.
type DetectedBarcode = { rawValue?: string; format?: string };
type BarcodeDetectorLike = {
  detect: (source: HTMLVideoElement) => Promise<DetectedBarcode[]>;
};
type BarcodeDetectorConstructor = new () => BarcodeDetectorLike;

function getBarcodeDetector(): BarcodeDetectorConstructor | null {
  if (typeof window === "undefined") return null;
  if (!("BarcodeDetector" in window)) return null;
  const ctor = (window as unknown as { BarcodeDetector?: unknown })
    .BarcodeDetector;
  return typeof ctor === "function"
    ? (ctor as BarcodeDetectorConstructor)
    : null;
}

/** Result of handing a scanned code to the POS. */
export type ScanOutcome = { ok: true } | { ok: false; message: string };

type ScannerStatus = "starting" | "scanning" | "unsupported" | "denied" | "error";

const UNSUPPORTED_MESSAGE =
  "Barcode scanning is not supported on this browser. Please type or search the SKU in the search box instead.";
const DENIED_MESSAGE =
  "Camera permission was denied, so scanning cannot start. Allow camera access, or type/search the SKU in the search box instead.";

/**
 * Camera barcode scanner for the POS, built on the native
 * BarcodeDetector API (Chrome/Android) — no extra dependency.
 *
 * On a successful scan the parent adds the product and this component
 * closes (stopping the camera). On no match it shows the parent's
 * message with the scanned code and keeps scanning until closed.
 * Where BarcodeDetector or the camera is unavailable it explains the
 * fallback instead of crashing.
 */
export function BarcodeScanner({
  onDetect,
  onClose,
}: {
  onDetect: (code: string) => ScanOutcome;
  onClose: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const onDetectRef = useRef(onDetect);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onDetectRef.current = onDetect;
    onCloseRef.current = onClose;
  });

  const [status, setStatus] = useState<ScannerStatus>("starting");
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    let stream: MediaStream | null = null;
    let timer: ReturnType<typeof setInterval> | null = null;
    let detecting = false;
    let lastScan: { code: string; at: number } | null = null;

    function stopStream() {
      stream?.getTracks().forEach((track) => track.stop());
      stream = null;
      if (videoRef.current) videoRef.current.srcObject = null;
    }

    async function start() {
      const Detector = getBarcodeDetector();
      if (!Detector || !navigator.mediaDevices?.getUserMedia) {
        if (!cancelled) setStatus("unsupported");
        return;
      }

      let detector: BarcodeDetectorLike;
      try {
        detector = new Detector();
      } catch {
        if (!cancelled) setStatus("unsupported");
        return;
      }

      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
          audio: false,
        });
      } catch (err) {
        if (cancelled) return;
        const name = err instanceof DOMException ? err.name : "";
        setStatus(
          name === "NotAllowedError" || name === "SecurityError"
            ? "denied"
            : "error"
        );
        return;
      }

      // Closed/unmounted while the permission prompt was open.
      if (cancelled) {
        stopStream();
        return;
      }

      const video = videoRef.current;
      if (!video) {
        stopStream();
        return;
      }
      video.srcObject = stream;
      try {
        await video.play();
      } catch {
        // Autoplay hiccup — the detect loop still runs once frames arrive.
      }
      if (cancelled) {
        stopStream();
        return;
      }
      setStatus("scanning");

      timer = setInterval(async () => {
        if (cancelled || detecting) return;
        const el = videoRef.current;
        if (!el || el.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return;
        detecting = true;
        try {
          const results = await detector.detect(el);
          const raw = results.find((r) => r.rawValue)?.rawValue;
          if (!raw || cancelled) return;
          const code = normalizeBarcode(raw);
          if (!code) return;

          const now = Date.now();
          if (isRepeatScan(lastScan, code, now)) return;
          lastScan = { code, at: now };

          const outcome = onDetectRef.current(code);
          if (outcome.ok) {
            // Parent added the product — close and stop the camera.
            onCloseRef.current();
          } else {
            setMessage(outcome.message);
          }
        } catch {
          // A frame the detector cannot read is normal; keep scanning.
        } finally {
          detecting = false;
        }
      }, 250);
    }

    void start();

    return () => {
      cancelled = true;
      if (timer) clearInterval(timer);
      stopStream();
    };
  }, []);

  const blocked =
    status === "unsupported" || status === "denied" || status === "error";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Scan barcode"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
    >
      <div className="w-full max-w-md space-y-4 rounded-xl bg-background p-4 shadow-lg">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold">Scan barcode</h2>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={onClose}
            aria-label="Close scanner"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {blocked ? (
          <div className="flex items-start gap-2 rounded-md bg-muted px-3 py-3 text-sm">
            <CameraOff className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
            <p>
              {status === "unsupported"
                ? UNSUPPORTED_MESSAGE
                : status === "denied"
                  ? DENIED_MESSAGE
                  : "The camera could not be started. Please type or search the SKU in the search box instead."}
            </p>
          </div>
        ) : (
          <>
            <div className="relative overflow-hidden rounded-lg bg-black">
              <video
                ref={videoRef}
                playsInline
                muted
                autoPlay
                className="aspect-[4/3] w-full object-cover"
              />
              {/* Simple viewfinder frame so the user knows where to aim. */}
              <div className="pointer-events-none absolute inset-x-8 top-1/2 h-24 -translate-y-1/2 rounded-md border-2 border-white/80" />
            </div>
            <p className="text-sm text-muted-foreground" aria-live="polite">
              {message ??
                (status === "starting"
                  ? "Starting camera..."
                  : "Point the camera at the product barcode. It will be added to the bill automatically.")}
            </p>
          </>
        )}

        <Button variant="outline" className="w-full" onClick={onClose}>
          {blocked ? "Close" : "Cancel"}
        </Button>
      </div>
    </div>
  );
}
