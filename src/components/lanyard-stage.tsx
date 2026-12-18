"use client";

import { useCallback, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Lanyard } from "@/components/ui/lanyard";

interface LanyardStageProps {
  onUnlock: () => void;
}

export function LanyardStage({ onUnlock }: LanyardStageProps) {
  const [pullProgress, setPullProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const unlockedRef = useRef(false);

  const handleUnlock = useCallback(() => {
    if (unlockedRef.current) return;
    unlockedRef.current = true;
    setIsExiting(true);
    onUnlock();
  }, [onUnlock]);

  return (
    <motion.section
      aria-label="Interactive 3D Lanyard ID Badge"
      style={{ transformOrigin: "62% 36%" }}
      initial={{ opacity: 0, scale: 1 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{
        scale: 6,
        opacity: 0,
        transition: {
          scale: { duration: 2.1, ease: [0.65, 0, 0.35, 1] },
          opacity: { duration: 1.85, delay: 0.25, ease: "easeInOut" },
        },
      }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-40 overflow-hidden bg-[#FAF9F6] text-[#0A1931] will-change-transform select-none"
    >
      {/* Subtle dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#0A1931_0.6px,transparent_0.6px)] [background-size:24px_24px] opacity-[0.07]"
      />

      {/* Exact React Bits Three.js Physics Lanyard */}
      <div className="absolute inset-0">
        <Lanyard
          frontImage="/images/rehan-id.jpg"
          imageFit="cover"
          cardColor="#0A1931"
          strapColor="#0A1931"
          metal="silver"
          finish="glossy"
          orientation="portrait"
          size={0.75}
          anchor="center"
          gravity={1}
          damping={0.5}
          elasticity={0.5}
          breeze={0.5}
          interactive={!isExiting}
          intro={true}
          onPullProgress={setPullProgress}
          onUnlock={handleUnlock}
          className="h-full w-full"
        />
      </div>

      {/* Subtle Skip Control for Busy Recruiters */}
      {!isExiting && (
        <button
          type="button"
          onClick={handleUnlock}
          className="fixed top-6 right-6 z-30 cursor-pointer rounded-full border border-[#0A1931]/20 bg-[#FAF9F6]/85 px-4 py-1.5 font-mono text-xs font-semibold tracking-wider text-[#0A1931]/80 uppercase backdrop-blur-md transition-colors hover:border-[#0A1931] hover:bg-[#0A1931] hover:text-[#FAF9F6]"
        >
          Skip
        </button>
      )}

      {/* Pull-down hint & progress hairline */}
      <div className="pointer-events-none fixed inset-x-0 bottom-6 z-20 flex flex-col items-center gap-2.5">
        <motion.span
          animate={{ opacity: !isExiting && pullProgress < 0.05 ? 0.6 : 0 }}
          transition={{ duration: 0.25 }}
          className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#0A1931] uppercase"
        >
          Pull badge down to enter
        </motion.span>
        <motion.div
          aria-hidden="true"
          animate={{ opacity: !isExiting && pullProgress > 0.02 ? 1 : 0 }}
          transition={{ duration: 0.15 }}
          className="h-[2px] w-32 overflow-hidden rounded-full bg-[#0A1931]/15"
        >
          <div
            style={{ transform: `scaleX(${pullProgress})` }}
            className="h-full w-full origin-left bg-[#0A1931] transition-transform duration-75"
          />
        </motion.div>
      </div>
    </motion.section>
  );
}
