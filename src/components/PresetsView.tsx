import React from 'react';
import { PRESET_BLUEPRINTS } from '../data/presetBlueprints';
import { BlueprintData } from '../types';
import { Sparkles, FolderGit2, ArrowRight, Server, Database, ShieldCheck } from 'lucide-react';

interface PresetsViewProps {
  onSelectPreset: (preset: BlueprintData) => void;
}

export const PresetsView: React.FC<PresetsViewProps> = ({ onSelectPreset }) => {
  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6">
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
        <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest text-[#3B82F6] bg-[#3B82F622] border border-[#3B82F644]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Curated Architecture Blueprint Presets</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-serif italic text-white tracking-wide">
          Production-Grade Architecture Templates
        </h1>
        <p className="text-xs sm:text-sm text-[#88888C] font-light">
          Inspect ready-to-build 22-section architecture blueprints for popular computer science domains before generating your custom project.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PRESET_BLUEPRINTS.map((preset) => (
          <div
            key={preset.id}
            className="bg-[#0F0F11] border border-[#2A2A2D] hover:border-[#3B82F6] rounded-lg p-6 space-y-4 shadow-xl transition-all group flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded text-[10px] font-bold font-mono uppercase bg-[#3B82F622] text-[#3B82F6] border border-[#3B82F644]">
                  PRESET
                </span>
                <span className="text-[10px] uppercase text-[#88888C] font-mono tracking-widest">22 Complete Sections</span>
              </div>

              <h2 className="text-xl font-serif italic text-white group-hover:text-[#3B82F6] transition-colors">
                {preset.title}
              </h2>
              <p className="text-xs text-[#3B82F6] font-semibold italic">"{preset.tagline}"</p>
              <p className="text-xs text-[#E2E2E2] font-light leading-relaxed">{preset.oneLineDescription}</p>

              {/* Key Features Pill */}
              <div className="pt-2 space-y-1.5">
                <span className="text-[10px] font-bold text-[#88888C] uppercase tracking-widest block">
                  P0 Must-Have Features:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {(preset.coreFeatures?.mustHave || []).map((f, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] px-2 py-0.5 rounded bg-[#111113] text-[#E2E2E2] border border-[#2A2A2D]"
                    >
                      ✓ {f.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tech Stack Bar */}
              <div className="pt-2">
                <span className="text-[10px] font-bold text-[#88888C] uppercase tracking-widest block mb-1">
                  Stack Rationale:
                </span>
                <div className="grid grid-cols-2 gap-2 text-[11px] text-[#E2E2E2]">
                  {(preset.techStack || []).slice(0, 4).map((t, idx) => (
                    <div key={idx} className="bg-[#111113] p-2 rounded border border-[#2A2A2D]">
                      <strong className="text-[#88888C] block text-[10px] uppercase tracking-wider">{t.category}:</strong>
                      <span className="font-mono text-white text-[10px]">{t.selected}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#2A2A2D] flex items-center justify-between">
              <span className="text-xs text-[#3B82F6] font-medium flex items-center space-x-1">
                <ShieldCheck className="w-4 h-4" />
                <span>Verified Viva QA Included</span>
              </span>

              <button
                onClick={() => onSelectPreset(preset)}
                className="px-4 py-2 rounded bg-white hover:bg-gray-200 text-black text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 shadow-md transition-all"
              >
                <span>Inspect Blueprint</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
