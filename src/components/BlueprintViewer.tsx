import React, { useState } from 'react';
import { BlueprintData, APIEndpoint } from '../types';
import {
  Copy,
  Download,
  Sparkles,
  Layers,
  Database,
  FolderTree,
  Code,
  Layout,
  Palette,
  Bot,
  Calendar,
  CheckCircle,
  Server,
  FileCode2,
  HelpCircle,
  Share2,
  Check,
  Search,
  ExternalLink,
  ChevronDown,
  ChevronRight,
  BookOpen,
  Terminal,
  Shield,
  Clock,
  Briefcase
} from 'lucide-react';

interface BlueprintViewerProps {
  blueprint: BlueprintData;
  onRefineSection: (sectionName: string, sectionData: any) => void;
  onSaveBlueprint: (blueprint: BlueprintData) => void;
  isSaved: boolean;
}

const SECTION_LIST = [
  { id: 'sec-1', number: 1, title: 'Project Title & Tagline' },
  { id: 'sec-2', number: 2, title: 'Problem Statement' },
  { id: 'sec-3', number: 3, title: 'Proposed Solution' },
  { id: 'sec-4', number: 4, title: 'Target Users' },
  { id: 'sec-5', number: 5, title: 'Core Features (Must/Should/Nice)' },
  { id: 'sec-6', number: 6, title: 'Technology Stack' },
  { id: 'sec-7', number: 7, title: 'System Architecture' },
  { id: 'sec-8', number: 8, title: 'Database Design & Tables' },
  { id: 'sec-9', number: 9, title: 'ER Diagram' },
  { id: 'sec-10', number: 10, title: 'Folder Structure' },
  { id: 'sec-11', number: 11, title: 'REST API Design' },
  { id: 'sec-12', number: 12, title: 'UI Pages & Wireframes' },
  { id: 'sec-13', number: 13, title: 'UI/UX Design System' },
  { id: 'sec-14', number: 14, title: 'AI Features Architecture' },
  { id: 'sec-15', number: 15, title: 'Development Roadmap' },
  { id: 'sec-16', number: 16, title: 'Timeline (Week-wise)' },
  { id: 'sec-17', number: 17, title: 'Testing Strategy' },
  { id: 'sec-18', number: 18, title: 'Deployment Guide' },
  { id: 'sec-19', number: 19, title: 'Future Enhancements (15+)' },
  { id: 'sec-20', number: 20, title: 'Resume Description Snippet' },
  { id: 'sec-21', number: 21, title: 'Interview & Viva Preparation' },
  { id: 'sec-22', number: 22, title: 'GitHub README.md' },
];

