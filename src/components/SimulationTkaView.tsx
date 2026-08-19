import React, { useState, useEffect, useMemo } from 'react';
import { Question, TryoutResult, UserProgress } from '../types';
import { ALL_QUESTIONS } from '../data/questionsData';
import { 
  Timer, 
  Play, 
  AlertCircle, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  Award, 
  RotateCcw, 
  ArrowLeft, 
  ArrowRight, 
  Star, 
  BarChart3, 
  Eye, 
  Bot,
  Zap,
  Bookmark,
  FileSpreadsheet,
  ExternalLink,
  Loader2,
  RefreshCw,
  User,
  GraduationCap,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { 
  appendExamResultToSpreadsheet, 
  getStoredSpreadsheetConfig, 
  getStoredStudentInfo, 
  getCachedAccessToken,
  initGoogleAuth,
  StudentInfo 
} from '../services/googleSheetsService';
import { GoogleSheetsConfigModal } from './GoogleSheetsConfigModal';

interface SimulationTkaViewProps {
  progress: UserProgress;
  onSaveTryoutResult: (result: TryoutResult) => void;
  onAskAi: (prompt: string) => void;
}

export const SimulationTkaView: React.FC<SimulationTkaViewProps> = ({
  progress,
  onSaveTryoutResult,
  onAskAi
}) => {
  // Exam setup
  const [examStatus, setExamStatus] = useState<'idle' | 'running' | 'review'>('idle');
  const [selectedPackage, setSelectedPackage] = useState<string>('Paket 1');
  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [raguList, setRaguList] = useState<string[]>([]);
  const [timeLeft, setTimeLeft] = useState<number>(60 * 60); // 60 mins in seconds
  const [latestResult, setLatestResult] = useState<TryoutResult | null>(null);
  const [showSubmitModal, setShowSubmitModal] = useState<boolean>(false);
  const [reviewFilter, setReviewFilter] = useState<'semua' | 'benar' | 'salah' | 'ragu'>('semua');

  // Google Sheets Integration State
  const [isConfigModalOpen, setIsConfigModalOpen] = useState(false);
  const [sheetConfig, setSheetConfig] = useState<{ id: string | null; name: string | null }>(getStoredSpreadsheetConfig());
  const [studentInfo, setStudentInfo] = useState<StudentInfo>(getStoredStudentInfo());
  const [isSyncingSheets, setIsSyncingSheets] = useState(false);
  const [sheetSyncStatus, setSheetSyncStatus] = useState<'idle' | 'success' | 'error' | 'not-connected'>('idle');
  const [sheetSyncUrl, setSheetSyncUrl] = useState<string | null>(null);
  const [sheetSyncMsg, setSheetSyncMsg] = useState<string | null>(null);

  // Available packages
  const packages = [
    { id: 'Paket 1', name: 'Simulasi TKA Matematika SMK — Paket 1 (Standar CBT)', duration: 60, totalSoal: 30 },
    { id: 'Paket 2', name: 'Simulasi TKA Matematika SMK — Paket 2 (Fokus HOTS & Terapan)', duration: 60, totalSoal: 30 },
    { id: 'Paket 3', name: 'Simulasi TKA Matematika SMK — Paket 3 (Tryout Akbar Lengkap)', duration: 75, totalSoal: 40 }
  ];

  // Refresh config from local storage
  const reloadConfig = () => {
    setSheetConfig(getStoredSpreadsheetConfig());
    setStudentInfo(getStoredStudentInfo());
  };

  // Auth listener
  useEffect(() => {
    const unsub = initGoogleAuth(() => {
      reloadConfig();
    });
    return () => unsub();
  }, []);

  // Timer effect
  useEffect(() => {
    let timer: any;
    if (examStatus === 'running' && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            handleSubmitExam();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [examStatus, timeLeft]);

  const handleStartExam = (pkgId: string) => {
    const pkg = packages.find(p => p.id === pkgId) || packages[0];
    // Pick questions balanced across grades
    const q10 = ALL_QUESTIONS.filter(q => q.kelas === 10).sort(() => 0.5 - Math.random()).slice(0, Math.floor(pkg.totalSoal * 0.35));
    const q11 = ALL_QUESTIONS.filter(q => q.kelas === 11).sort(() => 0.5 - Math.random()).slice(0, Math.floor(pkg.totalSoal * 0.35));
    const q12 = ALL_QUESTIONS.filter(q => q.kelas === 12).sort(() => 0.5 - Math.random()).slice(0, pkg.totalSoal - q10.length - q11.length);
    
    const combined = [...q10, ...q11, ...q12].sort(() => 0.5 - Math.random());

    setSelectedPackage(pkg.id);
    setExamQuestions(combined);
    setCurrentIdx(0);
    setUserAnswers({});
    setRaguList([]);
    setTimeLeft(pkg.duration * 60);
    setExamStatus('running');
    setSheetSyncStatus('idle');
    setSheetSyncUrl(null);
    setSheetSyncMsg(null);
  };

  const handleSelectAnswer = (soalId: string, choiceId: string) => {
    setUserAnswers(prev => ({ ...prev, [soalId]: choiceId }));
  };

  const toggleRagu = (soalId: string) => {
    setRaguList(prev => 
      prev.includes(soalId) ? prev.filter(id => id !== soalId) : [...prev, soalId]
    );
  };

  const syncResultToGoogleSheets = async (result: TryoutResult) => {
    const token = getCachedAccessToken();
    const config = getStoredSpreadsheetConfig();
    const student = getStoredStudentInfo();

    if (!token || !config.id) {
      setSheetSyncStatus('not-connected');
      return;
    }

    setIsSyncingSheets(true);
    setSheetSyncStatus('idle');
    setSheetSyncMsg(null);

    try {
      const response = await appendExamResultToSpreadsheet(token, config.id, result, student);
      setSheetSyncStatus('success');
      setSheetSyncUrl(response.spreadsheetUrl);
      setSheetSyncMsg(`Nilai atas nama "${student.nama}" berhasil dikirimkan ke Google Spreadsheet "${config.name || 'Rekap Nilai'}"!`);
    } catch (err: any) {
      console.error('Error syncing to Google Sheet:', err);
      setSheetSyncStatus('error');
      setSheetSyncMsg(err?.message || 'Gagal mengirim nilai ke Google Sheets. Silakan coba kembali.');
    } finally {
      setIsSyncingSheets(false);
    }
  };

  const handleSubmitExam = () => {
    setShowSubmitModal(false);

    let benar = 0;
    let salah = 0;
    let tidakDijawab = 0;

    const breakdown: Record<string, { total: number; benar: number }> = {};

    examQuestions.forEach((q) => {
      const cat = q.materi;
      if (!breakdown[cat]) breakdown[cat] = { total: 0, benar: 0 };
      breakdown[cat].total += 1;

      const userAns = userAnswers[q.id];
      if (!userAns) {
        tidakDijawab += 1;
      } else if (userAns === q.jawabanBenar) {
        benar += 1;
        breakdown[cat].benar += 1;
      } else {
        salah += 1;
      }
    });

    const percent = Math.round((benar / examQuestions.length) * 100);
    const scaledScore = Math.round((benar / examQuestions.length) * 1000);

    let kategori: 'Sangat Siap (Istimewa)' | 'Siap (Baik)' | 'Cukup (Perlu Pemantapan)' | 'Perlu Remedial Intensif' = 'Perlu Remedial Intensif';
    if (scaledScore >= 850) {
      kategori = 'Sangat Siap (Istimewa)';
    } else if (scaledScore >= 700) {
      kategori = 'Siap (Baik)';
    } else if (scaledScore >= 550) {
      kategori = 'Cukup (Perlu Pemantapan)';
    }

    const result: TryoutResult = {
      id: `tryout-${Date.now()}`,
      tanggal: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }),
      namaPaket: `Simulasi TKA Matematika SMK — ${selectedPackage}`,
      durasiDetik: (packages.find(p => p.id === selectedPackage)?.duration || 60) * 60 - timeLeft,
      totalSoal: examQuestions.length,
      benar,
      salah,
      tidakDijawab,
      skor: scaledScore,
      persentase: percent,
      kategori,
      jawabanUser: userAnswers,
      raguRagu: raguList,
      kategoriBreakdown: breakdown
    };

    setLatestResult(result);
    onSaveTryoutResult(result);
    setExamStatus('review');

    // Trigger auto-sync to Google Sheets if connected
    syncResultToGoogleSheets(result);

    if (scaledScore >= 700) {
      confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
    }
  };

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const answeredCount = Object.keys(userAnswers).length;
  const currentQ = examQuestions[currentIdx];

  return (
    <div className="space-y-6 pb-16">
      
      {/* 1. Idle Mode: Selection of Packages & Previous Scores */}
      {examStatus === 'idle' && (
        <div className="space-y-6">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-950 via-slate-900 to-indigo-950 text-white p-6 sm:p-8 rounded-2xl border border-orange-900/50 shadow-xl space-y-3">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-orange-500/20 text-orange-300 text-xs font-semibold border border-orange-500/30">
              <Timer className="w-3.5 h-3.5" />
              <span>Simulasi CBT Terstandar Nasional</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Simulasi Ujian TKA Matematika SMK
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              Uji kesiapan Anda dengan suasana ujian CBT sebenarnya: timer hitung mundur, lembar navigasi soal interaktif, status ragu-ragu, dan laporan diagnostik kelulusan skala 1000.
            </p>
          </div>

          {/* Google Sheets Integration Status Banner */}
          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-3.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200 shrink-0">
                <FileSpreadsheet className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                    Pengiriman Otomatis ke Google Spreadsheet Guru
                  </h3>
                  {sheetConfig.id ? (
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-emerald-100 text-emerald-800">
                      Aktif
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-amber-100 text-amber-800">
                      Belum Terhubung
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  {sheetConfig.id ? (
                    <span>
                      Tujuan: <strong>{sheetConfig.name || 'Rekap Nilai TKA SMK'}</strong> • Siswa: <strong>{studentInfo.nama} ({studentInfo.kelas})</strong>
                    </span>
                  ) : (
                    <span>Hubungkan Google Spreadsheet agar nilai ujian siswa otomatis terkirim dan tersusun rapi.</span>
                  )}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2 shrink-0">
              {sheetConfig.id && (
                <a
                  href={`https://docs.google.com/spreadsheets/d/${sheetConfig.id}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl flex items-center space-x-1.5 transition-colors"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Buka Sheet</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
              <button
                onClick={() => setIsConfigModalOpen(true)}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer"
              >
                {sheetConfig.id ? 'Kelola Integrasi' : 'Hubungkan Spreadsheet'}
              </button>
            </div>
          </div>

          {/* Package Selection Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-orange-500/50 hover:shadow-md transition-all space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <span className="px-2.5 py-0.5 text-[10px] font-bold rounded-full bg-orange-50 text-orange-700 border border-orange-200">
                    {pkg.id}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    {pkg.name}
                  </h3>
                  <div className="flex items-center space-x-3 text-xs text-slate-500 pt-1">
                    <span>⏱️ {pkg.duration} Menit</span>
                    <span>•</span>
                    <span>🎯 {pkg.totalSoal} Butir Soal</span>
                  </div>
                </div>

                <button
                  id={`btn-start-${pkg.id.toLowerCase().replace(' ', '-')}`}
                  onClick={() => handleStartExam(pkg.id)}
                  className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold rounded-xl shadow-xs flex items-center justify-center space-x-2 transition-colors cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Mulai Simulasi CBT</span>
                </button>
              </div>
            ))}
          </div>

          {/* Tryout History */}
          {progress.historyTryout.length > 0 && (
            <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
                <BarChart3 className="w-4 h-4 text-indigo-600" />
                <span>Riwayat Simulasi Tryout Sebelumnya</span>
              </h3>

              <div className="space-y-2.5">
                {progress.historyTryout.map((hist) => (
                  <div
                    key={hist.id}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <span className="text-xs font-bold text-slate-900 block">{hist.namaPaket}</span>
                      <span className="text-[11px] text-slate-500">
                        {hist.tanggal} • Durasi: {Math.round(hist.durasiDetik / 60)} menit • {hist.benar} Benar, {hist.salah} Salah
                      </span>
                    </div>

                    <div className="flex items-center space-x-3 self-end sm:self-auto">
                      <div className="text-right">
                        <span className="text-lg font-black text-indigo-600">{hist.skor}</span>
                        <span className="text-xs text-slate-400">/1000</span>
                      </div>
                      <span className={`px-2.5 py-1 text-[11px] font-bold rounded-lg ${
                        hist.skor >= 850 
                          ? 'bg-emerald-100 text-emerald-800' 
                          : hist.skor >= 700 
                          ? 'bg-blue-100 text-blue-800' 
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {hist.kategori}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      )}

      {/* 2. Running Exam CBT Interface */}
      {examStatus === 'running' && currentQ && (
        <div className="space-y-4">
          
          {/* Top Exam Status Bar */}
          <div className="bg-slate-900 text-white p-4 rounded-2xl border border-slate-800 shadow-md flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="text-xs font-bold bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">
                {selectedPackage}
              </span>
              <span className="text-xs text-slate-300 hidden sm:inline">
                Soal <strong>{currentIdx + 1}</strong> dari <strong>{examQuestions.length}</strong>
              </span>
            </div>

            {/* Countdown Timer */}
            <div className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-xl font-mono text-sm font-bold border ${
              timeLeft < 300 
                ? 'bg-rose-500/20 text-rose-400 border-rose-500/40 animate-pulse' 
                : 'bg-slate-800 text-amber-400 border-slate-700'
            }`}>
              <Timer className="w-4 h-4" />
              <span>{formatTimer(timeLeft)}</span>
            </div>

            {/* Finish Exam Button */}
            <button
              onClick={() => setShowSubmitModal(true)}
              className="px-4 py-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              Kumpulkan Ujian
            </button>
          </div>

          {/* Main 2-Column CBT Exam Space */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left: Question Card (8 Cols) */}
            <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-6">
              
              {/* Question Header & Ragu-ragu Toggle */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center space-x-2">
                  <span className="px-2.5 py-0.5 text-xs font-bold rounded-md bg-blue-50 text-blue-700 border border-blue-100">
                    Soal #{currentIdx + 1}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">
                    {currentQ.materi} • {currentQ.tingkatKesulitan}
                  </span>
                </div>

                <button
                  onClick={() => toggleRagu(currentQ.id)}
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                    raguList.includes(currentQ.id)
                      ? 'bg-amber-100 border-amber-300 text-amber-800'
                      : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  <Bookmark className={`w-3.5 h-3.5 ${raguList.includes(currentQ.id) ? 'fill-amber-600 text-amber-600' : ''}`} />
                  <span>{raguList.includes(currentQ.id) ? 'Ragu-ragu' : 'Tandai Ragu'}</span>
                </button>
              </div>

              {/* Stimulus Context if available */}
              {currentQ.stimulus && (
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700 italic leading-relaxed">
                  <strong>Studi Kasus / Konteks Terapan: </strong>{currentQ.stimulus}
                </div>
              )}

              {/* Question Text */}
              <div className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed whitespace-pre-line">
                {currentQ.pertanyaan}
              </div>

              {/* Multiple Choice Options */}
              <div className="space-y-2.5 pt-2">
                {currentQ.pilihan.map((opt) => {
                  const isSelected = userAnswers[currentQ.id] === opt.id;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleSelectAnswer(currentQ.id, opt.id)}
                      className={`w-full p-3.5 rounded-xl text-left border text-xs sm:text-sm font-medium transition-all flex items-start space-x-3 cursor-pointer ${
                        isSelected
                          ? 'bg-blue-50 border-blue-600 text-blue-900 shadow-xs'
                          : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 ${
                        isSelected
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}>
                        {opt.id}
                      </span>
                      <span className="flex-1 leading-relaxed">{opt.teks}</span>
                    </button>
                  );
                })}
              </div>

              {/* Navigation Controls */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <button
                  onClick={() => setCurrentIdx(prev => Math.max(0, prev - 1))}
                  disabled={currentIdx === 0}
                  className="flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Sebelumnya</span>
                </button>

                <button
                  onClick={() => setCurrentIdx(prev => Math.min(examQuestions.length - 1, prev + 1))}
                  disabled={currentIdx === examQuestions.length - 1}
                  className="flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white transition-colors shadow-xs cursor-pointer"
                >
                  <span>Selanjutnya</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>

            {/* Right: Question Navigation Grid (4 Cols) */}
            <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-4 sticky top-20">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Nomor Soal ({answeredCount}/{examQuestions.length})
                </h3>
              </div>

              {/* Grid Numbers */}
              <div className="grid grid-cols-5 gap-2 max-h-[360px] overflow-y-auto pr-1">
                {examQuestions.map((q, idx) => {
                  const isAnswered = Boolean(userAnswers[q.id]);
                  const isRagu = raguList.includes(q.id);
                  const isCurrent = idx === currentIdx;

                  let style = 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200';
                  if (isCurrent) {
                    style = 'ring-2 ring-blue-600 font-black ';
                  }
                  if (isRagu) {
                    style += ' bg-amber-400 text-slate-900 border-amber-500 font-bold';
                  } else if (isAnswered) {
                    style += ' bg-blue-600 text-white border-blue-700 font-bold';
                  }

                  return (
                    <button
                      key={q.id}
                      onClick={() => setCurrentIdx(idx)}
                      className={`h-9 rounded-lg text-xs font-semibold flex items-center justify-center border transition-all cursor-pointer ${style}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              {/* Legend Indicator */}
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-[10px] text-slate-500 font-medium">
                <div className="flex items-center space-x-1.5">
                  <span className="w-3 h-3 rounded bg-blue-600 inline-block" />
                  <span>Terjawab</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <span className="w-3 h-3 rounded bg-amber-400 inline-block" />
                  <span>Ragu-ragu</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <span className="w-3 h-3 rounded bg-slate-200 inline-block" />
                  <span>Kosong</span>
                </div>
              </div>

              <button
                onClick={() => setShowSubmitModal(true)}
                className="w-full py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer"
              >
                Selesai & Kumpulkan Ujian
              </button>
            </div>

          </div>

          {/* Submit Confirmation Modal */}
          {showSubmitModal && (
            <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
              <div className="bg-white w-full max-w-md rounded-2xl p-6 space-y-4 text-center shadow-2xl border border-slate-200">
                <div className="w-12 h-12 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center mx-auto">
                  <AlertCircle className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  Konfirmasi Pengumpulan Ujian
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Apakah Anda yakin ingin mengakhiri sesi ujian CBT ini?<br />
                  Terjawab: <strong>{answeredCount}</strong> dari <strong>{examQuestions.length}</strong> soal.
                  {raguList.length > 0 && <span className="text-amber-600 block mt-1">({raguList.length} soal masih bertanda ragu-ragu)</span>}
                </p>

                <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-600 text-left border border-slate-200 space-y-1">
                  <span className="font-bold block text-slate-800">Identitas Siswa:</span>
                  <p>Nama: <strong>{studentInfo.nama}</strong></p>
                  <p>Kelas/Jurusan: <strong>{studentInfo.kelas}</strong></p>
                </div>

                <div className="flex items-center justify-center gap-3 pt-2">
                  <button
                    onClick={() => setShowSubmitModal(false)}
                    className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl cursor-pointer"
                  >
                    Kembali Periksa
                  </button>
                  <button
                    onClick={handleSubmitExam}
                    className="px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer"
                  >
                    Ya, Kumpulkan Sekarang
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      )}

      {/* 3. Review & Diagnostic Report Mode */}
      {examStatus === 'review' && latestResult && (
        <div className="space-y-6">
          
          {/* Result Score Card Banner */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-md text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
              <Award className="w-8 h-8" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase text-slate-400">Hasil Evaluasi Simulasi TKA</span>
              <h2 className="text-3xl sm:text-4xl font-black text-indigo-600 mt-1">
                {latestResult.skor} <span className="text-lg text-slate-400 font-normal">/ 1000</span>
              </h2>
              <div className="inline-block mt-2 px-4 py-1 rounded-full text-xs font-extrabold bg-indigo-100 text-indigo-800">
                Kategori Kesiapan: {latestResult.kategori}
              </div>
            </div>

            {/* Score Grid Breakdown */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto pt-2">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-xl font-bold text-slate-800">{latestResult.persentase}%</span>
                <p className="text-[11px] text-slate-500">Persentase</p>
              </div>
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                <span className="text-xl font-bold text-emerald-700">{latestResult.benar}</span>
                <p className="text-[11px] text-emerald-600">Jawaban Benar</p>
              </div>
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200">
                <span className="text-xl font-bold text-rose-700">{latestResult.salah}</span>
                <p className="text-[11px] text-rose-600">Jawaban Salah</p>
              </div>
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
                <span className="text-xl font-bold text-amber-700">{latestResult.tidakDijawab}</span>
                <p className="text-[11px] text-amber-600">Kosong</p>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-center gap-3">
              <button
                onClick={() => setExamStatus('idle')}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer"
              >
                Pilih Paket Ujian Lain
              </button>
            </div>
          </div>

          {/* Google Sheets Sync Card for the Latest Result */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200">
                  <FileSpreadsheet className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Pengiriman ke Google Spreadsheet Guru
                  </h3>
                  <p className="text-xs text-slate-500">
                    Siswa: <strong>{studentInfo.nama}</strong> ({studentInfo.kelas})
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsConfigModalOpen(true)}
                className="text-xs font-bold text-blue-600 hover:underline self-start sm:self-auto cursor-pointer"
              >
                Ubah Identitas / Spreadsheet
              </button>
            </div>

            {/* Sync Feedback Status */}
            {sheetSyncStatus === 'success' && (
              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center space-x-2.5 text-xs text-emerald-900">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <div>
                    <span className="font-bold block">Hasil Ujian Sukses Terkirim ke Google Spreadsheet!</span>
                    <span className="text-[11px] text-emerald-800">{sheetSyncMsg}</span>
                  </div>
                </div>

                {sheetSyncUrl && (
                  <a
                    href={sheetSyncUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center space-x-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors shrink-0"
                  >
                    <span>Buka Google Spreadsheet</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            )}

            {sheetSyncStatus === 'error' && (
              <div className="p-4 bg-rose-50 rounded-xl border border-rose-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center space-x-2.5 text-xs text-rose-900">
                  <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
                  <div>
                    <span className="font-bold block">Gagal Sinkronisasi ke Google Spreadsheet</span>
                    <span className="text-[11px] text-rose-800">{sheetSyncMsg}</span>
                  </div>
                </div>

                <button
                  onClick={() => syncResultToGoogleSheets(latestResult)}
                  disabled={isSyncingSheets}
                  className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors flex items-center space-x-1.5 shrink-0 cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isSyncingSheets ? 'animate-spin' : ''}`} />
                  <span>Kirim Ulang</span>
                </button>
              </div>
            )}

            {sheetSyncStatus === 'not-connected' && (
              <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center space-x-2.5 text-xs text-amber-900">
                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
                  <div>
                    <span className="font-bold block">Google Spreadsheet Belum Terhubung</span>
                    <span className="text-[11px] text-amber-800">
                      Masuk dengan Akun Google untuk merekap hasil ujian ini ke spreadsheet pengajar.
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setIsConfigModalOpen(true)}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors shrink-0 cursor-pointer"
                >
                  Hubungkan Google Spreadsheet
                </button>
              </div>
            )}

            {sheetSyncStatus === 'idle' && (
              <div className="flex items-center justify-between">
                <p className="text-xs text-slate-600">
                  Spreadsheet Tujuan: <strong>{sheetConfig.name || 'Belum dipilih'}</strong>
                </p>

                <button
                  onClick={() => syncResultToGoogleSheets(latestResult)}
                  disabled={isSyncingSheets}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-bold rounded-xl shadow-xs flex items-center space-x-1.5 transition-colors cursor-pointer"
                >
                  {isSyncingSheets ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <FileSpreadsheet className="w-3.5 h-3.5" />
                  )}
                  <span>{isSyncingSheets ? 'Mengirim Data...' : 'Kirim Nilai ke Google Spreadsheet'}</span>
                </button>
              </div>
            )}
          </div>

          {/* Breakdown By Topic */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900">
              Analisis Penguasaan Per Topik Ujian
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {Object.entries(latestResult.kategoriBreakdown).map(([topik, d]) => {
                const data = d as { total: number; benar: number };
                const percent = Math.round((data.benar / data.total) * 100);

                return (
                  <div key={topik} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-slate-800 truncate">{topik}</span>
                      <span className={percent >= 75 ? 'text-emerald-600' : percent >= 50 ? 'text-amber-600' : 'text-rose-600'}>
                        {data.benar}/{data.total} ({percent}%)
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                      <div
                        className={`h-1.5 rounded-full ${percent >= 75 ? 'bg-emerald-500' : percent >= 50 ? 'bg-amber-500' : 'bg-rose-500'}`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Detailed Question Review List */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h3 className="text-base font-bold text-slate-900">
                Bedah Tuntas Jawaban & Pembahasan
              </h3>

              {/* Review Filter Pills */}
              <div className="flex items-center space-x-1.5">
                {(['semua', 'benar', 'salah', 'ragu'] as const).map(f => (
                  <button
                    key={f}
                    onClick={() => setReviewFilter(f)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold capitalize transition-colors cursor-pointer ${
                      reviewFilter === f
                        ? 'bg-slate-900 text-white'
                        : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {examQuestions.map((q, idx) => {
                const userAns = latestResult.jawabanUser[q.id];
                const isCorrect = userAns === q.jawabanBenar;
                const isRagu = latestResult.raguRagu.includes(q.id);

                if (reviewFilter === 'benar' && !isCorrect) return null;
                if (reviewFilter === 'salah' && (isCorrect || !userAns)) return null;
                if (reviewFilter === 'ragu' && !isRagu) return null;

                return (
                  <div key={q.id} className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4">
                    
                    {/* Status Badge */}
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <div className="flex items-center space-x-2">
                        <span className="px-2.5 py-0.5 text-xs font-bold rounded-md bg-slate-100 text-slate-800">
                          Soal #{idx + 1}
                        </span>
                        <span className="text-xs text-slate-500 font-medium">
                          {q.materi} • {q.tingkatKesulitan}
                        </span>
                      </div>

                      <div className="flex items-center space-x-2">
                        {isRagu && (
                          <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-amber-100 text-amber-800">
                            Ragu
                          </span>
                        )}

                        {userAns ? (
                          isCorrect ? (
                            <span className="flex items-center space-x-1 px-2.5 py-0.5 text-xs font-bold rounded-full bg-emerald-100 text-emerald-800">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                              <span>Benar</span>
                            </span>
                          ) : (
                            <span className="flex items-center space-x-1 px-2.5 py-0.5 text-xs font-bold rounded-full bg-rose-100 text-rose-800">
                              <XCircle className="w-3.5 h-3.5 text-rose-600" />
                              <span>Salah</span>
                            </span>
                          )
                        ) : (
                          <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-slate-100 text-slate-600">
                            Tidak Dijawab
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Question Content */}
                    <div className="text-xs sm:text-sm font-semibold text-slate-900 leading-relaxed whitespace-pre-line">
                      {q.pertanyaan}
                    </div>

                    {/* Options Breakdown */}
                    <div className="space-y-1.5">
                      {q.pilihan.map((opt) => {
                        const isUserPicked = userAns === opt.id;
                        const isCorrectKey = q.jawabanBenar === opt.id;

                        let style = 'bg-slate-50 border-slate-200 text-slate-600';
                        if (isCorrectKey) {
                          style = 'bg-emerald-50 border-emerald-400 text-emerald-900 font-bold';
                        } else if (isUserPicked && !isCorrect) {
                          style = 'bg-rose-50 border-rose-400 text-rose-900 font-semibold';
                        }

                        return (
                          <div
                            key={opt.id}
                            className={`p-2.5 rounded-lg border text-xs flex items-center justify-between ${style}`}
                          >
                            <div className="flex items-center space-x-2">
                              <span className="font-bold">{opt.id}.</span>
                              <span>{opt.teks}</span>
                            </div>
                            <div>
                              {isCorrectKey && (
                                <span className="text-[10px] uppercase font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                                  Kunci Jawaban
                                </span>
                              )}
                              {isUserPicked && !isCorrectKey && (
                                <span className="text-[10px] uppercase font-bold text-rose-700 bg-rose-100 px-2 py-0.5 rounded">
                                  Pilihan Anda
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Pembahasan */}
                    <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1.5 text-xs text-slate-700">
                      <span className="font-bold text-slate-900 block">Pembahasan Komprehensif:</span>
                      <p className="leading-relaxed whitespace-pre-line">{q.pembahasan}</p>
                      {q.trikCepat && (
                        <div className="mt-2 p-2 bg-amber-50 rounded border border-amber-200 text-amber-900 text-[11px] flex items-start space-x-1.5">
                          <Zap className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                          <span><strong>Trik 30 Detik: </strong>{q.trikCepat}</span>
                        </div>
                      )}
                    </div>

                    {/* Ask AI Tutor for this question */}
                    <div className="flex justify-end pt-1">
                      <button
                        onClick={() => onAskAi(`Halo AI Tutor, tolong jelaskan soal TKA Matematika SMK materi "${q.materi}":\n"${q.pertanyaan}"\nKunci jawaban ${q.jawabanBenar}. Mengapa jawaban saya (${userAns || 'kosong'}) salah dan bagaimana cara mudah memahaminya?`)}
                        className="flex items-center space-x-1 text-xs font-bold text-blue-600 hover:text-blue-700 cursor-pointer"
                      >
                        <Bot className="w-3.5 h-3.5" />
                        <span>Minta Penjelasan AI Tutor</span>
                      </button>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>

        </div>
      )}

      {/* Google Sheets Configuration Modal */}
      <GoogleSheetsConfigModal
        isOpen={isConfigModalOpen}
        onClose={() => setIsConfigModalOpen(false)}
        onConfigUpdated={reloadConfig}
      />

    </div>
  );
};
