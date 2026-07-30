import React, { useState } from 'react';
import { StudentProfileInput } from '../types';
import { Sparkles, Wand2, Layers, Server, Database, Code2, ShieldAlert, Cpu, CheckCircle2, ArrowRight } from 'lucide-react';

interface BlueprintFormProps {
  onSubmit: (profile: StudentProfileInput) => void;
  isLoading: boolean;
}

const DEPARTMENTS = [
  'Computer Science & Engineering',
  'Information Technology',
  'Artificial Intelligence & Data Science',
  'Electronics & Communication Engineering',
  'Electrical & Electronics Engineering',
  'Software Engineering',
  'Cybersecurity & Cloud Computing',
  'Biotechnology & Bio-Informatics'
];

const LANGUAGES = ['TypeScript', 'JavaScript', 'Python', 'Java', 'C++', 'Go', 'Rust', 'Kotlin', 'Dart', 'C#'];

const TECH_STACKS = [
  'MERN Stack (MongoDB, Express, React, Node)',
  'Next.js 15 + TypeScript + Tailwind CSS + Supabase',
  'Python FastAPI + React 19 + PostgreSQL',
  'Spring Boot 3 + React + MySQL',
  'Flutter + Firebase Firestore + Cloud Functions',
  'Go (Golang) + Vue.js + Redis + PostgreSQL',
  'Django + HTMX + Alpine.js',
  'Custom Architect Mix'
];

const CATEGORIES = [
  'Full-Stack Web App',
  'AI / ML Intelligent System',
  'Mobile Application (iOS/Android)',
  'EdTech & Learning Management',
  'FinTech & Payment Gateway',
  'Healthcare & Medical Records',
  'E-Commerce & Digital Marketplace',
  'IoT & Embedded Smart Automation',
  'Cybersecurity & Network Scanner',
  'Cloud DevOps & Container Tool'
];

const DATABASES = [
  'MongoDB (NoSQL Document)',
  'PostgreSQL (Relational SQL)',
  'MySQL (Relational SQL)',
  'Firebase Firestore (Cloud NoSQL)',
  'Supabase (Postgres + Auth)',
  'SQLite (Embedded Lightweight)',
  'Redis (In-Memory Cache)',
  'Neo4j (Graph Database)'
];

const DEPLOYMENTS = [
  'Cloud Run (Google Container Service)',
  'Vercel + Supabase Cloud',
  'Render / Railway App',
  'Docker + AWS EC2 / S3',
  'Netlify + Heroku',
  'DigitalOcean Droplet'
];

