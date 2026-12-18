"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Atom,
  Box,
  Cpu,
  Database,
  Eye,
  FileCode2,
  Flame,
  FlaskConical,
  Layers,
  MapPin,
  Palette,
  Radio,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wand2,
  Wind,
  Workflow,
  Zap,
} from "lucide-react";
import GlassIcons, { type GlassIconsItem } from "@/components/ui/glass-icons";
import VariableProximity from "@/components/ui/variable-proximity";

interface SkillChapter {
  id: string;
  title: string;
  icons: GlassIconsItem[];
}

const SKILL_CHAPTERS: SkillChapter[] = [
  {
    id: "frontend",
    title: "Frontend",
    icons: [
      {
        icon: <FileCode2 className="h-14 w-14" />,
        label: "TypeScript",
        color: "#3178C6",
      },
      {
        icon: <Layers className="h-14 w-14" />,
        label: "Next.js",
        color: "#0A1931",
      },
      {
        icon: <Atom className="h-14 w-14" />,
        label: "React",
        color: "#0EA5E9",
      },
      {
        icon: <Palette className="h-14 w-14" />,
        label: "Tailwind",
        color: "#06B6D4",
      },
    ],
  },
  {
    id: "motion-3d",
    title: "Motion & 3D",
    icons: [
      {
        icon: <Sparkles className="h-14 w-14" />,
        label: "Framer Motion",
        color: "#EC4899",
      },
      {
        icon: <Wind className="h-14 w-14" />,
        label: "GSAP",
        color: "#22C55E",
      },
      {
        icon: <Box className="h-14 w-14" />,
        label: "Three.js",
        color: "#6366F1",
      },
      {
        icon: <Eye className="h-14 w-14" />,
        label: "MediaPipe",
        color: "#14B8A6",
      },
    ],
  },
  {
    id: "backend",
    title: "Backend & Data",
    icons: [
      {
        icon: <Database className="h-14 w-14" />,
        label: "Supabase",
        color: "#10B981",
      },
      {
        icon: <Workflow className="h-14 w-14" />,
        label: "Prisma",
        color: "#0A1931",
      },
      {
        icon: <Server className="h-14 w-14" />,
        label: "Express.js",
        color: "#475569",
      },
      {
        icon: <Flame className="h-14 w-14" />,
        label: "MongoDB",
        color: "#16A34A",
      },
    ],
  },
  {
    id: "ai-realtime",
    title: "AI & Hardware",
    icons: [
      {
        icon: <Wand2 className="h-14 w-14" />,
        label: "Gemini API",
        color: "#3B82F6",
      },
      {
        icon: <Radio className="h-14 w-14" />,
        label: "WebSockets",
        color: "#8B5CF6",
      },
      {
        icon: <MapPin className="h-14 w-14" />,
        label: "Leaflet",
        color: "#16A34A",
      },
      {
        icon: <Cpu className="h-14 w-14" />,
        label: "SerialPort",
        color: "#EA580C",
      },
    ],
  },
  {
    id: "tooling",
    title: "Tooling & Test",
    icons: [
      {
        icon: <FlaskConical className="h-14 w-14" />,
        label: "Vitest",
        color: "#84CC16",
      },
      {
        icon: <Terminal className="h-14 w-14" />,
        label: "Commander",
        color: "#0A1931",
      },
      {
        icon: <ShieldCheck className="h-14 w-14" />,
        label: "Zod",
        color: "#2563EB",
      },
      {
        icon: <Zap className="h-14 w-14" />,
        label: "Vite",
        color: "#A855F7",
      },
    ],
  },
];

