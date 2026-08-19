import React, { useState } from 'react';
import { QuickFormula, UserProgress } from '../types';
import { QUICK_FORMULAS_DATA } from '../data/quickFormulasData';
import { 
  Calculator, 
  Search, 
  Star, 
  Zap, 
  Copy, 
  Check, 
  Bot, 
  BookOpen,
  Filter
} from 'lucide-react';

interface QuickFormulaViewProps {
  progress: UserProgress;
  onToggleFavorite: (id: string) => void;
  onAskAi: (prompt: string) => void;
}

export const QuickFormulaView: React.FC<QuickFormulaViewProps> = ({
  progress,
  onToggleFavorite,
  onAskAi
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = [
    'Semua',
    'Bilangan',
    'Aljabar',
    'Fungsi',
    'Geometri',
    'Barisan',
    'Matriks',
    'Trigonometri',
    'Statistika',
    'Peluang',
    'Limit',
    'Turunan',
    'Integral',
    'Keuangan'
  ];

  const filteredFormulas = QUICK_FORMULAS_DATA.filter((formula) => {
    const matchCategory = selectedCategory === 'Semua' || formula.kategori === selectedCategory;
    const matchQuery = searchQuery === '' || 
      formula.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      formula.rumus.toLowerCase().includes(searchQuery.toLowerCase()) ||
      formula.keteranganSimbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      formula.caraCepat.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchQuery;
  });

  const handleCopy = (formula: QuickFormula) => {
    navigator.clipboard.writeText(`${formula.nama}: ${formula.rumus}`);
    setCopiedId(formula.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6 pb-16">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-lg space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold border border-amber-500/30">
              <Calculator className="w-3.5 h-3.5" />
              <span>13 Kategori Rumus Esensial TKA</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Koleksi Rumus Cepat & Trik Kilat 30 Detik
            </h1>
            <p className="text-xs sm:text-sm text-slate-300">
              Lengkap dengan penjelasan simbol, contoh perhitungan praktis, dan jalan pintas menyelesaikan soal TKA.
            </p>
          </div>

          <div className="text-right shrink-0">
            <span className="text-3xl font-black text-amber-400">{QUICK_FORMULAS_DATA.length}</span>
            <p className="text-xs text-slate-400 font-medium">Formula Terverifikasi</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="search-formula-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari rumus, nama konsep, atau kata kunci (contoh: Vieta, L'Hopital, Anuitas, Limit)..."
            className="w-full pl-10 pr-4 py-3 bg-slate-800/90 border border-slate-700 rounded-xl text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-amber-400 transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
            >
              Hapus
            </button>
          )}
        </div>
      </div>

      {/* 13 Categories Filter Scroll */}
      <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-thin">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            const count = cat === 'Semua' 
              ? QUICK_FORMULAS_DATA.length 
              : QUICK_FORMULAS_DATA.filter(f => f.kategori === cat).length;

            return (
              <button
                key={cat}
                id={`btn-cat-${cat.toLowerCase()}`}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center space-x-1.5 shrink-0 ${
                  isSelected
                    ? 'bg-amber-500 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <span>{cat}</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                  isSelected ? 'bg-amber-600 text-white' : 'bg-slate-200 text-slate-600'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Formula Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredFormulas.map((f) => {
          const isFav = progress.favorit.rumus.includes(f.id);

          return (
            <div
              key={f.id}
              id={`formula-card-${f.id}`}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:border-amber-400/50 hover:shadow-md transition-all duration-200 p-5 space-y-3.5 flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded bg-slate-100 text-slate-700 border border-slate-200">
                        {f.kategori}
                      </span>
                      <span className="text-[11px] text-slate-400 font-medium">Kelas {f.kelas} SMK</span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 mt-1">
                      {f.nama}
                    </h3>
                  </div>

                  <div className="flex items-center space-x-1 shrink-0">
                    <button
                      onClick={() => handleCopy(f)}
                      className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                      title="Salin Rumus"
                    >
                      {copiedId === f.id ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={() => onToggleFavorite(f.id)}
                      className={`p-2 rounded-lg transition-colors ${
                        isFav ? 'text-amber-500 bg-amber-50' : 'text-slate-400 hover:text-amber-500 hover:bg-slate-100'
                      }`}
                      title={isFav ? 'Hapus dari Favorit' : 'Simpan Rumus'}
                    >
                      <Star className={`w-4 h-4 ${isFav ? 'fill-amber-500 text-amber-500' : ''}`} />
                    </button>
                  </div>
                </div>

                {/* Formula Highlight Box */}
                <div className="p-3.5 rounded-xl bg-slate-950 text-amber-300 font-mono text-xs sm:text-sm font-bold border border-slate-800 my-2 overflow-x-auto">
                  {f.rumus}
                </div>

                {/* Symbol explanation */}
                <p className="text-xs text-slate-600 leading-relaxed">
                  <strong className="text-slate-800">Keterangan: </strong>
                  {f.keteranganSimbol}
                </p>

                {/* Example calculation */}
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700 mt-2 space-y-1">
                  <span className="font-bold text-slate-900 block text-[11px] uppercase tracking-wider">
                    Contoh Perhitungan:
                  </span>
                  <p className="font-mono text-[11px] text-slate-800 leading-relaxed">
                    {f.contohSoal}
                  </p>
                </div>

                {/* Cara Cepat 30 Detik */}
                <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200 text-xs text-amber-900 mt-2 flex items-start space-x-2">
                  <Zap className="w-4 h-4 text-amber-600 fill-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-amber-950">Cara Cepat TKA: </strong>
                    <span>{f.caraCepat}</span>
                  </div>
                </div>
              </div>

              {/* Bottom AI Tutor helper */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] text-slate-400 font-medium">TKA Matematika SMK</span>
                <button
                  onClick={() => onAskAi(`Tolong jelaskan secara mendalam rumus "${f.nama}" (${f.rumus}) dan berikan 2 variasi soal TKA SMK beserta trik cepatnya!`)}
                  className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center space-x-1"
                >
                  <Bot className="w-3.5 h-3.5" />
                  <span>Tanya AI Rumus Ini</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredFormulas.length === 0 && (
        <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 space-y-3">
          <Calculator className="w-8 h-8 text-slate-400 mx-auto" />
          <p className="text-sm font-semibold text-slate-700">Rumus tidak ditemukan</p>
          <p className="text-xs text-slate-400">Coba ubah kata kunci pencarian atau pilih kategori "Semua".</p>
        </div>
      )}

    </div>
  );
};
