// Minimal service worker: satisfies installability without caching
// anything. All requests go straight to the network, so Auth.js
// sessions and live shop data are never served stale.
self.addEventListener("fetch", () => {
  // Intentionally empty: network-only, no cache.
});
