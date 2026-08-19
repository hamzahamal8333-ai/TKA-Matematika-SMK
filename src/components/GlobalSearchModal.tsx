import React, { useState, useEffect, useMemo } from 'react';
import { ActiveTab } from '../types';
import { LESSONS_DATA } from '../data/lessonsData';
import { QUICK_FORMULAS_DATA } from '../data/quickFormulasData';
import { ALL_QUESTIONS } from '../data/questionsData';
import { 
  Search, 
  X, 
  BookOpen, 
  Calculator, 
  Target, 
  ArrowRight,
  Flame
} from 'lucide-react';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  setActiveTab: (tab: ActiveTab) => void;
  setSelectedLessonId?: (id: string) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  setActiveTab,
  setSelectedLessonId
}) => {
  const [query, setQuery] = useState<string>('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else setQuery('');
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    if (!query.trim()) return { lessons: [], formulas: [], questions: [] };

    const q = query.toLowerCase();

    const lessons = LESSONS_DATA.filter(l => 
      l.judul.toLowerCase().includes(q) ||
      l.kategori.toLowerCase().includes(q) ||
      l.deskripsi.toLowerCase().includes(q) ||
      l.apersepsi.toLowerCase().includes(q)
    ).slice(0, 4);

    const formulas = QUICK_FORMULAS_DATA.filter(f => 
      f.nama.toLowerCase().includes(q) ||
      f.kategori.toLowerCase().includes(q) ||
      f.rumus.toLowerCase().includes(q) ||
      f.caraCepat.toLowerCase().includes(q)
    ).slice(0, 4);

    const questions = ALL_QUESTIONS.filter(qu => 
      qu.pertanyaan.toLowerCase().includes(q) ||
      qu.materi.toLowerCase().includes(q) ||
      qu.konteksSMK.toLowerCase().includes(q)
    ).slice(0, 4);

    return { lessons, formulas, questions };
  }, [query]);

  if (!isOpen) return null;

  const handleSelectLesson = (lessonId: string, kelas: 10 | 11 | 12) => {
    if (setSelectedLessonId) setSelectedLessonId(lessonId);
    if (kelas === 10) setActiveTab('materi-x');
    else if (kelas === 11) setActiveTab('materi-xi');
    else setActiveTab('materi-xii');
    onClose();
  };

  const handleSelectFormula = () => {
    setActiveTab('rumus-cepat');
    onClose();
  };

  const handleSelectQuestion = () => {
    setActiveTab('bank-soal');
    onClose();
  };

  const totalResults = results.lessons.length + results.formulas.length + results.questions.length;

  return (
    <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-50 flex items-start justify-center pt-20 p-4">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150 flex flex-col max-h-[80vh]">
        
        {/* Search Input Bar */}
        <div className="p-4 border-b border-slate-200 flex items-center space-x-3 bg-slate-50">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ketik kata kunci: matriks, diferensial, gearbox, anuitas, trigonometri..."
            className="flex-1 bg-transparent border-none text-sm text-slate-900 placeholder-slate-400 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-slate-400 hover:text-slate-600 rounded-lg text-xs"
            >
              Hapus
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
          
          {!query.trim() ? (
            <div className="py-8 text-center text-slate-400 space-y-2">
              <Search className="w-8 h-8 mx-auto text-slate-300" />
              <p className="font-semibold text-slate-600">Pusat Pencarian Cepat TKA Matematika</p>
              <p className="text-[11px]">Cari dari 72+ materi kurikulum, 25+ rumus cepat, dan 300+ butir bank soal.</p>
            </div>
          ) : totalResults === 0 ? (
            <div className="py-8 text-center text-slate-400 space-y-1">
              <p className="font-bold text-slate-700">Tidak ada hasil ditemukan untuk "{query}"</p>
              <p className="text-[11px]">Coba gunakan kata kunci umum seperti: logaritma, matriks, integral, sudut, bunga.</p>
            </div>
          ) : (
            <div className="space-y-4">
              
              {/* Lessons Results */}
              {results.lessons.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Modul Materi Pembelajaran
                  </span>
                  {results.lessons.map((l) => (
                    <div
                      key={l.id}
                      onClick={() => handleSelectLesson(l.id, l.kelas)}
                      className="p-3 rounded-xl bg-slate-50 hover:bg-indigo-50 border border-slate-200/80 hover:border-indigo-300 transition-colors cursor-pointer flex items-center justify-between group"
                    >
                      <div className="flex items-center space-x-3 truncate">
                        <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0">
                          <BookOpen className="w-3.5 h-3.5" />
                        </div>
                        <div className="truncate">
                          <span className="font-bold text-slate-900 group-hover:text-indigo-700 block truncate">{l.judul}</span>
                          <span className="text-[11px] text-slate-500">Kelas {l.kelas} SMK • {l.kategori}</span>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 shrink-0 ml-2" />
                    </div>
                  ))}
                </div>
              )}

              {/* Formulas Results */}
              {results.formulas.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Rumus & Trik Cepat 30 Detik
                  </span>
                  {results.formulas.map((f) => (
                    <div
                      key={f.id}
                      onClick={handleSelectFormula}
                      className="p-3 rounded-xl bg-slate-50 hover:bg-amber-50 border border-slate-200/80 hover:border-amber-300 transition-colors cursor-pointer flex items-center justify-between group"
                    >
                      <div className="flex items-center space-x-3 truncate">
                        <div className="w-7 h-7 rounded-lg bg-amber-500 text-white flex items-center justify-center shrink-0">
                          <Calculator className="w-3.5 h-3.5" />
                        </div>
                        <div className="truncate">
                          <span className="font-bold text-slate-900 group-hover:text-amber-800 block truncate">{f.nama}</span>
                          <span className="text-[11px] text-slate-500 font-mono">{f.rumus}</span>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-amber-600 shrink-0 ml-2" />
                    </div>
                  ))}
                </div>
              )}

              {/* Questions Results */}
              {results.questions.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Bank Soal Terverifikasi
                  </span>
                  {results.questions.map((q) => (
                    <div
                      key={q.id}
                      onClick={handleSelectQuestion}
                      className="p-3 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200/80 hover:border-blue-300 transition-colors cursor-pointer flex items-center justify-between group"
                    >
                      <div className="flex items-center space-x-3 truncate">
                        <div className="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0">
                          <Target className="w-3.5 h-3.5" />
                        </div>
                        <div className="truncate">
                          <span className="font-bold text-slate-900 group-hover:text-blue-700 block truncate">{q.pertanyaan}</span>
                          <span className="text-[11px] text-slate-500">Kelas {q.kelas} • {q.materi} • {q.tingkatKesulitan}</span>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 shrink-0 ml-2" />
                    </div>
                  ))}
                </div>
              )}

            </div>
          )}

        </div>

        {/* Footer info */}
        <div className="p-3 bg-slate-100 border-t border-slate-200 text-[11px] text-slate-500 flex items-center justify-between">
          <span>Gunakan ↑ ↓ untuk memilih • Esc untuk menutup</span>
          <span className="font-bold text-slate-700">TKA Matematika SMK</span>
        </div>

      </div>
    </div>
  );
};
