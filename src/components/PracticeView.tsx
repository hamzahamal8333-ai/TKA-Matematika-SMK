import React, { useState, useMemo } from 'react';
import { Question, UserProgress } from '../types';
import { ALL_QUESTIONS } from '../data/questionsData';
import { 
  PenTool, 
  Filter, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  Star, 
  Zap, 
  Bot, 
  ArrowRight, 
  ArrowLeft, 
  Sparkles, 
  Check, 
  X, 
  Eye, 
  Award
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface PracticeViewProps {
  progress: UserProgress;
  onRecordAnswer: (soalId: string, kelas: 10 | 11 | 12, materi: string, userChoice: string, correctChoice: string) => void;
  onToggleFavorite: (id: string) => void;
  onAskAi: (prompt: string) => void;
}

export const PracticeView: React.FC<PracticeViewProps> = ({
  progress,
  onRecordAnswer,
  onToggleFavorite,
  onAskAi
}) => {
  const [selectedGrade, setSelectedGrade] = useState<string>('Semua');
  const [selectedTopic, setSelectedTopic] = useState<string>('Semua');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('Semua');
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [isInstantCheck, setIsInstantCheck] = useState<boolean>(true);

  // Active quiz session state
  const [isSessionActive, setIsSessionActive] = useState<boolean>(false);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [revealedExplanations, setRevealedExplanations] = useState<Record<string, boolean>>({});
  const [sessionFinished, setSessionFinished] = useState<boolean>(false);

  // Combine default and custom questions
  const pool = useMemo(() => {
    return [...ALL_QUESTIONS, ...progress.customQuestions];
  }, [progress.customQuestions]);

  // Topic options
  const topics = useMemo(() => {
    const set = new Set<string>();
    pool.forEach(q => set.add(q.materi));
    return ['Semua', ...Array.from(set)];
  }, [pool]);

  // Filtered pool
  const filteredQuestions = useMemo(() => {
    return pool.filter((q) => {
      const matchGrade = selectedGrade === 'Semua' || q.kelas.toString() === selectedGrade;
      const matchTopic = selectedTopic === 'Semua' || q.materi === selectedTopic;
      const matchDiff = selectedDifficulty === 'Semua' || q.tingkatKesulitan === selectedDifficulty;
      return matchGrade && matchTopic && matchDiff;
    });
  }, [pool, selectedGrade, selectedTopic, selectedDifficulty]);

  // Questions for the active session (shuffled/sliced)
  const [sessionQuestions, setSessionQuestions] = useState<Question[]>([]);

  const startPractice = () => {
    const shuffled = [...filteredQuestions].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, Math.min(questionCount, shuffled.length));
    if (selected.length === 0) {
      alert('Tidak ada soal yang cocok dengan filter yang dipilih. Silakan ubah filter.');
      return;
    }
    setSessionQuestions(selected);
    setCurrentIndex(0);
    setUserAnswers({});
    setRevealedExplanations({});
    setSessionFinished(false);
    setIsSessionActive(true);
  };

  const handleSelectOption = (questionId: string, optionKey: string) => {
    if (userAnswers[questionId]) return; // locked if answered
    const currentQ = sessionQuestions.find(q => q.id === questionId);
    if (!currentQ) return;

    setUserAnswers(prev => ({ ...prev, [questionId]: optionKey }));
    onRecordAnswer(currentQ.id, currentQ.kelas, currentQ.materi, optionKey, currentQ.jawabanBenar);

    if (isInstantCheck) {
      setRevealedExplanations(prev => ({ ...prev, [questionId]: true }));
      if (optionKey === currentQ.jawabanBenar) {
        confetti({ particleCount: 30, spread: 50, origin: { y: 0.8 } });
      }
    }
  };

  const handleFinishSession = () => {
    setSessionFinished(true);
    confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
  };

  const currentQ = sessionQuestions[currentIndex];

  // Stats calculation
  const totalAnswered = Object.keys(userAnswers).length;
  const correctCount = sessionQuestions.filter(q => userAnswers[q.id] === q.jawabanBenar).length;
  const scorePercent = sessionQuestions.length > 0 ? Math.round((correctCount / sessionQuestions.length) * 100) : 0;

  return (
    <div className="space-y-6 pb-16">
      
      {/* Session Header / Configurator */}
      {!isSessionActive ? (
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div className="space-y-1">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-50 text-cyan-700 text-xs font-semibold border border-cyan-200">
                <PenTool className="w-3.5 h-3.5" />
                <span>Kustomisasi Latihan Mandiri</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                Latihan Soal Adaptif & Mandiri
              </h1>
              <p className="text-xs sm:text-sm text-slate-500">
                Sesuaikan kelas, materi, dan tingkat kesulitan sesuai target belajarmu hari ini.
              </p>
            </div>

            <div className="text-right shrink-0">
              <span className="text-2xl font-black text-indigo-600">{filteredQuestions.length}</span>
              <p className="text-xs text-slate-400">Soal Tersedia</p>
            </div>
          </div>

          {/* Filter Selectors Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Tingkat Kelas */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Tingkat Kelas</label>
              <select
                value={selectedGrade}
                onChange={(e) => setSelectedGrade(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:border-indigo-500"
              >
                <option value="Semua">Semua Kelas (X, XI, XII)</option>
                <option value="10">Kelas X SMK</option>
                <option value="11">Kelas XI SMK</option>
                <option value="12">Kelas XII SMK</option>
              </select>
            </div>

            {/* Topik / Bab Materi */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Topik Materi</label>
              <select
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:border-indigo-500"
              >
                {topics.map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            {/* Tingkat Kesulitan */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Tingkat Kesulitan</label>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:border-indigo-500"
              >
                <option value="Semua">Semua Kesulitan</option>
                <option value="Mudah">Mudah (Dasar)</option>
                <option value="Sedang">Sedang (Standar TKA)</option>
                <option value="Sulit">Sulit (Penalaran)</option>
                <option value="HOTS">🔥 HOTS (Tinggi)</option>
              </select>
            </div>

            {/* Jumlah Soal */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Jumlah Soal</label>
              <select
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:border-indigo-500"
              >
                <option value={5}>5 Soal (Kilat)</option>
                <option value={10}>10 Soal (Standar)</option>
                <option value={15}>15 Soal</option>
                <option value={20}>20 Soal</option>
                <option value={30}>30 Soal (Tryout Mini)</option>
              </select>
            </div>

          </div>

          {/* Mode switch */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <span className="text-xs font-bold text-slate-800">Mode Pembahasan Langsung</span>
              <p className="text-[11px] text-slate-500">Tampilkan kunci dan langkah pembahasan instan segera setelah memilih opsi.</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={isInstantCheck}
                onChange={(e) => setIsInstantCheck(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
            </label>
          </div>

          {/* Start Button */}
          <button
            id="start-practice-btn"
            onClick={startPractice}
            className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl shadow-md shadow-indigo-600/20 transition-all flex items-center justify-center space-x-2"
          >
            <span>Mulai Latihan Sekarang ({Math.min(questionCount, filteredQuestions.length)} Soal)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        /* Active Practice Session */
        <div className="space-y-6">
          
          {/* Top Session Progress Bar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <button
                onClick={() => {
                  if (confirm('Yakin ingin mengakhiri sesi latihan ini?')) {
                    setIsSessionActive(false);
                  }
                }}
                className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                title="Keluar dari Latihan"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <span className="text-xs font-bold text-slate-800">
                  Soal {currentIndex + 1} dari {sessionQuestions.length}
                </span>
                <p className="text-[11px] text-slate-500">
                  Terjawab: {totalAnswered} • Benar: {correctCount}
                </p>
              </div>
            </div>

            {/* Question Selector Dots */}
            <div className="flex items-center space-x-1.5 overflow-x-auto max-w-xs sm:max-w-md py-1">
              {sessionQuestions.map((q, idx) => {
                const ans = userAnswers[q.id];
                const isCurrent = idx === currentIndex;
                const isCorrect = ans === q.jawabanBenar;

                let dotColor = 'bg-slate-200 text-slate-600';
                if (ans) {
                  dotColor = isCorrect ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white';
                }
                if (isCurrent) {
                  dotColor += ' ring-2 ring-indigo-600 ring-offset-1';
                }

                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-7 h-7 rounded-lg text-xs font-bold shrink-0 flex items-center justify-center transition-all ${dotColor}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <button
              onClick={handleFinishSession}
              className="px-3.5 py-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold transition-colors shrink-0"
            >
              Selesai
            </button>
          </div>

          {/* Session Finished Summary Modal / View */}
          {sessionFinished ? (
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-md text-center space-y-5 max-w-xl mx-auto">
              <div className="w-16 h-16 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
                <Award className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Latihan Selesai!
                </h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  Berikut hasil evaluasi dari sesi latihan mandiri Anda:
                </p>
              </div>

              {/* Score breakdown */}
              <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div>
                  <span className="text-2xl font-black text-indigo-600">{scorePercent}%</span>
                  <p className="text-[11px] text-slate-500">Akurasi</p>
                </div>
                <div>
                  <span className="text-2xl font-black text-emerald-600">{correctCount}</span>
                  <p className="text-[11px] text-slate-500">Jawaban Benar</p>
                </div>
                <div>
                  <span className="text-2xl font-black text-rose-600">{sessionQuestions.length - correctCount}</span>
                  <p className="text-[11px] text-slate-500">Jawaban Salah</p>
                </div>
              </div>

              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  onClick={startPractice}
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center space-x-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Ulangi Latihan</span>
                </button>
                <button
                  onClick={() => setIsSessionActive(false)}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors"
                >
                  Ganti Pengaturan
                </button>
              </div>
            </div>
          ) : currentQ ? (
            /* Active Question Card */
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
              
              {/* Question Header */}
              <div className="bg-slate-50 p-4 sm:p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center space-x-2">
                  <span className="px-2.5 py-0.5 text-xs font-bold rounded bg-indigo-100 text-indigo-800">
                    Kelas {currentQ.kelas} SMK
                  </span>
                  <span className="px-2.5 py-0.5 text-xs font-bold rounded bg-slate-200 text-slate-700">
                    {currentQ.materi} • {currentQ.submateri}
                  </span>
                  <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${
                    currentQ.tingkatKesulitan === 'HOTS'
                      ? 'bg-rose-100 text-rose-800'
                      : currentQ.tingkatKesulitan === 'Sulit'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    {currentQ.tingkatKesulitan}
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

              <div className="p-5 sm:p-7 space-y-6">
                
                {/* Stimulus SMK Nyata */}
                {currentQ.stimulus && (
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700 leading-relaxed italic">
                    <strong className="text-slate-900 not-italic block mb-1">Konteks Kejuruan ({currentQ.konteksSMK}):</strong>
                    {currentQ.stimulus}
                  </div>
                )}

                {/* Pertanyaan */}
                <h2 className="text-sm sm:text-base font-bold text-slate-900 leading-relaxed">
                  {currentQ.pertanyaan}
                </h2>

                {/* Options List */}
                <div className="space-y-2.5">
                  {currentQ.pilihan.map((opt) => {
                    const isSelected = userAnswers[currentQ.id] === opt.id;
                    const isAnswered = !!userAnswers[currentQ.id];
                    const isCorrect = currentQ.jawabanBenar === opt.id;

                    let btnClasses = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800';

                    if (isAnswered) {
                      if (isCorrect) {
                        btnClasses = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold';
                      } else if (isSelected && !isCorrect) {
                        btnClasses = 'border-rose-500 bg-rose-50 text-rose-900 line-through';
                      } else {
                        btnClasses = 'border-slate-200 bg-white text-slate-400 opacity-60';
                      }
                    } else if (isSelected) {
                      btnClasses = 'border-indigo-600 bg-indigo-50 text-indigo-900 font-bold';
                    }

                    return (
                      <button
                        key={opt.id}
                        disabled={isAnswered}
                        onClick={() => handleSelectOption(currentQ.id, opt.id)}
                        className={`w-full text-left p-4 rounded-xl border text-xs sm:text-sm transition-all flex items-center justify-between ${btnClasses}`}
                      >
                        <div className="flex items-center space-x-3">
                          <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                            isSelected || (isAnswered && isCorrect)
                              ? 'bg-indigo-600 text-white'
                              : 'bg-slate-100 text-slate-600'
                          }`}>
                            {opt.id}
                          </span>
                          <span>{opt.teks}</span>
                        </div>

                        {isAnswered && isCorrect && <Check className="w-5 h-5 text-emerald-600 shrink-0 ml-2" />}
                        {isAnswered && isSelected && !isCorrect && <X className="w-5 h-5 text-rose-600 shrink-0 ml-2" />}
                      </button>
                    );
                  })}
                </div>

                {/* Instant Explanation Box */}
                {revealedExplanations[currentQ.id] && (
                  <div className="space-y-3 pt-2">
                    <div className="p-4 rounded-xl bg-slate-900 text-white space-y-2">
                      <div className="flex items-center justify-between text-xs font-bold text-amber-400">
                        <span>Kunci Jawaban: ({currentQ.jawabanBenar})</span>
                        <span>{currentQ.levelTaksonomi}</span>
                      </div>
                      <p className="text-xs text-slate-300 font-mono whitespace-pre-line leading-relaxed bg-slate-950/80 p-3 rounded border border-slate-800">
                        {currentQ.pembahasan}
                      </p>
                    </div>

                    {currentQ.trikCepat && (
                      <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex items-start space-x-2 text-xs text-amber-900">
                        <Zap className="w-4 h-4 text-amber-600 fill-amber-600 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-amber-950">Trik Kilat: </strong>
                          <span>{currentQ.trikCepat}</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Bottom Actions Bar */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <button
                    disabled={currentIndex === 0}
                    onClick={() => setCurrentIndex(prev => prev - 1)}
                    className="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 flex items-center space-x-1 disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Sebelumnya</span>
                  </button>

                  <button
                    onClick={() => onAskAi(`Tolong jelaskan secara langkah demi langkah cara menyelesaikan soal TKA berikut:\n"${currentQ.pertanyaan}"\nPilihan: ${currentQ.pilihan.map(p => `${p.id}. ${p.teks}`).join(', ')}`)}
                    className="px-3 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center space-x-1.5 border border-indigo-200"
                  >
                    <Bot className="w-4 h-4" />
                    <span className="hidden sm:inline">Tanya AI Soal Ini</span>
                  </button>

                  {currentIndex < sessionQuestions.length - 1 ? (
                    <button
                      onClick={() => setCurrentIndex(prev => prev + 1)}
                      className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center space-x-1"
                    >
                      <span>Berikutnya</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      onClick={handleFinishSession}
                      className="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold"
                    >
                      Selesai & Lihat Skor
                    </button>
                  )}
                </div>

              </div>

            </div>
          ) : null}

        </div>
      )}

    </div>
  );
};
