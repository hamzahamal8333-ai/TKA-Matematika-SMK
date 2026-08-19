import React, { useState, useMemo } from 'react';
import { Question, UserProgress } from '../types';
import { ALL_QUESTIONS } from '../data/questionsData';
import { 
  Flame, 
  Award, 
  CheckCircle2, 
  XCircle, 
  Star, 
  Zap, 
  Bot, 
  ArrowRight, 
  Check, 
  X,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface DailyQuestionsViewProps {
  progress: UserProgress;
  onRecordAnswer: (soalId: string, kelas: 10 | 11 | 12, materi: string, userChoice: string, correctChoice: string) => void;
  onToggleFavorite: (id: string) => void;
  onAskAi: (prompt: string) => void;
}

export const DailyQuestionsView: React.FC<DailyQuestionsViewProps> = ({
  progress,
  onRecordAnswer,
  onToggleFavorite,
  onAskAi
}) => {
  // Deterministic daily set based on date
  const dailyQuestions = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    let hash = 0;
    for (let i = 0; i < today.length; i++) {
      hash = (hash << 5) - hash + today.charCodeAt(i);
      hash |= 0;
    }
    const startIdx = Math.abs(hash) % (ALL_QUESTIONS.length - 10);
    return ALL_QUESTIONS.slice(startIdx, startIdx + 5);
  }, []);

  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [currentIdx, setCurrentIdx] = useState<number>(0);

  const handleSelectOption = (q: Question, optId: string) => {
    if (userAnswers[q.id]) return;
    setUserAnswers(prev => ({ ...prev, [q.id]: optId }));
    onRecordAnswer(q.id, q.kelas, q.materi, optId, q.jawabanBenar);

    if (optId === q.jawabanBenar) {
      confetti({ particleCount: 30, spread: 50, origin: { y: 0.8 } });
    }
  };

  const answeredCount = Object.keys(userAnswers).length;
  const correctCount = dailyQuestions.filter(q => userAnswers[q.id] === q.jawabanBenar).length;
  const isCompleted = answeredCount === dailyQuestions.length;

  const currentQ = dailyQuestions[currentIdx];

  return (
    <div className="space-y-6 pb-16">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-orange-950 via-slate-900 to-amber-950 text-white p-6 sm:p-8 rounded-2xl border border-orange-900/50 shadow-xl space-y-3">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-orange-500/20 text-orange-300 text-xs font-semibold border border-orange-500/30">
            <Flame className="w-3.5 h-3.5 fill-orange-500 text-orange-500" />
            <span>Tantangan Disiplin Harian (5 Soal)</span>
          </div>
          <div className="flex items-center space-x-1 text-amber-400 text-xs font-black">
            <Flame className="w-4 h-4 fill-amber-400" />
            <span>Streak {progress.streakHari} Hari</span>
          </div>
        </div>

        <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
          ⭐ Soal Hari Ini (Daily Drill TKA)
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
          Kerjakan 5 butir soal pilihan setiap hari untuk menjaga ketajaman penalaran, mengingat rumus, dan mempertahankan momentum belajar menuju TKA.
        </p>
      </div>

      {/* Daily Progress & Tabs */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-slate-900">
            Progres Latihan Hari Ini
          </span>
          <p className="text-xs text-slate-500">
            {answeredCount} dari 5 Soal Terjawab • {correctCount} Benar
          </p>
        </div>

        {/* 5 Number Dots */}
        <div className="flex items-center space-x-2">
          {dailyQuestions.map((q, idx) => {
            const ans = userAnswers[q.id];
            const isCurr = idx === currentIdx;
            const isRight = ans === q.jawabanBenar;

            let dot = 'bg-slate-100 text-slate-700 border-slate-200';
            if (ans) {
              dot = isRight ? 'bg-emerald-500 text-white font-bold' : 'bg-rose-500 text-white font-bold';
            }
            if (isCurr) {
              dot += ' ring-2 ring-orange-500 ring-offset-2';
            }

            return (
              <button
                key={q.id}
                onClick={() => setCurrentIdx(idx)}
                className={`w-9 h-9 rounded-xl text-xs font-bold border flex items-center justify-center transition-all ${dot}`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Completion Trophy Card */}
      {isCompleted && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto">
            <Sparkles className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-emerald-950">
            Tantangan Harian Tuntas! 🎉
          </h2>
          <p className="text-xs text-emerald-800">
            Hebat! Anda berhasil menjawab <strong>{correctCount} dari 5 soal</strong> dengan benar. Streak Anda bertambah menjadi <strong>{progress.streakHari} hari</strong>!
          </p>
        </div>
      )}

      {/* Active Question Card */}
      {currentQ && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 sm:p-7 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 text-xs font-bold rounded bg-orange-100 text-orange-800">
                Soal #{currentIdx + 1}
              </span>
              <span className="px-2.5 py-0.5 text-xs font-bold rounded bg-slate-100 text-slate-700">
                Kelas {currentQ.kelas} • {currentQ.materi}
              </span>
              <span className="text-xs text-slate-400 font-medium hidden sm:inline">
                {currentQ.konteksSMK}
              </span>
            </div>

            <button
              onClick={() => onToggleFavorite(currentQ.id)}
              className={`p-2 rounded-lg transition-colors ${
                progress.favorit.soal.includes(currentQ.id) 
                  ? 'text-amber-500 bg-amber-50' 
                  : 'text-slate-400 hover:text-amber-500 hover:bg-slate-100'
              }`}
              title="Simpan Soal ke Favorit"
            >
              <Star className={`w-4 h-4 ${progress.favorit.soal.includes(currentQ.id) ? 'fill-amber-500' : ''}`} />
            </button>
          </div>

          {currentQ.stimulus && (
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 italic leading-relaxed">
              <strong className="not-italic text-slate-900 block mb-1">Stimulus SMK:</strong>
              {currentQ.stimulus}
            </div>
          )}

          <h2 className="text-sm sm:text-base font-bold text-slate-900 leading-relaxed">
            {currentQ.pertanyaan}
          </h2>

          <div className="space-y-2.5">
            {currentQ.pilihan.map((opt) => {
              const isSelected = userAnswers[currentQ.id] === opt.id;
              const isAnswered = !!userAnswers[currentQ.id];
              const isCorrect = currentQ.jawabanBenar === opt.id;

              let style = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800';

              if (isAnswered) {
                if (isCorrect) {
                  style = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold';
                } else if (isSelected && !isCorrect) {
                  style = 'border-rose-500 bg-rose-50 text-rose-900 line-through';
                } else {
                  style = 'border-slate-200 bg-white text-slate-400 opacity-60';
                }
              }

              return (
                <button
                  key={opt.id}
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(currentQ, opt.id)}
                  className={`w-full text-left p-4 rounded-xl border text-xs sm:text-sm transition-all flex items-center justify-between ${style}`}
                >
                  <div className="flex items-center space-x-3">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                      isSelected || (isAnswered && isCorrect)
                        ? 'bg-orange-500 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {opt.id}
                    </span>
                    <span>{opt.teks}</span>
                  </div>
                  {isAnswered && isCorrect && <Check className="w-4 h-4 text-emerald-600 shrink-0" />}
                  {isAnswered && isSelected && !isCorrect && <X className="w-4 h-4 text-rose-600 shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Detailed explanation when answered */}
          {userAnswers[currentQ.id] && (
            <div className="space-y-3 pt-2">
              <div className="p-4 rounded-xl bg-slate-900 text-white space-y-2 text-xs">
                <div className="flex items-center justify-between font-bold text-amber-400">
                  <span>Kunci Jawaban: ({currentQ.jawabanBenar})</span>
                  <span>{currentQ.levelTaksonomi}</span>
                </div>
                <p className="font-mono text-slate-300 whitespace-pre-line leading-relaxed bg-slate-950 p-3 rounded">
                  {currentQ.pembahasan}
                </p>
              </div>

              {currentQ.trikCepat && (
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                  <strong>Trik Kilat: </strong> {currentQ.trikCepat}
                </div>
              )}
            </div>
          )}

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx(prev => prev - 1)}
              className="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Sebelumnya
            </button>

            <button
              onClick={() => onAskAi(`Tolong jelaskan secara rinci soal tantangan harian ini:\n"${currentQ.pertanyaan}"`)}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center space-x-1"
            >
              <Bot className="w-4 h-4" />
              <span>Tanya AI</span>
            </button>

            {currentIdx < dailyQuestions.length - 1 && (
              <button
                onClick={() => setCurrentIdx(prev => prev + 1)}
                className="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold"
              >
                Soal Berikutnya
              </button>
            )}
          </div>

        </div>
      )}

    </div>
  );
};
