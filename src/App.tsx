import React, { useState, useEffect } from 'react';
import { StudentProfileInput, BlueprintData } from './types';
import { PRESET_BLUEPRINTS } from './data/presetBlueprints';
import { Navbar } from './components/Navbar';
import { BlueprintForm } from './components/BlueprintForm';
import { BlueprintViewer } from './components/BlueprintViewer';
import { SavedBlueprints } from './components/SavedBlueprints';
import { PresetsView } from './components/PresetsView';
import { VivaTrainer } from './components/VivaTrainer';
import { RefineSectionModal } from './components/RefineSectionModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<'form' | 'viewer' | 'presets' | 'saved' | 'viva'>('viewer');
  const [currentBlueprint, setCurrentBlueprint] = useState<BlueprintData | null>(PRESET_BLUEPRINTS[0]);
  const [savedBlueprints, setSavedBlueprints] = useState<BlueprintData[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Modal State for Refining Section
  const [isRefineModalOpen, setIsRefineModalOpen] = useState(false);
  const [refineTargetSection, setRefineTargetSection] = useState<string>('');
  const [refineTargetData, setRefineTargetData] = useState<any>(null);

  // Load saved blueprints from LocalStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('projectgpt_saved_blueprints');
      if (stored) {
        setSavedBlueprints(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load saved blueprints from localStorage', e);
    }
  }, []);

  const saveToLocalStorage = (list: BlueprintData[]) => {
    try {
      localStorage.setItem('projectgpt_saved_blueprints', JSON.stringify(list));
    } catch (e) {
      console.error('Failed to save blueprints to localStorage', e);
    }
  };

  const handleGenerateBlueprint = async (profile: StudentProfileInput) => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/generate-blueprint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile),
      });

      if (!res.ok) {
        throw new Error(`Server error: ${res.statusText}`);
      }

      const data: BlueprintData = await res.json();
      setCurrentBlueprint(data);
      setActiveTab('viewer');
    } catch (err: any) {
      console.error('Error generating blueprint:', err);
      // Fallback preset if network fails
      const fallback = PRESET_BLUEPRINTS[0];
      setCurrentBlueprint(fallback);
      setActiveTab('viewer');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveBlueprint = (bp: BlueprintData) => {
    const exists = savedBlueprints.some((item) => item.id === bp.id);
    let updated: BlueprintData[];
    if (exists) {
      updated = savedBlueprints.filter((item) => item.id !== bp.id);
    } else {
      updated = [bp, ...savedBlueprints];
    }
    setSavedBlueprints(updated);
    saveToLocalStorage(updated);
  };

  const handleDeleteSavedBlueprint = (id: string) => {
    const updated = savedBlueprints.filter((item) => item.id !== id);
    setSavedBlueprints(updated);
    saveToLocalStorage(updated);
  };

  const handleOpenRefineModal = (sectionName: string, sectionData: any) => {
    setRefineTargetSection(sectionName);
    setRefineTargetData(sectionData);
    setIsRefineModalOpen(true);
  };

  const handleApplyRefinement = async (customInstruction: string) => {
    if (!currentBlueprint) return;
    try {
      const res = await fetch('/api/refine-section', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sectionName: refineTargetSection,
          sectionData: refineTargetData,
          customInstruction,
          fullContext: { title: currentBlueprint.title },
        }),
      });

      if (res.ok) {
        const { updatedSectionData } = await res.json();
        // Update section in currentBlueprint dynamically
        const updatedBlueprint = { ...currentBlueprint };

        if (refineTargetSection.includes('Title')) {
          updatedBlueprint.title = updatedSectionData.title || updatedBlueprint.title;
        } else if (refineTargetSection.includes('Problem')) {
          updatedBlueprint.problemStatement = updatedSectionData;
        } else if (refineTargetSection.includes('Solution')) {
          updatedBlueprint.proposedSolution = updatedSectionData;
        } else if (refineTargetSection.includes('Stack')) {
          updatedBlueprint.techStack = updatedSectionData;
        } else if (refineTargetSection.includes('Database')) {
          updatedBlueprint.databaseDesign = updatedSectionData;
        }

        setCurrentBlueprint(updatedBlueprint);
      }
    } catch (err) {
      console.error('Refinement failed:', err);
    }
  };

  const isCurrentSaved = savedBlueprints.some((bp) => bp.id === currentBlueprint?.id);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-blue-500 selection:text-white flex flex-col">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        hasActiveBlueprint={!!currentBlueprint}
        savedCount={savedBlueprints.length}
      />

      <main className="flex-1 pb-16">
        {activeTab === 'form' && (
          <BlueprintForm onSubmit={handleGenerateBlueprint} isLoading={isLoading} />
        )}

        {activeTab === 'viewer' && currentBlueprint && (
          <BlueprintViewer
            blueprint={currentBlueprint}
            onRefineSection={handleOpenRefineModal}
            onSaveBlueprint={handleSaveBlueprint}
            isSaved={isCurrentSaved}
          />
        )}

        {activeTab === 'presets' && (
          <PresetsView
            onSelectPreset={(preset) => {
              setCurrentBlueprint(preset);
              setActiveTab('viewer');
            }}
          />
        )}

        {activeTab === 'saved' && (
          <SavedBlueprints
            savedBlueprints={savedBlueprints}
            onSelectBlueprint={(bp) => {
              setCurrentBlueprint(bp);
              setActiveTab('viewer');
            }}
            onDeleteBlueprint={handleDeleteSavedBlueprint}
          />
        )}

        {activeTab === 'viva' && <VivaTrainer blueprint={currentBlueprint} />}
      </main>

      {/* Refine Section Modal */}
      <RefineSectionModal
        isOpen={isRefineModalOpen}
        onClose={() => setIsRefineModalOpen(false)}
        sectionName={refineTargetSection}
        sectionData={refineTargetData}
        onApplyRefinement={handleApplyRefinement}
      />

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>ProjectGPT — 20+ Yrs AI Software Solution Architect & Academic Blueprint Generator</span>
          <span className="font-mono">Powered by Gemini 3.6 Flash & React 19</span>
        </div>
      </footer>
    </div>
  );
}
