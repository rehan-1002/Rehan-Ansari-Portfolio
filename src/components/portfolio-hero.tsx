"use client";

import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

interface PortfolioHeroProps {
  onReplayLanyard?: () => void;
  onReplayAll?: () => void;
}

export function PortfolioHero({}: PortfolioHeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  // Subtle opposite-direction parallax between background typography and portrait
  const textX = useTransform(smoothX, [-1, 1], [14, -14]);
  const textY = useTransform(smoothY, [-1, 1], [10, -10]);
  const imageX = useTransform(smoothX, [-1, 1], [-8, 8]);
  const imageY = useTransform(smoothY, [-1, 1], [-5, 5]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      mouseX.set(nx);
      mouseY.set(ny);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [mouseX, mouseY, prefersReducedMotion]);

  return (
    <section
      aria-label="Rehan Ansari Portfolio Hero"
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#FAF9F6] text-[#0A1931] select-none"
    >
      {/* Subtle architectural dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#0A1931_0.6px,transparent_0.6px)] [background-size:26px_26px] opacity-[0.055]"
      />

      {/* Layered Depth Centerpiece: Giant Name Behind + Oval Cutout Portrait In Front */}
      <div className="relative flex w-full items-center justify-center px-4">
        {/* Back Layer (z-10): Giant Clash Display Name */}
        <motion.div
          aria-hidden="true"
          style={{
            x: prefersReducedMotion ? 0 : textX,
            y: prefersReducedMotion ? 0 : textY,
            fontFamily: '"Clash Display", ui-sans-serif, system-ui, sans-serif',
          }}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none relative z-10 flex flex-col items-center justify-center text-center"
        >
          <span className="block text-[clamp(4.8rem,20vw,17rem)] leading-[0.84] font-bold tracking-[-0.03em] text-[#0A1931] uppercase">
            Rehan
          </span>
          <span className="block text-[clamp(4.8rem,20vw,17rem)] leading-[0.84] font-bold tracking-[-0.03em] text-[#0A1931] uppercase">
            Ansari
          </span>
        </motion.div>

        {/* Front Layer (z-20): Studio Cutout Portrait in clean Oval Frame */}
        <motion.div
          style={{
            x: prefersReducedMotion ? 0 : imageX,
            y: prefersReducedMotion ? 0 : imageY,
          }}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute z-20 flex items-center justify-center"
        >
          <div className="relative h-[52vh] aspect-[3/4] max-w-[82vw] overflow-hidden rounded-full ring-1 ring-[#0A1931]/18 shadow-[0_28px_64px_-16px_rgba(10,25,49,0.22)] backdrop-blur-[2px] sm:h-[62vh]">
            <img
              src="/images/rehan-hero.png"
              alt="Rehan Ansari"
              draggable={false}
              className="h-full w-full object-cover object-top"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
