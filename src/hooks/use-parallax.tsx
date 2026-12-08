"use client";

import { useSyncExternalStore } from "react";

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const preference = window.matchMedia(reducedMotionQuery);

  window.addEventListener("scroll", onChange, { passive: true });
  preference.addEventListener("change", onChange);

  return () => {
    window.removeEventListener("scroll", onChange);
    preference.removeEventListener("change", onChange);
  };
}

function getScrollSnapshot() {
  return window.matchMedia(reducedMotionQuery).matches ? 0 : window.scrollY;
}

function getServerSnapshot() {
  return 0;
}

export function useParallax() {
  return useSyncExternalStore(subscribe, getScrollSnapshot, getServerSnapshot);
}
