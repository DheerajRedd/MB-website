"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLoading } from "@/components/LoadingContext";

const STORAGE_KEY = "microbase-loaded";
const LOGO_SRC = "/Starting%20MB%20logo.png";
const BAR_DURATION_MS = 5000;
const LOGO_HOLD_MS = 600;

function formatProgress(n: number) {
  if (n >= 100) return "100";
  return String(n).padStart(2, "0");
}

/** Smooth 0–1: logo appears gradually, slightly more in second half */
function logoOpacityFromProgress(progress: number) {
  const p = progress / 100;
  return Math.pow(p, 0.85);
}

export function LoadingScreen() {
  const { contentVisible, setContentVisible, isFirstLoad } = useLoading();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isFirstLoad) return;
    let cancelled = false;
    let rafId = 0;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    const start = performance.now();

    const tick = () => {
      if (cancelled) return;
      const elapsed = performance.now() - start;
      const linear = Math.min(elapsed / BAR_DURATION_MS, 1);
      const eased = 1 - Math.pow(1 - linear, 1.2);
      const value = Math.round(eased * 100);
      setProgress(Math.min(value, 100));
      if (linear < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        timeoutId = setTimeout(() => {
          setContentVisible(true);
          sessionStorage.setItem(STORAGE_KEY, "1");
        }, LOGO_HOLD_MS);
      }
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [isFirstLoad, setContentVisible]);

  const showLoader = isFirstLoad && !contentVisible;
  if (!showLoader) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black"
      >
        {/* Center: logo (always present, opacity tied to progress) + loading bar on top */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6">
          {/* Logo – fades in in parallel with progress */}
          <motion.div
            className="relative flex items-center justify-center w-[85vw] max-w-[min(90rem,90vw)] h-[65vh] max-h-[800px] min-h-[320px]"
            style={{ opacity: logoOpacityFromProgress(progress) }}
          >
            <Image
              src={LOGO_SRC}
              alt="Microbase Computers"
              width={800}
              height={600}
              className="w-full h-full object-contain object-center"
              priority
            />
          </motion.div>
          {/* Loading bar – above logo, same center */}
          <div className="absolute bottom-[20%] left-6 right-6 max-w-2xl mx-auto">
            <div className="h-2.5 sm:h-3 w-full rounded-full bg-white/15 overflow-visible">
              <motion.div
                className="relative h-full rounded-full bg-white/90 overflow-visible"
                style={{ width: `${progress}%` }}
                transition={{ type: "spring", damping: 28, stiffness: 180 }}
              >
                <span className="absolute right-0 top-0 bottom-0 w-0.5 bg-white rounded-full" />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom left: 00% - 100% */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="absolute bottom-8 left-8 sm:bottom-10 sm:left-10"
        >
          <span
            className="font-bold tabular-nums text-white text-4xl sm:text-5xl md:text-6xl tracking-tight"
            style={{ fontFamily: "var(--font-outfit), system-ui, sans-serif" }}
          >
            {formatProgress(progress)}
          </span>
          <span className="ml-1 text-2xl sm:text-3xl md:text-4xl text-white/50 font-light">
            %
          </span>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
