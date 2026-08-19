import React from 'react';
import { UserProgress, ActiveTab } from '../types';
import { STUDY_PLAN_12_WEEKS } from '../data/studyPlanData';
import { 
  Calendar, 
  CheckCircle2, 
  Circle, 
  ArrowRight, 
  Award, 
  Target, 
  Flame,
  BookOpen,
  Lightbulb
} from 'lucide-react';

interface StudyPlanViewProps {
  progress: UserProgress;
  onToggleWeeklyPlan: (minggu: number) => void;
  setActiveTab: (tab: ActiveTab) => void;
  setSelectedLessonId?: (id: string) => void;
}

export const StudyPlanView: React.FC<StudyPlanViewProps> = ({
  progress,
  onToggleWeeklyPlan,
  setActiveTab,
  setSelectedLessonId
}) => {
  const completedWeeks = Object.keys(progress.studyPlanChecklist || {})
    .filter(k => progress.studyPlanChecklist[Number(k)])
    .map(Number);

  const percent = Math.round((completedWeeks.length / 12) * 100);

  const handleOpenGrade = (minggu: number) => {
    if (minggu <= 4) setActiveTab('materi-x');
    else if (minggu <= 8) setActiveTab('materi-xi');
    else setActiveTab('materi-xii');
  };

  return (
    <div className="space-y-6 pb-16">
      
      {/* Header Banner in Professional Polish */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center space-x-2 px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-100">
            <Calendar className="w-3.5 h-3.5" />
            <span>Roadmap Terstruktur 3 Bulan Menuju Ujian</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Program Belajar 12 Minggu TKA Matematika SMK
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Panduan silabus mingguan terarah: membagi seluruh kompetensi matematika SMK menjadi target-target kecil yang realistis dan dapat dicapai secara bertahap.
          </p>
        </div>

        {/* Progress Card */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center shrink-0 min-w-[160px]">
          <span className="text-2xl font-black text-blue-600">{completedWeeks.length} / 12</span>
          <p className="text-[11px] text-slate-500 font-medium">Minggu Tuntas ({percent}%)</p>
          <div className="w-full bg-slate-200 rounded-full h-1.5 mt-2 overflow-hidden">
            <div className="bg-blue-600 h-1.5 rounded-full transition-all duration-500" style={{ width: `${percent}%` }} />
          </div>
        </div>
      </div>

      {/* 12-Week Roadmap Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {STUDY_PLAN_12_WEEKS.map((week) => {
          const isDone = Boolean(progress.studyPlanChecklist?.[week.minggu]);

          return (
            <div
              key={week.minggu}
              className={`p-5 sm:p-6 rounded-2xl border transition-all space-y-4 flex flex-col justify-between ${
                isDone 
                  ? 'bg-emerald-50/40 border-emerald-300 shadow-xs' 
                  : 'bg-white border-slate-200 shadow-xs hover:border-blue-300'
              }`}
            >
              <div className="space-y-3">
                
                {/* Week Tag & Checkbox */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className={`px-2.5 py-0.5 text-xs font-black rounded-lg ${
                      isDone ? 'bg-emerald-600 text-white' : 'bg-blue-600 text-white'
                    }`}>
                      Minggu #{week.minggu}
                    </span>
                    <span className="px-2 py-0.5 text-[11px] font-bold rounded bg-slate-100 text-slate-600">
                      {week.fase}
                    </span>
                  </div>

                  <button
                    onClick={() => onToggleWeeklyPlan(week.minggu)}
                    className="flex items-center space-x-1.5 text-xs font-bold text-slate-600 hover:text-emerald-700 transition-colors cursor-pointer"
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 fill-emerald-100" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-300" />
                    )}
                    <span>{isDone ? 'Tuntas' : 'Tandai Tuntas'}</span>
                  </button>
                </div>

                {/* Title & Goal */}
                <div>
                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    {week.judul}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {week.deskripsi}
                  </p>
                </div>

                {/* Checklist Target Materi */}
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                    Target Kompetensi:
                  </span>
                  {week.targetMateri.map((act, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-xs text-slate-700">
                      <span className="text-blue-500 font-bold">•</span>
                      <span>{act}</span>
                    </div>
                  ))}
                  <div className="pt-1 text-[11px] font-semibold text-blue-700 flex items-center space-x-1">
                    <Target className="w-3.5 h-3.5" />
                    <span>Target Latihan: Minimal {week.targetSoalCount} Butir Soal</span>
                  </div>
                </div>

                {/* Tips Fokus */}
                <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 text-xs text-amber-900 flex items-start space-x-2">
                  <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Kiat Sukses: </span>
                    <span>{week.tipsFokus}</span>
                  </div>
                </div>

              </div>

              {/* Action Button to Open Grade Lesson */}
              <div className="pt-2">
                <button
                  onClick={() => handleOpenGrade(week.minggu)}
                  className="w-full py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center space-x-1.5 transition-colors border border-blue-200 cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Pelajari Materi Terkait Minggu #{week.minggu}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
