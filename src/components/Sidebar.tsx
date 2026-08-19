import React from 'react';
import { ActiveTab, UserProgress } from '../types';
import {
  LayoutDashboard,
  BookMarked,
  Layers,
  GraduationCap,
  Calculator,
  PenTool,
  Flame,
  Target,
  Timer,
  BarChart3,
  Star,
  XCircle,
  TrendingUp,
  CalendarCheck,
  Bot,
  UserCheck,
  Calendar,
  ChevronRight
} from 'lucide-react';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  progress: UserProgress;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  isOpen,
  setIsOpen,
  progress
}) => {
  const handleTabClick = (tab: ActiveTab) => {
    setActiveTab(tab);
    if (window.innerWidth < 1024) {
      setIsOpen(false);
    }
  };

  const navGroups = [
    {
      label: 'UTAMA',
      items: [
        { id: 'dashboard' as ActiveTab, label: 'Dashboard', icon: LayoutDashboard },
        { id: 'soal-harian' as ActiveTab, label: 'Soal Hari Ini', icon: Flame, badge: `${progress.streakHari} Hari` },
        { id: 'program-12-minggu' as ActiveTab, label: 'Program 12 Minggu', icon: Calendar, badge: 'Target' }
      ]
    },
    {
      label: 'MATERI KELAS',
      items: [
        { id: 'materi-x' as ActiveTab, label: 'Kelas X (Dasar & SPLDV)', icon: BookMarked },
        { id: 'materi-xi' as ActiveTab, label: 'Kelas XI (Matriks & Trigo)', icon: Layers },
        { id: 'materi-xii' as ActiveTab, label: 'Kelas XII (Kalkulus & Keuangan)', icon: GraduationCap },
        { id: 'rumus-cepat' as ActiveTab, label: 'Rumus Cepat TKA (13 Bab)', icon: Calculator }
      ]
    },
    {
      label: 'LATIHAN & UJIAN',
      items: [
        { id: 'latihan' as ActiveTab, label: 'Latihan Soal Mandiri', icon: PenTool },
        { id: 'hots' as ActiveTab, label: 'Soal HOTS Kejuruan', icon: Flame, badge: 'HOTS' },
        { id: 'bank-soal' as ActiveTab, label: 'Bank Soal (300+ Butir)', icon: Target },
        { id: 'simulasi-tka' as ActiveTab, label: 'Simulasi CBT TKA', icon: Timer, badge: 'CBT' }
      ]
    },
    {
      label: 'EVALUASI & ANALISIS',
      items: [
        { id: 'analisis' as ActiveTab, label: 'Analisis Kemampuan', icon: BarChart3 },
        { id: 'soal-salah' as ActiveTab, label: 'Perbaikan Soal', icon: XCircle, badge: progress.soalSalahList.length > 0 ? `${progress.soalSalahList.length}` : undefined },
        { id: 'favorit' as ActiveTab, label: 'Favorit Saya', icon: Star, badge: `${progress.favorit.soal.length + progress.favorit.materi.length}` }
      ]
    },
    {
      label: 'FITUR PINTAR & GURU',
      items: [
        { id: 'ai-tutor' as ActiveTab, label: 'Tutor Matematika AI', icon: Bot, highlight: true },
        { id: 'mode-guru' as ActiveTab, label: 'Mode Guru (Kelola Soal)', icon: UserCheck }
      ]
    }
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-30 lg:hidden transition-opacity"
          aria-hidden="true"
        />
      )}

      {/* Sidebar Container */}
      <aside
        id="main-sidebar"
        className={`fixed top-16 bottom-0 left-0 z-40 w-64 bg-[#0F172A] border-r border-slate-800 flex flex-col text-white transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-slate-700">
          {navGroups.map((group, gIdx) => (
            <div key={gIdx} className="space-y-1">
              <div className="text-[11px] font-semibold text-slate-500 uppercase px-3 py-1 tracking-wider">
                {group.label}
              </div>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;

                  return (
                    <button
                      key={item.id}
                      id={`sidebar-link-${item.id}`}
                      onClick={() => handleTabClick(item.id)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all group ${
                        isActive
                          ? 'bg-blue-600 text-white shadow-xs'
                          : item.highlight
                          ? 'bg-blue-950/40 text-blue-300 hover:bg-blue-900/40 border border-blue-500/20'
                          : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center space-x-2.5 truncate">
                        <Icon className={`w-4 h-4 flex-shrink-0 ${
                          isActive 
                            ? 'text-white' 
                            : item.highlight 
                            ? 'text-blue-400' 
                            : 'text-slate-400 group-hover:text-slate-200'
                        }`} />
                        <span className="truncate">{item.label}</span>
                      </div>

                      {item.badge && (
                        <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full ml-1.5 flex-shrink-0 ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-slate-800 text-slate-300 border border-slate-700'
                        }`}>
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar Footer User Info */}
        <div className="p-4 border-t border-slate-800 bg-[#0B1120]">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-bold text-xs text-white shrink-0">
              SMK
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-semibold text-white truncate">Siswa Pejuang TKA</p>
              <p className="text-[10px] text-slate-400 truncate">SMK Kejuruan • Target 900+</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
