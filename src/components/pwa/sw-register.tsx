"use client";

import { useEffect } from "react";

// Registers the PWA service worker (network-only, no caching).
export default function SwRegister() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // PWA install still works without the worker on some browsers.
      });
    }
  }, []);

  return null;
}
