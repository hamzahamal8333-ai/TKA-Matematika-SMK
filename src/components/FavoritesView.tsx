import React, { useState } from 'react';
import { UserProgress, ActiveTab } from '../types';
import { LESSONS_DATA } from '../data/lessonsData';
import { QUICK_FORMULAS_DATA } from '../data/quickFormulasData';
import { ALL_QUESTIONS } from '../data/questionsData';
import { 
  Star, 
  BookOpen, 
  Calculator, 
  Target, 
  ArrowRight, 
  Trash2, 
  Zap, 
  Copy, 
  Check 
} from 'lucide-react';

interface FavoritesViewProps {
  progress: UserProgress;
  onToggleFavorite: (type: 'materi' | 'rumus' | 'soal', id: string) => void;
  setActiveTab: (tab: ActiveTab) => void;
  setSelectedLessonId?: (id: string) => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  progress,
  onToggleFavorite,
  setActiveTab,
  setSelectedLessonId
}) => {
  const [activeFavTab, setActiveFavTab] = useState<'materi' | 'rumus' | 'soal'>('materi');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const favLessons = LESSONS_DATA.filter(l => progress.favorit.materi.includes(l.id));
  const favFormulas = QUICK_FORMULAS_DATA.filter(f => progress.favorit.rumus.includes(f.id));
  const favQuestions = ALL_QUESTIONS.filter(q => progress.favorit.soal.includes(q.id));

  const handleOpenLesson = (lessonId: string, kelas: 10 | 11 | 12) => {
    if (setSelectedLessonId) setSelectedLessonId(lessonId);
    if (kelas === 10) setActiveTab('materi-x');
    else if (kelas === 11) setActiveTab('materi-xi');
    else setActiveTab('materi-xii');
  };

  const handleCopyFormula = (f: any) => {
    navigator.clipboard.writeText(`${f.nama}: ${f.rumus}`);
    setCopiedId(f.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6 pb-16">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-950 via-slate-900 to-indigo-950 text-white p-6 sm:p-8 rounded-2xl border border-amber-900/50 shadow-xl space-y-3">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold border border-amber-500/30">
          <Star className="w-3.5 h-3.5 fill-amber-400" />
          <span>Koleksi Terpilih untuk Belajar Intensif</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
          ⭐ Favorit & Penanda Materi Saya
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
          Kumpulan materi penting, formula cepat, dan butir soal yang telah Anda tandai untuk dipelajari kembali sebelum ujian TKA.
        </p>
      </div>

      {/* Tabs */}
      <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-xs flex items-center space-x-2">
        <button
          onClick={() => setActiveFavTab('materi')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition-all ${
            activeFavTab === 'materi'
              ? 'bg-amber-500 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Materi Favorit ({favLessons.length})</span>
        </button>

        <button
          onClick={() => setActiveFavTab('rumus')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition-all ${
            activeFavTab === 'rumus'
              ? 'bg-amber-500 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Calculator className="w-4 h-4" />
          <span>Rumus Favorit ({favFormulas.length})</span>
        </button>

        <button
          onClick={() => setActiveFavTab('soal')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition-all ${
            activeFavTab === 'soal'
              ? 'bg-amber-500 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Target className="w-4 h-4" />
          <span>Soal Pilihan ({favQuestions.length})</span>
        </button>
      </div>

      {/* Tab Contents */}
      {activeFavTab === 'materi' && (
        <div className="space-y-4">
          {favLessons.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 space-y-2">
              <BookOpen className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="text-sm font-semibold text-slate-700">Belum ada materi favorit</p>
              <p className="text-xs text-slate-400">Tekan tombol bintang (⭐) pada modul materi untuk menyimpannya di sini.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {favLessons.map(l => (
                <div key={l.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 text-xs font-bold rounded bg-indigo-100 text-indigo-800">
                        Kelas {l.kelas} SMK
                      </span>
                      <button
                        onClick={() => onToggleFavorite('materi', l.id)}
                        className="text-amber-500 hover:text-rose-500 p-1"
                        title="Hapus dari Favorit"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 mt-2">{l.judul}</h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">{l.apersepsi || l.deskripsi}</p>
                  </div>

                  <button
                    onClick={() => handleOpenLesson(l.id, l.kelas)}
                    className="w-full py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold rounded-xl flex items-center justify-center space-x-1.5 transition-colors border border-indigo-200"
                  >
                    <span>Baca Modul Pembelajaran</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeFavTab === 'rumus' && (
        <div className="space-y-4">
          {favFormulas.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 space-y-2">
              <Calculator className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="text-sm font-semibold text-slate-700">Belum ada rumus favorit</p>
              <p className="text-xs text-slate-400">Tekan bintang (⭐) pada kartu rumus cepat untuk menyimpannya.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {favFormulas.map(f => (
                <div key={f.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700">{f.kategori} • Kelas {f.kelas}</span>
                    <div className="flex items-center space-x-1">
                      <button onClick={() => handleCopyFormula(f)} className="p-1.5 text-slate-400 hover:text-slate-700">
                        {copiedId === f.id ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                      </button>
                      <button onClick={() => onToggleFavorite('rumus', f.id)} className="p-1.5 text-amber-500 hover:text-rose-500">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">{f.nama}</h3>
                  <div className="p-3 bg-slate-950 text-amber-300 font-mono text-xs font-bold rounded-xl border border-slate-800">
                    {f.rumus}
                  </div>
                  <p className="text-xs text-slate-600">{f.keteranganSimbol}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeFavTab === 'soal' && (
        <div className="space-y-4">
          {favQuestions.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 space-y-2">
              <Target className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="text-sm font-semibold text-slate-700">Belum ada butir soal favorit</p>
              <p className="text-xs text-slate-400">Tekan bintang (⭐) pada bank soal untuk menambahkan soal pilihan ke sini.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {favQuestions.map(q => (
                <div key={q.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700">Kelas {q.kelas} • {q.materi}</span>
                    <button onClick={() => onToggleFavorite('soal', q.id)} className="p-1.5 text-amber-500 hover:text-rose-500">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-slate-900">{q.pertanyaan}</p>
                  <div className="p-3 rounded-xl bg-slate-900 text-white text-xs font-mono">
                    <span className="text-amber-400 font-bold block mb-1">Kunci ({q.jawabanBenar})</span>
                    {q.pembahasan}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
};
