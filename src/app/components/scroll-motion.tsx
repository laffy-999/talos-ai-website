"use client";

import { useEffect } from "react";

// View timelines handle position. Only the brief stretch needs scroll speed.
export function ScrollMotion() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const artwork = document.querySelectorAll<HTMLElement>("[data-stretch]");
    let lastY = window.scrollY;
    let lastTime = performance.now();
    let reset: number | undefined;

    function settle() {
      for (const image of artwork) image.style.removeProperty("--stretch");
    }

    function onScroll() {
      const now = performance.now();
      const y = window.scrollY;
      // Bound the sample interval after pauses and the effect on anchor jumps.
      const elapsed = Math.max(8, Math.min(now - lastTime, 32));
      const speed = Math.abs(y - lastY) / elapsed;
      lastTime = now;
      lastY = y;
      const stretch = Math.min(0.055, speed * 0.02).toFixed(3);
      for (const image of artwork) image.style.setProperty("--stretch", stretch);
      window.clearTimeout(reset);
      reset = window.setTimeout(settle, 85);
    }

    function stop() {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(reset);
      settle();
    }

    function syncPreference() {
      if (reduced.matches) {
        stop();
      } else {
        lastY = window.scrollY;
        window.addEventListener("scroll", onScroll, { passive: true });
      }
    }

    syncPreference();
    reduced.addEventListener("change", syncPreference);
    return () => {
      reduced.removeEventListener("change", syncPreference);
      stop();
    };
  }, []);

  return null;
}
