import { StudyWeekPlan } from '../types';

export const STUDY_PLAN_12_WEEKS: StudyWeekPlan[] = [
  // FASE 1: KELAS X (Minggu 1-4)
  {
    minggu: 1,
    fase: 'Fase 1: Fondasi Kelas X',
    judul: 'Eksponen, Bentuk Akar & Notasi Ilmiah',
    targetMateri: [
      'Operasi perpangkatan bulat & pecahan',
      'Merasionalkan penyebut bentuk akar sekawan',
      'Notasi ilmiah & konversi satuan presisi SMK'
    ],
    targetSoalCount: 25,
    deskripsi: 'Memperkuat pondasi aritmetika dan aljabar eksponensial yang sering muncul di awal soal TKA Numerasi.',
    tipsFokus: 'Fokus pada penyamaan basis prima (2, 3, 5) dan sifat perkalian sekawan (a+b)(a-b) = a²-b².',
    refleksi: 'Apakah Anda sudah dapat merasionalkan pecahan akar dalam waktu kurang dari 40 detik?'
  },
  {
    minggu: 2,
    fase: 'Fase 1: Fondasi Kelas X',
    judul: 'Aljabar, Pemfaktoran & SPLDV',
    targetMateri: [
      'Pemfaktoran bentuk kuadrat ax² + bx + c',
      'Penyelesaian SPLDV cepat (Eliminasi & Determinan)',
      'Model matematika soal cerita belanja & inventori'
    ],
    targetSoalCount: 30,
    deskripsi: 'Menguasai penerjemahan narasi soal cerita kejuruan menjadi model persamaan linear dua variabel.',
    tipsFokus: 'Gunakan metode determinan (Crammer) jika angka koefisien berupa pecahan atau bernilai besar.',
    refleksi: 'Apakah Anda sudah terbiasa menetapkan variabel x dan y dengan menuliskan satuannya?'
  },
  {
    minggu: 3,
    fase: 'Fase 1: Fondasi Kelas X',
    judul: 'Persamaan Kuadrat & Fungsi Kuadrat',
    targetMateri: [
      'Akar-akar kuadrat & Teorema Vieta (x₁ + x₂ = -b/a)',
      'Karakteristik Diskriminan D = b² - 4ac',
      'Titik puncak & sumbu simetri parabola x_p = -b/(2a)'
    ],
    targetSoalCount: 30,
    deskripsi: 'Memahami bentuk kurva kuadrat yang mendasari perhitungan laba maksimum dan gerak lengkung lintasan mesin.',
    tipsFokus: 'Hafalkan identitas x₁² + x₂² = (x₁ + x₂)² - 2x₁x₂ untuk soal-soal penalaran cepat.',
    refleksi: 'Dapatkah Anda menentukan jenis akar hanya dengan melihat tanda nilai Diskriminan D?'
  },
  {
    minggu: 4,
    fase: 'Fase 1: Fondasi Kelas X',
    judul: 'Geometri Bidang, Pythagoras & Kesebangunan',
    targetMateri: [
      'Teorema Pythagoras & Tripel Pythagoras Populer',
      'Kesebangunan & kekongruenan bayangan sinar',
      'Luas bangun datar gabungan & lingkaran'
    ],
    targetSoalCount: 25,
    deskripsi: 'Mengasah penalaran spasial dan perhitungan luas material pada gambar teknik dan rancang bangun.',
    tipsFokus: 'Hafalkan tripel pythagoras dasar (3,4,5), (5,12,13), (8,15,17), dan (7,24,25).',
    refleksi: 'Apakah Anda dapat menghitung luas sisa lembaran seng yang dipotong menjadi bangun segi delapan?'
  },

  // FASE 2: KELAS XI (Minggu 5-8)
  {
    minggu: 5,
    fase: 'Fase 2: Pendalaman Kelas XI',
    judul: 'Barisan & Deret Aritmetika serta Geometri',
    targetMateri: [
      'Rumus suku ke-n (Un) dan jumlah suku (Sn) aritmetika',
      'Rasio geometri & deret tak hingga konvergen (S∞)',
      'Aplikasi pantulan bola dan laju penyusutan mesin'
    ],
    targetSoalCount: 30,
    deskripsi: 'Menguasai pola pertambahan linier dan eksponensial pada arus produksi dan depresiasi barang industri.',
    tipsFokus: 'Gunakan trik kilat pantulan bola: Lintasan = h × [(penyebut+pembilang)/(penyebut-pembilang)].',
    refleksi: 'Dapatkah Anda membedakan soal yang menanyakan suku tertentu (Un) vs total keseluruhan (Sn)?'
  },
  {
    minggu: 6,
    fase: 'Fase 2: Pendalaman Kelas XI',
    judul: 'Matriks & Sistem Persamaan Matriks',
    targetMateri: [
      'Perkalian matriks ordo (baris × kolom)',
      'Determinan ordo 2x2 dan ordo 3x3 (Sarrus)',
      'Invers matriks 2x2 dan persamaan A·X = B'
    ],
    targetSoalCount: 30,
    deskripsi: 'Menguasai manipulasi tabel data matriks yang menjadi basis komputasi teknik dan perbankan.',
    tipsFokus: 'Ingat sifat penting: det(A · B) = det(A) × det(B) dan A·X = B => X = A⁻¹·B.',
    refleksi: 'Apakah Anda sudah tidak tertukar saat menukar posisi diagonal dan tanda pada invers matriks?'
  },
  {
    minggu: 7,
    fase: 'Fase 2: Pendalaman Kelas XI',
    judul: 'Program Linear & Daerah Himpunan Penyelesaian',
    targetMateri: [
      'Menyusun sistem pertidaksamaan dari tabel bahan baku',
      'Menggambar DHP pada sumbu koordinat Cartesius',
      'Uji titik sudut untuk nilai maksimum dan minimum'
    ],
    targetSoalCount: 30,
    deskripsi: 'Menyelesaikan persoalan optimasi alokasi modal dan kapasitas pabrik dengan program linear.',
    tipsFokus: 'Titik optimum selalu berada pada titik-titik sudut daerah penyelesaian feasible.',
    refleksi: 'Apakah Anda teliti dalam menentukan tanda ketidaksamaan (≤ untuk batas maksimal, ≥ untuk syarat minimal)?'
  },
  {
    minggu: 8,
    fase: 'Fase 2: Pendalaman Kelas XI',
    judul: 'Trigonometri & Statistika Data Kelompok',
    targetMateri: [
      'Sudut istimewa kuadran I-IV & sudut elevasi klinometer',
      'Aturan sinus dan aturan cosinus segitiga sembarang',
      'Mean, Median, Modus & Kuartil data berkelompok'
    ],
    targetSoalCount: 35,
    deskripsi: 'Menguasai navigasi arah, pengukuran elevasi tower, serta analisis diagram tabel distribusi frekuensi.',
    tipsFokus: 'Gunakan aturan sinus jika ada pasangan sudut-sisi berhadapan, aturan cosinus jika sudut diapit dua sisi.',
    refleksi: 'Dapatkah Anda menghitung modus data berkelompok dari tabel histogram dalam waktu 1 menit?'
  },

  // FASE 3: KELAS XII (Minggu 9-10)
  {
    minggu: 9,
    fase: 'Fase 3: Penguasaan Kelas XII',
    judul: 'Limit & Turunan Fungsi Aljabar',
    targetMateri: [
      'Limit 0/0 (Pemfaktoran, Akar Sekawan & L\'Hopital)',
      'Limit tak hingga selisih akar: L = (b-p)/(2√a)',
      'Titik stasioner f\'(x) = 0 untuk laba maksimum & biaya minimum'
    ],
    targetSoalCount: 35,
    deskripsi: 'Memahami kalkulus diferensial yang menjadi materi berbobot tinggi pada TKA Matematika SMK.',
    tipsFokus: 'Gunakan Dalil L\'Hopital untuk menyelesaikan limit 0/0 dalam hitungan detik.',
    refleksi: 'Apakah Anda dapat menurunkan fungsi aljabar menggunakan aturan rantai secara akurat?'
  },
  {
    minggu: 10,
    fase: 'Fase 3: Penguasaan Kelas XII',
    judul: 'Integral & Matematika Keuangan SMK',
    targetMateri: [
      'Integral tentu & rumus kilat luas kurva L = D√D/(6a²)',
      'Bunga majemuk modal usaha Mₙ = M₀(1+i)ⁿ',
      'Anuitas cicilan kredit usaha A = aₙ + bₙ'
    ],
    targetSoalCount: 35,
    deskripsi: 'Menguasai kalkulasi luas daerah penampang dan perhitungan finansial perbankan/angsuran anuitas modal usaha.',
    tipsFokus: 'Kuasai rumus anuitas dasar: bunga bulan pertama b₁ = Modal × i, angsuran pokok a₁ = A - b₁.',
    refleksi: 'Dapatkah Anda menghitung angsuran pokok bulan ke-n dengan formula geometri aₙ = a₁(1+i)ⁿ⁻¹?'
  },

  // FASE 4 & 5: HOTS & SIMULASI (Minggu 11-12)
  {
    minggu: 11,
    fase: 'Fase 4: Pemantapan HOTS & Penalaran',
    judul: 'Latihan Campuran HOTS & Soal Cerita Kontekstual',
    targetMateri: [
      'Soal penalaran lintas topik (Aljabar + Geometri + Keuangan)',
      'Analisis stimulus tabel, grafik batang, dan skenario industri',
      'Strategi time-management dan eliminasi pilihan ganda pengecoh'
    ],
    targetSoalCount: 40,
    deskripsi: 'Memperkuat daya nalar kritis siswa dalam menghadapi soal-soal berstandar HOTS (Higher Order Thinking Skills).',
    tipsFokus: 'Fokus membaca informasi kunci pada stimulus tanpa terjebak membaca kalimat pengantar yang berulang.',
    refleksi: 'Apakah Anda mampu mengidentifikasi rumus yang tepat hanya dari kata kunci narasi soal?'
  },
  {
    minggu: 12,
    fase: 'Fase 5: Simulasi CBT TKA',
    judul: 'Simulasi Penuh Tryout TKA & Evaluasi Diagnostik',
    targetMateri: [
      'Mengerjakan 2-3 paket Simulasi CBT TKA dengan Timer ketat',
      'Review dan bedah tuntas menu "Soal yang Salah"',
      'Pemantapan materi yang masih di bawah skor target 80%'
    ],
    targetSoalCount: 50,
    deskripsi: 'Gladi resik ujian sebenarnya untuk melatih ketahanan mental, kecepatan, ketelitian, dan strategi pengerjaan CBT.',
    tipsFokus: 'Kerjakan soal mudah terlebih dahulu, gunakan fitur "Ragu-ragu", dan jangan biarkan ada soal kosong.',
    refleksi: 'Berapa skor TKA rata-rata Anda pada minggu ini? Apakah sudah melampaui target ambang batas kelulusan?'
  }
];
