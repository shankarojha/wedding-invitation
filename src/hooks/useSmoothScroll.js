import { useEffect } from "react";
import Lenis from "lenis";

export function useSmoothScroll(enabled) {
  useEffect(() => {
    if (!enabled) return undefined;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis;
    const syncMotionPreference = () => {
      lenis?.destroy();
      lenis = preference.matches
        ? undefined
        : new Lenis({ autoRaf: true, smoothWheel: true });
    };

    syncMotionPreference();
    preference.addEventListener("change", syncMotionPreference);
    return () => {
      preference.removeEventListener("change", syncMotionPreference);
      lenis?.destroy();
    };
  }, [enabled]);
}
