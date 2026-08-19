import React, { useState, useEffect } from 'react';
import { ActiveTab, UserProgress, TryoutResult, Question } from './types';
import { 
  loadUserProgress, 
  saveUserProgress, 
  recordQuestionAnswer, 
  toggleLessonComplete, 
  toggleFavorite, 
  saveTryoutResult, 
  toggleWeeklyPlan, 
  addCustomQuestion, 
  resetUserProgress 
} from './utils/storage';

import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { LessonReader } from './components/LessonReader';
import { QuickFormulaView } from './components/QuickFormulaView';
import { PracticeView } from './components/PracticeView';
import { HotsView } from './components/HotsView';
import { BankSoalView } from './components/BankSoalView';
import { SimulationTkaView } from './components/SimulationTkaView';
import { AnalysisView } from './components/AnalysisView';
import { DailyQuestionsView } from './components/DailyQuestionsView';
import { WrongQuestionsView } from './components/WrongQuestionsView';
import { FavoritesView } from './components/FavoritesView';
import { StudyPlanView } from './components/StudyPlanView';
import { AiTutorView } from './components/AiTutorView';
import { TeacherModeView } from './components/TeacherModeView';
import { GlobalSearchModal } from './components/GlobalSearchModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [selectedLessonId, setSelectedLessonId] = useState<string | undefined>(undefined);
  const [aiPrompt, setAiPrompt] = useState<string | undefined>(undefined);
  const [progress, setProgress] = useState<UserProgress>(() => loadUserProgress());

  // Keep state synced with localStorage
  useEffect(() => {
    saveUserProgress(progress);
  }, [progress]);

  // Handler for AI question prompts
  const handleAskAi = (prompt: string) => {
    setAiPrompt(prompt);
    setActiveTab('ai-tutor');
  };

  // Handler for recording student practice answers
  const handleRecordAnswer = (
    soalId: string,
    kelas: 10 | 11 | 12,
    materi: string,
    userChoice: string,
    correctChoice: string
  ) => {
    const updated = recordQuestionAnswer(soalId, kelas, materi, userChoice, correctChoice);
    setProgress(updated);
  };

  // Handler for lesson completion
  const handleToggleCompleteLesson = (lessonId: string) => {
    const updated = toggleLessonComplete(lessonId);
    setProgress(updated);
  };

  // Handler for favorites
  const handleToggleFavorite = (type: 'materi' | 'rumus' | 'soal', id: string) => {
    const updated = toggleFavorite(type, id);
    setProgress(updated);
  };

  // Handler for saving CBT tryout result
  const handleSaveTryout = (result: TryoutResult) => {
    const updated = saveTryoutResult(result);
    setProgress(updated);
  };

  // Handler for 12-week study plan
  const handleToggleWeekly = (weekNum: number) => {
    const updated = toggleWeeklyPlan(weekNum);
    setProgress(updated);
  };

  // Handler for adding custom question in teacher mode
  const handleAddQuestion = (q: Question) => {
    const updated = addCustomQuestion(q);
    setProgress(updated);
  };

  // Handler for reset progress
  const handleResetProgress = () => {
    const initial = resetUserProgress();
    setProgress(initial);
    setActiveTab('dashboard');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1E293B] font-sans antialiased flex flex-col selection:bg-blue-600 selection:text-white">
      
      {/* Top Professional Polish Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        progress={progress}
        toggleSidebar={() => setIsSidebarOpen(prev => !prev)}
        isSidebarOpen={isSidebarOpen}
        openSearch={() => setIsSearchOpen(true)}
      />

      {/* Main Body with Sidebar + Workspace */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Left Dark Sidebar */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isOpen={isSidebarOpen}
          setIsOpen={setIsSidebarOpen}
          progress={progress}
        />

        {/* Center Workspace Content Area */}
        <main className="flex-1 lg:pl-64 flex flex-col min-w-0 overflow-y-auto">
          <div className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
            
            {activeTab === 'dashboard' && (
              <Dashboard
                setActiveTab={setActiveTab}
                progress={progress}
                setSelectedLessonId={setSelectedLessonId}
              />
            )}

            {activeTab === 'materi-x' && (
              <LessonReader
                grade={10}
                progress={progress}
                onToggleComplete={handleToggleCompleteLesson}
                onToggleFavorite={(id) => handleToggleFavorite('materi', id)}
                onAskAi={handleAskAi}
                selectedLessonId={selectedLessonId}
                setSelectedLessonId={setSelectedLessonId}
              />
            )}

            {activeTab === 'materi-xi' && (
              <LessonReader
                grade={11}
                progress={progress}
                onToggleComplete={handleToggleCompleteLesson}
                onToggleFavorite={(id) => handleToggleFavorite('materi', id)}
                onAskAi={handleAskAi}
                selectedLessonId={selectedLessonId}
                setSelectedLessonId={setSelectedLessonId}
              />
            )}

            {activeTab === 'materi-xii' && (
              <LessonReader
                grade={12}
                progress={progress}
                onToggleComplete={handleToggleCompleteLesson}
                onToggleFavorite={(id) => handleToggleFavorite('materi', id)}
                onAskAi={handleAskAi}
                selectedLessonId={selectedLessonId}
                setSelectedLessonId={setSelectedLessonId}
              />
            )}

            {activeTab === 'rumus-cepat' && (
              <QuickFormulaView
                progress={progress}
                onToggleFavorite={(id) => handleToggleFavorite('rumus', id)}
              />
            )}

            {activeTab === 'latihan' && (
              <PracticeView
                progress={progress}
                onRecordAnswer={handleRecordAnswer}
                onToggleFavorite={(id) => handleToggleFavorite('soal', id)}
                onAskAi={handleAskAi}
              />
            )}

            {activeTab === 'hots' && (
              <HotsView
                progress={progress}
                onRecordAnswer={handleRecordAnswer}
                onToggleFavorite={(id) => handleToggleFavorite('soal', id)}
                onAskAi={handleAskAi}
              />
            )}

            {activeTab === 'bank-soal' && (
              <BankSoalView
                progress={progress}
                onToggleFavorite={(id) => handleToggleFavorite('soal', id)}
                onAskAi={handleAskAi}
              />
            )}

            {activeTab === 'simulasi-tka' && (
              <SimulationTkaView
                progress={progress}
                onSaveTryoutResult={handleSaveTryout}
                onAskAi={handleAskAi}
              />
            )}

            {activeTab === 'analisis' && (
              <AnalysisView
                progress={progress}
                setActiveTab={setActiveTab}
                setSelectedLessonId={setSelectedLessonId}
              />
            )}

            {activeTab === 'soal-harian' && (
              <DailyQuestionsView
                progress={progress}
                onRecordAnswer={handleRecordAnswer}
                onToggleFavorite={(id) => handleToggleFavorite('soal', id)}
                onAskAi={handleAskAi}
              />
            )}

            {activeTab === 'soal-salah' && (
              <WrongQuestionsView
                progress={progress}
                onRecordAnswer={handleRecordAnswer}
                onToggleFavorite={(id) => handleToggleFavorite('soal', id)}
                onAskAi={handleAskAi}
              />
            )}

            {activeTab === 'favorit' && (
              <FavoritesView
                progress={progress}
                onToggleFavorite={handleToggleFavorite}
                setActiveTab={setActiveTab}
                setSelectedLessonId={setSelectedLessonId}
              />
            )}

            {activeTab === 'program-12-minggu' && (
              <StudyPlanView
                progress={progress}
                onToggleWeeklyPlan={handleToggleWeekly}
                setActiveTab={setActiveTab}
                setSelectedLessonId={setSelectedLessonId}
              />
            )}

            {activeTab === 'ai-tutor' && (
              <AiTutorView
                initialPrompt={aiPrompt}
                onClearInitialPrompt={() => setAiPrompt(undefined)}
              />
            )}

            {activeTab === 'mode-guru' && (
              <TeacherModeView
                progress={progress}
                onAddCustomQuestion={handleAddQuestion}
                onResetProgress={handleResetProgress}
              />
            )}

          </div>
        </main>
      </div>

      {/* Global Search Modal (Ctrl+K / Cmd+K) */}
      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        setActiveTab={setActiveTab}
        setSelectedLessonId={setSelectedLessonId}
      />

    </div>
  );
}
