"use client";

import { useRef, useState, type PointerEvent, type KeyboardEvent } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/projects";

interface GlassFolderCardProps {
  project: ProjectItem;
  delay?: number;
  isSpotlight?: boolean;
  onHoverChange?: (hovered: boolean) => void;
  onSelect: (project: ProjectItem) => void;
}

export function GlassFolderCard({
  project,
  delay = 0,
  isSpotlight = false,
  onHoverChange,
  onSelect,
}: GlassFolderCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const isActive = hovered || isSpotlight;

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 22 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 22 });

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(nx * 14);
    rawRotateX.set(-ny * 14);
  };

  const handlePointerEnter = () => {
    setHovered(true);
    onHoverChange?.(true);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    onHoverChange?.(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect(project);
    }
  };

  return (
    <motion.div
      ref={cardRef}
      role="button"
      tabIndex={0}
      onClick={() => onSelect(project)}
      onKeyDown={handleKeyDown}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
        transformStyle: "preserve-3d",
      }}
      className="group relative flex h-[280px] w-full cursor-pointer select-none flex-col justify-end text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A1931]"
    >
      {/* Folder Container */}
      <div className="relative h-[240px] w-full pointer-events-auto">
        {/* Top-Left Folder Tab */}
        <div
          style={{ backgroundColor: project.accent }}
          className="absolute -top-7 left-0 h-9 w-28 rounded-t-2xl opacity-95 shadow-sm transition-transform duration-300 group-hover:-translate-y-1"
        >
          <span className="flex h-full items-center pl-4 font-mono text-[11px] font-semibold tracking-[0.2em] text-[#FAF9F6]">
            {project.index}
          </span>
        </div>

        {/* Folder Back Plate */}
        <div
          style={{ backgroundColor: project.accent }}
          className="absolute inset-0 rounded-2xl rounded-tl-none opacity-95 shadow-[0_22px_50px_-15px_rgba(10,25,49,0.25)]"
        />

        {/* Paper Sheet 2 (Back sheet - slides up on hover) */}
        <motion.div
          animate={{
            y: isActive ? -42 : -8,
            rotate: isActive ? -3 : 0,
            scale: isActive ? 0.98 : 0.95,
          }}
          transition={{ type: "spring", stiffness: 220, damping: 18 }}
          className="pointer-events-none absolute inset-x-6 top-0 h-[175px] rounded-xl border border-white/40 bg-white/50 shadow-sm backdrop-blur-md"
        />

        {/* Paper Sheet 1 (Main insert card - slides up cleanly on hover) */}
        <motion.div
          animate={{
            y: isActive ? -32 : 0,
            rotate: isActive ? 2 : 0,
          }}
          transition={{ type: "spring", stiffness: 240, damping: 20 }}
          className="pointer-events-none absolute inset-x-4 top-0 flex h-[180px] flex-col justify-between rounded-xl border border-white/60 bg-gradient-to-b from-[#FAF9F6] to-[#FAF9F6]/90 p-4 shadow-md"
        >
          {/* Subtle top indicator bar */}
          <div className="flex items-center justify-between border-b border-[#0A1931]/10 pb-2.5">
            <span className="font-mono text-[10px] font-semibold tracking-wider text-[#0A1931]/50 uppercase">
              Project Archive
            </span>
            <span
              style={{ backgroundColor: project.accent }}
              className="h-2 w-2 rounded-full"
            />
          </div>

          {/* Project Tagline Preview */}
          <p className="line-clamp-3 text-xs leading-relaxed text-[#0A1931]/75">
            {project.tagline}
          </p>

          {/* Micro dots */}
          <div className="flex gap-1.5 opacity-30">
            <span className="h-1 w-1 rounded-full bg-[#0A1931]" />
            <span className="h-1 w-1 rounded-full bg-[#0A1931]" />
            <span className="h-1 w-1 rounded-full bg-[#0A1931]" />
          </div>
        </motion.div>

        {/* Frosted Milk-Glass Front Sleeve (Pocket) */}
        <motion.div
          animate={{
            rotateX: isActive ? -12 : 0,
          }}
          transition={{ type: "spring", stiffness: 240, damping: 20 }}
          style={{ transformOrigin: "bottom center" }}
          className="relative z-20 mt-[68px] flex h-[172px] flex-col justify-between overflow-hidden rounded-2xl border border-white/70 bg-white/65 p-5 shadow-[0_16px_40px_-12px_rgba(10,25,49,0.18)] backdrop-blur-2xl"
        >
          {/* Specular top highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
          />

          {/* Header Row: Tech Stack Chips & Action Icon */}
          <div className="flex items-start justify-between">
            <div className="flex flex-wrap gap-1.5">
              {project.stack.slice(0, 2).map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-[#0A1931]/[0.08] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#0A1931]/80"
                >
                  {tech}
                </span>
              ))}
            </div>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#0A1931]/15 bg-[#FAF9F6]/90 text-[#0A1931] shadow-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[#0A1931] group-hover:text-[#FAF9F6]">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>

          {/* Bottom Row: Project Title in Clash Display */}
          <div>
            <h3
              style={{
                fontFamily:
                  '"Clash Display", ui-sans-serif, system-ui, sans-serif',
              }}
              className="text-2xl font-bold tracking-tight text-[#0A1931] sm:text-3xl"
            >
              {project.title}
            </h3>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
