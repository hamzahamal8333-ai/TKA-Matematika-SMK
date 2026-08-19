import React, { useState, useMemo } from 'react';
import { Question, UserProgress } from '../types';
import { ALL_QUESTIONS } from '../data/questionsData';
import { 
  Flame, 
  Briefcase, 
  Lightbulb, 
  Bot, 
  Star, 
  Zap, 
  Check, 
  X, 
  ArrowRight,
  Filter,
  Layers
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface HotsViewProps {
  progress: UserProgress;
  onRecordAnswer: (soalId: string, kelas: 10 | 11 | 12, materi: string, userChoice: string, correctChoice: string) => void;
  onToggleFavorite: (id: string) => void;
  onAskAi: (prompt: string) => void;
}

export const HotsView: React.FC<HotsViewProps> = ({
  progress,
  onRecordAnswer,
  onToggleFavorite,
  onAskAi
}) => {
  const [selectedVocational, setSelectedVocational] = useState<string>('Semua');
  const [selectedGrade, setSelectedGrade] = useState<string>('Semua');
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [showHint, setShowHint] = useState<Record<string, boolean>>({});

  const vocationalFields = [
    'Semua',
    'Teknik Otomotif & Kendaraan',
    'Teknik Mesin & Fabrikasi',
    'Teknik Ketenagalistrikan & Elektronika',
    'TKJ & Rekayasa Perangkat Lunak',
    'Akuntansi & Keuangan Lembaga',
    'Bisnis Daring & Pemasaran',
    'Kuliner & Tata Boga',
    'Perhotelan & Pariwisata',
    'Desain Pemodelan & Konstruksi'
  ];

  // Filter HOTS questions
  const hotsQuestions = useMemo(() => {
    return ALL_QUESTIONS.filter((q) => {
      const isHots = q.tingkatKesulitan === 'HOTS' || q.tingkatKesulitan === 'Sulit';
      const matchVoc = selectedVocational === 'Semua' || q.konteksSMK === selectedVocational;
      const matchGrade = selectedGrade === 'Semua' || q.kelas.toString() === selectedGrade;
      return isHots && matchVoc && matchGrade;
    });
  }, [selectedVocational, selectedGrade]);

  const handleSelectOption = (question: Question, optionKey: string) => {
    if (userAnswers[question.id]) return;

    setUserAnswers(prev => ({ ...prev, [question.id]: optionKey }));
    onRecordAnswer(question.id, question.kelas, question.materi, optionKey, question.jawabanBenar);

    if (optionKey === question.jawabanBenar) {
      confetti({ particleCount: 40, spread: 60, origin: { y: 0.8 } });
    }
  };

  return (
    <div className="space-y-6 pb-16">
      
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-rose-950 via-slate-900 to-indigo-950 text-white p-6 sm:p-8 rounded-2xl border border-rose-900/50 shadow-xl space-y-3">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-semibold border border-rose-500/30">
          <Flame className="w-3.5 h-3.5 fill-rose-500" />
          <span>Penalaran & Literasi Numerasi Tingkat Tinggi</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
          Soal HOTS & Studi Kasus Kejuruan SMK
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
          Dirancang khusus untuk melatih daya analisis tingkat tinggi (analisis, evaluasi, dan pemodelan matematis) berbasis masalah nyata di industri, bengkel, laboratorium, perbankan, dan dapur profesional SMK.
        </p>
      </div>

      {/* Filter Matrix */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-2 text-xs font-bold text-slate-700">
            <Filter className="w-4 h-4 text-slate-500" />
            <span>Filter Konsentrasi Keahlian SMK:</span>
          </div>

          <select
            value={selectedGrade}
            onChange={(e) => setSelectedGrade(e.target.value)}
            className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-800"
          >
            <option value="Semua">Semua Kelas</option>
            <option value="10">Kelas X SMK</option>
            <option value="11">Kelas XI SMK</option>
            <option value="12">Kelas XII SMK</option>
          </select>
        </div>

        {/* Vocational Horizontal Scroll */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-thin">
          {vocationalFields.map((voc) => {
            const isSelected = selectedVocational === voc;
            const count = voc === 'Semua' 
              ? ALL_QUESTIONS.filter(q => q.tingkatKesulitan === 'HOTS' || q.tingkatKesulitan === 'Sulit').length
              : ALL_QUESTIONS.filter(q => (q.tingkatKesulitan === 'HOTS' || q.tingkatKesulitan === 'Sulit') && q.konteksSMK === voc).length;

            return (
              <button
                key={voc}
                onClick={() => setSelectedVocational(voc)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center space-x-1.5 shrink-0 ${
                  isSelected
                    ? 'bg-rose-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <span>{voc}</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                  isSelected ? 'bg-rose-700 text-white' : 'bg-slate-200 text-slate-600'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* HOTS Question Cards Stream */}
      <div className="space-y-6">
        {hotsQuestions.map((q, idx) => {
          const userAns = userAnswers[q.id];
          const isAnswered = !!userAns;
          const isCorrect = userAns === q.jawabanBenar;
          const isFav = progress.favorit.soal.includes(q.id);

          return (
            <div
              key={q.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden"
            >
              {/* Header */}
              <div className="bg-slate-50 p-4 sm:p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center space-x-2">
                  <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-rose-100 text-rose-800 flex items-center space-x-1">
                    <Flame className="w-3 h-3 fill-rose-600 text-rose-600" />
                    <span>HOTS #{idx + 1}</span>
                  </span>
                  <span className="px-2.5 py-0.5 text-xs font-bold rounded bg-slate-200 text-slate-700">
                    Kelas {q.kelas} • {q.materi}
                  </span>
                  <span className="px-2.5 py-0.5 text-xs font-semibold rounded bg-indigo-50 text-indigo-700 border border-indigo-100">
                    {q.konteksSMK}
                  </span>
                </div>

                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => onToggleFavorite(q.id)}
                    className={`p-2 rounded-lg transition-colors ${
                      isFav ? 'text-amber-500 bg-amber-50' : 'text-slate-400 hover:text-amber-500 hover:bg-slate-100'
                    }`}
                    title="Simpan ke Favorit"
                  >
                    <Star className={`w-4 h-4 ${isFav ? 'fill-amber-500' : ''}`} />
                  </button>
                </div>
              </div>

              {/* Body */}
              <div className="p-5 sm:p-7 space-y-5">
                
                {/* Stimulus Kasus Industri */}
                <div className="p-4 rounded-xl bg-gradient-to-br from-amber-50/70 to-orange-50/70 border border-amber-200 text-xs sm:text-sm text-slate-800 leading-relaxed space-y-1">
                  <div className="flex items-center space-x-1.5 text-amber-900 font-bold text-xs uppercase tracking-wider mb-1">
                    <Briefcase className="w-3.5 h-3.5 text-amber-700" />
                    <span>Stimulus Kasus Industri & Rekayasa:</span>
                  </div>
                  <p>{q.stimulus}</p>
                </div>

                {/* Problem Statement */}
                <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-relaxed">
                  {q.pertanyaan}
                </h3>

                {/* Options */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.pilihan.map((opt) => {
                    const isSelected = userAns === opt.id;
                    const isRight = q.jawabanBenar === opt.id;

                    let optStyle = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800';

                    if (isAnswered) {
                      if (isRight) {
                        optStyle = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold';
                      } else if (isSelected && !isCorrect) {
                        optStyle = 'border-rose-500 bg-rose-50 text-rose-900 line-through';
                      } else {
                        optStyle = 'border-slate-200 bg-white text-slate-400 opacity-60';
                      }
                    }

                    return (
                      <button
                        key={opt.id}
                        disabled={isAnswered}
                        onClick={() => handleSelectOption(q, opt.id)}
                        className={`text-left p-3.5 rounded-xl border text-xs sm:text-sm transition-all flex items-center justify-between ${optStyle}`}
                      >
                        <div className="flex items-center space-x-2.5">
                          <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                            isSelected || (isAnswered && isRight)
                              ? 'bg-rose-600 text-white'
                              : 'bg-slate-100 text-slate-600'
                          }`}>
                            {opt.id}
                          </span>
                          <span>{opt.teks}</span>
                        </div>
                        {isAnswered && isRight && <Check className="w-4 h-4 text-emerald-600 shrink-0" />}
                        {isAnswered && isSelected && !isCorrect && <X className="w-4 h-4 text-rose-600 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {/* Detailed Pembahasan when answered */}
                {isAnswered && (
                  <div className="space-y-3 pt-2">
                    <div className="p-4 rounded-xl bg-slate-900 text-white space-y-2">
                      <div className="flex items-center justify-between text-xs font-bold text-amber-400">
                        <span>Langkah Penalaran & Kunci ({q.jawabanBenar})</span>
                        <span>{q.levelTaksonomi}</span>
                      </div>
                      <p className="text-xs text-slate-200 font-mono whitespace-pre-line leading-relaxed bg-slate-950 p-3 rounded border border-slate-800">
                        {q.pembahasan}
                      </p>
                    </div>

                    {q.trikCepat && (
                      <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start space-x-2">
                        <Zap className="w-4 h-4 text-amber-600 fill-amber-600 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-amber-950">Trik Penalaran Kilat: </strong>
                          <span>{q.trikCepat}</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Footer contextual actions */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                  <span className="text-[11px] text-slate-400">
                    Standar TKA Numerasi Kemendikbudristek
                  </span>

                  <button
                    onClick={() => onAskAi(`Tolong pandu saya langkah demi langkah menyelesaikan soal HOTS kejuruan berikut tanpa langsung memberi kunci jawaban:\n"${q.pertanyaan}"\nKonteks: ${q.stimulus}`)}
                    className="text-xs font-bold text-rose-600 hover:text-rose-700 flex items-center space-x-1.5 p-1.5 rounded-lg hover:bg-rose-50"
                  >
                    <Bot className="w-4 h-4" />
                    <span>Minta Panduan Langkah Nalar AI</span>
                  </button>
                </div>

              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
