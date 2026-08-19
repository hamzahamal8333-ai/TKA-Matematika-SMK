import React, { useState, useMemo } from 'react';
import { Question, UserProgress } from '../types';
import { ALL_QUESTIONS } from '../data/questionsData';
import { 
  Target, 
  Search, 
  Filter, 
  Star, 
  Copy, 
  Check, 
  Eye, 
  Download, 
  BookOpen, 
  Sparkles,
  Bot
} from 'lucide-react';

interface BankSoalViewProps {
  progress: UserProgress;
  onToggleFavorite: (id: string) => void;
  onAskAi: (prompt: string) => void;
}

export const BankSoalView: React.FC<BankSoalViewProps> = ({
  progress,
  onToggleFavorite,
  onAskAi
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedGrade, setSelectedGrade] = useState<string>('Semua');
  const [selectedTopic, setSelectedTopic] = useState<string>('Semua');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('Semua');
  const [selectedTaxonomy, setSelectedTaxonomy] = useState<string>('Semua');
  const [previewQuestion, setPreviewQuestion] = useState<Question | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Combine default with custom added questions
  const fullBank = useMemo(() => {
    return [...ALL_QUESTIONS, ...progress.customQuestions];
  }, [progress.customQuestions]);

  const topics = useMemo(() => {
    const s = new Set<string>();
    fullBank.forEach(q => s.add(q.materi));
    return ['Semua', ...Array.from(s)];
  }, [fullBank]);

  const filteredQuestions = useMemo(() => {
    return fullBank.filter((q) => {
      const matchGrade = selectedGrade === 'Semua' || q.kelas.toString() === selectedGrade;
      const matchTopic = selectedTopic === 'Semua' || q.materi === selectedTopic;
      const matchDiff = selectedDifficulty === 'Semua' || q.tingkatKesulitan === selectedDifficulty;
      const matchTax = selectedTaxonomy === 'Semua' || q.levelTaksonomi.includes(selectedTaxonomy);
      const matchQuery = searchQuery === '' ||
        q.pertanyaan.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.materi.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.submateri.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.stimulus.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.konteksSMK.toLowerCase().includes(searchQuery.toLowerCase());

      return matchGrade && matchTopic && matchDiff && matchTax && matchQuery;
    });
  }, [fullBank, selectedGrade, selectedTopic, selectedDifficulty, selectedTaxonomy, searchQuery]);

  const handleCopyQuestion = (q: Question) => {
    const text = `[TKA MATEMATIKA SMK - KELAS ${q.kelas}]\nTopik: ${q.materi} (${q.submateri})\nKonteks: ${q.konteksSMK}\n\nSoal:\n${q.pertanyaan}\n\nPilihan:\n${q.pilihan.map(p => `${p.id}. ${p.teks}`).join('\n')}\n\nKunci Jawaban: ${q.jawabanBenar}\nPembahasan:\n${q.pembahasan}`;
    navigator.clipboard.writeText(text);
    setCopiedId(q.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(filteredQuestions, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `bank_soal_tka_smk_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="space-y-6 pb-16">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-lg space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold border border-indigo-500/30">
              <Target className="w-3.5 h-3.5" />
              <span>Pusat Repositori Soal Terverifikasi</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Bank Soal TKA Matematika SMK
            </h1>
            <p className="text-xs sm:text-sm text-slate-300">
              Database komprehensif 300+ butir soal Kelas X, XI, XII lengkap dengan stimulus kejuruan, opsi terstandar, dan kunci pembahasan.
            </p>
          </div>

          <div className="flex items-center space-x-3 shrink-0">
            <button
              onClick={handleExportJSON}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold flex items-center space-x-2 transition-colors"
              title="Unduh Soal Terfilter dalam format JSON"
            >
              <Download className="w-4 h-4" />
              <span>Ekspor Soal ({filteredQuestions.length})</span>
            </button>
          </div>
        </div>

        {/* Global Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari kata kunci soal, topik, kejuruan (contoh: matriks, diferensial, gearbox, anuitas)..."
            className="w-full pl-10 pr-4 py-3 bg-slate-800/90 border border-slate-700 rounded-xl text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-indigo-400 transition-colors"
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

      {/* Filter Matrix Controls */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs grid grid-cols-2 sm:grid-cols-4 gap-3">
        
        <div className="space-y-1">
          <label className="text-[11px] font-bold text-slate-500 uppercase">Tingkat Kelas</label>
          <select
            value={selectedGrade}
            onChange={(e) => setSelectedGrade(e.target.value)}
            className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800"
          >
            <option value="Semua">Semua Kelas</option>
            <option value="10">Kelas X</option>
            <option value="11">Kelas XI</option>
            <option value="12">Kelas XII</option>
          </select>
        </div>

        <div className="space-y-1">
          <label className="text-[11px] font-bold text-slate-500 uppercase">Materi Pokok</label>
          <select
            value={selectedTopic}
            onChange={(e) => setSelectedTopic(e.target.value)}
            className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800"
          >
            {topics.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        <div className="space-y-1">
          <label className="text-[11px] font-bold text-slate-500 uppercase">Tingkat Kesulitan</label>
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800"
          >
            <option value="Semua">Semua Kesulitan</option>
            <option value="Mudah">Mudah</option>
            <option value="Sedang">Sedang</option>
            <option value="Sulit">Sulit</option>
            <option value="HOTS">🔥 HOTS</option>
          </select>
        </div>

        <div className="space-y-1">
          <label className="text-[11px] font-bold text-slate-500 uppercase">Level Taksonomi</label>
          <select
            value={selectedTaxonomy}
            onChange={(e) => setSelectedTaxonomy(e.target.value)}
            className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800"
          >
            <option value="Semua">Semua Level</option>
            <option value="Level 1">Level 1 (Pemahaman)</option>
            <option value="Level 2">Level 2 (Penerapan)</option>
            <option value="Level 3">Level 3 (Penalaran)</option>
            <option value="Level 4">Level 4 (HOTS)</option>
          </select>
        </div>

      </div>

      {/* Questions List Table / Cards */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-500 px-1">
          <span>Menampilkan <strong>{filteredQuestions.length}</strong> butir soal</span>
        </div>

        <div className="space-y-3">
          {filteredQuestions.map((q, idx) => {
            const isFav = progress.favorit.soal.includes(q.id);

            return (
              <div
                key={q.id}
                className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 hover:border-indigo-400/50 hover:shadow-xs transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-indigo-100 text-indigo-800">
                      Kelas {q.kelas}
                    </span>
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-slate-100 text-slate-700">
                      {q.materi}
                    </span>
                    <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${
                      q.tingkatKesulitan === 'HOTS'
                        ? 'bg-rose-100 text-rose-800'
                        : q.tingkatKesulitan === 'Sulit'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      {q.tingkatKesulitan}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium">
                      Konteks: {q.konteksSMK}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm font-semibold text-slate-900 line-clamp-2">
                    {q.pertanyaan}
                  </p>
                </div>

                <div className="flex items-center space-x-2 shrink-0 self-end md:self-auto">
                  <button
                    onClick={() => handleCopyQuestion(q)}
                    className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                    title="Salin Teks Soal & Pembahasan"
                  >
                    {copiedId === q.id ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  </button>

                  <button
                    onClick={() => onToggleFavorite(q.id)}
                    className={`p-2 rounded-lg transition-colors ${
                      isFav ? 'text-amber-500 bg-amber-50' : 'text-slate-400 hover:text-amber-500 hover:bg-slate-100'
                    }`}
                    title="Simpan ke Favorit"
                  >
                    <Star className={`w-4 h-4 ${isFav ? 'fill-amber-500' : ''}`} />
                  </button>

                  <button
                    onClick={() => setPreviewQuestion(q)}
                    className="px-3.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold rounded-xl flex items-center space-x-1.5 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Lihat Rinci</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal Detail Preview Soal */}
      {previewQuestion && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">
            
            {/* Modal Header */}
            <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
              <div>
                <span className="text-xs text-amber-400 font-bold">
                  Kelas {previewQuestion.kelas} SMK • {previewQuestion.materi} ({previewQuestion.submateri})
                </span>
                <h3 className="text-sm font-bold text-slate-100 mt-0.5">
                  ID: {previewQuestion.id} • {previewQuestion.levelTaksonomi}
                </h3>
              </div>
              <button
                onClick={() => setPreviewQuestion(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                ✕
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto space-y-4 text-xs sm:text-sm">
              
              {/* Stimulus */}
              {previewQuestion.stimulus && (
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 italic">
                  <strong className="not-italic text-slate-900 block mb-1">Konteks SMK ({previewQuestion.konteksSMK}):</strong>
                  {previewQuestion.stimulus}
                </div>
              )}

              {/* Soal */}
              <p className="font-bold text-slate-900 leading-relaxed text-sm sm:text-base">
                {previewQuestion.pertanyaan}
              </p>

              {/* Pilihan Jawaban */}
              <div className="space-y-2">
                {previewQuestion.pilihan.map((p) => (
                  <div
                    key={p.id}
                    className={`p-3 rounded-xl border flex items-center justify-between ${
                      p.id === previewQuestion.jawabanBenar
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold'
                        : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    <span><strong>{p.id}.</strong> {p.teks}</span>
                    {p.id === previewQuestion.jawabanBenar && (
                      <span className="text-[11px] bg-emerald-600 text-white px-2 py-0.5 rounded">Kunci Jawaban</span>
                    )}
                  </div>
                ))}
              </div>

              {/* Pembahasan Rinci */}
              <div className="p-4 rounded-xl bg-slate-900 text-white space-y-2">
                <span className="text-xs font-bold text-amber-400">Langkah Pembahasan:</span>
                <p className="font-mono text-xs text-slate-200 whitespace-pre-line leading-relaxed bg-slate-950 p-3 rounded">
                  {previewQuestion.pembahasan}
                </p>
              </div>

              {/* Trik Cepat */}
              {previewQuestion.trikCepat && (
                <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs">
                  <strong>Trik Cepat: </strong> {previewQuestion.trikCepat}
                </div>
              )}

            </div>

            {/* Modal Footer */}
            <div className="bg-slate-50 p-4 border-t border-slate-200 flex items-center justify-between">
              <button
                onClick={() => {
                  onAskAi(`Jelaskan cara menyelesaikan soal ini secara detail:\n"${previewQuestion.pertanyaan}"`);
                  setPreviewQuestion(null);
                }}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center space-x-1"
              >
                <Bot className="w-4 h-4" />
                <span>Konsultasikan dengan AI</span>
              </button>

              <button
                onClick={() => setPreviewQuestion(null)}
                className="px-4 py-2 bg-slate-800 text-white text-xs font-bold rounded-xl"
              >
                Tutup
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