export const BlueprintForm: React.FC<BlueprintFormProps> = ({ onSubmit, isLoading }) => {
  const [semester, setSemester] = useState('7th Semester');
  const [department, setDepartment] = useState('Computer Science & Engineering');
  const [skillLevel, setSkillLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced' | 'Expert'>('Intermediate');
  const [languagesKnown, setLanguagesKnown] = useState<string[]>(['TypeScript', 'JavaScript', 'Python']);
  const [preferredTechStack, setPreferredTechStack] = useState('MERN Stack (MongoDB, Express, React, Node)');
  const [projectCategory, setProjectCategory] = useState('Full-Stack Web App');
  const [difficulty, setDifficulty] = useState<'Basic' | 'Intermediate' | 'Hard' | 'Enterprise Grade'>('Intermediate');
  const [projectType, setProjectType] = useState<'Individual' | 'Team of 2' | 'Team of 3' | 'Team of 4' | 'Team of 5+'>('Team of 3');
  const [projectDuration, setProjectDuration] = useState('2 Months');
  const [aiRequired, setAiRequired] = useState(true);
  const [preferredDatabase, setPreferredDatabase] = useState('MongoDB (NoSQL Document)');
  const [deploymentPreference, setDeploymentPreference] = useState('Cloud Run (Google Container Service)');
  const [additionalRequirements, setAdditionalRequirements] = useState('');
  const [customTitleIdea, setCustomTitleIdea] = useState('');

  const toggleLanguage = (lang: string) => {
    if (languagesKnown.includes(lang)) {
      setLanguagesKnown(languagesKnown.filter(l => l !== lang));
    } else {
      setLanguagesKnown([...languagesKnown, lang]);
    }
  };

  const applyProfilePreset = (presetType: 'cs_final' | 'ai_saas' | 'iot_mobile') => {
    if (presetType === 'cs_final') {
      setSemester('7th Semester');
      setDepartment('Computer Science & Engineering');
      setSkillLevel('Intermediate');
      setLanguagesKnown(['TypeScript', 'JavaScript', 'Python']);
      setPreferredTechStack('MERN Stack (MongoDB, Express, React, Node)');
      setProjectCategory('Full-Stack Web App');
      setDifficulty('Intermediate');
      setProjectType('Team of 4');
      setProjectDuration('2 Months');
      setAiRequired(true);
      setPreferredDatabase('MongoDB (NoSQL Document)');
      setDeploymentPreference('Cloud Run (Google Container Service)');
      setCustomTitleIdea('TimeHive Workspace');
      setAdditionalRequirements('Include JWT auth, real-time dashboard, and automated report PDF export.');
    } else if (presetType === 'ai_saas') {
      setSemester('6th Semester');
      setDepartment('Artificial Intelligence & Data Science');
      setSkillLevel('Advanced');
      setLanguagesKnown(['Python', 'TypeScript']);
      setPreferredTechStack('Python FastAPI + React 19 + PostgreSQL');
      setProjectCategory('AI / ML Intelligent System');
      setDifficulty('Hard');
      setProjectType('Team of 3');
      setProjectDuration('3 Months');
      setAiRequired(true);
      setPreferredDatabase('PostgreSQL (Relational SQL)');
      setDeploymentPreference('Vercel + Supabase Cloud');
      setCustomTitleIdea('MedVault AI Records');
      setAdditionalRequirements('Medical document OCR scanning, HIPAA compliance notes, and Gemini analysis.');
    } else if (presetType === 'iot_mobile') {
      setSemester('5th Semester');
      setDepartment('Electronics & Communication Engineering');
      setSkillLevel('Intermediate');
      setLanguagesKnown(['C++', 'Dart', 'JavaScript']);
      setPreferredTechStack('Flutter + Firebase Firestore + Cloud Functions');
      setProjectCategory('IoT & Embedded Smart Automation');
      setDifficulty('Intermediate');
      setProjectType('Individual');
      setProjectDuration('1 Month');
      setAiRequired(false);
      setPreferredDatabase('Firebase Firestore (Cloud NoSQL)');
      setDeploymentPreference('Render / Railway App');
      setCustomTitleIdea('SmartHome Energy Hub');
      setAdditionalRequirements('Real-time sensor graphs, alert notifications, and mobile control toggle.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      semester,
      department,
      skillLevel,
      languagesKnown,
      preferredTechStack,
      projectCategory,
      difficulty,
      projectType,
      projectDuration,
      aiRequired,
      preferredDatabase,
      deploymentPreference,
      additionalRequirements,
      customTitleIdea,
    });
  };

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6">
      {/* Form Header Banner */}
      <div className="rounded-lg bg-[#0F0F11] border border-[#2A2A2D] p-6 sm:p-8 mb-8 shadow-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-l-4 border-[#3B82F6] pl-6">
          <div className="space-y-2">
            <span className="text-[#3B82F6] text-xs font-bold uppercase tracking-widest flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Architectural Parameters</span>
            </span>
            <h1 className="text-3xl sm:text-4xl font-serif italic text-white tracking-wide">
              Design Project Blueprint
            </h1>
            <p className="text-[#88888C] text-sm max-w-2xl font-light leading-relaxed">
              Input academic specifications and technical bounds. Idea2Code will synthesize a complete 22-section architecture document covering ER diagrams, REST endpoints, folder hierarchies, and viva preparation.
            </p>
          </div>

          {/* Quick Preset Autofills */}
          <div className="w-full md:w-auto bg-[#111113] p-3 rounded border border-[#2A2A2D] space-y-2 shrink-0">
            <span className="text-[10px] font-bold text-[#88888C] uppercase tracking-widest block px-1">
              Quick Student Presets
            </span>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => applyProfilePreset('cs_final')}
                className="text-xs px-2.5 py-1.5 rounded bg-[#1A1A1D] hover:bg-[#3B82F622] hover:text-[#3B82F6] text-[#E2E2E2] transition-colors font-medium border border-[#2A2A2D]"
              >
                CS 7th Sem MERN
              </button>
              <button
                type="button"
                onClick={() => applyProfilePreset('ai_saas')}
                className="text-xs px-2.5 py-1.5 rounded bg-[#1A1A1D] hover:bg-[#3B82F622] hover:text-[#3B82F6] text-[#E2E2E2] transition-colors font-medium border border-[#2A2A2D]"
              >
                AI Data Science
              </button>
              <button
                type="button"
                onClick={() => applyProfilePreset('iot_mobile')}
                className="text-xs px-2.5 py-1.5 rounded bg-[#1A1A1D] hover:bg-[#3B82F622] hover:text-[#3B82F6] text-[#E2E2E2] transition-colors font-medium border border-[#2A2A2D]"
              >
                Mobile / IoT
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Section 1: Academic & Skill Profile */}
        <div className="bg-[#0F0F11] border border-[#2A2A2D] rounded-lg p-6 space-y-5">
          <div className="flex items-center space-x-2 border-b border-[#2A2A2D] pb-3">
            <Code2 className="w-4 h-4 text-[#3B82F6]" />
            <h2 className="text-xs font-bold text-[#3B82F6] uppercase tracking-widest">
              01. Student Profile & Academic Context
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-[10px] uppercase text-[#88888C] font-bold tracking-widest mb-1.5">
                Semester / Year
              </label>
              <select
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                className="w-full bg-[#1A1A1D] border border-[#2A2A2D] rounded px-3 py-2 text-sm text-[#E2E2E2] focus:outline-none focus:border-[#3B82F6]"
              >
                <option>1st Semester</option>
                <option>2nd Semester</option>
                <option>3rd Semester</option>
                <option>4th Semester</option>
                <option>5th Semester</option>
                <option>6th Semester</option>
                <option>7th Semester</option>
                <option>8th Semester (Final Year Capstone)</option>
                <option>M.Tech / Post Graduate</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase text-[#88888C] font-bold tracking-widest mb-1.5">
                Department / Stream
              </label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full bg-[#1A1A1D] border border-[#2A2A2D] rounded px-3 py-2 text-sm text-[#E2E2E2] focus:outline-none focus:border-[#3B82F6]"
              >
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase text-[#88888C] font-bold tracking-widest mb-1.5">
                Current Skill Level
              </label>
              <select
                value={skillLevel}
                onChange={(e) => setSkillLevel(e.target.value as any)}
                className="w-full bg-[#1A1A1D] border border-[#2A2A2D] rounded px-3 py-2 text-sm text-[#E2E2E2] focus:outline-none focus:border-[#3B82F6]"
              >
                <option value="Beginner">Beginner (Basic Syntax & Logic)</option>
                <option value="Intermediate">Intermediate (Can build simple CRUD apps)</option>
                <option value="Advanced">Advanced (Full-stack API & DB integration)</option>
                <option value="Expert">Expert (Production Architecture & Microservices)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[10px] uppercase text-[#88888C] font-bold tracking-widest mb-2">
              Known Programming Languages
            </label>
            <div className="flex flex-wrap gap-2">
              {LANGUAGES.map((lang) => {
                const isSelected = languagesKnown.includes(lang);
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => toggleLanguage(lang)}
                    className={`px-3 py-1.5 rounded text-xs font-medium transition-all flex items-center space-x-1.5 border ${
                      isSelected
                        ? 'bg-[#3B82F622] text-[#3B82F6] border-[#3B82F6]'
                        : 'bg-[#1A1A1D] text-[#88888C] border-[#2A2A2D] hover:border-slate-700'
                    }`}
                  >
                    <span>{lang}</span>
                    {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-[#3B82F6]" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Section 2: Technical Stack & Architecture Preferences */}
        <div className="bg-[#0F0F11] border border-[#2A2A2D] rounded-lg p-6 space-y-5">
          <div className="flex items-center space-x-2 border-b border-[#2A2A2D] pb-3">
            <Server className="w-4 h-4 text-[#3B82F6]" />
            <h2 className="text-xs font-bold text-[#3B82F6] uppercase tracking-widest">
              02. Technology Stack & Database Store
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] uppercase text-[#88888C] font-bold tracking-widest mb-1.5">
                Preferred Tech Stack
              </label>
              <select
                value={preferredTechStack}
                onChange={(e) => setPreferredTechStack(e.target.value)}
                className="w-full bg-[#1A1A1D] border border-[#2A2A2D] rounded px-3 py-2 text-sm text-[#E2E2E2] focus:outline-none focus:border-[#3B82F6]"
              >
                {TECH_STACKS.map((stack) => (
                  <option key={stack} value={stack}>
                    {stack}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase text-[#88888C] font-bold tracking-widest mb-1.5">
                Preferred Database
              </label>
              <select
                value={preferredDatabase}
                onChange={(e) => setPreferredDatabase(e.target.value)}
                className="w-full bg-[#1A1A1D] border border-[#2A2A2D] rounded px-3 py-2 text-sm text-[#E2E2E2] focus:outline-none focus:border-[#3B82F6]"
              >
                {DATABASES.map((db) => (
                  <option key={db} value={db}>
                    {db}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase text-[#88888C] font-bold tracking-widest mb-1.5">
                Deployment Target
              </label>
              <select
                value={deploymentPreference}
                onChange={(e) => setDeploymentPreference(e.target.value)}
                className="w-full bg-[#1A1A1D] border border-[#2A2A2D] rounded px-3 py-2 text-sm text-[#E2E2E2] focus:outline-none focus:border-[#3B82F6]"
              >
                {DEPLOYMENTS.map((dep) => (
                  <option key={dep} value={dep}>
                    {dep}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase text-[#88888C] font-bold tracking-widest mb-1.5">
                AI Engine Integration
              </label>
              <div className="flex items-center space-x-3 bg-[#1A1A1D] border border-[#2A2A2D] rounded p-2">
                <button
                  type="button"
                  onClick={() => setAiRequired(!aiRequired)}
                  className={`w-11 h-5 rounded-full transition-colors p-0.5 flex items-center ${
                    aiRequired ? 'bg-[#3B82F6] justify-end' : 'bg-[#2A2A2D] justify-start'
                  }`}
                >
                  <div className="w-4 h-4 rounded-full bg-white shadow-md" />
                </button>
                <span className="text-xs text-[#E2E2E2] font-medium">
                  {aiRequired ? 'Include Gemini 3.6 Flash AI Architecture' : 'Standard Full-Stack Architecture Only'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Scope, Scale & Project Concept */}
        <div className="bg-[#0F0F11] border border-[#2A2A2D] rounded-lg p-6 space-y-5">
          <div className="flex items-center space-x-2 border-b border-[#2A2A2D] pb-3">
            <Layers className="w-4 h-4 text-[#3B82F6]" />
            <h2 className="text-xs font-bold text-[#3B82F6] uppercase tracking-widest">
              03. Scope, Domain & Custom Specs
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-[10px] uppercase text-[#88888C] font-bold tracking-widest mb-1.5">
                Project Category
              </label>
              <select
                value={projectCategory}
                onChange={(e) => setProjectCategory(e.target.value)}
                className="w-full bg-[#1A1A1D] border border-[#2A2A2D] rounded px-3 py-2 text-sm text-[#E2E2E2] focus:outline-none focus:border-[#3B82F6]"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase text-[#88888C] font-bold tracking-widest mb-1.5">
                Target Difficulty
              </label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as any)}
                className="w-full bg-[#1A1A1D] border border-[#2A2A2D] rounded px-3 py-2 text-sm text-[#E2E2E2] focus:outline-none focus:border-[#3B82F6]"
              >
                <option value="Basic">Basic (Simple CRUD & clean UI)</option>
                <option value="Intermediate">Intermediate (Auth + DB relationships + REST API)</option>
                <option value="Hard">Hard (Real-time WebSockets + AI + Cloud deployment)</option>
                <option value="Enterprise Grade">Enterprise Grade (Microservices + Multi-tenant + CI/CD)</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase text-[#88888C] font-bold tracking-widest mb-1.5">
                Setup & Team Size
              </label>
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value as any)}
                  className="bg-[#1A1A1D] border border-[#2A2A2D] rounded px-2 py-2 text-xs text-[#E2E2E2] focus:outline-none focus:border-[#3B82F6]"
                >
                  <option value="Individual">Individual</option>
                  <option value="Team of 2">Team of 2</option>
                  <option value="Team of 3">Team of 3</option>
                  <option value="Team of 4">Team of 4</option>
                  <option value="Team of 5+">Team of 5+</option>
                </select>

                <select
                  value={projectDuration}
                  onChange={(e) => setProjectDuration(e.target.value)}
                  className="bg-[#1A1A1D] border border-[#2A2A2D] rounded px-2 py-2 text-xs text-[#E2E2E2] focus:outline-none focus:border-[#3B82F6]"
                >
                  <option>2 Weeks</option>
                  <option>1 Month</option>
                  <option>2 Months</option>
                  <option>3 Months</option>
                  <option>Full Semester</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-[10px] uppercase text-[#88888C] font-bold tracking-widest mb-1">
                Project Title / Seed Idea (Optional)
              </label>
              <input
                type="text"
                value={customTitleIdea}
                onChange={(e) => setCustomTitleIdea(e.target.value)}
                placeholder="e.g. SkillForge AI, MedVault, SmartHome Energy Hub"
                className="w-full bg-[#1A1A1D] border border-[#2A2A2D] rounded px-3 py-2 text-sm text-[#E2E2E2] placeholder-[#88888C]/50 focus:outline-none focus:border-[#3B82F6]"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase text-[#88888C] font-bold tracking-widest mb-1">
                Additional Functional Requirements (Optional)
              </label>
              <textarea
                value={additionalRequirements}
                onChange={(e) => setAdditionalRequirements(e.target.value)}
                rows={3}
                placeholder="e.g. Must include JWT cookie auth, role-based access for professors, dark mode palette, and real-time WebSocket notifications."
                className="w-full bg-[#1A1A1D] border border-[#2A2A2D] rounded px-3 py-2 text-sm text-[#E2E2E2] placeholder-[#88888C]/50 focus:outline-none focus:border-[#3B82F6] resize-none"
              />
            </div>
          </div>
        </div>

        {/* Generate Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-3.5 px-6 rounded font-bold text-sm uppercase tracking-wider transition-all flex items-center justify-center space-x-3 shadow-lg ${
              isLoading
                ? 'bg-[#1A1A1D] text-[#88888C] cursor-not-allowed border border-[#2A2A2D]'
                : 'bg-white text-black hover:bg-gray-200'
            }`}
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-[#3B82F6] border-t-transparent rounded-full animate-spin" />
                <span>Synthesizing Architectural Document...</span>
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4" />
                <span>GENERATE BLUEPRINT (22 SECTIONS)</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
          <p className="text-center text-[11px] text-[#88888C] mt-2 font-mono">
            Optimized for technical scalability, academic defense, and production viability.
          </p>
        </div>
      </form>
    </div>
  );
};
