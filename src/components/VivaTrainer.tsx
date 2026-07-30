import React, { useState } from 'react';
import { BlueprintData, QuestionAnswer } from '../types';
import { BookOpenCheck, HelpCircle, Eye, EyeOff, ChevronLeft, ChevronRight, Sparkles, CheckCircle2 } from 'lucide-react';

interface VivaTrainerProps {
  blueprint: BlueprintData | null;
}

export const VivaTrainer: React.FC<VivaTrainerProps> = ({ blueprint }) => {
  const [category, setCategory] = useState<'viva' | 'technical' | 'hr'>('viva');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [mastered, setMastered] = useState<Record<string, boolean>>({});

  if (!blueprint) {
    return (
      <div className="max-w-4xl mx-auto py-12 px-4 text-center bg-[#0F0F11] border border-[#2A2A2D] rounded-lg mt-8">
        <BookOpenCheck className="w-12 h-12 text-[#88888C] mx-auto mb-3" />
        <h2 className="text-xl font-serif italic text-white">No Active Blueprint Loaded</h2>
        <p className="text-xs text-[#88888C] font-light max-w-sm mx-auto mt-1">
          Generate a project blueprint or choose a preset to unlock interactive Viva Defense flashcards and sample model answers.
        </p>
      </div>
    );
  }

  const prep = blueprint.interviewPrep || { hrQuestions: [], technicalQuestions: [], vivaQuestions: [] };
  const questions: QuestionAnswer[] =
    category === 'viva'
      ? prep.vivaQuestions || []
      : category === 'technical'
      ? prep.technicalQuestions || []
      : prep.hrQuestions || [];

  const currentQ = questions[currentIndex] || {
    q: 'What is the primary architectural model of this application?',
    a: 'A modular three-tier full-stack architecture with React client, Express API gateway, and persistent database storage.',
  };

  const cardKey = `${category}_${currentIndex}`;
  const isMastered = mastered[cardKey];

  const handleNext = () => {
    setShowAnswer(false);
    setCurrentIndex((prev) => (prev + 1) % Math.max(1, questions.length));
  };

  const handlePrev = () => {
    setShowAnswer(false);
    setCurrentIndex((prev) => (prev - 1 + questions.length) % Math.max(1, questions.length));
  };

  const toggleMastered = () => {
    setMastered({ ...mastered, [cardKey]: !isMastered });
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest text-[#3B82F6] bg-[#3B82F622] border border-[#3B82F644]">
          <BookOpenCheck className="w-3.5 h-3.5" />
          <span>Section 21: Viva Defense Practice Engine</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif italic text-white tracking-wide">
          College Viva & Technical Interview Trainer
        </h1>
        <p className="text-xs text-[#88888C] font-light max-w-lg mx-auto">
          Practice defense questions custom-generated for <strong className="text-white font-medium">{blueprint.title}</strong>. Test your knowledge before your final project presentation!
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex justify-center space-x-2 bg-[#0F0F11] p-1.5 rounded border border-[#2A2A2D] max-w-md mx-auto text-xs">
        <button
          onClick={() => {
            setCategory('viva');
            setCurrentIndex(0);
            setShowAnswer(false);
          }}
          className={`flex-1 py-1.5 px-3 rounded text-xs font-bold uppercase tracking-wider transition-all ${
            category === 'viva' ? 'bg-white text-black' : 'text-[#88888C] hover:text-white'
          }`}
        >
          College Viva ({prep.vivaQuestions?.length || 0})
        </button>

        <button
          onClick={() => {
            setCategory('technical');
            setCurrentIndex(0);
            setShowAnswer(false);
          }}
          className={`flex-1 py-1.5 px-3 rounded text-xs font-bold uppercase tracking-wider transition-all ${
            category === 'technical' ? 'bg-white text-black' : 'text-[#88888C] hover:text-white'
          }`}
        >
          Technical ({prep.technicalQuestions?.length || 0})
        </button>

        <button
          onClick={() => {
            setCategory('hr');
            setCurrentIndex(0);
            setShowAnswer(false);
          }}
          className={`flex-1 py-1.5 px-3 rounded text-xs font-bold uppercase tracking-wider transition-all ${
            category === 'hr' ? 'bg-white text-black' : 'text-[#88888C] hover:text-white'
          }`}
        >
          HR / Soft Skills ({prep.hrQuestions?.length || 0})
        </button>
      </div>

      {/* Interactive Flashcard Card */}
      <div className="relative bg-[#0F0F11] border border-[#2A2A2D] rounded-lg p-6 sm:p-10 shadow-2xl space-y-6 text-center">
        <div className="flex items-center justify-between text-xs text-[#88888C] font-mono">
          <span>
            Question {currentIndex + 1} of {questions.length}
          </span>
          <button
            onClick={toggleMastered}
            className={`flex items-center space-x-1.5 px-3 py-1 rounded border transition-all ${
              isMastered
                ? 'bg-[#3B82F622] text-[#3B82F6] border-[#3B82F6]'
                : 'bg-[#1A1A1D] text-[#88888C] border-[#2A2A2D] hover:text-[#E2E2E2]'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{isMastered ? 'Mastered ✓' : 'Mark as Mastered'}</span>
          </button>
        </div>

        {/* Question Text */}
        <div className="min-h-[120px] flex items-center justify-center p-4 bg-[#111113] rounded border border-[#2A2A2D]">
          <h2 className="text-base sm:text-lg font-serif italic text-white leading-relaxed max-w-2xl">
            "{currentQ.q}"
          </h2>
        </div>

        {/* Reveal Answer Toggle */}
        <div>
          <button
            onClick={() => setShowAnswer(!showAnswer)}
            className="px-5 py-2 rounded bg-[#1A1A1D] hover:bg-[#2A2A2D] text-xs font-bold text-[#3B82F6] border border-[#2A2A2D] uppercase tracking-wider transition-all inline-flex items-center space-x-2"
          >
            {showAnswer ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span>{showAnswer ? 'Hide Sample Answer' : 'Show Architect Model Answer'}</span>
          </button>
        </div>

        {/* Answer Box */}
        {showAnswer && (
          <div className="bg-[#111113] border border-[#2A2A2D] border-l-4 border-l-[#3B82F6] p-5 rounded text-left text-xs sm:text-sm text-[#E2E2E2] font-light leading-relaxed animate-in fade-in duration-200">
            <span className="text-[10px] font-bold text-[#3B82F6] uppercase tracking-widest block mb-1">
              Sample Model Answer for Examiners:
            </span>
            <p>{currentQ.a}</p>
          </div>
        )}

        {/* Card Navigation Controls */}
        <div className="flex items-center justify-between pt-4 border-t border-[#2A2A2D]">
          <button
            onClick={handlePrev}
            className="px-4 py-2 rounded bg-[#1A1A1D] hover:bg-[#2A2A2D] border border-[#2A2A2D] text-xs font-bold text-[#E2E2E2] uppercase tracking-wider flex items-center space-x-1"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <span className="text-xs text-[#88888C] font-mono">Use buttons to navigate cards</span>

          <button
            onClick={handleNext}
            className="px-4 py-2 rounded bg-white hover:bg-gray-200 text-xs font-bold text-black uppercase tracking-wider flex items-center space-x-1 shadow-md"
          >
            <span>Next Question</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
