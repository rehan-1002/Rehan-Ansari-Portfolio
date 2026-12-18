"use client";

import { ArrowUpRight, Mail, RotateCcw } from "lucide-react";

interface PortfolioFooterProps {
  onReplayLanyard?: () => void;
}

export function PortfolioFooter({ onReplayLanyard }: PortfolioFooterProps) {
  return (
    <footer className="relative w-full border-t border-[#0A1931]/12 bg-[#FAF9F6] px-6 py-14 text-[#0A1931] sm:px-12">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
        <div>
          <p
            style={{
              fontFamily: '"Clash Display", ui-sans-serif, system-ui, sans-serif',
            }}
            className="text-2xl font-bold tracking-tight uppercase"
          >
            Rehan Ansari
          </p>
          <p className="mt-1 font-mono text-xs tracking-wider text-[#0A1931]/65 uppercase">
            Computer Engineering · Mumbai
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="mailto:rehxnnn0@gmail.com"
            className="inline-flex items-center gap-2 rounded-full bg-[#0A1931] px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase transition-transform hover:scale-[1.02]"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>rehxnnn0@gmail.com</span>
          </a>

          <a
            href="https://github.com/rehan-1002"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#0A1931]/20 px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-[#0A1931] uppercase transition-colors hover:bg-[#0A1931]/8"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          {onReplayLanyard && (
            <button
              type="button"
              onClick={onReplayLanyard}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#0A1931]/20 px-4 py-2.5 font-mono text-xs font-semibold tracking-wider text-[#0A1931]/75 uppercase transition-colors hover:bg-[#0A1931]/8 hover:text-[#0A1931]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>3D Badge</span>
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
