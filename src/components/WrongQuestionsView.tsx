import React, { useState } from 'react';
import { UserProgress, Question } from '../types';
import { ALL_QUESTIONS } from '../data/questionsData';
import { 
  XCircle, 
  RotateCcw, 
  CheckCircle2, 
  Bot, 
  Star, 
  Zap, 
  Sparkles, 
  Check, 
  X 
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface WrongQuestionsViewProps {
  progress: UserProgress;
  onRecordAnswer: (soalId: string, kelas: 10 | 11 | 12, materi: string, userChoice: string, correctChoice: string) => void;
  onToggleFavorite: (id: string) => void;
  onAskAi: (prompt: string) => void;
}

export const WrongQuestionsView: React.FC<WrongQuestionsViewProps> = ({
  progress,
  onRecordAnswer,
  onToggleFavorite,
  onAskAi
}) => {
  const [retakeAnswers, setRetakeAnswers] = useState<Record<string, string>>({});
  const [showRetakeForm, setShowRetakeForm] = useState<Record<string, boolean>>({});

  // Match wrong question records to full questions
  const wrongRecords = progress.soalSalahList;
  const questionsMap = new Map<string, Question>();
  [...ALL_QUESTIONS, ...progress.customQuestions].forEach(q => questionsMap.set(q.id, q));

  const handleRetakeOption = (q: Question, optId: string) => {
    setRetakeAnswers(prev => ({ ...prev, [q.id]: optId }));
    onRecordAnswer(q.id, q.kelas, q.materi, optId, q.jawabanBenar);

    if (optId === q.jawabanBenar) {
      confetti({ particleCount: 40, spread: 60, origin: { y: 0.8 } });
    }
  };

  return (
    <div className="space-y-6 pb-16">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-rose-950 via-slate-900 to-indigo-950 text-white p-6 sm:p-8 rounded-2xl border border-rose-900/50 shadow-xl space-y-3">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-semibold border border-rose-500/30">
          <XCircle className="w-3.5 h-3.5 text-rose-400" />
          <span>Klinik Evaluasi & Remedial Mandiri</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
          ❌ Soal yang Salah & Klinik Remedial
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
          Belajar dari kesalahan adalah kunci nilai 900+ di TKA. Evaluasi soal yang pernah Anda jawab salah, pelajari trik penyelesaiannya, dan coba kerjakan ulang hingga tuntas.
        </p>
      </div>

      {/* Summary Stat */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
        <div>
          <span className="text-xs font-bold text-slate-800">
            Daftar Soal yang Perlu Diperbaiki
          </span>
          <p className="text-xs text-slate-500">
            {wrongRecords.length === 0 
              ? '🎉 Luar biasa! Tidak ada soal yang salah saat ini.' 
              : `Terdapat ${wrongRecords.length} butir soal yang tercatat pernah salah.`}
          </p>
        </div>

        <span className="px-3 py-1 text-xs font-bold rounded-full bg-rose-100 text-rose-800 border border-rose-200">
          {wrongRecords.length} Butir Soal
        </span>
      </div>

      {/* Wrong Questions List */}
      {wrongRecords.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 space-y-3">
          <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
          <h3 className="text-base font-bold text-slate-900">Klinik Soal Bersih!</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Semua soal latihan telah Anda jawab dengan benar atau sudah berhasil diperbaiki. Terus pertahankan performa prima ini!
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {wrongRecords.map((rec, idx) => {
            const q = questionsMap.get(rec.soalId);
            if (!q) return null;

            const isRetakeOpen = showRetakeForm[q.id];
            const retakeAns = retakeAnswers[q.id];
            const isRetakeCorrect = retakeAns === q.jawabanBenar;

            return (
              <div
                key={rec.soalId + idx}
                className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div className="flex items-center space-x-2">
                    <span className="px-2.5 py-0.5 text-xs font-bold rounded bg-rose-100 text-rose-800">
                      Soal #{idx + 1}
                    </span>
                    <span className="px-2.5 py-0.5 text-xs font-bold rounded bg-slate-100 text-slate-700">
                      Kelas {q.kelas} • {q.materi}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      {new Date(rec.timestamp).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setShowRetakeForm(prev => ({ ...prev, [q.id]: !prev[q.id] }))}
                      className="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center space-x-1.5 transition-colors border border-indigo-200"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{isRetakeOpen ? 'Tutup Retake' : 'Coba Lagi (Retake)'}</span>
                    </button>

                    <button
                      onClick={() => onToggleFavorite(q.id)}
                      className={`p-2 rounded-lg transition-colors ${
                        progress.favorit.soal.includes(q.id) ? 'text-amber-500 bg-amber-50' : 'text-slate-400 hover:bg-slate-100'
                      }`}
                    >
                      <Star className={`w-4 h-4 ${progress.favorit.soal.includes(q.id) ? 'fill-amber-500' : ''}`} />
                    </button>
                  </div>
                </div>

                {/* Stimulus & Question */}
                {q.stimulus && (
                  <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200 italic">
                    <strong className="not-italic text-slate-800">Konteks: </strong>{q.stimulus}
                  </p>
                )}

                <h3 className="text-xs sm:text-sm font-bold text-slate-900 leading-relaxed">
                  {q.pertanyaan}
                </h3>

                {/* Diagnostic Comparison: Pilihan Sebelumnya vs Kunci */}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-slate-500 block text-[10px] font-bold uppercase">Jawaban Siswa (Salah):</span>
                    <span className="font-bold text-rose-600">Opsi ({rec.jawabanSiswa})</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px] font-bold uppercase">Kunci Jawaban Sebenarnya:</span>
                    <span className="font-bold text-emerald-600">Opsi ({rec.jawabanBenar})</span>
                  </div>
                </div>

                {/* Retake Mode Interactive Box */}
                {isRetakeOpen && (
                  <div className="p-4 rounded-xl bg-indigo-50/50 border border-indigo-200 space-y-3">
                    <span className="text-xs font-bold text-indigo-900 block">
                      Pilih Jawaban yang Benar Sekarang:
                    </span>
                    <div className="space-y-2">
                      {q.pilihan.map((opt) => {
                        const isChosen = retakeAns === opt.id;
                        const isRight = q.jawabanBenar === opt.id;

                        let style = 'bg-white border-slate-200 text-slate-800';
                        if (retakeAns) {
                          if (isRight) style = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
                          else if (isChosen && !isRight) style = 'bg-rose-50 border-rose-500 text-rose-900 line-through';
                        }

                        return (
                          <button
                            key={opt.id}
                            disabled={!!retakeAns}
                            onClick={() => handleRetakeOption(q, opt.id)}
                            className={`w-full text-left p-3 rounded-xl border text-xs flex items-center justify-between transition-all ${style}`}
                          >
                            <span><strong>{opt.id}.</strong> {opt.teks}</span>
                            {retakeAns && isRight && <Check className="w-4 h-4 text-emerald-600" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Pembahasan Box */}
                <div className="p-4 rounded-xl bg-slate-900 text-white space-y-2 text-xs">
                  <span className="font-bold text-amber-400">Pembahasan & Titik Rawan Kesalahan:</span>
                  <p className="font-mono text-slate-300 whitespace-pre-line leading-relaxed bg-slate-950 p-3 rounded">
                    {q.pembahasan}
                  </p>
                </div>

                {q.trikCepat && (
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start space-x-2">
                    <Zap className="w-4 h-4 text-amber-600 fill-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <strong>Trik Pencegah Kesalahan: </strong>{q.trikCepat}
                    </div>
                  </div>
                )}

                {/* Bottom Ask AI */}
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">{q.levelTaksonomi}</span>
                  <button
                    onClick={() => onAskAi(`Saya sering salah pada soal topik "${q.materi}". Tolong jelaskan konsep kunci soal ini:\n"${q.pertanyaan}"`)}
                    className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center space-x-1"
                  >
                    <Bot className="w-4 h-4" />
                    <span>Minta Penjelasan AI</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
