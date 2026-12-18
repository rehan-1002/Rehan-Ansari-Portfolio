"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LoadingScreen } from "@/components/loading-screen";
import { LanyardStage } from "@/components/lanyard-stage";
import { PortfolioHero } from "@/components/portfolio-hero";
import { LaptopSkillsSection } from "@/components/laptop-skills-section";
import { ProjectsSection } from "@/components/projects-section";
import { PortfolioFooter } from "@/components/portfolio-footer";

type Stage = "loading" | "lanyard" | "main";

export default function Home() {
  const [stage, setStage] = useState<Stage>("loading");
  const [runId, setRunId] = useState(0);

  const replayAll = () => {
    setRunId((n) => n + 1);
    setStage("loading");
  };

  const replayLanyard = () => {
    setStage("lanyard");
  };

  return (
    <main className="relative min-h-screen overflow-x-clip bg-[#FAF9F6] text-[#0A1931]">
      {/* Stage 1: 3.5s Signature Loading Screen */}
      {stage === "loading" && (
        <LoadingScreen
          key={`loader-${runId}`}
          onComplete={() => setStage("lanyard")}
        />
      )}

      {/* Stage 2: Interactive 3D Lanyard (zooms to top-right corner on unlock) */}
      <AnimatePresence>
        {stage === "lanyard" && (
          <LanyardStage
            key={`lanyard-${runId}`}
            onUnlock={() => setStage("main")}
          />
        )}
      </AnimatePresence>

      {/* Stage 3: Main Portfolio Page (materializes from blur into focus) */}
      {stage === "main" && (
        <motion.div
          key={`main-${runId}`}
          initial={{ opacity: 0, filter: "blur(28px)", scale: 1.07 }}
          animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
          transition={{
            duration: 2.2,
            delay: 0.35,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <PortfolioHero
            onReplayLanyard={replayLanyard}
            onReplayAll={replayAll}
          />
          <LaptopSkillsSection />
          <ProjectsSection />
          <PortfolioFooter onReplayLanyard={replayLanyard} />
        </motion.div>
      )}
    </main>
  );
}