export const BlueprintViewer: React.FC<BlueprintViewerProps> = ({
  blueprint,
  onRefineSection,
  onSaveBlueprint,
  isSaved,
}) => {
  const [copiedFull, setCopiedFull] = useState(false);
  const [copiedResume, setCopiedResume] = useState(false);
  const [copiedReadme, setCopiedReadme] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState('sec-1');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({
    client: true,
    server: true,
  });

  // Method filter for REST API Table
  const [apiMethodFilter, setApiMethodFilter] = useState<string>('ALL');

  const scrollToSection = (id: string) => {
    setActiveSectionId(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyFullMarkdown = () => {
    navigator.clipboard.writeText(blueprint.fullMarkdown || '');
    setCopiedFull(true);
    setTimeout(() => setCopiedFull(false), 2000);
  };

  const handleCopyResume = () => {
    navigator.clipboard.writeText(blueprint.resumeDescription || '');
    setCopiedResume(true);
    setTimeout(() => setCopiedResume(false), 2000);
  };

  const handleCopyReadme = () => {
    navigator.clipboard.writeText(blueprint.githubReadmeMarkdown || '');
    setCopiedReadme(true);
    setTimeout(() => setCopiedReadme(false), 2000);
  };

  const handleDownloadMarkdown = () => {
    const blob = new Blob([blueprint.fullMarkdown || ''], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${blueprint.title.toLowerCase().replace(/\s+/g, '_')}_blueprint.md`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredEndpoints = (blueprint.apiDesign || []).filter((ep) => {
    if (apiMethodFilter !== 'ALL' && ep.method !== apiMethodFilter) return false;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      {/* Top Banner Actions */}
      <div className="bg-[#0F0F11] border border-[#2A2A2D] rounded-lg p-6 mb-8 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#2A2A2D] pb-5">
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 rounded text-[10px] uppercase font-mono font-bold bg-[#3B82F622] text-[#3B82F6] border border-[#3B82F644]">
                Blueprint ID: {blueprint.id.substring(0, 12)}
              </span>
              <span className="text-xs text-[#88888C]">
                Generated {new Date(blueprint.createdAt).toLocaleDateString()}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif italic text-white mt-2 tracking-wide">
              {blueprint.title}
            </h1>
            <p className="text-xs text-[#88888C] font-light italic mt-1">"{blueprint.tagline}"</p>
          </div>

          {/* Export & Save Action Toolbar */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => onSaveBlueprint(blueprint)}
              className={`px-3 py-1.5 rounded text-xs font-semibold flex items-center space-x-1.5 transition-all border ${
                isSaved
                  ? 'bg-[#3B82F622] text-[#3B82F6] border-[#3B82F6]'
                  : 'bg-[#1A1A1D] text-[#E2E2E2] border-[#2A2A2D] hover:bg-[#2A2A2D]'
              }`}
            >
              <CheckCircle className="w-3.5 h-3.5" />
              <span>{isSaved ? 'Saved in Library' : 'Save Blueprint'}</span>
            </button>

            <button
              onClick={handleCopyFullMarkdown}
              className="px-3.5 py-1.5 rounded bg-white hover:bg-gray-200 text-black text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 transition-all shadow-md"
            >
              {copiedFull ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedFull ? 'Copied Markdown' : 'Copy Full Markdown'}</span>
            </button>

            <button
              onClick={handleDownloadMarkdown}
              className="px-3 py-1.5 rounded bg-[#1A1A1D] hover:bg-[#2A2A2D] text-[#E2E2E2] text-xs font-semibold flex items-center space-x-1.5 transition-all border border-[#2A2A2D]"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download .md</span>
            </button>
          </div>
        </div>

        {/* Executive Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
          <div className="bg-[#111113] p-3.5 rounded border border-[#2A2A2D]">
            <span className="text-[10px] font-bold text-[#88888C] uppercase tracking-widest block mb-1">
              Architecture One-Liner
            </span>
            <p className="text-xs text-[#E2E2E2] line-clamp-3">{blueprint.oneLineDescription}</p>
          </div>

          <div className="bg-[#111113] p-3.5 rounded border border-[#2A2A2D]">
            <span className="text-[10px] font-bold text-[#88888C] uppercase tracking-widest block mb-1">
              Core Tech Stack
            </span>
            <div className="flex flex-wrap gap-1">
              {(blueprint.techStack || []).slice(0, 4).map((t, idx) => (
                <span
                  key={idx}
                  className="text-[10px] px-2 py-0.5 rounded bg-[#1A1A1D] text-[#E2E2E2] font-mono border border-[#2A2A2D]"
                >
                  {t.selected.split('+')[0]}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-[#111113] p-3.5 rounded border border-[#2A2A2D] flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold text-[#88888C] uppercase tracking-widest block mb-0.5">
                Target User Groups
              </span>
              <p className="text-xs text-[#E2E2E2]">
                {(blueprint.targetUsers || []).length} Primary Personas mapped
              </p>
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold text-[#3B82F6] bg-[#3B82F622] border border-[#3B82F644]">
              Ready to Build
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid: TOC Sidebar + 22 Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sticky Table of Contents Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-20 bg-[#0F0F11] border border-[#2A2A2D] rounded-lg p-4 shadow-lg space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-[#2A2A2D]">
              <span className="text-[10px] font-bold text-[#3B82F6] uppercase tracking-widest flex items-center space-x-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                <span>22 Architecture Sections</span>
              </span>
            </div>

            {/* Quick Filter Search */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#88888C] absolute left-2.5 top-2.5" />
              <input
                type="text"
                placeholder="Jump to section..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#1A1A1D] border border-[#2A2A2D] rounded pl-8 pr-3 py-1.5 text-xs text-[#E2E2E2] placeholder-[#88888C] focus:outline-none focus:border-[#3B82F6]"
              />
            </div>

            {/* Section Link List */}
            <div className="max-h-[calc(100vh-220px)] overflow-y-auto space-y-1 pr-1 custom-scrollbar">
              {SECTION_LIST.filter((sec) =>
                sec.title.toLowerCase().includes(searchQuery.toLowerCase())
              ).map((sec) => {
                const isActive = activeSectionId === sec.id;
                return (
                  <button
                    key={sec.id}
                    onClick={() => scrollToSection(sec.id)}
                    className={`w-full text-left px-2.5 py-1.5 rounded text-xs font-medium transition-all flex items-center justify-between ${
                      isActive
                        ? 'bg-white text-black font-bold'
                        : 'text-[#88888C] hover:bg-[#1A1A1D] hover:text-white'
                    }`}
                  >
                    <span className="truncate">
                      <span className="opacity-60 mr-1.5 font-mono">{sec.number}.</span>
                      {sec.title}
                    </span>
                    {isActive && <ChevronRight className="w-3.5 h-3.5 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 22 Sections Content Body */}
        <div className="lg:col-span-3 space-y-8">
          {/* Section 1: Title & Overview */}
          <section id="sec-1" className="bg-[#0F0F11] border border-[#2A2A2D] rounded-lg p-6 space-y-4 shadow-lg">
            <div className="flex items-center justify-between border-b border-[#2A2A2D] pb-3">
              <div className="flex items-center space-x-2">
                <span className="w-6 h-6 rounded bg-[#3B82F622] text-[#3B82F6] border border-[#3B82F644] font-mono font-bold text-xs flex items-center justify-center">
                  1
                </span>
                <h2 className="text-lg font-serif italic text-white">Project Title & Architecture Overview</h2>
              </div>
              <button
                onClick={() => onRefineSection('Project Title & Tagline', blueprint.title)}
                className="text-xs px-2.5 py-1 rounded bg-[#1A1A1D] hover:bg-[#2A2A2D] text-[#3B82F6] border border-[#2A2A2D] font-medium flex items-center space-x-1"
              >
                <Sparkles className="w-3 h-3" />
                <span>Refine with AI</span>
              </button>
            </div>

            <div className="bg-[#111113] border border-[#2A2A2D] border-l-4 border-l-[#3B82F6] p-5 rounded space-y-2">
              <h3 className="text-2xl font-serif italic text-white tracking-wide">{blueprint.title}</h3>
              <p className="text-xs font-semibold text-[#3B82F6]">{blueprint.tagline}</p>
              <p className="text-xs text-[#E2E2E2] leading-relaxed pt-1 font-light">{blueprint.oneLineDescription}</p>
            </div>
          </section>

          {/* Section 2: Problem Statement */}
          <section id="sec-2" className="bg-[#0F0F11] border border-[#2A2A2D] rounded-lg p-6 space-y-4 shadow-lg">
            <div className="flex items-center justify-between border-b border-[#2A2A2D] pb-3">
              <div className="flex items-center space-x-2">
                <span className="w-6 h-6 rounded bg-[#3B82F622] text-[#3B82F6] border border-[#3B82F644] font-mono font-bold text-xs flex items-center justify-center">
                  2
                </span>
                <h2 className="text-lg font-serif italic text-white">Problem Statement</h2>
              </div>
              <button
                onClick={() => onRefineSection('Problem Statement', blueprint.problemStatement)}
                className="text-xs px-2.5 py-1 rounded bg-[#1A1A1D] hover:bg-[#2A2A2D] text-[#3B82F6] border border-[#2A2A2D] font-medium flex items-center space-x-1"
              >
                <Sparkles className="w-3 h-3" />
                <span>Refine with AI</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#111113] p-4 rounded border border-[#2A2A2D] space-y-1">
                <span className="text-[10px] font-bold text-[#3B82F6] uppercase tracking-widest block">
                  What Problem Exists?
                </span>
                <p className="text-xs text-[#E2E2E2] leading-relaxed font-light">
                  {blueprint.problemStatement?.whatProblemExists}
                </p>
              </div>

              <div className="bg-[#111113] p-4 rounded border border-[#2A2A2D] space-y-1">
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block">
                  Why Does It Matter?
                </span>
                <p className="text-xs text-[#E2E2E2] leading-relaxed font-light">
                  {blueprint.problemStatement?.whyItMatters}
                </p>
              </div>

              <div className="bg-[#111113] p-4 rounded border border-[#2A2A2D] space-y-1">
                <span className="text-[10px] font-bold text-[#3B82F6] uppercase tracking-widest block">
                  Who Experiences It?
                </span>
                <p className="text-xs text-[#E2E2E2] leading-relaxed font-light">
                  {blueprint.problemStatement?.whoExperiencesIt}
                </p>
              </div>

              <div className="bg-[#111113] p-4 rounded border border-[#2A2A2D] space-y-1">
                <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest block">
                  Why Current Solutions Fail?
                </span>
                <p className="text-xs text-[#E2E2E2] leading-relaxed font-light">
                  {blueprint.problemStatement?.whyCurrentSolutionsFail}
                </p>
              </div>
            </div>
          </section>

          {/* Section 3: Proposed Solution */}
          <section id="sec-3" className="bg-[#0F0F11] border border-[#2A2A2D] rounded-lg p-6 space-y-4 shadow-lg">
            <div className="flex items-center justify-between border-b border-[#2A2A2D] pb-3">
              <div className="flex items-center space-x-2">
                <span className="w-6 h-6 rounded bg-[#3B82F622] text-[#3B82F6] border border-[#3B82F644] font-mono font-bold text-xs flex items-center justify-center">
                  3
                </span>
                <h2 className="text-lg font-serif italic text-white">Proposed Architectural Solution</h2>
              </div>
              <button
                onClick={() => onRefineSection('Proposed Solution', blueprint.proposedSolution)}
                className="text-xs px-2.5 py-1 rounded bg-[#1A1A1D] hover:bg-[#2A2A2D] text-[#3B82F6] border border-[#2A2A2D] font-medium flex items-center space-x-1"
              >
                <Sparkles className="w-3 h-3" />
                <span>Refine with AI</span>
              </button>
            </div>

            <div className="space-y-3">
              <div className="bg-[#111113] p-4 rounded border border-[#2A2A2D] space-y-1">
                <span className="text-[10px] font-bold text-[#3B82F6] uppercase tracking-widest block">
                  Main System Workflow
                </span>
                <p className="text-xs text-[#E2E2E2] leading-relaxed font-light">{blueprint.proposedSolution?.workflow}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#111113] p-4 rounded border border-[#2A2A2D] space-y-1">
                  <span className="text-[10px] font-bold text-[#3B82F6] uppercase tracking-widest block">
                    Expected Outcome
                  </span>
                  <p className="text-xs text-[#E2E2E2] leading-relaxed font-light">
                    {blueprint.proposedSolution?.expectedOutcome}
                  </p>
                </div>

                <div className="bg-[#111113] p-4 rounded border border-[#2A2A2D] space-y-1">
                  <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block">
                    Direct Value Provided
                  </span>
                  <p className="text-xs text-[#E2E2E2] leading-relaxed font-light">
                    {blueprint.proposedSolution?.valueProvided}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 4: Target Users */}
          <section id="sec-4" className="bg-[#0F0F11] border border-[#2A2A2D] rounded-lg p-6 space-y-4 shadow-lg">
            <div className="flex items-center justify-between border-b border-[#2A2A2D] pb-3">
              <div className="flex items-center space-x-2">
                <span className="w-6 h-6 rounded bg-[#3B82F622] text-[#3B82F6] border border-[#3B82F644] font-mono font-bold text-xs flex items-center justify-center">
                  4
                </span>
                <h2 className="text-lg font-serif italic text-white">Target User Personas</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(blueprint.targetUsers || []).map((user, idx) => (
                <div key={idx} className="bg-[#111113] p-3.5 rounded border border-[#2A2A2D] flex items-start space-x-3">
                  <span className="w-5 h-5 rounded bg-[#3B82F622] text-[#3B82F6] font-mono font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-xs text-[#E2E2E2] font-medium">{user}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 5: Core Features */}
          <section id="sec-5" className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <span className="w-7 h-7 rounded-lg bg-yellow-600/20 text-yellow-400 font-bold text-xs flex items-center justify-center">
                  5
                </span>
                <h2 className="text-lg font-bold text-white">Core Features Hierarchy</h2>
              </div>
            </div>

            {/* Must Have */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-red-400 uppercase tracking-wider flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-red-400" />
                <span>Must Have Features (P0)</span>
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {(blueprint.coreFeatures?.mustHave || []).map((f, idx) => (
                  <div key={idx} className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 space-y-1.5">
                    <h4 className="text-xs font-bold text-white flex items-center space-x-1.5">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{f.name}</span>
                    </h4>
                    <p className="text-[11px] text-slate-300">
                      <strong className="text-slate-400">Purpose:</strong> {f.purpose}
                    </p>
                    <p className="text-[11px] text-slate-300">
                      <strong className="text-slate-400">Workflow:</strong> {f.workflow}
                    </p>
                    <p className="text-[11px] text-emerald-400 font-medium">
                      <strong>Benefits:</strong> {f.benefits}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Should Have */}
            <div className="space-y-2 pt-2">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span>Should Have Features (P1)</span>
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {(blueprint.coreFeatures?.shouldHave || []).map((f, idx) => (
                  <div key={idx} className="bg-slate-950 p-3.5 rounded-xl border border-slate-800/80 space-y-1">
                    <h4 className="text-xs font-bold text-slate-200">{f.name}</h4>
                    <p className="text-[11px] text-slate-400">{f.purpose}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Nice to Have & Future Scope */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 space-y-2">
                <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">
                  Nice To Have (P2)
                </span>
                {(blueprint.coreFeatures?.niceToHave || []).map((f, idx) => (
                  <div key={idx} className="text-xs text-slate-300 border-l-2 border-blue-500 pl-2 py-0.5">
                    <strong>{f.name}:</strong> {f.purpose}
                  </div>
                ))}
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 space-y-2">
                <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">
                  Future Scope Vision
                </span>
                {(blueprint.coreFeatures?.futureScope || []).map((f, idx) => (
                  <div key={idx} className="text-xs text-slate-300 border-l-2 border-purple-500 pl-2 py-0.5">
                    <strong>{f.name}:</strong> {f.purpose}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section 6: Technology Stack */}
          <section id="sec-6" className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <span className="w-7 h-7 rounded-lg bg-blue-600/20 text-blue-400 font-bold text-xs flex items-center justify-center">
                  6
                </span>
                <h2 className="text-lg font-bold text-white">Technology Stack & Architecture Rationale</h2>
              </div>
              <button
                onClick={() => onRefineSection('Technology Stack', blueprint.techStack)}
                className="text-xs px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-blue-400 font-medium flex items-center space-x-1"
              >
                <Sparkles className="w-3 h-3" />
                <span>Refine Stack</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {(blueprint.techStack || []).map((tech, idx) => (
                <div key={idx} className="bg-slate-950 p-3.5 rounded-xl border border-slate-800/80 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">
                      {tech.category}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-500/20 font-mono">
                      Selected
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-white">{tech.selected}</h4>
                  <p className="text-[11px] text-slate-400 italic">"Why: {tech.why}"</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 7: System Architecture */}
          <section id="sec-7" className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <span className="w-7 h-7 rounded-lg bg-indigo-600/20 text-indigo-400 font-bold text-xs flex items-center justify-center">
                  7
                </span>
                <h2 className="text-lg font-bold text-white">System Architecture & Request Flow</h2>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed bg-slate-950 p-4 rounded-xl border border-slate-800">
              {blueprint.systemArchitecture?.overview}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
              {(blueprint.systemArchitecture?.components || []).map((comp, idx) => (
                <div key={idx} className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 space-y-2">
                  <div className="flex items-center space-x-2">
                    <Server className="w-4 h-4 text-indigo-400" />
                    <h4 className="text-xs font-bold text-white">{comp.name}</h4>
                  </div>
                  <p className="text-[11px] text-slate-300">{comp.description}</p>
                  <p className="text-[10px] text-indigo-300 bg-indigo-500/10 p-2 rounded border border-indigo-500/20 font-mono">
                    ↔ {comp.interaction}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 8 & 9: Database Design & ER Diagram */}
          <section id="sec-8" className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <span className="w-7 h-7 rounded-lg bg-emerald-600/20 text-emerald-400 font-bold text-xs flex items-center justify-center">
                  8 & 9
                </span>
                <h2 className="text-lg font-bold text-white">Database Design & ER Diagram</h2>
              </div>
              <button
                onClick={() => onRefineSection('Database Design', blueprint.databaseDesign)}
                className="text-xs px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-blue-400 font-medium flex items-center space-x-1"
              >
                <Sparkles className="w-3 h-3" />
                <span>Refine DB Schema</span>
              </button>
            </div>

            <p className="text-xs text-slate-300 bg-slate-950 p-3.5 rounded-xl border border-slate-800">
              {blueprint.databaseDesign?.overview}
            </p>

            {/* Tables / Collections Inspector */}
            <div className="space-y-4">
              {(blueprint.databaseDesign?.tables || []).map((tbl, idx) => (
                <div key={idx} className="bg-slate-950 rounded-xl border border-slate-800 overflow-hidden">
                  <div className="bg-slate-800/60 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Database className="w-4 h-4 text-emerald-400" />
                      <span className="text-xs font-bold text-white font-mono">Table: {tbl.name}</span>
                    </div>
                    <span className="text-[10px] text-slate-400 italic">{tbl.purpose}</span>
                  </div>

                  <div className="p-4 space-y-3">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="border-b border-slate-800 text-slate-400 font-mono">
                            <th className="pb-2">Attribute</th>
                            <th className="pb-2">Data Type</th>
                            <th className="pb-2">Constraints</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/60">
                          {(tbl.attributes || []).map((attr, aIdx) => (
                            <tr key={aIdx} className="text-slate-300">
                              <td className="py-2 font-mono text-emerald-300 font-medium">{attr.name}</td>
                              <td className="py-2 font-mono text-slate-400">{attr.type}</td>
                              <td className="py-2 text-slate-400">{attr.constraints}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="flex flex-wrap gap-4 text-[11px] text-slate-400 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800/60">
                      <div>
                        <strong className="text-slate-200">Primary Key:</strong>{' '}
                        <span className="font-mono text-emerald-400">{tbl.primaryKey}</span>
                      </div>
                      <div>
                        <strong className="text-slate-200">Foreign Keys:</strong>{' '}
                        <span className="font-mono">{tbl.foreignKeys}</span>
                      </div>
                      <div>
                        <strong className="text-slate-200">Indexes:</strong>{' '}
                        <span className="font-mono text-blue-400">{tbl.indexes}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* ER Diagram View */}
            <div id="sec-9" className="pt-2">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2">
                # Section 9: Text ER Diagram Mapping
              </span>
              <pre className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs font-mono text-emerald-300 overflow-x-auto">
                {blueprint.erDiagramText}
              </pre>
            </div>
          </section>

          {/* Section 10: Folder Structure */}
          <section id="sec-10" className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <span className="w-7 h-7 rounded-lg bg-blue-600/20 text-blue-400 font-bold text-xs flex items-center justify-center">
                  10
                </span>
                <h2 className="text-lg font-bold text-white">Project Folder Structure (Client & Server)</h2>
              </div>
            </div>

            <pre className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs font-mono text-slate-200 overflow-x-auto leading-relaxed">
              {blueprint.folderStructureText}
            </pre>
          </section>

          {/* Section 11: REST API Design */}
          <section id="sec-11" className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <span className="w-7 h-7 rounded-lg bg-indigo-600/20 text-indigo-400 font-bold text-xs flex items-center justify-center">
                  11
                </span>
                <h2 className="text-lg font-bold text-white">REST API Design & Endpoints</h2>
              </div>

              {/* Method Filter */}
              <div className="flex space-x-1 bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs">
                {['ALL', 'GET', 'POST', 'PUT', 'DELETE'].map((method) => (
                  <button
                    key={method}
                    onClick={() => setApiMethodFilter(method)}
                    className={`px-2 py-1 rounded font-mono font-bold transition-colors ${
                      apiMethodFilter === method
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 font-mono">
                    <th className="pb-2.5">Method</th>
                    <th className="pb-2.5">Endpoint</th>
                    <th className="pb-2.5">Purpose</th>
                    <th className="pb-2.5">Request Body</th>
                    <th className="pb-2.5">Auth</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {filteredEndpoints.map((ep, idx) => {
                    const badgeColor =
                      ep.method === 'GET'
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                        : ep.method === 'POST'
                        ? 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                        : ep.method === 'PUT' || ep.method === 'PATCH'
                        ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                        : 'bg-red-500/10 text-red-400 border-red-500/20';

                    return (
                      <tr key={idx} className="text-slate-300">
                        <td className="py-2.5">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono border ${badgeColor}`}>
                            {ep.method}
                          </span>
                        </td>
                        <td className="py-2.5 font-mono text-white font-medium">{ep.endpoint}</td>
                        <td className="py-2.5 text-slate-300">{ep.purpose}</td>
                        <td className="py-2.5 font-mono text-slate-400 text-[11px] max-w-xs truncate">
                          {ep.requestBody}
                        </td>
                        <td className="py-2.5">
                          {ep.authRequired ? (
                            <span className="text-[10px] text-amber-400 font-semibold bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">
                              JWT
                            </span>
                          ) : (
                            <span className="text-[10px] text-slate-500">Public</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 12: UI Pages */}
          <section id="sec-12" className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <span className="w-7 h-7 rounded-lg bg-emerald-600/20 text-emerald-400 font-bold text-xs flex items-center justify-center">
                  12
                </span>
                <h2 className="text-lg font-bold text-white">UI Pages & Wireframe Layout Specs</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(blueprint.uiPages || []).map((page, idx) => (
                <div key={idx} className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                  <h4 className="text-xs font-bold text-white flex items-center space-x-2">
                    <Layout className="w-4 h-4 text-emerald-400" />
                    <span>{page.name}</span>
                  </h4>
                  <p className="text-[11px] text-slate-300">{page.purpose}</p>

                  <div className="text-[11px] text-slate-400 space-y-1 pt-1 border-t border-slate-800/80">
                    <div>
                      <strong className="text-slate-300">Components:</strong> {(page.components || []).join(', ')}
                    </div>
                    <div>
                      <strong className="text-slate-300">Buttons & CTA:</strong> {(page.buttons || []).join(', ')}
                    </div>
                    <div>
                      <strong className="text-slate-300">Inputs:</strong> {(page.inputs || []).join(', ')}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 13: UI/UX Suggestions */}
          <section id="sec-13" className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <span className="w-7 h-7 rounded-lg bg-purple-600/20 text-purple-400 font-bold text-xs flex items-center justify-center">
                  13
                </span>
                <h2 className="text-lg font-bold text-white">UI/UX Design System & Theme Specs</h2>
              </div>
            </div>

            {/* Color Palette Swatches */}
            <div>
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2">
                Recommended Color Palette
              </span>
              <div className="flex flex-wrap gap-2">
                {(blueprint.uiUxSuggestions?.colorPalette || []).map((color, idx) => {
                  const hexCode = color.split(' ')[0];
                  return (
                    <div key={idx} className="flex items-center space-x-2 bg-slate-950 p-2 rounded-xl border border-slate-800">
                      <div className="w-6 h-6 rounded-lg border border-slate-700 shadow-inner" style={{ backgroundColor: hexCode }} />
                      <span className="text-xs text-slate-200 font-mono">{color}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300">
              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
                <strong className="text-white block font-semibold">Typography Scale:</strong>
                <p className="text-slate-400">{blueprint.uiUxSuggestions?.typography}</p>
              </div>

              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
                <strong className="text-white block font-semibold">Micro-Animations:</strong>
                <p className="text-slate-400">{blueprint.uiUxSuggestions?.animations}</p>
              </div>

              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
                <strong className="text-white block font-semibold">Responsive Breakpoints:</strong>
                <p className="text-slate-400">{blueprint.uiUxSuggestions?.responsiveLayout}</p>
              </div>

              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
                <strong className="text-white block font-semibold">Accessibility (WCAG AA):</strong>
                <p className="text-slate-400">{blueprint.uiUxSuggestions?.accessibility}</p>
              </div>
            </div>
          </section>

          {/* Section 14: AI Features */}
          {blueprint.aiFeatures && (
            <section id="sec-14" className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-lg">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center space-x-2">
                  <span className="w-7 h-7 rounded-lg bg-blue-600/20 text-blue-400 font-bold text-xs flex items-center justify-center">
                    14
                  </span>
                  <h2 className="text-lg font-bold text-white">AI Engine & Prompt Engineering Architecture</h2>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-[10px] font-bold text-blue-400 uppercase">Prompt Strategy</span>
                  <p className="text-slate-200">{blueprint.aiFeatures.promptStrategy}</p>
                </div>

                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-[10px] font-bold text-indigo-400 uppercase">LLM Role</span>
                  <p className="text-slate-200">{blueprint.aiFeatures.llmRole}</p>
                </div>

                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-[10px] font-bold text-emerald-400 uppercase">Model Selection</span>
                  <p className="text-slate-200">{blueprint.aiFeatures.modelSelection}</p>
                </div>

                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
                  <span className="text-[10px] font-bold text-purple-400 uppercase">Safety & Validation</span>
                  <p className="text-slate-200">{blueprint.aiFeatures.safety}</p>
                </div>
              </div>
            </section>
          )}

          {/* Section 15 & 16: Roadmap & Timeline */}
          <section id="sec-15" className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <span className="w-7 h-7 rounded-lg bg-indigo-600/20 text-indigo-400 font-bold text-xs flex items-center justify-center">
                  15 & 16
                </span>
                <h2 className="text-lg font-bold text-white">Development Roadmap & Week-by-Week Timeline</h2>
              </div>
            </div>

            {/* Development Modules */}
            <div className="space-y-3">
              {(blueprint.developmentRoadmap || []).map((m, idx) => (
                <div key={idx} className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-white">{m.moduleName}</h4>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-mono">
                      Est: {m.estimatedTime}
                    </span>
                  </div>
                  <ul className="list-disc list-inside text-xs text-slate-300 space-y-0.5">
                    {(m.tasks || []).map((t, tIdx) => (
                      <li key={tIdx}>{t}</li>
                    ))}
                  </ul>
                  <p className="text-[11px] text-emerald-400">
                    <strong>Expected Output:</strong> {m.expectedOutput}
                  </p>
                </div>
              ))}
            </div>

            {/* Week-by-Week Table */}
            <div id="sec-16" className="pt-3">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2">
                Week-by-Week Deliverable Schedule
              </span>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 font-mono">
                      <th className="pb-2">Week</th>
                      <th className="pb-2">Focus Area</th>
                      <th className="pb-2">Key Tasks</th>
                      <th className="pb-2">Deliverable</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {(blueprint.timeline || []).map((t, idx) => (
                      <tr key={idx} className="text-slate-300">
                        <td className="py-2.5 font-bold font-mono text-blue-400">{t.week}</td>
                        <td className="py-2.5 text-white font-medium">{t.focus}</td>
                        <td className="py-2.5 text-slate-400">{(t.tasks || []).join(', ')}</td>
                        <td className="py-2.5 text-emerald-400 font-mono">{t.deliverable}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Section 17: Testing Strategy */}
          <section id="sec-17" className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <span className="w-7 h-7 rounded-lg bg-emerald-600/20 text-emerald-400 font-bold text-xs flex items-center justify-center">
                  17
                </span>
                <h2 className="text-lg font-bold text-white">Testing & Quality Assurance Strategy</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                <strong className="text-blue-400 block mb-1">Unit Testing:</strong>
                <p className="text-slate-300">{blueprint.testingStrategy?.unit}</p>
              </div>

              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                <strong className="text-indigo-400 block mb-1">Integration Testing:</strong>
                <p className="text-slate-300">{blueprint.testingStrategy?.integration}</p>
              </div>

              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                <strong className="text-emerald-400 block mb-1">API Testing:</strong>
                <p className="text-slate-300">{blueprint.testingStrategy?.api}</p>
              </div>

              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                <strong className="text-purple-400 block mb-1">Security & OWASP:</strong>
                <p className="text-slate-300">{blueprint.testingStrategy?.security}</p>
              </div>
            </div>
          </section>

          {/* Section 18: Deployment Guide */}
          <section id="sec-18" className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <span className="w-7 h-7 rounded-lg bg-blue-600/20 text-blue-400 font-bold text-xs flex items-center justify-center">
                  18
                </span>
                <h2 className="text-lg font-bold text-white">Production Deployment & Environment Variables</h2>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2">
                Environment Variables Configuration (.env)
              </span>
              <pre className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs font-mono text-emerald-300">
                {(blueprint.deploymentGuide?.envVars || []).join('\n')}
              </pre>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-300">
              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                <strong className="text-white block mb-1">Production Build Command:</strong>
                <code className="text-emerald-400 font-mono">{blueprint.deploymentGuide?.productionBuild}</code>
              </div>

              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                <strong className="text-white block mb-1">Hosting Platform:</strong>
                <p className="text-slate-300">{blueprint.deploymentGuide?.hosting}</p>
              </div>
            </div>
          </section>

          {/* Section 19: Future Enhancements */}
          <section id="sec-19" className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <span className="w-7 h-7 rounded-lg bg-indigo-600/20 text-indigo-400 font-bold text-xs flex items-center justify-center">
                  19
                </span>
                <h2 className="text-lg font-bold text-white">Future Architectural Enhancements (15+ Items)</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-slate-300">
              {(blueprint.futureEnhancements || []).map((enh, idx) => (
                <div key={idx} className="bg-slate-950 p-2.5 rounded-lg border border-slate-800/80 flex items-start space-x-2">
                  <span className="text-blue-400 font-bold shrink-0">•</span>
                  <span>{enh}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Section 20: Resume Description */}
          <section id="sec-20" className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <span className="w-7 h-7 rounded-lg bg-emerald-600/20 text-emerald-400 font-bold text-xs flex items-center justify-center">
                  20
                </span>
                <h2 className="text-lg font-bold text-white">Resume Description Snippet</h2>
              </div>
              <button
                onClick={handleCopyResume}
                className="text-xs px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold flex items-center space-x-1 transition-all"
              >
                {copiedResume ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedResume ? 'Copied!' : 'Copy for Resume'}</span>
              </button>
            </div>

            <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 text-xs text-slate-200 leading-relaxed font-sans">
              {blueprint.resumeDescription}
            </div>
          </section>

          {/* Section 21: Interview & Viva Prep */}
          <section id="sec-21" className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <span className="w-7 h-7 rounded-lg bg-purple-600/20 text-purple-400 font-bold text-xs flex items-center justify-center">
                  21
                </span>
                <h2 className="text-lg font-bold text-white">Interview Preparation & Viva Defense QA</h2>
              </div>
            </div>

            <div className="space-y-6">
              {/* HR Questions */}
              <div className="space-y-3">
                <span className="text-xs font-bold text-purple-400 uppercase tracking-wider block">
                  HR & Behavioral Questions ({blueprint.interviewPrep?.hrQuestions?.length || 0})
                </span>
                <div className="space-y-2">
                  {(blueprint.interviewPrep?.hrQuestions || []).map((qa, idx) => (
                    <div key={idx} className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-xs space-y-1">
                      <p className="font-bold text-white">Q: {qa.q}</p>
                      <p className="text-slate-300 italic">Answer: {qa.a}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Questions */}
              <div className="space-y-3">
                <span className="text-xs font-bold text-blue-400 uppercase tracking-wider block">
                  Technical Architecture Questions ({blueprint.interviewPrep?.technicalQuestions?.length || 0})
                </span>
                <div className="space-y-2">
                  {(blueprint.interviewPrep?.technicalQuestions || []).map((qa, idx) => (
                    <div key={idx} className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-xs space-y-1">
                      <p className="font-bold text-white">Q: {qa.q}</p>
                      <p className="text-slate-300 italic">Answer: {qa.a}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Viva Questions */}
              <div className="space-y-3">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">
                  College Viva Defense Questions ({blueprint.interviewPrep?.vivaQuestions?.length || 0})
                </span>
                <div className="space-y-2">
                  {(blueprint.interviewPrep?.vivaQuestions || []).map((qa, idx) => (
                    <div key={idx} className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-xs space-y-1">
                      <p className="font-bold text-white">Q: {qa.q}</p>
                      <p className="text-slate-300 italic">Answer: {qa.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Section 22: GitHub README */}
          <section id="sec-22" className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <span className="w-7 h-7 rounded-lg bg-blue-600/20 text-blue-400 font-bold text-xs flex items-center justify-center">
                  22
                </span>
                <h2 className="text-lg font-bold text-white">GitHub README.md Documentation</h2>
              </div>
              <button
                onClick={handleCopyReadme}
                className="text-xs px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold flex items-center space-x-1 transition-all"
              >
                {copiedReadme ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedReadme ? 'Copied README!' : 'Copy README.md'}</span>
              </button>
            </div>

            <pre className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs font-mono text-slate-200 overflow-x-auto leading-relaxed">
              {blueprint.githubReadmeMarkdown || blueprint.fullMarkdown}
            </pre>
          </section>
        </div>
      </div>
    </div>
  );
};
