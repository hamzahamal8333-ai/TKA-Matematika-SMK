export type Grade = 10 | 11 | 12;

export type Difficulty = 'Mudah' | 'Sedang' | 'Sulit' | 'HOTS';

export type TaxonomyLevel = 
  | 'Level 1 - Pemahaman'
  | 'Level 2 - Penerapan'
  | 'Level 3 - Penalaran'
  | 'Level 4 - HOTS';

export type VocationalField =
  | 'Teknik Otomotif & Kendaraan'
  | 'Teknik Mesin & Fabrikasi'
  | 'Teknik Ketenagalistrikan & Elektronika'
  | 'TKJ & Rekayasa Perangkat Lunak'
  | 'Akuntansi & Keuangan Lembaga'
  | 'Bisnis Daring & Pemasaran'
  | 'Kuliner & Tata Boga'
  | 'Perhotelan & Pariwisata'
  | 'Desain Pemodelan & Konstruksi'
  | 'Manajemen Logistik & Industri'
  | 'Umum';

export interface Option {
  id: 'A' | 'B' | 'C' | 'D' | 'E';
  teks: string;
}

export interface Question {
  id: string;
  kelas: Grade;
  materi: string;
  submateri: string;
  tingkatKesulitan: Difficulty;
  levelTaksonomi: TaxonomyLevel;
  konteksSMK: VocationalField;
  stimulus?: string; // Skenario konteks / data tabel / studi kasus kejuruan
  pertanyaan: string;
  pilihan: Option[];
  jawabanBenar: 'A' | 'B' | 'C' | 'D' | 'E';
  pembahasan: string;
  rumusTerkait?: string;
  trikCepat?: string;
}

export interface ExampleProblem {
  tingkat: 'Mudah' | 'Sedang' | 'Sulit / HOTS';
  soal: string;
  stimulus?: string;
  pembahasanLangkah: string[];
  trikCepat?: string;
}

export interface MiniQuizQuestion {
  id: string;
  pertanyaan: string;
  pilihan: string[];
  jawabanBenarIndex: number;
  penjelasan: string;
}

export interface LessonMaterial {
  id: string;
  kelas: Grade;
  kategori: string;
  judul: string;
  deskripsi: string;
  estimasiMenit: number;
  tujuanPembelajaran: string[];
  apersepsi: string; // Hubungan dengan kehidupan sehari-hari / dunia kerja SMK
  konsepDasar: string; // Konsep bahasa sederhana
  materiInti: {
    subjudul: string;
    konten: string;
    contohKasus?: string;
  }[];
  rumusPenting: {
    nama: string;
    rumus: string;
    keterangan: string;
  }[];
  contohSoal: ExampleProblem[];
  tipsTKA: string[];
  kesalahanUmum: string[];
  latihanSingkat: MiniQuizQuestion[];
  refleksi: string[];
}

export interface QuickFormula {
  id: string;
  kategori: string;
  kelas: Grade | 'Semua';
  nama: string;
  rumus: string;
  keteranganSimbol: string;
  contohSoal: string;
  caraCepat: string;
}

export interface StudyWeekPlan {
  minggu: number;
  fase: string;
  judul: string;
  targetMateri: string[];
  targetSoalCount: number;
  deskripsi: string;
  tipsFokus: string;
  refleksi: string;
}

export interface TryoutResult {
  id: string;
  tanggal: string;
  namaPaket: string;
  durasiDetik: number;
  totalSoal: number;
  benar: number;
  salah: number;
  tidakDijawab: number;
  skor: number; // Skala 1000
  persentase: number;
  kategori: 'Sangat Siap (Istimewa)' | 'Siap (Baik)' | 'Cukup (Perlu Pemantapan)' | 'Perlu Remedial Intensif';
  jawabanUser: { [soalId: string]: string };
  raguRagu: string[];
  kategoriBreakdown?: { [kategori: string]: { total: number; benar: number } };
}

export interface WrongQuestionRecord {
  soalId: string;
  timestamp: string;
  jawabanSiswa: string;
  jawabanBenar: string;
  materi: string;
  kelas: Grade;
}

export interface UserProgress {
  materiSelesai: string[];
  soalDikerjakan: number;
  jawabanBenar: number;
  jawabanSalah: number;
  streakHari: number;
  lastActiveDate: string;
  favorit: {
    materi: string[];
    rumus: string[];
    soal: string[];
  };
  soalSalahList: WrongQuestionRecord[];
  historyTryout: TryoutResult[];
  studyPlanChecklist: { [minggu: number]: boolean };
  customQuestions: Question[]; // Created via Guru mode
}

export type ActiveTab =
  | 'dashboard'
  | 'materi-x'
  | 'materi-xi'
  | 'materi-xii'
  | 'detail-materi'
  | 'latihan'
  | 'hots'
  | 'bank-soal'
  | 'simulasi-tka'
  | 'analisis'
  | 'rumus-cepat'
  | 'soal-harian'
  | 'soal-salah'
  | 'favorit'
  | 'program-12-minggu'
  | 'ai-tutor'
  | 'mode-guru';
