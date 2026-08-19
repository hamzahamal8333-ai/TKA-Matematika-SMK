import React, { useState } from 'react';
import { LessonMaterial, UserProgress } from '../types';
import { LESSONS_DATA } from '../data/lessonsData';
import { 
  CheckCircle2, 
  Circle, 
  Star, 
  Lightbulb, 
  AlertOctagon, 
  Target, 
  Briefcase, 
  Zap, 
  Bot, 
  HelpCircle, 
  ChevronRight, 
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  X
} from 'lucide-react';

interface LessonReaderProps {
  grade: 10 | 11 | 12;
  progress: UserProgress;
  onToggleComplete: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onAskAi: (prompt: string) => void;
  selectedLessonId?: string;
  setSelectedLessonId?: (id: string) => void;
}

export const LessonReader: React.FC<LessonReaderProps> = ({
  grade,
  progress,
  onToggleComplete,
  onToggleFavorite,
  onAskAi,
  selectedLessonId,
  setSelectedLessonId
}) => {
  const gradeLessons = LESSONS_DATA.filter((l) => l.kelas === grade);
  
  // Current active lesson in the list
  const [activeLessonId, setActiveLessonId] = useState<string>(
    selectedLessonId || gradeLessons[0]?.id || ''
  );

  // Sync if selectedLessonId changes from outside
  React.useEffect(() => {
    if (selectedLessonId && gradeLessons.some(l => l.id === selectedLessonId)) {
      setActiveLessonId(selectedLessonId);
    }
  }, [selectedLessonId, gradeLessons]);

  // Mini quiz state for the current lesson
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<Record<number, boolean>>({});

  const currentLesson = gradeLessons.find((l) => l.id === activeLessonId) || gradeLessons[0];
  const currentIndex = gradeLessons.findIndex((l) => l.id === activeLessonId);

  const isCompleted = progress.materiSelesai.includes(currentLesson?.id || '');
  const isFavorite = progress.favorit.materi.includes(currentLesson?.id || '');

  const handleLessonChange = (lessonId: string) => {
    setActiveLessonId(lessonId);
    if (setSelectedLessonId) setSelectedLessonId(lessonId);
    setQuizAnswers({});
    setQuizSubmitted({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNextLesson = () => {
    if (currentIndex < gradeLessons.length - 1) {
      handleLessonChange(gradeLessons[currentIndex + 1].id);
    }
  };

  const handlePrevLesson = () => {
    if (currentIndex > 0) {
      handleLessonChange(gradeLessons[currentIndex - 1].id);
    }
  };

  const handleAnswerQuiz = (qIdx: number, optIdx: number) => {
    if (quizSubmitted[qIdx]) return;
    setQuizAnswers(prev => ({ ...prev, [qIdx]: optIdx }));
  };

  const handleSubmitQuiz = (qIdx: number) => {
    setQuizSubmitted(prev => ({ ...prev, [qIdx]: true }));
  };

  if (!currentLesson) {
    return (
      <div className="p-8 text-center bg-white rounded-2xl border border-slate-200">
        <p className="text-slate-500 font-medium">Materi untuk Kelas {grade} belum tersedia.</p>
      </div>
    );
  }

  const completedCount = gradeLessons.filter((l) => progress.materiSelesai.includes(l.id)).length;
  const progressPercent = Math.round((completedCount / gradeLessons.length) * 100);

  return (
    <div className="space-y-6 pb-12">
      
      {/* 1. Grade Progress Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className={`px-2.5 py-0.5 text-xs font-bold rounded-md ${
              grade === 10 ? 'bg-blue-600 text-white' : grade === 11 ? 'bg-indigo-600 text-white' : 'bg-rose-600 text-white'
            }`}>
              Kelas {grade} SMK
            </span>
            <span className="text-xs text-slate-500 font-medium">Kurikulum TKA Standar Resmi</span>
          </div>
          <h2 className="text-xl font-black text-slate-900 mt-1">
            Materi Pembelajaran Matematika Kelas {grade}
          </h2>
        </div>

        <div className="flex items-center space-x-4">
          <div className="text-right">
            <span className="text-xs font-bold text-slate-700">{completedCount} dari {gradeLessons.length} Bab Tuntas</span>
            <div className="w-36 bg-slate-100 h-2 rounded-full mt-1.5 overflow-hidden">
              <div 
                className={`h-2 rounded-full transition-all duration-500 ${
                  grade === 10 ? 'bg-blue-600' : grade === 11 ? 'bg-indigo-600' : 'bg-rose-600'
                }`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
          <span className="text-lg font-black text-slate-900">{progressPercent}%</span>
        </div>
      </div>

      {/* 2. Main 2-Column: Left Table of Contents, Right Full Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left: Table of Contents List (4 Cols) */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 shadow-xs p-4 space-y-3 sticky top-20">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Daftar Bab Kelas {grade} ({gradeLessons.length} Bab)
            </h3>
          </div>

          <div className="space-y-1.5 max-h-[calc(100vh-220px)] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-200">
            {gradeLessons.map((lesson, idx) => {
              const active = lesson.id === activeLessonId;
              const done = progress.materiSelesai.includes(lesson.id);

              return (
                <button
                  key={lesson.id}
                  onClick={() => handleLessonChange(lesson.id)}
                  className={`w-full text-left p-3 rounded-xl text-xs font-semibold transition-all flex items-start space-x-2.5 group ${
                    active
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <span className="shrink-0 mt-0.5">
                    {done ? (
                      <CheckCircle2 className={`w-4 h-4 ${active ? 'text-white' : 'text-emerald-500'}`} />
                    ) : (
                      <Circle className={`w-4 h-4 ${active ? 'text-blue-200' : 'text-slate-300'}`} />
                    )}
                  </span>
                  <div className="flex-1 truncate">
                    <span className={`block truncate ${active ? 'text-white font-bold' : 'text-slate-800'}`}>
                      {idx + 1}. {lesson.judul}
                    </span>
                    <span className={`text-[10px] block truncate mt-0.5 ${active ? 'text-blue-100' : 'text-slate-400'}`}>
                      {lesson.kategori} • {lesson.estimasiMenit} mnt
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Full Lesson Reader Content (8 Cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Main Card */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-8 space-y-6">
            
            {/* Action Bar: Favorite & Mark Complete */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-blue-50 text-blue-700 border border-blue-100">
                {currentLesson.kategori} • {currentLesson.estimasiMenit} Menit Baca
              </span>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => onToggleFavorite(currentLesson.id)}
                  className={`p-2 rounded-xl border transition-colors ${
                    isFavorite 
                      ? 'bg-amber-50 border-amber-200 text-amber-500' 
                      : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-600'
                  }`}
                  title="Simpan ke Favorit"
                >
                  <Star className={`w-4 h-4 ${isFavorite ? 'fill-amber-400' : ''}`} />
                </button>

                <button
                  onClick={() => onToggleComplete(currentLesson.id)}
                  className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all border ${
                    isCompleted
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                      : 'bg-blue-600 border-blue-600 text-white hover:bg-blue-700 shadow-xs'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isCompleted ? 'Sudah Tuntas' : 'Tandai Tuntas'}</span>
                </button>
              </div>
            </div>

            {/* Title & Deskripsi */}
            <div className="space-y-2">
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                {currentLesson.judul}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {currentLesson.deskripsi}
              </p>
            </div>

            {/* Tujuan & Apersepsi SMK Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-2">
                <span className="text-xs font-bold text-slate-700 flex items-center space-x-1.5">
                  <Target className="w-4 h-4 text-blue-600" />
                  <span>Tujuan Pembelajaran:</span>
                </span>
                <ul className="text-xs text-slate-600 space-y-1 list-disc list-inside">
                  {currentLesson.tujuanPembelajaran.map((t, idx) => (
                    <li key={idx} className="leading-relaxed">{t}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-blue-50/70 p-4 rounded-xl border border-blue-100 space-y-2">
                <span className="text-xs font-bold text-blue-900 flex items-center space-x-1.5">
                  <Briefcase className="w-4 h-4 text-blue-600" />
                  <span>Konteks Terapan SMK:</span>
                </span>
                <p className="text-xs text-blue-900/90 leading-relaxed">
                  {currentLesson.apersepsi}
                </p>
              </div>

            </div>

            {/* Konsep Dasar */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
              <span className="text-xs font-bold text-slate-800 flex items-center space-x-1.5">
                <BookOpen className="w-4 h-4 text-slate-600" />
                <span>Konsep Dasar Sederhana</span>
              </span>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {currentLesson.konsepDasar}
              </p>
            </div>

            {/* Materi Inti Sections */}
            <div className="space-y-4 pt-2">
              <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
                Penjabaran Materi Inti
              </h3>
              
              {currentLesson.materiInti.map((sec, sIdx) => (
                <div key={sIdx} className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs space-y-2">
                  <h4 className="text-xs sm:text-sm font-bold text-blue-700">
                    {sec.subjudul}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line font-mono bg-slate-50 p-3 rounded-lg border border-slate-100">
                    {sec.konten}
                  </p>
                  {sec.contohKasus && (
                    <p className="text-xs text-slate-600 italic bg-amber-50/60 p-2.5 rounded border border-amber-200/60">
                      <strong>Contoh Kasus: </strong>{sec.contohKasus}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Rumus Penting */}
            {currentLesson.rumusPenting.length > 0 && (
              <div className="bg-[#0F172A] text-white p-5 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs sm:text-sm">
                  <Zap className="w-4 h-4 fill-amber-400" />
                  <span>Kumpulan Rumus Penting Bab Ini</span>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {currentLesson.rumusPenting.map((r, rIdx) => (
                    <div key={rIdx} className="p-3 bg-slate-800/80 rounded-xl border border-slate-700/70 space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-slate-200">{r.nama}</span>
                      </div>
                      <div className="p-2 rounded bg-slate-950/80 font-mono text-amber-300 text-xs font-bold">
                        {r.rumus}
                      </div>
                      <p className="text-[11px] text-slate-400">{r.keterangan}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Contoh Soal 3 Tingkat */}
            <div className="space-y-4 pt-2">
              <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
                Contoh Soal & Pembahasan Berjenjang
              </h3>

              <div className="space-y-4">
                {currentLesson.contohSoal.map((cs, cIdx) => (
                  <div key={cIdx} className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
                    
                    {/* Level Header */}
                    <div className="bg-slate-50 px-4 py-2.5 border-b border-slate-200 flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-800">
                        Contoh {cIdx + 1}
                      </span>
                      <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${
                        cs.tingkat.includes('Mudah') 
                          ? 'bg-emerald-100 text-emerald-800' 
                          : cs.tingkat.includes('Sedang') 
                          ? 'bg-blue-100 text-blue-800' 
                          : 'bg-rose-100 text-rose-800'
                      }`}>
                        Tingkat: {cs.tingkat}
                      </span>
                    </div>

                    {/* Soal Body */}
                    <div className="p-4 space-y-3">
                      {cs.stimulus && (
                        <p className="text-xs text-slate-600 bg-slate-50 p-2.5 rounded border border-slate-100 italic">
                          {cs.stimulus}
                        </p>
                      )}

                      <p className="text-xs sm:text-sm font-semibold text-slate-900">
                        {cs.soal}
                      </p>

                      {/* Pembahasan */}
                      <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/80 space-y-1">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                          Langkah Pembahasan:
                        </span>
                        <ul className="text-xs text-slate-700 space-y-1 list-disc list-inside">
                          {cs.pembahasanLangkah.map((p, pIdx) => (
                            <li key={pIdx} className="leading-relaxed">{p}</li>
                          ))}
                        </ul>
                      </div>

                      {/* Trik Cepat */}
                      {cs.trikCepat && (
                        <div className="p-2.5 bg-amber-50 rounded-lg border border-amber-200 text-xs text-amber-900 flex items-start space-x-2">
                          <Zap className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5 fill-amber-600" />
                          <span><strong>Trik Cepat 30 Detik:</strong> {cs.trikCepat}</span>
                        </div>
                      )}
                    </div>

                  </div>
                ))}
              </div>
            </div>

            {/* Tips TKA & Kesalahan Umum */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              
              <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-2">
                <span className="text-xs font-bold text-emerald-800 flex items-center space-x-1.5">
                  <Lightbulb className="w-4 h-4 text-emerald-600" />
                  <span>Tips Menghadapi TKA:</span>
                </span>
                <ul className="text-xs text-emerald-900 space-y-1 list-disc list-inside">
                  {currentLesson.tipsTKA.map((tip, idx) => (
                    <li key={idx} className="leading-relaxed">{tip}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-rose-50/70 border border-rose-200 space-y-2">
                <span className="text-xs font-bold text-rose-800 flex items-center space-x-1.5">
                  <AlertOctagon className="w-4 h-4 text-rose-600" />
                  <span>Kesalahan Umum Siswa:</span>
                </span>
                <ul className="text-xs text-rose-900 space-y-1 list-disc list-inside">
                  {currentLesson.kesalahanUmum.map((err, idx) => (
                    <li key={idx} className="leading-relaxed">{err}</li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Latihan Singkat Mini Quiz */}
            {currentLesson.latihanSingkat.length > 0 && (
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900">
                    Latihan Pemahaman Singkat
                  </h3>
                  <span className="text-xs text-slate-500 font-medium">
                    {currentLesson.latihanSingkat.length} Pertanyaan
                  </span>
                </div>

                <div className="space-y-4">
                  {currentLesson.latihanSingkat.map((quiz, qIdx) => {
                    const userChoice = quizAnswers[qIdx];
                    const isSubmitted = quizSubmitted[qIdx];
                    const isCorrect = userChoice === quiz.jawabanBenarIndex;

                    return (
                      <div key={quiz.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                        <p className="text-xs sm:text-sm font-semibold text-slate-900">
                          {qIdx + 1}. {quiz.pertanyaan}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {quiz.pilihan.map((opt, optIdx) => {
                            const isSelected = userChoice === optIdx;
                            const isAnswerKey = quiz.jawabanBenarIndex === optIdx;

                            let btnStyle = 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100';
                            if (isSubmitted) {
                              if (isAnswerKey) btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-800 font-bold';
                              else if (isSelected && !isCorrect) btnStyle = 'bg-rose-50 border-rose-500 text-rose-800 line-through';
                              else btnStyle = 'bg-white border-slate-200 text-slate-400 opacity-60';
                            } else if (isSelected) {
                              btnStyle = 'bg-blue-600 border-blue-600 text-white font-bold';
                            }

                            return (
                              <button
                                key={optIdx}
                                onClick={() => handleAnswerQuiz(qIdx, optIdx)}
                                className={`p-2.5 rounded-lg text-xs text-left border transition-all ${btnStyle}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>

                        {!isSubmitted ? (
                          <button
                            onClick={() => handleSubmitQuiz(qIdx)}
                            disabled={userChoice === undefined}
                            className="px-4 py-1.5 bg-blue-600 disabled:opacity-40 text-white text-xs font-bold rounded-lg transition-colors"
                          >
                            Cek Jawaban
                          </button>
                        ) : (
                          <div className="p-3 bg-white rounded-lg border border-slate-200 text-xs space-y-1">
                            <span className={`font-bold block ${isCorrect ? 'text-emerald-600' : 'text-rose-600'}`}>
                              {isCorrect ? 'Jawaban Anda Benar!' : 'Jawaban Kurang Tepat.'}
                            </span>
                            <p className="text-slate-600">{quiz.penjelasan}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* AI Tutor Assistant Trigger */}
            <div className="p-4 bg-gradient-to-r from-slate-900 to-indigo-950 rounded-xl text-white flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">🤖</span>
                <div>
                  <p className="text-xs font-bold text-white">Ada Konsep Bab Ini yang Masih Bingung?</p>
                  <p className="text-[11px] text-slate-300">Tanyakan langsung pada AI Tutor Matematika SMK</p>
                </div>
              </div>
              <button
                onClick={() => onAskAi(`Halo AI Tutor! Saya sedang membaca materi "${currentLesson.judul}" Kelas ${grade} SMK. Tolong jelaskan lebih detail tentang konsep dan trik cepatnya.`)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg transition-all shadow-xs shrink-0"
              >
                Tanya AI Tentang Bab Ini →
              </button>
            </div>

            {/* Navigation Bottom Controls */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                onClick={handlePrevLesson}
                disabled={currentIndex === 0}
                className="flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Bab Sebelumnya</span>
              </button>

              <button
                onClick={handleNextLesson}
                disabled={currentIndex === gradeLessons.length - 1}
                className="flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white transition-colors shadow-xs"
              >
                <span>Bab Selanjutnya</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
