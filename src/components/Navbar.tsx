import React from 'react';
import { Sparkles, FolderGit2, BookOpenCheck, BookmarkCheck, FileText, Bot } from 'lucide-react';

interface NavbarProps {
  activeTab: 'form' | 'viewer' | 'presets' | 'saved' | 'viva';
  setActiveTab: (tab: 'form' | 'viewer' | 'presets' | 'saved' | 'viva') => void;
  hasActiveBlueprint: boolean;
  savedCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  hasActiveBlueprint,
  savedCount,
}) => {
  return (
    <header className="sticky top-0 z-40 h-16 border-b border-[#2A2A2D] bg-[#111113] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex items-center justify-between h-full">
          {/* Brand Logo & Badges */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setActiveTab('form')}
              className="flex items-center space-x-3 text-left group focus:outline-none"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-[#3B82F6] to-[#1D4ED8] rounded-md flex items-center justify-center font-bold text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform shrink-0">
                I
              </div>
              <div className="flex items-baseline space-x-2">
                <span className="text-xl font-serif italic tracking-wide text-white">
                  Idea2Code
                </span>
                <span className="text-xs font-sans not-italic font-light text-[#88888C] uppercase tracking-widest hidden sm:inline-block">
                  Project Assistant
                </span>
              </div>
            </button>
            <span className="hidden lg:inline-flex items-center px-2 py-0.5 rounded text-[10px] uppercase font-bold text-[#3B82F6] bg-[#3B82F622] border border-[#3B82F633] tracking-widest">
              <Sparkles className="w-3 h-3 mr-1" />
              22 Architecture Sections
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="flex items-center space-x-1 sm:space-x-2 text-xs uppercase tracking-widest font-semibold">
            <button
              onClick={() => setActiveTab('form')}
              className={`px-3 py-1.5 rounded transition-all flex items-center space-x-1.5 ${
                activeTab === 'form'
                  ? 'bg-white text-black font-bold'
                  : 'text-[#88888C] hover:text-white hover:bg-[#1A1A1D]'
              }`}
            >
              <Bot className="w-3.5 h-3.5" />
              <span>Architect</span>
            </button>

            {hasActiveBlueprint && (
              <button
                onClick={() => setActiveTab('viewer')}
                className={`px-3 py-1.5 rounded transition-all flex items-center space-x-1.5 relative ${
                  activeTab === 'viewer'
                    ? 'bg-white text-black font-bold'
                    : 'text-[#88888C] hover:text-white hover:bg-[#1A1A1D]'
                }`}
              >
                <FileText className="w-3.5 h-3.5 text-[#3B82F6]" />
                <span>Blueprint</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] animate-pulse ml-0.5" />
              </button>
            )}

            <button
              onClick={() => setActiveTab('presets')}
              className={`px-3 py-1.5 rounded transition-all flex items-center space-x-1.5 ${
                activeTab === 'presets'
                  ? 'bg-white text-black font-bold'
                  : 'text-[#88888C] hover:text-white hover:bg-[#1A1A1D]'
              }`}
            >
              <FolderGit2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Presets</span>
              <span className="sm:hidden">Presets</span>
            </button>

            <button
              onClick={() => setActiveTab('viva')}
              className={`px-3 py-1.5 rounded transition-all flex items-center space-x-1.5 ${
                activeTab === 'viva'
                  ? 'bg-white text-black font-bold'
                  : 'text-[#88888C] hover:text-white hover:bg-[#1A1A1D]'
              }`}
            >
              <BookOpenCheck className="w-3.5 h-3.5 text-[#60A5FA]" />
              <span className="hidden sm:inline">Viva Trainer</span>
              <span className="sm:hidden">Viva</span>
            </button>

            <button
              onClick={() => setActiveTab('saved')}
              className={`px-3 py-1.5 rounded transition-all flex items-center space-x-1.5 ${
                activeTab === 'saved'
                  ? 'bg-white text-black font-bold'
                  : 'text-[#88888C] hover:text-white hover:bg-[#1A1A1D]'
              }`}
            >
              <BookmarkCheck className="w-3.5 h-3.5" />
              <span>Saved</span>
              {savedCount > 0 && (
                <span className="ml-1 px-1.5 py-0.2 rounded text-[10px] bg-[#2A2A2D] text-[#3B82F6] font-mono font-bold">
                  {savedCount}
                </span>
              )}
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};
