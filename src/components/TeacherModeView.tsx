import React, { useState } from 'react';
import { Question, UserProgress } from '../types';
import { 
  GraduationCap, 
  PlusCircle, 
  Trash2, 
  Download, 
  Upload, 
  CheckCircle2, 
  FileText, 
  Sparkles,
  RotateCcw
} from 'lucide-react';

interface TeacherModeViewProps {
  progress: UserProgress;
  onAddCustomQuestion: (question: Question) => void;
  onResetProgress: () => void;
}

export const TeacherModeView: React.FC<TeacherModeViewProps> = ({
  progress,
  onAddCustomQuestion,
  onResetProgress
}) => {
  // Question Form State
  const [kelas, setKelas] = useState<10 | 11 | 12>(10);
  const [materi, setMateri] = useState<string>('Bilangan dan Eksponen');
  const [submateri, setSubmateri] = useState<string>('Bentuk Akar & Logaritma');
  const [konteksSMK, setKonteksSMK] = useState<string>('Teknik Otomotif & Kendaraan');
  const [tingkatKesulitan, setTingkatKesulitan] = useState<'Mudah' | 'Sedang' | 'Sulit' | 'HOTS'>('Sedang');
  const [levelTaksonomi, setLevelTaksonomi] = useState<string>('Level 2 (Aplikasi/Penerapan)');
  const [stimulus, setStimulus] = useState<string>('');
  const [pertanyaan, setPertanyaan] = useState<string>('');
  const [optA, setOptA] = useState<string>('');
  const [optB, setOptB] = useState<string>('');
  const [optC, setOptC] = useState<string>('');
  const [optD, setOptD] = useState<string>('');
  const [optE, setOptE] = useState<string>('');
  const [jawabanBenar, setJawabanBenar] = useState<string>('A');
  const [pembahasan, setPembahasan] = useState<string>('');
  const [trikCepat, setTrikCepat] = useState<string>('');

  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pertanyaan.trim() || !optA.trim() || !optB.trim() || !optC.trim() || !optD.trim() || !optE.trim() || !pembahasan.trim()) {
      alert('Harap lengkapi semua isian pertanyaan, opsi A-E, dan langkah pembahasan.');
      return;
    }

    const newQ: Question = {
      id: `guru-${Date.now()}`,
      kelas,
      materi,
      submateri,
      konteksSMK,
      tingkatKesulitan,
      levelTaksonomi,
      stimulus: stimulus.trim(),
      pertanyaan: pertanyaan.trim(),
      pilihan: [
        { id: 'A', teks: optA.trim() },
        { id: 'B', teks: optB.trim() },
        { id: 'C', teks: optC.trim() },
        { id: 'D', teks: optD.trim() },
        { id: 'E', teks: optE.trim() }
      ],
      jawabanBenar,
      pembahasan: pembahasan.trim(),
      trikCepat: trikCepat.trim() || undefined,
      rumusTerkait: materi
    };

    onAddCustomQuestion(newQ);
    setSuccessMessage('Soal baru berhasil ditambahkan ke dalam Bank Soal & Simulasi TKA!');
    setTimeout(() => setSuccessMessage(null), 3000);

    // Reset fields
    setPertanyaan('');
    setStimulus('');
    setOptA('');
    setOptB('');
    setOptC('');
    setOptD('');
    setOptE('');
    setPembahasan('');
    setTrikCepat('');
  };

  const handleExportClassReport = () => {
    const report = {
      waktuEkspor: new Date().toISOString(),
      statistikSiswa: {
        totalMateriTuntas: progress.materiSelesai.length,
        totalSoalDikerjakan: progress.soalDikerjakan,
        jawabanBenar: progress.jawabanBenar,
        akurasi: progress.soalDikerjakan > 0 ? Math.round((progress.jawabanBenar / progress.soalDikerjakan) * 100) : 0,
        streakHari: progress.streakHari,
        riwayatTryout: progress.historyTryout,
        totalSoalKustomGuru: progress.customQuestions.length
      }
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(report, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `laporan_belajar_tka_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="space-y-6 pb-16">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-xl space-y-3">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold border border-indigo-500/30">
          <GraduationCap className="w-3.5 h-3.5" />
          <span>Panel Pendidik & Manajemen Asesmen</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
          👨‍🏫 Mode Guru & Penyusunan Soal TKA
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
          Tambahkan butir soal baru dengan format terstandar, integrasikan konteks kejuruan spesifik, ekspor hasil diagnostik siswa, dan kelola bank soal mandiri.
        </p>
      </div>

      {/* Quick Action Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase">Soal Buatan Guru</h3>
            <p className="text-2xl font-black text-indigo-600">{progress.customQuestions.length} Butir</p>
            <span className="text-[11px] text-slate-500">Tersedia di Bank Soal & Latihan</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <PlusCircle className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase">Ekspor Laporan Belajar</h3>
            <p className="text-xs text-slate-600 mt-1">Unduh statistik akurasi, tryout, dan kelemahan siswa</p>
            <button
              onClick={handleExportClassReport}
              className="mt-2 px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg flex items-center space-x-1.5 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Unduh JSON Laporan</span>
            </button>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <FileText className="w-6 h-6" />
          </div>
        </div>

      </div>

      {/* Success Alert */}
      {successMessage && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center space-x-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Form Input Soal Baru */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
        <div className="border-b border-slate-100 pb-4">
          <h2 className="text-lg font-bold text-slate-900">
            Formulir Penyusunan Butir Soal Baru
          </h2>
          <p className="text-xs text-slate-500">
            Pastikan butir soal memuat stimulus kejuruan nyata dan langkah pembahasan yang edukatif.
          </p>
        </div>

        <form onSubmit={handleAddQuestion} className="space-y-4 text-xs">
          
          {/* Row 1: Kelas, Materi, Submateri */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="font-bold text-slate-700">Tingkat Kelas</label>
              <select
                value={kelas}
                onChange={(e) => setKelas(Number(e.target.value) as 10 | 11 | 12)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-800"
              >
                <option value={10}>Kelas X SMK</option>
                <option value={11}>Kelas XI SMK</option>
                <option value={12}>Kelas XII SMK</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Materi Pokok</label>
              <input
                type="text"
                value={materi}
                onChange={(e) => setMateri(e.target.value)}
                placeholder="Contoh: Matriks, Trigonometri"
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-800"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Sub-materi</label>
              <input
                type="text"
                value={submateri}
                onChange={(e) => setSubmateri(e.target.value)}
                placeholder="Contoh: Determinan 2x2"
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-800"
                required
              />
            </div>
          </div>

          {/* Row 2: Konteks Kejuruan, Kesulitan, Taksonomi */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="font-bold text-slate-700">Konteks Kejuruan SMK</label>
              <select
                value={konteksSMK}
                onChange={(e) => setKonteksSMK(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-800"
              >
                <option value="Teknik Otomotif & Kendaraan">Teknik Otomotif & Kendaraan</option>
                <option value="Teknik Mesin & Fabrikasi">Teknik Mesin & Fabrikasi</option>
                <option value="Teknik Ketenagalistrikan & Elektronika">Teknik Ketenagalistrikan & Elektronika</option>
                <option value="TKJ & Rekayasa Perangkat Lunak">TKJ & Rekayasa Perangkat Lunak</option>
                <option value="Akuntansi & Keuangan Lembaga">Akuntansi & Keuangan Lembaga</option>
                <option value="Bisnis Daring & Pemasaran">Bisnis Daring & Pemasaran</option>
                <option value="Kuliner & Tata Boga">Kuliner & Tata Boga</option>
                <option value="Perhotelan & Pariwisata">Perhotelan & Pariwisata</option>
                <option value="Desain Pemodelan & Konstruksi">Desain Pemodelan & Konstruksi</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Tingkat Kesulitan</label>
              <select
                value={tingkatKesulitan}
                onChange={(e) => setTingkatKesulitan(e.target.value as any)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-800"
              >
                <option value="Mudah">Mudah</option>
                <option value="Sedang">Sedang</option>
                <option value="Sulit">Sulit</option>
                <option value="HOTS">🔥 HOTS</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700">Level Taksonomi</label>
              <select
                value={levelTaksonomi}
                onChange={(e) => setLevelTaksonomi(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-800"
              >
                <option value="Level 1 (Pengetahuan & Pemahaman)">Level 1 (Pengetahuan & Pemahaman)</option>
                <option value="Level 2 (Aplikasi/Penerapan)">Level 2 (Aplikasi/Penerapan)</option>
                <option value="Level 3 (Penalaran & Analisis)">Level 3 (Penalaran & Analisis)</option>
                <option value="Level 4 (Evaluasi & Kreasi HOTS)">Level 4 (Evaluasi & Kreasi HOTS)</option>
              </select>
            </div>
          </div>

          {/* Stimulus Kasus */}
          <div className="space-y-1">
            <label className="font-bold text-slate-700">Stimulus Kasus Kejuruan / Cerita Masalah (Opsional)</label>
            <textarea
              value={stimulus}
              onChange={(e) => setStimulus(e.target.value)}
              placeholder="Ceritakan latar belakang masalah kejuruan atau data pengukuran bengkel/laboratorium..."
              rows={2}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-800"
            />
          </div>

          {/* Pertanyaan Utama */}
          <div className="space-y-1">
            <label className="font-bold text-slate-700">Pertanyaan Soal</label>
            <textarea
              value={pertanyaan}
              onChange={(e) => setPertanyaan(e.target.value)}
              placeholder="Tuliskan pertanyaan spesifik yang harus dijawab siswa..."
              rows={3}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-800"
              required
            />
          </div>

          {/* Pilihan A - E */}
          <div className="space-y-2 pt-2">
            <label className="font-bold text-slate-700 block">Pilihan Jawaban (A - E)</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="text"
                value={optA}
                onChange={(e) => setOptA(e.target.value)}
                placeholder="Opsi A..."
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                required
              />
              <input
                type="text"
                value={optB}
                onChange={(e) => setOptB(e.target.value)}
                placeholder="Opsi B..."
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                required
              />
              <input
                type="text"
                value={optC}
                onChange={(e) => setOptC(e.target.value)}
                placeholder="Opsi C..."
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                required
              />
              <input
                type="text"
                value={optD}
                onChange={(e) => setOptD(e.target.value)}
                placeholder="Opsi D..."
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                required
              />
              <input
                type="text"
                value={optE}
                onChange={(e) => setOptE(e.target.value)}
                placeholder="Opsi E..."
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl sm:col-span-2"
                required
              />
            </div>
          </div>

          {/* Kunci Jawaban */}
          <div className="space-y-1">
            <label className="font-bold text-slate-700">Kunci Jawaban Benar</label>
            <select
              value={jawabanBenar}
              onChange={(e) => setJawabanBenar(e.target.value)}
              className="w-full sm:w-48 p-2.5 bg-emerald-50 border border-emerald-300 font-bold text-emerald-900 rounded-xl"
            >
              <option value="A">Opsi A</option>
              <option value="B">Opsi B</option>
              <option value="C">Opsi C</option>
              <option value="D">Opsi D</option>
              <option value="E">Opsi E</option>
            </select>
          </div>

          {/* Langkah Pembahasan */}
          <div className="space-y-1">
            <label className="font-bold text-slate-700">Langkah Pembahasan Step-by-Step</label>
            <textarea
              value={pembahasan}
              onChange={(e) => setPembahasan(e.target.value)}
              placeholder="Tuliskan runtutan langkah kerja matematis yang jelas..."
              rows={4}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono text-xs text-slate-800"
              required
            />
          </div>

          {/* Trik Cepat */}
          <div className="space-y-1">
            <label className="font-bold text-slate-700">Trik Kilat 30 Detik (Opsional)</label>
            <input
              type="text"
              value={trikCepat}
              onChange={(e) => setTrikCepat(e.target.value)}
              placeholder="Contoh: Gunakan substitusi nilai x = 0 untuk mengeliminasi opsi salah secara cepat"
              className="w-full p-2.5 bg-amber-50/50 border border-amber-200 rounded-xl text-slate-800"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md shadow-indigo-600/20 transition-all flex items-center justify-center space-x-2"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Simpan Butir Soal ke Bank Soal</span>
          </button>

        </form>
      </div>

      {/* Progress Reset Danger Zone */}
      <div className="bg-rose-50 border border-rose-200 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-xs font-bold text-rose-900 uppercase">Reset Data Belajar & Simulasi</h3>
          <p className="text-xs text-rose-700 mt-0.5">
            Menghapus riwayat skor tryout, streak harian, dan progres materi untuk memulai kembali dari awal.
          </p>
        </div>

        <button
          onClick={() => {
            if (confirm('Apakah Anda yakin ingin mereset seluruh data kemajuan belajar dan riwayat tryout?')) {
              onResetProgress();
            }
          }}
          className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shrink-0 flex items-center space-x-1.5 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Semua Data</span>
        </button>
      </div>

    </div>
  );
};
