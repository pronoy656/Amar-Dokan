"use client";

import { useEffect, useRef } from "react";

/**
 * Scroll-reveal for the landing page.
 *
 * Elements opt in with `data-reveal` (optionally `data-reveal="zoom" |
 * "left" | "right"` and `data-reveal-delay="<ms>"` for grid stagger).
 *
 * No-JS safe: markup renders fully visible. Only after this component
 * mounts do below-the-fold elements get the hidden `reveal-pending`
 * state, so content is never stuck invisible if JS fails, and elements
 * already on screen at load never flash.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    const foldLine = window.innerHeight * 0.92;
    const pending = elements.filter((el) => {
      if (el.getBoundingClientRect().top <= foldLine) return false;
      el.classList.add("reveal-pending");
      return true;
    });
    if (pending.length === 0) return;

    const timers: number[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          observer.unobserve(el);
          const delay = Math.min(
            Number(el.dataset.revealDelay ?? 0) || 0,
            480,
          );
          el.style.transitionDelay = `${delay}ms`;
          el.classList.add("is-revealed");
          // Clean up after the reveal so hover transforms/transitions on
          // the element behave exactly as before.
          timers.push(
            window.setTimeout(() => {
              el.classList.remove("reveal-pending", "is-revealed");
              el.removeAttribute("data-reveal");
              el.style.transitionDelay = "";
            }, delay + 750),
          );
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    pending.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  return null;
}

const BANGLA_DIGITS = "০১২৩৪৫৬৭৮৯";

function formatBangla(value: number) {
  return Math.round(value)
    .toLocaleString("en-IN")
    .replace(/\d/g, (d) => BANGLA_DIGITS[Number(d)]);
}

/**
 * Count-up number (Bangla digits) for the dashboard mock. Renders the
 * final value on the server; only animates if it starts below the fold,
 * so there is no flash or jump for content already on screen.
 */
export function CountUp({
  value,
  prefix = "",
  suffix = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top <= window.innerHeight * 0.92) return;

    el.textContent = `${prefix}${formatBangla(0)}${suffix}`;
    let raf = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        const start = performance.now();
        const duration = 1300;
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = `${prefix}${formatBangla(value * eased)}${suffix}`;
          if (progress < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, prefix, suffix]);

  return (
    <span ref={ref}>
      {prefix}
      {formatBangla(value)}
      {suffix}
    </span>
  );
}
