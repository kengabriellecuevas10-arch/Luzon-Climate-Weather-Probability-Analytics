import React from 'react';
import { RotateCcw } from 'lucide-react';

interface HeaderProps {
  stationRef: string;
  onReset: () => void;
}

export const Header: React.FC<HeaderProps> = ({ stationRef, onReset }) => {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#070d19]/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand title */}
        <a
          href="#province-selector-section"
          className="text-base sm:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded"
        >
          Luzon Climate Analytics
        </a>

        {/* Zone 2: Clean text navigation links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-400">
          <a
            href="#province-selector-section"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Province Outlook
          </a>
          <a
            href="#probability-calculators"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Event Calculators
          </a>
          <a
            href="#conditional-calculator"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Conditional Risk
          </a>
          <a
            href="#comparison-tier-list"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Comparison &amp; Tiers
          </a>
          <a
            href="#climatological-normals"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Monthly Normals
          </a>
        </nav>

        {/* Zone 3: Synoptic station reference & primary reset action */}
        <div className="flex items-center gap-4 shrink-0">
          <span className="hidden sm:inline text-xs text-slate-400 whitespace-nowrap truncate max-w-[240px]">
            Ref: <strong className="text-slate-200 font-semibold">{stationRef}</strong>
          </span>
          <button
            type="button"
            onClick={onReset}
            className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-100 border border-slate-700 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <RotateCcw className="w-3.5 h-3.5 text-sky-400" />
            <span>Reset Default</span>
          </button>
        </div>
      </div>
    </header>
  );
};
