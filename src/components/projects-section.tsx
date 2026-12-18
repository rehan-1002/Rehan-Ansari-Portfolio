"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PROJECTS, type ProjectItem } from "@/data/projects";
import { GlassFolderCard } from "@/components/ui/glass-folder-card";
import { Project3DModal } from "@/components/ui/project-3d-modal";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Turn-by-turn beast action cycle (pauses while user hovers or views a modal)
  useEffect(() => {
    if (hoveredIndex !== null || selectedProject !== null) return;
    const id = window.setInterval(() => {
      setSpotlightIndex((prev) => (prev + 1) % PROJECTS.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [hoveredIndex, selectedProject]);

  return (
    <section
      aria-label="Projects Showcase"
      className="relative w-full bg-[#FAF9F6] px-6 py-24 text-[#0A1931] sm:px-12 sm:py-32"
    >
      {/* Subtle dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#0A1931_0.6px,transparent_0.6px)] [background-size:26px_26px] opacity-[0.055]"
      />

      {/* Clean Architectural Heading */}
      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: '"Clash Display", ui-sans-serif, system-ui, sans-serif',
          }}
          className="text-center text-[clamp(3.6rem,12vw,8.5rem)] leading-none font-bold tracking-[-0.03em] text-[#0A1931] uppercase"
        >
          Projects
        </motion.h2>
      </div>

      {/* Glass Folder Cards Grid with Turn-by-Turn Animated 3D Beasts */}
      <div className="relative z-10 mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-x-8 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project, i) => (
          <GlassFolderCard
            key={project.id}
            project={project}
            delay={i * 0.08}
            isSpotlight={hoveredIndex === null && spotlightIndex === i}
            onHoverChange={(isHov) => setHoveredIndex(isHov ? i : null)}
            onSelect={setSelectedProject}
          />
        ))}
      </div>

      {/* 3D Interactive Card Modal */}
      <Project3DModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
