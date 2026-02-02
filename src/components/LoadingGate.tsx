"use client";

import { motion } from "framer-motion";
import { useLoading } from "@/components/LoadingContext";
import { LoadingScreen } from "@/components/LoadingScreen";

export function LoadingGate({
  children,
  bottomBar,
}: {
  children: React.ReactNode;
  bottomBar: React.ReactNode;
}) {
  const { contentVisible } = useLoading();
  return (
    <>
      <LoadingScreen />
      <motion.div
        initial={false}
        animate={{
          opacity: contentVisible ? 1 : 0,
          y: contentVisible ? 0 : 28,
          scale: contentVisible ? 1 : 0.98,
          filter: contentVisible ? "blur(0px)" : "blur(6px)",
        }}
        transition={{
          duration: 0.85,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{
          pointerEvents: contentVisible ? "auto" : "none",
        }}
        className="relative z-10 flex flex-col min-h-screen w-full min-w-0"
      >
        {children}
      </motion.div>
      {contentVisible ? bottomBar : null}
    </>
  );
}
