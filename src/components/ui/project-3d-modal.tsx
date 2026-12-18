"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import type { ProjectItem } from "@/data/projects";

interface Project3DModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function Project3DModal({ project, onClose }: Project3DModalProps) {
  const [mounted, setMounted] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const rotateX = useSpring(rawRotateX, { stiffness: 180, damping: 20 });
  const rotateY = useSpring(rawRotateY, { stiffness: 180, damping: 20 });
  const glareBackground = useTransform(
    [glareX, glareY],
    ([gx, gy]: number[]) =>
      `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.22) 0%, transparent 58%)`
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock body scroll and handle Escape key while modal is open
  useEffect(() => {
    if (!project) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawRotateY.set((px - 0.5) * 18);
    rawRotateX.set(-(py - 0.5) * 18);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    glareX.set(50);
    glareY.set(50);
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0A1931]/60 px-4 py-8 backdrop-blur-md"
        >
          <div style={{ perspective: 1200 }} className="w-full max-w-lg">
            <motion.div
              ref={cardRef}
              onClick={(e) => e.stopPropagation()}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              initial={{ opacity: 0, scale: 0.9, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ type: "spring", stiffness: 280, damping: 26 }}
              style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }}
              className="relative overflow-hidden rounded-3xl border border-[#FAF9F6]/20 bg-[#0A1931] p-7 text-[#FAF9F6] shadow-[0_40px_90px_-20px_rgba(10,25,49,0.75)] sm:p-9"
            >
              {/* Dynamic 3D specular glare */}
              <motion.div
                aria-hidden="true"
                style={{ background: glareBackground }}
                className="pointer-events-none absolute inset-0 z-10"
              />

              {/* Top row: index pill + close button */}
              <div
                style={{ transform: "translateZ(30px)" }}
                className="relative z-20 flex items-center justify-between"
              >
                <span className="rounded-full border border-[#FAF9F6]/20 bg-[#FAF9F6]/10 px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.2em] text-[#FAF9F6] uppercase">
                  Project · {project.index}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project card"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#FAF9F6]/20 bg-[#FAF9F6]/10 text-[#FAF9F6] transition-colors hover:bg-[#FAF9F6] hover:text-[#0A1931]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Title & Tagline in Clash Display */}
              <div
                style={{ transform: "translateZ(55px)" }}
                className="relative z-20 mt-7"
              >
                <h3
                  style={{
                    fontFamily:
                      '"Clash Display", ui-sans-serif, system-ui, sans-serif',
                  }}
                  className="text-4xl font-bold tracking-tight sm:text-5xl"
                >
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#FAF9F6]/75 sm:text-base">
                  {project.tagline}
                </p>
              </div>

              {/* Stack pills */}
              <div
                style={{ transform: "translateZ(40px)" }}
                className="relative z-20 mt-6 flex flex-wrap gap-2"
              >
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#FAF9F6]/15 bg-[#FAF9F6]/[0.08] px-3 py-1 font-mono text-xs text-[#FAF9F6]/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Direct Links: Live Site (if available) + GitHub Repo */}
              <div
                style={{ transform: "translateZ(65px)" }}
                className="relative z-20 mt-8 flex flex-wrap items-center gap-3 border-t border-[#FAF9F6]/15 pt-6"
              >
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#FAF9F6] px-5 py-3 font-mono text-xs font-semibold tracking-wider text-[#0A1931] uppercase transition-transform hover:scale-[1.02]"
                  >
                    <span>{project.liveLabel || "Live Site"}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#FAF9F6]/25 bg-transparent px-5 py-3 font-mono text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase transition-colors hover:bg-[#FAF9F6]/15"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="h-4 w-4"
                  >
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                  </svg>
                  <span>GitHub Repo</span>
                </a>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
