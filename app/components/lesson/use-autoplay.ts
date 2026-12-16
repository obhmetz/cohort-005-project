import { useState, useEffect, useCallback } from "react";

export const AUTOPLAY_KEY = "cadence-autoplay";

export function useAutoplay() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    try {
      setEnabled(localStorage.getItem(AUTOPLAY_KEY) === "true");
    } catch {
      /* Storage can be blocked (private mode, cookie settings); autoplay then just stays off. */
    }
  }, []);

  const toggle = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(AUTOPLAY_KEY, String(next));
      } catch {
        /* Storage can be blocked; the toggle still works for this page. */
      }
      return next;
    });
  }, []);

  return [enabled, toggle] as const;
}
