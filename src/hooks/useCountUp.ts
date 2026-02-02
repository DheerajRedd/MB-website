"use client";

import { useState, useEffect, useRef } from "react";

const easeOutExpo = (t: number): number =>
  t === 1 ? 1 : 1 - Math.pow(2, -10 * t);

/**
 * Returns current count that animates from 0 to `end` when `isActive` becomes true.
 * Runs once per mount when isActive turns true.
 */
export function useCountUp(
  end: number,
  isActive: boolean,
  durationMs = 2000
): number {
  const [value, setValue] = useState(0);
  const hasStarted = useRef(false);

  useEffect(() => {
    if (!isActive || hasStarted.current) return;
    hasStarted.current = true;

    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = easeOutExpo(progress);
      setValue(Math.round(eased * end));

      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };

    requestAnimationFrame(tick);
  }, [isActive, end, durationMs]);

  return value;
}
