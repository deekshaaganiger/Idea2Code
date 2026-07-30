import React, { useState } from 'react';
import { BlueprintData } from '../types';
import { BookmarkCheck, Trash2, Eye, Download, Search, Sparkles, FolderGit2 } from 'lucide-react';

interface SavedBlueprintsProps {
  savedBlueprints: BlueprintData[];
  onSelectBlueprint: (blueprint: BlueprintData) => void;
  onDeleteBlueprint: (id: string) => void;
}

export const SavedBlueprints: React.FC<SavedBlueprintsProps> = ({
  savedBlueprints,
  onSelectBlueprint,
  onDeleteBlueprint,
}) => {
  const [search, setSearch] = useState('');

  const filtered = savedBlueprints.filter(
    (bp) =>
      bp.title.toLowerCase().includes(search.toLowerCase()) ||
      bp.oneLineDescription.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-serif italic text-white flex items-center space-x-2">
            <BookmarkCheck className="w-6 h-6 text-[#3B82F6]" />
            <span>Saved Architectural Blueprints</span>
          </h1>
          <p className="text-xs text-[#88888C] font-light mt-1">
            Access your saved project blueprints anytime. Export markdown or re-inspect 22 sections.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-[#88888C] absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search saved projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#1A1A1D] border border-[#2A2A2D] rounded pl-9 pr-3 py-1.5 text-xs text-[#E2E2E2] placeholder-[#88888C] focus:outline-none focus:border-[#3B82F6]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-[#0F0F11] border border-[#2A2A2D] rounded-lg p-12 text-center space-y-3">
          <FolderGit2 className="w-12 h-12 text-[#88888C] mx-auto" />
          <h3 className="text-base font-serif italic text-white">No Saved Blueprints Found</h3>
          <p className="text-xs text-[#88888C] font-light max-w-sm mx-auto">
            Generate a blueprint or select a preset and click "Save Blueprint" to store it in your local architect library.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((bp) => (
            <div
              key={bp.id}
              className="bg-[#0F0F11] border border-[#2A2A2D] hover:border-[#3B82F6] rounded-lg p-5 space-y-3 shadow-lg transition-all flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] px-2 py-0.5 rounded bg-[#3B82F622] text-[#3B82F6] font-mono border border-[#3B82F644]">
                    {new Date(bp.createdAt).toLocaleDateString()}
                  </span>
                  <button
                    onClick={() => onDeleteBlueprint(bp.id)}
                    className="text-[#88888C] hover:text-red-400 p-1 rounded transition-colors"
                    title="Delete saved blueprint"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <h3 className="text-lg font-serif italic text-white tracking-wide">{bp.title}</h3>
                <p className="text-xs text-[#3B82F6] font-semibold italic">"{bp.tagline}"</p>
                <p className="text-xs text-[#88888C] font-light line-clamp-2">{bp.oneLineDescription}</p>
              </div>

              <div className="pt-3 border-t border-[#2A2A2D] flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {(bp.techStack || []).slice(0, 3).map((t, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] px-2 py-0.5 rounded bg-[#111113] text-[#88888C] font-mono border border-[#2A2A2D]"
                    >
                      {t.category}: {t.selected.split('+')[0]}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => onSelectBlueprint(bp)}
                  className="px-3 py-1.5 rounded bg-white hover:bg-gray-200 text-black text-xs font-bold uppercase tracking-wider flex items-center space-x-1 transition-all"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Inspect</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
