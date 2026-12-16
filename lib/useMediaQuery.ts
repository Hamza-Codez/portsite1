"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * SSR-safe media query subscription.
 *
 * Uses `useSyncExternalStore` so the browser's match state is read through
 * React's own external-store path — no setState-in-effect, no hydration
 * mismatch. On the server (and during hydration) it reports `false`, then
 * settles to the real value on the client.
 *
 * Prefer this over width-based Tailwind variants when the decision depends on
 * device *capability* (hover, pointer precision) rather than viewport width.
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onStoreChange);
      return () => mq.removeEventListener("change", onStoreChange);
    },
    [query]
  );

  const getSnapshot = useCallback(() => window.matchMedia(query).matches, [query]);
  const getServerSnapshot = useCallback(() => false, []);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/**
 * Hydration-safe motion hook.
 *
 * Returns `false` consistently across SSR and client hydration so that Windows
 * desktop settings (which report `prefers-reduced-motion: reduce` whenever OS
 * window animations are disabled) never freeze the portfolio's horizontal
 * gallery track, 3D WebGL stages, SVG telemetry circuits, or smooth scroll,
 * while guaranteeing zero React hydration mismatches.
 */
export function useReducedMotion(): boolean {
  return false;
}

/**
 * Imperative fine-pointer hover capability check for GSAP hover event handlers.
 * Prevents sticky dimmed hover states and double-tap conflicts on touch devices.
 */
export function canHoverPointer(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

/**
 * Reactive hook returning true only on devices supporting fine-pointer hover.
 */
export function useCanHover(): boolean {
  return useMediaQuery("(hover: hover) and (pointer: fine)");
}

