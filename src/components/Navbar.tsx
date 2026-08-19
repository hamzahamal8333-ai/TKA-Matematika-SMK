import React from 'react';
import { ActiveTab, UserProgress } from '../types';
import { 
  BookOpen, 
  Sparkles, 
  Flame, 
  Search, 
  Menu, 
  X, 
  Award, 
  Bot
} from 'lucide-react';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  progress: UserProgress;
  toggleSidebar: () => void;
  isSidebarOpen: boolean;
  openSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  progress,
  toggleSidebar,
  isSidebarOpen,
  openSearch
}) => {
  const accuracy = progress.soalDikerjakan > 0 
    ? Math.round((progress.jawabanBenar / progress.soalDikerjakan) * 100) 
    : 0;

  return (
    <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between shadow-2xs">
      
      {/* Left: Mobile Toggle & Brand */}
      <div className="flex items-center space-x-3 sm:space-x-4">
        <button
          id="sidebar-toggle-btn"
          onClick={toggleSidebar}
          className="lg:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none"
          aria-label="Toggle Sidebar"
        >
          {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        <div 
          onClick={() => setActiveTab('dashboard')}
          className="flex items-center space-x-2.5 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-base shadow-xs group-hover:bg-blue-700 transition-colors">
            📐
          </div>
          <div>
            <h1 className="font-extrabold text-base sm:text-lg tracking-tight text-slate-900 leading-tight">
              TKA MATEMATIKA <span className="text-blue-600 text-xs sm:text-sm font-bold ml-1">SMK</span>
            </h1>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest hidden sm:block">
              Belajar • Berlatih • Bernalar
            </p>
          </div>
        </div>
      </div>

      {/* Center: Search pill */}
      <div className="hidden md:flex items-center flex-1 max-w-md mx-6">
        <div 
          onClick={openSearch}
          className="relative w-full cursor-pointer group"
        >
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
          <input 
            type="text" 
            readOnly
            placeholder="Cari materi, rumus, atau soal... (Ctrl+K)" 
            className="w-full pl-10 pr-4 py-2 bg-slate-100 group-hover:bg-slate-50 border border-transparent group-hover:border-slate-200 rounded-full text-xs text-slate-800 placeholder-slate-400 outline-none transition-all cursor-pointer"
          />
        </div>
      </div>

      {/* Right: Live Tutor Status & Streak Counter */}
      <div className="flex items-center space-x-3 sm:space-x-6">
        
        {/* Search button mobile */}
        <button
          onClick={openSearch}
          className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
          title="Cari"
        >
          <Search className="w-4 h-4" />
        </button>

        {/* Live Tutor status */}
        <button
          onClick={() => setActiveTab('ai-tutor')}
          className="flex items-center space-x-2 px-2.5 py-1.5 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-colors cursor-pointer"
          title="Buka AI Tutor Matematika"
        >
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
          <span className="text-xs font-semibold text-slate-600 uppercase tracking-tight hidden sm:inline">
            Live Tutor Online
          </span>
        </button>

        {/* Streak Counter */}
        <div 
          onClick={() => setActiveTab('soal-harian')}
          className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition-opacity"
          title="Streak Belajar Harian"
        >
          <div className="flex flex-col items-end">
            <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">STREAK</span>
            <span className="text-xs font-extrabold text-orange-600">🔥 {progress.streakHari} Hari</span>
          </div>
        </div>

      </div>

    </header>
  );
};
