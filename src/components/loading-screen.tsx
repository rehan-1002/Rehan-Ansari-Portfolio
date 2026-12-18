"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Signature } from "@/components/ui/signature";

const TOTAL_DURATION_MS = 3500;

interface LoadingScreenProps {
  onComplete?: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const duration = prefersReducedMotion ? 600 : TOTAL_DURATION_MS;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      setProgress(Math.round(ratio * 100));

      if (ratio < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);

    const timer = window.setTimeout(() => {
      setIsVisible(false);
      onComplete?.();
    }, duration);

    return () => {
      cancelAnimationFrame(frameId);
      window.clearTimeout(timer);
    };
  }, [onComplete, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="portfolio-loader"
          role="status"
          aria-live="polite"
          aria-label="Loading Rehan Ansari portfolio"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#FAF9F6] px-6 text-[#0A1931] select-none"
        >
          {/* Subtle warm radial paper depth */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(10,25,49,0.035)_0%,transparent_65%)]"
          />

          {/* Architectural corner registration marks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-5 sm:inset-8"
          >
            <span className="absolute top-0 left-0 h-4 w-4 border-t border-l border-[#0A1931]/20" />
            <span className="absolute top-0 right-0 h-4 w-4 border-t border-r border-[#0A1931]/20" />
            <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-[#0A1931]/20" />
            <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-[#0A1931]/20" />
          </div>

          {/* Centered calligraphic signature */}
          <div className="relative flex w-full max-w-3xl flex-col items-center justify-center">
            <Signature
              text="Rehan Ansari"
              color="#0A1931"
              fontSize={72}
              delay={0.1}
              stagger={0.15}
              duration={1.75}
              className="w-[min(88vw,640px)]"
            />
          </div>

          {/* Minimalist bottom progress hairline */}
          <div className="absolute bottom-10 left-1/2 flex w-56 -translate-x-1/2 flex-col items-center gap-2.5 sm:bottom-12 sm:w-64">
            <div className="h-[1.5px] w-full overflow-hidden rounded-full bg-[#0A1931]/12">
              <motion.div
                className="h-full w-full origin-left bg-[#0A1931]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0.5 : TOTAL_DURATION_MS / 1000,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </div>
            <div className="flex w-full items-center justify-between font-mono text-[11px] tracking-[0.2em] text-[#0A1931]/55 uppercase">
              <span>Portfolio</span>
              <span>{String(progress).padStart(3, "0")}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
