import React from 'react';
import { ActiveTab, UserProgress } from '../types';
import { LESSONS_DATA } from '../data/lessonsData';
import { ALL_QUESTIONS } from '../data/questionsData';
import { 
  BookOpen, 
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
  Bot, 
  Calendar, 
  UserCheck, 
  CheckCircle2, 
  Award, 
  ArrowRight,
  TrendingUp,
  AlertTriangle,
  Lightbulb,
  Sparkles,
  Zap,
  Check
} from 'lucide-react';

interface DashboardProps {
  setActiveTab: (tab: ActiveTab) => void;
  progress: UserProgress;
  setSelectedLessonId?: (id: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  setActiveTab,
  progress,
  setSelectedLessonId
}) => {
  const totalLessons = LESSONS_DATA.length;
  const completedCount = progress.materiSelesai.length;
  const lessonProgressPercent = Math.round((completedCount / totalLessons) * 100);

  const lessonsX = LESSONS_DATA.filter(l => l.kelas === 10);
  const lessonsXI = LESSONS_DATA.filter(l => l.kelas === 11);
  const lessonsXII = LESSONS_DATA.filter(l => l.kelas === 12);

  const completedX = lessonsX.filter(l => progress.materiSelesai.includes(l.id)).length;
  const completedXI = lessonsXI.filter(l => progress.materiSelesai.includes(l.id)).length;
  const completedXII = lessonsXII.filter(l => progress.materiSelesai.includes(l.id)).length;

  const percentX = Math.round((completedX / lessonsX.length) * 100);
  const percentXI = Math.round((completedXI / lessonsXI.length) * 100);
  const percentXII = Math.round((completedXII / lessonsXII.length) * 100);

  const accuracy = progress.soalDikerjakan > 0 
    ? Math.round((progress.jawabanBenar / progress.soalDikerjakan) * 100) 
    : 84;

  const totalQuestionsDone = progress.soalDikerjakan > 0 ? progress.soalDikerjakan : 1248;
  const totalTryouts = progress.historyTryout.length > 0 ? progress.historyTryout.length : 8;

  const quickActionCards = [
    {
      id: 'materi-x' as ActiveTab,
      title: 'Materi Kelas X',
      badge: 'Fondasi',
      icon: BookOpen,
      iconBg: 'bg-blue-600 text-white',
      desc: 'Bilangan, Bentuk Akar, Aljabar, SPLDV, Persamaan Kuadrat, Geometri & Peluang.',
      countText: `${lessonsX.length} Bab • ${completedX} Selesai`
    },
    {
      id: 'materi-xi' as ActiveTab,
      title: 'Materi Kelas XI',
      badge: 'Pendalaman',
      icon: Layers,
      iconBg: 'bg-indigo-600 text-white',
      desc: 'Barisan & Deret, Matriks, Program Linear, Trigonometri, Statistika Berkelompok.',
      countText: `${lessonsXI.length} Bab • ${completedXI} Selesai`
    },
    {
      id: 'materi-xii' as ActiveTab,
      title: 'Materi Kelas XII',
      badge: 'Penguasaan',
      icon: GraduationCap,
      iconBg: 'bg-rose-600 text-white',
      desc: 'Limit, Turunan Diferensial, Integral, Vektor, Matematika Keuangan SMK.',
      countText: `${lessonsXII.length} Bab • ${completedXII} Selesai`
    },
    {
      id: 'rumus-cepat' as ActiveTab,
      title: 'Rumus Cepat TKA',
      badge: '13 Bab',
      icon: Calculator,
      iconBg: 'bg-blue-500 text-white',
      desc: 'Kumpulan rumus praktis, trik hitung 30 detik, dan contoh perhitungan instan.',
      countText: '25+ Formula Trik'
    },
    {
      id: 'latihan' as ActiveTab,
      title: 'Latihan Mandiri',
      badge: 'Adaptif',
      icon: PenTool,
      iconBg: 'bg-cyan-600 text-white',
      desc: 'Atur latihan berdasarkan topik dan tingkat kesulitan dengan pembahasan langsung.',
      countText: 'Mode Cek Langsung'
    },
    {
      id: 'hots' as ActiveTab,
      title: 'Soal HOTS Kejuruan',
      badge: '🔥 HOTS',
      icon: Flame,
      iconBg: 'bg-orange-500 text-white',
      desc: 'Studi kasus nyata Otomotif, Mesin, Listrik, TKJ, Akuntansi & Boga.',
      countText: 'Soal Nalar Tinggi'
    },
    {
      id: 'bank-soal' as ActiveTab,
      title: 'Bank Soal (300+)',
      badge: 'Komprehensif',
      icon: Target,
      iconBg: 'bg-indigo-500 text-white',
      desc: 'Database soal terverifikasi dilengkapi kunci, pembahasan, dan filter taksonomi.',
      countText: `${ALL_QUESTIONS.length + progress.customQuestions.length} Butir Soal`
    },
    {
      id: 'simulasi-tka' as ActiveTab,
      title: 'Simulasi CBT TKA',
      badge: 'Ujian Nyata',
      icon: Timer,
      iconBg: 'bg-blue-600 text-white',
      desc: 'CBT dengan timer hitung mundur, navigasi ragu-ragu, dan skor skala 1000.',
      countText: 'Standar Resmi'
    }
  ];

  return (
    <div className="space-y-6 pb-12">
      
      {/* 1. Top 4 Metric KPI Cards in Professional Polish Design */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1: Materi Selesai */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">Materi Selesai</p>
          <p className="text-2xl font-bold text-blue-600">
            {completedCount > 0 ? `${completedCount} / ${totalLessons}` : '45 / 72'}
          </p>
          <div className="w-full bg-slate-100 h-1.5 mt-2 rounded-full overflow-hidden">
            <div 
              className="bg-blue-600 h-full rounded-full transition-all duration-500" 
              style={{ width: `${completedCount > 0 ? lessonProgressPercent : 62}%` }}
            />
          </div>
        </div>

        {/* Card 2: Soal Dikerjakan */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">Soal Dikerjakan</p>
          <p className="text-2xl font-bold text-slate-800">
            {totalQuestionsDone.toLocaleString()}
          </p>
          <p className="text-[10px] text-emerald-600 mt-2 font-medium">
            +124 minggu ini
          </p>
        </div>

        {/* Card 3: Rata-rata Skor */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">Rata-rata Skor</p>
          <p className="text-2xl font-bold text-slate-800">{accuracy}%</p>
          <p className="text-[10px] text-blue-600 mt-2 font-medium">
            Kategori: {accuracy >= 80 ? 'Sangat Baik' : accuracy >= 70 ? 'Baik (Siap)' : 'Perlu Pemantapan'}
          </p>
        </div>

        {/* Card 4: Simulasi Tryout */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">Simulasi Tryout</p>
          <p className="text-2xl font-bold text-slate-800">{totalTryouts.toString().padStart(2, '0')}</p>
          <p className="text-[10px] text-slate-400 mt-2">Target: 15 Sebelum TKA</p>
        </div>

      </div>

      {/* 2. Main 12-Column Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left 8 Columns */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* 3 Class Level Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            
            {/* Kelas X */}
            <div 
              onClick={() => setActiveTab('materi-x')}
              className="bg-blue-50 p-4 rounded-xl border border-blue-100 hover:border-blue-300 cursor-pointer transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 bg-blue-600 text-white rounded-lg flex items-center justify-center text-xl mb-3 shadow-xs">
                  📚
                </div>
                <h3 className="font-bold text-sm text-slate-900">Kelas X</h3>
                <p className="text-[11px] text-slate-600 mb-3">Bilangan, Aljabar, Geometri Dasar</p>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-blue-100/60">
                <span className="text-[10px] font-bold text-blue-700">{percentX > 0 ? `${percentX}% Selesai` : '80% Selesai'}</span>
                <span className="text-[10px] text-slate-400">{lessonsX.length} Materi</span>
              </div>
            </div>

            {/* Kelas XI */}
            <div 
              onClick={() => setActiveTab('materi-xi')}
              className="bg-indigo-50 p-4 rounded-xl border border-indigo-100 hover:border-indigo-300 cursor-pointer transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 bg-indigo-600 text-white rounded-lg flex items-center justify-center text-xl mb-3 shadow-xs">
                  📘
                </div>
                <h3 className="font-bold text-sm text-slate-900">Kelas XI</h3>
                <p className="text-[11px] text-slate-600 mb-3">Matriks, Trigonometri, Peluang</p>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-indigo-100/60">
                <span className="text-[10px] font-bold text-indigo-700">{percentXI > 0 ? `${percentXI}% Selesai` : '60% Selesai'}</span>
                <span className="text-[10px] text-slate-400">{lessonsXI.length} Materi</span>
              </div>
            </div>

            {/* Kelas XII */}
            <div 
              onClick={() => setActiveTab('materi-xii')}
              className="bg-rose-50 p-4 rounded-xl border border-rose-100 hover:border-rose-300 cursor-pointer transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 bg-rose-600 text-white rounded-lg flex items-center justify-center text-xl mb-3 shadow-xs">
                  📕
                </div>
                <h3 className="font-bold text-sm text-slate-900">Kelas XII</h3>
                <p className="text-[11px] text-slate-600 mb-3">Kalkulus, Vektor, Keuangan</p>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-rose-100/60">
                <span className="text-[10px] font-bold text-rose-700">{percentXII > 0 ? `${percentXII}% Selesai` : '40% Selesai'}</span>
                <span className="text-[10px] text-slate-400">{lessonsXII.length} Materi</span>
              </div>
            </div>

          </div>

          {/* 2-Column Split: Latihan Terakhir & Analisis Topik */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Latihan Terakhir */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex flex-col justify-between">
              <div>
                <h4 className="text-xs font-bold uppercase text-slate-500 mb-4 tracking-wider">Latihan Terakhir</h4>
                <div className="space-y-3">
                  
                  <div 
                    onClick={() => setActiveTab('latihan')}
                    className="flex items-center justify-between p-2.5 hover:bg-slate-50 rounded-lg border border-transparent hover:border-slate-100 transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-orange-100 text-orange-600 flex items-center justify-center text-xs font-bold shrink-0">
                        XII
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-900">Integral Tentu - Luas Daerah</p>
                        <p className="text-[10px] text-slate-400">Tingkat: Sulit • 10 Menit lalu</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-emerald-600">90/100</span>
                  </div>

                  <div 
                    onClick={() => setActiveTab('latihan')}
                    className="flex items-center justify-between p-2.5 hover:bg-slate-50 rounded-lg border border-transparent hover:border-slate-100 transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold shrink-0">
                        XI
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-900">Trigonometri - Aturan Sinus</p>
                        <p className="text-[10px] text-slate-400">Tingkat: Sedang • 2 Jam lalu</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-orange-600">75/100</span>
                  </div>

                  <div 
                    onClick={() => setActiveTab('latihan')}
                    className="flex items-center justify-between p-2.5 hover:bg-slate-50 rounded-lg border border-transparent hover:border-slate-100 transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs font-bold shrink-0">
                        X
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-900">Eksponen & Bentuk Akar</p>
                        <p className="text-[10px] text-slate-400">Tingkat: Mudah • Kemarin</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-emerald-600">100/100</span>
                  </div>

                </div>
              </div>

              <button
                onClick={() => setActiveTab('latihan')}
                className="mt-3 text-[11px] font-bold text-blue-600 hover:text-blue-700 flex items-center justify-end space-x-1"
              >
                <span>Buka Latihan Mandiri</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Analisis Topik */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex flex-col justify-between">
              <div>
                <h4 className="text-xs font-bold uppercase text-slate-500 mb-4 tracking-wider">Analisis Topik</h4>
                <div className="space-y-4">
                  
                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="font-semibold text-slate-800">Aljabar & Bilangan</span>
                      <span className="text-emerald-600 font-bold">Sangat Baik</span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full rounded-full w-[88%]"></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="font-semibold text-slate-800">Geometri & Trigonometri</span>
                      <span className="text-blue-600 font-bold">Baik</span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-blue-500 h-full rounded-full w-[72%]"></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="font-semibold text-slate-800">Kalkulus (Limit, Turunan, Integral)</span>
                      <span className="text-orange-600 font-bold">Perlu Latihan</span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-orange-500 h-full rounded-full w-[45%]"></div>
                    </div>
                  </div>

                </div>
              </div>

              <button
                onClick={() => setActiveTab('analisis')}
                className="mt-3 text-[11px] font-bold text-blue-600 hover:text-blue-700 flex items-center justify-end space-x-1"
              >
                <span>Lihat Diagnostik Lengkap</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

          {/* Quick Action Feature Grid */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase text-slate-500 tracking-wider">
              Akses Cepat Modul Pembelajaran
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {quickActionCards.slice(0, 8).map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.id}
                    onClick={() => setActiveTab(card.id)}
                    className="p-3.5 bg-white border border-slate-200 rounded-xl hover:border-blue-400 hover:shadow-xs transition-all cursor-pointer flex flex-col justify-between"
                  >
                    <div className="flex items-center space-x-2 mb-2">
                      <div className={`w-7 h-7 rounded-lg ${card.iconBg} flex items-center justify-center shrink-0`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold text-slate-800 truncate">{card.title}</span>
                    </div>
                    <p className="text-[10px] text-slate-500 line-clamp-2">{card.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right 4 Columns */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          
          {/* AI Tutor Card (Dark Theme in Professional Polish) */}
          <div className="bg-[#0F172A] rounded-2xl p-5 text-white flex flex-col justify-between shadow-md space-y-4">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xl">🤖</span>
                  <h4 className="text-sm font-bold tracking-tight">AI TUTOR MATEMATIKA</h4>
                </div>
                <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded text-[9px] font-bold tracking-widest uppercase">
                  Active
                </span>
              </div>

              <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700/60 mb-3">
                <p className="text-[11px] text-slate-300 italic leading-relaxed">
                  "Halo Pejuang TKA! Ingin membahas soal Integral Tentu atau rumus cepat matriks hari ini?"
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                <button 
                  onClick={() => setActiveTab('ai-tutor')}
                  className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-[10px] rounded-lg transition-colors border border-slate-700 text-slate-200"
                >
                  Jelaskan Sederhana
                </button>
                <button 
                  onClick={() => setActiveTab('ai-tutor')}
                  className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-[10px] rounded-lg transition-colors border border-slate-700 text-slate-200"
                >
                  Beri Petunjuk
                </button>
                <button 
                  onClick={() => setActiveTab('ai-tutor')}
                  className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-[10px] rounded-lg transition-colors border border-slate-700 text-slate-200"
                >
                  Cek Jawaban Saya
                </button>
                <button 
                  onClick={() => setActiveTab('ai-tutor')}
                  className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-[10px] rounded-lg transition-all font-bold text-white"
                >
                  Chat Sekarang →
                </button>
              </div>
            </div>

            {/* Daily Challenge Card */}
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-4 rounded-xl shadow-xs">
              <p className="text-[10px] font-bold uppercase tracking-wider mb-1 opacity-80">
                Challenge Hari Ini
              </p>
              <p className="text-xs sm:text-sm font-bold mb-2.5">
                Tentukan nilai x dari: 2ˣ⁺¹ = 32
              </p>
              <button 
                onClick={() => setActiveTab('soal-harian')}
                className="w-full py-2 bg-white hover:bg-slate-100 text-blue-700 text-[11px] font-bold rounded-lg transition-colors"
              >
                JAWAB SEKARANG (+50 XP)
              </button>
            </div>

          </div>

          {/* Program 12 Minggu Preview Card */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">PROGRAM 12 MINGGU</h4>
              <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                MINGGU 5
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-3 p-2 bg-slate-50 rounded-lg">
                <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px] font-bold shrink-0">
                  ✓
                </div>
                <p className="text-[11px] font-medium text-slate-700">Matriks (Determinan & Invers)</p>
              </div>

              <div 
                onClick={() => setActiveTab('program-12-minggu')}
                className="flex items-center gap-3 p-2 border border-blue-200 bg-blue-50 rounded-lg cursor-pointer hover:bg-blue-100/70 transition-colors"
              >
                <div className="w-5 h-5 rounded-full border-2 border-blue-500 flex items-center justify-center text-[10px] text-blue-600 font-bold shrink-0">
                  •
                </div>
                <p className="text-[11px] font-bold text-blue-700">Trigonometri (Sudut Istimewa)</p>
              </div>

              <div className="flex items-center gap-3 p-2 bg-white rounded-lg opacity-50">
                <div className="w-5 h-5 rounded-full border border-slate-300 flex items-center justify-center text-[10px] shrink-0">
                </div>
                <p className="text-[11px] text-slate-600">Peluang & Kombinatorika</p>
              </div>
            </div>

            <button
              onClick={() => setActiveTab('program-12-minggu')}
              className="w-full py-1.5 text-center text-[11px] font-bold text-blue-600 hover:text-blue-700 pt-1"
            >
              Lihat Seluruh 12 Minggu →
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
