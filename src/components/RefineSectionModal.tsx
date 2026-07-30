import React, { useState } from 'react';
import { Sparkles, X, Wand2, RefreshCw } from 'lucide-react';

interface RefineSectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  sectionName: string;
  sectionData: any;
  onApplyRefinement: (customInstruction: string) => Promise<void>;
}

export const RefineSectionModal: React.FC<RefineSectionModalProps> = ({
  isOpen,
  onClose,
  sectionName,
  sectionData,
  onApplyRefinement,
}) => {
  const [instruction, setInstruction] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!instruction.trim()) return;
    setIsSubmitting(true);
    try {
      await onApplyRefinement(instruction);
      setInstruction('');
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#0F0F11] border border-[#2A2A2D] rounded-lg max-w-lg w-full p-6 shadow-2xl space-y-4 relative animate-in fade-in duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#88888C] hover:text-white p-1 rounded hover:bg-[#1A1A1D]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-2">
          <div className="w-7 h-7 rounded bg-[#3B82F622] border border-[#3B82F644] text-[#3B82F6] flex items-center justify-center">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-serif italic text-white">Refine Section with AI</h3>
            <p className="text-xs text-[#88888C] font-mono">Target Section: {sectionName}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#88888C] uppercase tracking-wider mb-1.5">
              Custom Architectural Instruction for Idea2Code
            </label>
            <textarea
              value={instruction}
              onChange={(e) => setInstruction(e.target.value)}
              rows={4}
              placeholder="e.g., 'Switch database from MongoDB to PostgreSQL using Drizzle ORM and add a migration script task' or 'Add 5 more technical questions on WebSocket state sync'."
              className="w-full bg-[#111113] border border-[#2A2A2D] rounded p-3 text-xs text-[#E2E2E2] placeholder-[#88888C] focus:outline-none focus:border-[#3B82F6] resize-none"
            />
          </div>

          <div className="flex items-center justify-end space-x-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded text-xs font-semibold text-[#88888C] hover:bg-[#1A1A1D] hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !instruction.trim()}
              className={`px-4 py-2 rounded text-xs font-bold uppercase tracking-wider text-black flex items-center space-x-2 shadow-md transition-all ${
                isSubmitting || !instruction.trim()
                  ? 'bg-[#2A2A2D] text-[#88888C] cursor-not-allowed'
                  : 'bg-white hover:bg-gray-200'
              }`}
            >
              {isSubmitting ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Refining Section...</span>
                </>
              ) : (
                <>
                  <Wand2 className="w-3.5 h-3.5" />
                  <span>Apply Refinement</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
