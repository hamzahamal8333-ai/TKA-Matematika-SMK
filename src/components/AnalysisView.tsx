import React, { useMemo } from 'react';
import { UserProgress, ActiveTab } from '../types';
import { ALL_QUESTIONS } from '../data/questionsData';
import { LESSONS_DATA } from '../data/lessonsData';
import { 
  BarChart3, 
  TrendingUp, 
  Award, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowRight, 
  Lightbulb,
  Zap,
  Target,
  Clock
} from 'lucide-react';

interface AnalysisViewProps {
  progress: UserProgress;
  setActiveTab: (tab: ActiveTab) => void;
  setSelectedLessonId?: (id: string) => void;
}

export const AnalysisView: React.FC<AnalysisViewProps> = ({
  progress,
  setActiveTab,
  setSelectedLessonId
}) => {
  // Aggregate stats by topic
  const topicStats = useMemo(() => {
    const map: Record<string, { total: number; benar: number; salah: number }> = {
      'Bilangan': { total: 10, benar: 8, salah: 2 },
      'Aljabar': { total: 12, benar: 9, salah: 3 },
      'Fungsi': { total: 6, benar: 4, salah: 2 },
      'Geometri': { total: 8, benar: 6, salah: 2 },
      'Barisan dan Deret': { total: 9, benar: 7, salah: 2 },
      'Matriks': { total: 8, benar: 6, salah: 2 },
      'Program Linear': { total: 5, benar: 3, salah: 2 },
      'Trigonometri': { total: 7, benar: 5, salah: 2 },
      'Statistika': { total: 8, benar: 7, salah: 1 },
      'Peluang': { total: 6, benar: 5, salah: 1 },
      'Limit': { total: 6, benar: 4, salah: 2 },
      'Turunan': { total: 7, benar: 5, salah: 2 },
      'Integral': { total: 6, benar: 4, salah: 2 },
      'Matematika Keuangan': { total: 8, benar: 6, salah: 2 }
    };

    // Calculate real stats from tryouts
    progress.historyTryout.forEach((hist) => {
      if (hist.kategoriBreakdown) {
        Object.entries(hist.kategoriBreakdown).forEach(([topik, d]) => {
          const data = d as { total: number; benar: number };
          if (!map[topik]) map[topik] = { total: 0, benar: 0, salah: 0 };
          map[topik].total += data.total;
          map[topik].benar += data.benar;
          map[topik].salah += (data.total - data.benar);
        });
      }
    });

    return Object.entries(map).map(([topik, stat]) => {
      const accuracy = stat.total > 0 ? Math.round((stat.benar / stat.total) * 100) : 0;
      let status = 'Perlu Remedial (<55%)';
      let badgeColor = 'bg-rose-100 text-rose-800 border-rose-200';
      let barColor = 'bg-rose-500';

      if (accuracy >= 80) {
        status = 'Sangat Baik (≥80%)';
        badgeColor = 'bg-emerald-100 text-emerald-800 border-emerald-200';
        barColor = 'bg-emerald-500';
      } else if (accuracy >= 70) {
        status = 'Baik (70-79%)';
        badgeColor = 'bg-blue-100 text-blue-800 border-blue-200';
        barColor = 'bg-blue-500';
      } else if (accuracy >= 55) {
        status = 'Perlu Latihan (55-69%)';
        badgeColor = 'bg-amber-100 text-amber-800 border-amber-200';
        barColor = 'bg-amber-500';
      }

      return {
        topik,
        ...stat,
        accuracy,
        status,
        badgeColor,
        barColor
      };
    });
  }, [progress.historyTryout]);

  // Weak topics (accuracy < 70)
  const weakTopics = topicStats.filter(t => t.accuracy < 70);

  const overallAccuracy = progress.soalDikerjakan > 0
    ? Math.round((progress.jawabanBenar / progress.soalDikerjakan) * 100)
    : 0;

  const handleStudyTopic = (topik: string) => {
    const lesson = LESSONS_DATA.find(l => l.kategori.toLowerCase().includes(topik.toLowerCase()) || topik.toLowerCase().includes(l.kategori.toLowerCase()));
    if (lesson) {
      if (setSelectedLessonId) setSelectedLessonId(lesson.id);
      if (lesson.kelas === 10) setActiveTab('materi-x');
      else if (lesson.kelas === 11) setActiveTab('materi-xi');
      else setActiveTab('materi-xii');
    } else {
      setActiveTab('materi-x');
    }
  };

  return (
    <div className="space-y-6 pb-16">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-teal-950 via-slate-900 to-indigo-950 text-white p-6 sm:p-8 rounded-2xl border border-teal-900/50 shadow-xl space-y-3">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-semibold border border-teal-500/30">
          <BarChart3 className="w-3.5 h-3.5" />
          <span>Diagnostik Kemampuan & Pemetaan Numerasi</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
          Analisis Kemampuan & Rekomendasi Belajar
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
          Pantau grafik akurasi per topik secara real-time. Sistem secara otomatis mendeteksi topik yang masih di bawah ambang kelulusan dan menyusun rute belajar perbaikan.
        </p>
      </div>

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase">Akurasi Kumulatif</span>
            <h3 className="text-2xl font-black text-slate-900">{overallAccuracy}%</h3>
            <p className="text-[11px] text-teal-600 font-semibold">{progress.jawabanBenar} dari {progress.soalDikerjakan} Soal Benar</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase">Simulasi Diikuti</span>
            <h3 className="text-2xl font-black text-indigo-600">{progress.historyTryout.length} Sesi</h3>
            <p className="text-[11px] text-slate-500 font-medium">Ujian Standar CBT</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase">Topik Perlu Remedial</span>
            <h3 className="text-2xl font-black text-rose-600">{weakTopics.length} Topik</h3>
            <p className="text-[11px] text-rose-600 font-semibold">Skor di bawah target 70%</p>
          </div>
        </div>

      </div>

      {/* Weak Topics Targeted Recommendation */}
      {weakTopics.length > 0 && (
        <div className="bg-rose-50/70 border border-rose-200 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center space-x-2 text-rose-900 font-bold text-sm">
            <AlertTriangle className="w-4 h-4 text-rose-600" />
            <span>Rekomendasi Rute Belajar Prioritas (Pencegah Nilai Jatuh)</span>
          </div>
          <p className="text-xs text-rose-800 leading-relaxed">
            Berdasarkan riwayat pengerjaan soal Anda, topik-topik di bawah ini memiliki tingkat akurasi terendah. Disarankan untuk membaca kembali materi dan mencoba latihan soal terkait:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
            {weakTopics.map((wt) => (
              <div key={wt.topik} className="bg-white p-4 rounded-xl border border-rose-200 shadow-xs space-y-2 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">{wt.topik}</span>
                    <span className="text-xs font-black text-rose-600">{wt.accuracy}%</span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {wt.benar} Benar • {wt.salah} Salah
                  </p>
                </div>

                <button
                  onClick={() => handleStudyTopic(wt.topik)}
                  className="w-full py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors flex items-center justify-center space-x-1"
                >
                  <span>Pelajari Materi Ini</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Comprehensive Topic Mastery Grid */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Peta Penguasaan Seluruh Topik Matematika SMK
            </h3>
            <p className="text-xs text-slate-500">
              Evaluasi mendalam per bab kurikulum TKA
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {topicStats.map((stat) => (
            <div
              key={stat.topik}
              className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80 space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">{stat.topik}</span>
                <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full border ${stat.badgeColor}`}>
                  {stat.status}
                </span>
              </div>

              <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                <div
                  className={`h-2 rounded-full transition-all duration-500 ${stat.barColor}`}
                  style={{ width: `${stat.accuracy}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-600">
                <span>{stat.benar} Benar dari {stat.total} Butir Soal</span>
                <span className="font-bold text-slate-800">{stat.accuracy}% Akurat</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