export function LaptopSkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isZoomedIn, setIsZoomedIn] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 24,
    restDelta: 0.001,
  });

  // Phase 1 (0.00 -> 0.14): Closed laptop glides smoothly to center
  const laptopX = useTransform(smoothProgress, [0, 0.14], ["-45vw", "0vw"]);
  const laptopOpacity = useTransform(smoothProgress, [0, 0.08], [0, 1]);

  // Phase 2 (0.14 -> 0.28): Lid opens in 3D (-92deg -> 0deg)
  const lidRotateX = useTransform(smoothProgress, [0.14, 0.28], [-92, 0]);
  const screenPreviewOpacity = useTransform(smoothProgress, [0.18, 0.28], [0, 1]);

  // Phase 3 (0.28 -> 0.42): Camera zooms all the way into the laptop screen
  const laptopScale = useTransform(smoothProgress, [0.28, 0.42], [0.92, 2.35]);
  const laptopFadeOut = useTransform(smoothProgress, [0.38, 0.44], [1, 0]);

  // Phase 4 (0.42 -> 0.96): Continuous horizontal slide track across all 5 skill chapters
  const trackX = useTransform(smoothProgress, [0.42, 0.96], ["0%", "-80%"]);

  useEffect(() => {
    return smoothProgress.on("change", (latest) => {
      setIsZoomedIn(latest >= 0.39 && latest <= 0.985);

      if (latest < 0.42) {
        setActiveIndex(0);
        return;
      }
      const norm = Math.min(0.999, Math.max(0, (latest - 0.42) / 0.54));
      setActiveIndex(Math.floor(norm * SKILL_CHAPTERS.length));
    });
  }, [smoothProgress]);

  return (
    <section
      ref={sectionRef}
      aria-label="Technical Skills Showcase"
      className="relative h-[560vh] w-full bg-[#FAF9F6] text-[#0A1931]"
    >
      <div className="sticky top-0 flex h-[100svh] w-full flex-col items-center justify-center overflow-hidden">
        {/* Subtle dot grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(#0A1931_0.6px,transparent_0.6px)] [background-size:26px_26px] opacity-[0.055]"
        />

        {/* 3D Laptop Intro (Phases 1-3: Slide -> Open -> Zoom into Screen) */}
        <motion.div
          style={{
            x: laptopX,
            scale: laptopScale,
            opacity: laptopOpacity,
            perspective: 1800,
          }}
          className="pointer-events-none relative z-10 flex w-full max-w-[920px] flex-col items-center justify-center will-change-transform"
        >
          <motion.div
            style={{
              rotateX: lidRotateX,
              opacity: laptopFadeOut,
              transformOrigin: "bottom center",
              transformStyle: "preserve-3d",
            }}
            className="relative aspect-[16/10] w-[90vw] max-w-[820px] rounded-t-2xl border border-[#0A1931]/25 bg-[#0A1931] p-2.5 shadow-[0_36px_90px_-24px_rgba(10,25,49,0.42)] sm:p-3.5"
          >
            {/* Closed lid backplate */}
            <div
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateX(180deg)",
              }}
              className="absolute inset-0 flex items-center justify-center rounded-2xl border border-[#FAF9F6]/15 bg-[#0A1931]"
            >
              <span
                style={{
                  fontFamily:
                    '"Clash Display", ui-sans-serif, system-ui, sans-serif',
                }}
                className="text-xl font-bold tracking-[0.24em] text-[#FAF9F6]/45 uppercase"
              >
                R · 1002
              </span>
            </div>

            {/* Camera dot */}
            <div className="pointer-events-none absolute top-1.5 left-1/2 z-20 h-1 w-1 -translate-x-1/2 rounded-full bg-[#FAF9F6]/30" />

            {/* Waking inner screen preview during zoom */}
            <motion.div
              style={{ opacity: screenPreviewOpacity }}
              className="flex h-full w-full items-center justify-center rounded-xl bg-[#FAF9F6]"
            >
              <div className="h-24 w-24 rounded-full bg-[#0A1931]/10 blur-2xl" />
            </motion.div>
          </motion.div>

          {/* Laptop Keyboard Deck Base */}
          <motion.div
            style={{ opacity: laptopFadeOut }}
            className="relative h-3.5 w-[96vw] max-w-[890px] rounded-b-xl border-t border-[#FAF9F6]/15 bg-gradient-to-b from-[#162744] to-[#0A1931] shadow-[0_22px_50px_-12px_rgba(10,25,49,0.45)] sm:h-5"
          >
            <div className="mx-auto h-1 w-16 rounded-b-md bg-[#FAF9F6]/20" />
          </motion.div>
        </motion.div>

        {/* Crisp 1:1 Zoomed-In Laptop Screen (Pure Editorial Layout, Zero Clutter) */}
        <motion.div
          ref={screenRef}
          initial={false}
          animate={{
            opacity: isZoomedIn ? 1 : 0,
            pointerEvents: isZoomedIn ? "auto" : "none",
          }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="absolute inset-0 z-20 flex flex-col justify-between bg-[#FAF9F6] text-[#0A1931]"
        >
          {/* Subtle architectural dot grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(#0A1931_0.6px,transparent_0.6px)] [background-size:26px_26px] opacity-[0.055]"
          />

          {/* Continuous Horizontal Track (5 slides, 500% width) */}
          <div className="relative z-10 flex-1 overflow-hidden">
            <motion.div
              style={{ x: trackX }}
              className="flex h-full w-[500%] will-change-transform"
            >
              {SKILL_CHAPTERS.map((chap, idx) => (
                <div
                  key={chap.id}
                  className="relative mx-auto grid h-full w-1/5 max-w-6xl grid-cols-1 items-center gap-10 px-6 py-10 sm:grid-cols-12 sm:gap-14 sm:px-14"
                >
                  {/* Subtle giant editorial chapter watermark */}
                  <span
                    aria-hidden="true"
                    style={{
                      fontFamily:
                        '"Clash Display", ui-sans-serif, system-ui, sans-serif',
                    }}
                    className="pointer-events-none absolute top-1/2 left-6 -translate-y-1/2 text-[14rem] leading-none font-bold tracking-tighter text-[#0A1931]/[0.035] select-none sm:left-10 sm:text-[22rem]"
                  >
                    0{idx + 1}
                  </span>

                  {/* Left Column: Commanding VariableProximity Title */}
                  <div className="relative z-10 flex items-center justify-center text-center sm:col-span-5 sm:justify-start sm:text-left">
                    <VariableProximity
                      label={chap.title}
                      containerRef={screenRef}
                      fromFontVariationSettings="'wght' 700, 'opsz' 48"
                      toFontVariationSettings="'wght' 950, 'opsz' 112"
                      radius={170}
                      falloff="gaussian"
                      fromColor="rgba(10, 25, 49, 0.9)"
                      toColor="#0A1931"
                      scale={1.06}
                      lift={0}
                      idleWave={false}
                      className="text-6xl leading-[0.94] tracking-[-0.03em] sm:text-8xl"
                    />
                  </div>

                  {/* Right Column: Massive, Tactile 2x2 GlassIcons Grid */}
                  <div className="relative z-10 flex items-center justify-center sm:col-span-7">
                    <GlassIcons
                      items={chap.icons}
                      size={128}
                      gap={52}
                      columns={2}
                      theme="light"
                      plate="tilt"
                      hover="lift"
                      labels="always"
                      refraction={0.8}
                      shine={0.9}
                      intro={false}
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Minimalist 5-dot progress indicator */}
          <div className="relative z-10 flex items-center justify-center gap-2 pb-8">
            {SKILL_CHAPTERS.map((chap, i) => (
              <span
                key={chap.id}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === activeIndex
                    ? "w-7 bg-[#0A1931]"
                    : "w-1.5 bg-[#0A1931]/20"
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
