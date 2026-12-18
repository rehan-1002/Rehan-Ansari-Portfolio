export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  accent: string;
  stack: string[];
  liveUrl?: string;
  liveLabel?: string;
  repoUrl: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "touchless",
    index: "01",
    title: "TouchLess",
    tagline:
      "Windows hand-gesture, local Whisper voice, and Gemini Vision workstation controller with 120 Hz One-Euro smoothing and a 37-feature NumPy MLP.",
    accent: "#0A1931",
    stack: ["Python", "MediaPipe", "NumPy", "Whisper", "Gemini API"],
    repoUrl: "https://github.com/rehan-1002/TouchLess",
  },
  {
    id: "codebits",
    index: "02",
    title: "CODEBITS",
    tagline:
      "Live Mumbai University academic portal with AI question solver, MongoDB answer caching, multi-key Gemini failover, and OCR-to-DOCX/PPTX converter.",
    accent: "#065F46",
    stack: ["Next.js", "TypeScript", "MongoDB", "Gemini API"],
    liveUrl: "https://codebits.in",
    liveLabel: "Live Site",
    repoUrl: "https://github.com/rehan-1002/CODEBITS",
  },
  {
    id: "kalexamhai",
    index: "03",
    title: "KalExamHai",
    tagline:
      "AI exam prep engine with 520+ live users and Google Search Console indexing, turning raw notes and PDFs into papers and flashcards.",
    accent: "#1D4ED8",
    stack: ["Next.js", "Supabase", "pgvector", "Gemini API", "KaTeX"],
    liveUrl: "https://kalexamhai-one.vercel.app",
    liveLabel: "Live Site",
    repoUrl: "https://github.com/rehan-1002/KalExamHai",
  },
  {
    id: "triagepulse",
    index: "04",
    title: "TriagePulse",
    tagline:
      "Real-time institutional queue & crowd orchestration platform powered by Prisma, Supabase Realtime, and Gemini.",
    accent: "#0F766E",
    stack: ["Next.js", "Prisma", "Supabase", "GSAP", "Gemini API"],
    liveUrl: "https://triagepulse.vercel.app",
    liveLabel: "Live Site",
    repoUrl: "https://github.com/rehan-1002/TriagePulse",
  },
  {
    id: "lockship",
    index: "05",
    title: "Lockship",
    tagline:
      "Published npm pre-push security guardrail & rule-syncer CLI catching leaked secrets and hallucinated packages.",
    accent: "#1E293B",
    stack: ["TypeScript", "Commander", "tsup", "Vitest"],
    liveUrl: "https://www.npmjs.com/package/lockship",
    liveLabel: "npm Package",
    repoUrl: "https://github.com/rehan-1002/lockship-",
  },
  {
    id: "holo-engine",
    index: "06",
    title: "Holo-Engine",
    tagline:
      "Real-time WebGL 3D hologram projector for DIY Pepper's Ghost pyramids with MediaPipe hand tracking.",
    accent: "#4338CA",
    stack: ["Three.js", "MediaPipe", "WebGL", "JavaScript"],
    liveUrl: "https://hologram-henna.vercel.app",
    liveLabel: "Live Site",
    repoUrl: "https://github.com/rehan-1002/HOLO-PROJECTION-ENGINE",
  },
];
