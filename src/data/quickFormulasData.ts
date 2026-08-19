import { QuickFormula } from '../types';

export const QUICK_FORMULAS_DATA: QuickFormula[] = [
  // 1. Bilangan
  {
    id: 'f-bil-1',
    kategori: 'Bilangan',
    kelas: 10,
    nama: 'Rasional Bentuk Akar Sekawan',
    rumus: 'c / (√a + √b) = c(√a - √b) / (a - b)',
    keteranganSimbol: 'c: pembilang; √a, √b: bentuk akar penyebut.',
    contohSoal: 'Rasionalkan 6 / (√5 + √2) => 6(√5 - √2)/(5 - 2) = 2(√5 - √2).',
    caraCepat: 'Tukar tanda penyebut dari (+) menjadi (-), lalu bagi pembilang dengan selisih kuadrat angka di dalam akar (a - b).'
  },
  {
    id: 'f-bil-2',
    kategori: 'Bilangan',
    kelas: 10,
    nama: 'Eksponen & Pangkat Pecahan',
    rumus: 'a^(m/n) = ⁿ√(aᵐ)  dan  a⁻ⁿ = 1/aⁿ',
    keteranganSimbol: 'a: basis bilangan; m: pangkat dalam; n: indeks akar.',
    contohSoal: '8^(2/3) = ∛(8²) = (∛8)² = 2² = 4.',
    caraCepat: 'Tarik akarnya terlebih dahulu baru dipangkatkan agar angkanya tetap kecil dan mudah dihitung di kepala.'
  },
  {
    id: 'f-bil-3',
    kategori: 'Bilangan',
    kelas: 10,
    nama: 'Perbandingan Berbalik Nilai (Kecepatan & Pekerja)',
    rumus: 'a₁ × b₁ = a₂ × b₂',
    keteranganSimbol: 'a: jumlah orang / kecepatan; b: waktu (hari/jam).',
    contohSoal: '6 mekanik selesai servis dalam 4 jam. Jika mekanik ditambah menjadi 8 orang, waktu selesai = (6 × 4) / 8 = 3 jam.',
    caraCepat: 'Hasil kali orang × waktu selalu konstan.'
  },

  // 2. Aljabar
  {
    id: 'f-alj-1',
    kategori: 'Aljabar',
    kelas: 10,
    nama: 'Rumus Cepat Diskriminan & Jenis Akar',
    rumus: 'D = b² - 4ac',
    keteranganSimbol: 'a: koefisien x²; b: koefisien x; c: konstanta.',
    contohSoal: 'x² - 6x + 9 = 0 => D = (-6)² - 4(1)(9) = 36 - 36 = 0 (Akar real kembar).',
    caraCepat: 'D > 0: 2 akar real beda; D = 0: 1 akar kembar; D < 0: tidak punya akar real.'
  },
  {
    id: 'f-alj-2',
    kategori: 'Aljabar',
    kelas: 10,
    nama: 'Teorema Vieta (Jumlah & Hasil Kali Akar)',
    rumus: 'x₁ + x₂ = -b/a  dan  x₁ · x₂ = c/a',
    keteranganSimbol: 'x₁, x₂: akar-akar persamaan kuadrat ax² + bx + c = 0.',
    contohSoal: 'Untuk 2x² - 8x + 6 = 0: x₁ + x₂ = -(-8)/2 = 4, dan x₁ · x₂ = 6/2 = 3.',
    caraCepat: 'Untuk x₁² + x₂², gunakan rumus identitas: (x₁ + x₂)² - 2x₁x₂.'
  },
  {
    id: 'f-alj-3',
    kategori: 'Aljabar',
    kelas: 10,
    nama: 'Penyusunan Persamaan Kuadrat Baru',
    rumus: 'x² - (x₁ + x₂)x + (x₁ · x₂) = 0',
    keteranganSimbol: 'x₁ dan x₂ adalah akar-akar baru yang diketahui.',
    contohSoal: 'Jika akar baru adalah 3 dan -5: x² - (3 - 5)x + (3 × -5) = x² + 2x - 15 = 0.',
    caraCepat: 'Kurangkan dengan jumlah akar pada koefisien x, dan tambahkan hasil kali akar pada konstanta.'
  },

  // 3. Fungsi
  {
    id: 'f-fun-1',
    kategori: 'Fungsi',
    kelas: 10,
    nama: 'Titik Puncak & Sumbu Simetri Parabola',
    rumus: 'x_p = -b / (2a)  dan  y_p = -D / (4a) = f(x_p)',
    keteranganSimbol: 'x_p: sumbu simetri (waktu/unit optimum); y_p: nilai maksimum/minimum fungsi.',
    contohSoal: 'f(x) = -x² + 4x + 5. x_p = -4 / (2 × -1) = 2. y_maks = -(2)² + 4(2) + 5 = 9.',
    caraCepat: 'Cari x_p dulu dengan -b/(2a), lalu langsung substitusikan nilai x_p ke persamaan fungsinya untuk dapat y_p.'
  },
  {
    id: 'f-fun-2',
    kategori: 'Fungsi',
    kelas: 10,
    nama: 'Fungsi Invers Linear',
    rumus: 'f(x) = (ax + b) / (cx + d)  =>  f⁻¹(x) = (-dx + b) / (cx - a)',
    keteranganSimbol: 'a, b, c, d: koefisien fungsi pecahan linear.',
    contohSoal: 'f(x) = (2x + 3)/(4x - 5) => f⁻¹(x) = (5x + 3)/(4x - 2).',
    caraCepat: 'Tukar posisi a dan d, lalu ubah tandanya (kalikan dengan -1).'
  },

  // 4. Geometri
  {
    id: 'f-geo-1',
    kategori: 'Geometri',
    kelas: 10,
    nama: 'Tripel Pythagoras Cepat',
    rumus: 'c = √(a² + b²)',
    keteranganSimbol: 'Hafalan pola: (3, 4, 5), (5, 12, 13), (7, 24, 25), (8, 15, 17), (9, 40, 41).',
    contohSoal: 'Segitiga siku-siku dengan sisi 15 dan 20 (kelipatan 5 dari 3-4-5) memiliki hipotenusa 25.',
    caraCepat: 'Bagi kedua sisi dengan FPB-nya, kenali pola tripel dasarnya, lalu kalikan kembali.'
  },
  {
    id: 'f-geo-2',
    kategori: 'Geometri',
    kelas: 10,
    nama: 'Luas & Keliling Lingkaran',
    rumus: 'K = 2πr = πd  dan  L = πr² = 1/4 πd²',
    keteranganSimbol: 'r: jari-jari; d: diameter; π: 22/7 atau 3,14.',
    contohSoal: 'Diameter roda 56 cm => Keliling = (22/7) × 56 = 176 cm.',
    caraCepat: 'Jika jari-jari kelipatan 7, selalu gunakan 22/7 untuk mempermudah pencoretan.'
  },

  // 5. Barisan dan Deret
  {
    id: 'f-bar-1',
    kategori: 'Barisan',
    kelas: 11,
    nama: 'Beda & Suku ke-n Aritmetika',
    rumus: 'b = (U_q - U_p) / (q - p)  dan  Uₙ = a + (n - 1)b',
    keteranganSimbol: 'U_q, U_p: nilai suku ke-q dan ke-p; b: beda selisih; a: suku pertama.',
    contohSoal: 'U₃ = 11, U₇ = 23 => b = (23 - 11) / (7 - 3) = 12 / 4 = 3. Suku a = 11 - 2(3) = 5.',
    caraCepat: 'Beda adalah selisih nilai dibagi selisih nomor suku.'
  },
  {
    id: 'f-bar-2',
    kategori: 'Barisan',
    kelas: 11,
    nama: 'Deret Geometri Tak Hingga & Pantulan Bola',
    rumus: 'S∞ = a / (1 - r)  dan  Lintasan Bola = h × [(y + x) / (y - x)]',
    keteranganSimbol: 'h: tinggi awal jatuh; x/y: rasio tinggi pantulan.',
    contohSoal: 'Bola jatuh dari tinggi 8 m, memantul 3/5 kali sebelumnya => Panjang = 8 × [(5 + 3)/(5 - 3)] = 8 × (8/2) = 32 meter.',
    caraCepat: 'Langsung kalikan tinggi awal dengan (penyebut + pembilang) dibagi (penyebut - pembilang).'
  },

  // 6. Matriks
  {
    id: 'f-mat-1',
    kategori: 'Matriks',
    kelas: 11,
    nama: 'Determinan & Invers Matriks 2x2',
    rumus: 'det(A) = ad - bc  dan  A⁻¹ = (1 / det(A)) · [d  -b; -c  a]',
    keteranganSimbol: 'A = [a  b; c  d]; det(A) ≠ 0.',
    contohSoal: 'A = [4  2; 3  2] => det = 4(2) - 2(3) = 2. Invers = 1/2 · [2  -2; -3  4] = [1  -1; -1.5  2].',
    caraCepat: 'Tukar posisi diagonal utama (a dan d), ubah tanda diagonal samping (b dan c).'
  },
  {
    id: 'f-mat-2',
    kategori: 'Matriks',
    kelas: 11,
    nama: 'Sifat Determinan Operasi',
    rumus: '|A · B| = |A| × |B|  dan  |A⁻¹| = 1 / |A|  dan  |Aᵗ| = |A|',
    keteranganSimbol: 'det(A · B) dapat dicari tanpa harus mengalikan matriks A dan B terlebih dahulu.',
    contohSoal: 'Jika det(A) = 3 dan det(B) = -4, maka det(A · B) = 3 × (-4) = -12.',
    caraCepat: 'Gunakan sifat determinan untuk menghemat 2-3 menit waktu hitung di TKA.'
  },

  // 7. Trigonometri
  {
    id: 'f-tri-1',
    kategori: 'Trigonometri',
    kelas: 11,
    nama: 'Aturan Sinus & Cosinus Segitiga',
    rumus: 'a/sin A = b/sin B  dan  c² = a² + b² - 2ab cos C',
    keteranganSimbol: 'a, b, c: sisi-sisi segitiga; A, B, C: sudut-sudut yang berhadapan.',
    contohSoal: 'Segitiga dengan a=5, b=8, sudut C=60° => c² = 5² + 8² - 2(5)(8)cos 60° = 25 + 64 - 40 = 49 => c = 7.',
    caraCepat: 'Gunakan Aturan Sinus jika ada pasangan sudut-sisi berhadapan; gunakan Aturan Cosinus jika sudut diapit dua sisi.'
  },
  {
    id: 'f-tri-2',
    kategori: 'Trigonometri',
    kelas: 11,
    nama: 'Sudut Elevasi / Tinggi Objek',
    rumus: 'Tinggi = (Jarak Mendatar × tan θ) + Tinggi Mata Pengamat',
    keteranganSimbol: 'θ: sudut elevasi; tan 30° = 1/√3, tan 45° = 1, tan 60° = √3.',
    contohSoal: 'Jarak tiang 10 m, sudut elevasi 45°, tinggi mata 1,6 m => Tinggi = 10(1) + 1,6 = 11,6 meter.',
    caraCepat: 'Jika sudut elevasi 45°, jarak mendatar sama dengan tinggi objek di atas mata pengamat.'
  },

  // 8. Statistika
  {
    id: 'f-sta-1',
    kategori: 'Statistika',
    kelas: 11,
    nama: 'Mean Rata-Rata Gabungan',
    rumus: 'x̄_gab = (n₁ · x̄₁ + n₂ · x̄₂) / (n₁ + n₂)',
    keteranganSimbol: 'n₁, n₂: banyak data kelompok 1 dan 2; x̄₁, x̄₂: nilai rata-rata masing-masing kelompok.',
    contohSoal: 'Rata-rata 20 siswa pria = 70, rata-rata 10 siswa wanita = 85. Rata-rata kelas = (20×70 + 10×85) / 30 = (1400 + 850)/30 = 75.',
    caraCepat: 'Gunakan perbandingan selisih: rasio jumlah siswa = selisih rata-rata berlawanan arah.'
  },
  {
    id: 'f-sta-2',
    kategori: 'Statistika',
    kelas: 11,
    nama: 'Median & Modus Data Berkelompok',
    rumus: 'Me = Tb + [ (1/2 N - Fk) / f_me ] · p  dan  Mo = Tb + [ d₁ / (d₁ + d₂) ] · p',
    keteranganSimbol: 'Tb: tepi bawah kelas median/modus; N: total frekuensi; Fk: frekuensi kumulatif sebelum; p: panjang kelas; d₁, d₂: selisih frekuensi kelas modus dengan kelas sebelum & sesudahnya.',
    contohSoal: 'Kelas modus frekuensi 12, sebelumnya 8, sesudahnya 6 (d₁=4, d₂=6), Tb=49.5, p=10 => Mo = 49.5 + [4/(4+6)] × 10 = 53.5.',
    caraCepat: 'Cek kelas dengan frekuensi terbanyak untuk modus, atau frekuensi ke-N/2 untuk median.'
  },

  // 9. Peluang
  {
    id: 'f-pel-1',
    kategori: 'Peluang',
    kelas: 11,
    nama: 'Permutasi vs Kombinasi',
    rumus: 'P(n, r) = n! / (n - r)!  dan  C(n, r) = n! / [r! · (n - r)!]',
    keteranganSimbol: 'n: total objek; r: jumlah yang dipilih. Permutasi mementingkan urutan (posisi ketua/sekretaris); Kombinasi acak tanpa urutan (tim/panitia/bola).',
    contohSoal: 'Memilih 3 orang dari 8 kandidat untuk delegasi lomba: C(8, 3) = (8 × 7 × 6) / (3 × 2 × 1) = 56 cara.',
    caraCepat: 'Untuk C(n, 3), langsung kalikan 3 bilangan menurun (n)(n-1)(n-2) lalu bagi dengan 6.'
  },
  {
    id: 'f-pel-2',
    kategori: 'Peluang',
    kelas: 11,
    nama: 'Peluang Komplemen Kejadian',
    rumus: 'P(A\') = 1 - P(A)',
    keteranganSimbol: 'P(A\'): peluang kejadian bukan A ("paling sedikit 1 kali").',
    contohSoal: 'Peluang muncul paling sedikit 1 gambar pada lemparan 4 koin = 1 - P(semua angka) = 1 - (1/16) = 15/16.',
    caraCepat: 'Kata kunci "paling sedikit satu" selalu diselesaikan paling cepat dengan: 1 dikurangi peluang kejadian "tidak ada sama sekali".'
  },

  // 10. Limit
  {
    id: 'f-lim-1',
    kategori: 'Limit',
    kelas: 12,
    nama: 'Trik Cepat Limit Tak Hingga Selisih Akar Kuadrat',
    rumus: 'lim(x→∞) [√(ax² + bx + c) - √(ax² + px + q)] = (b - p) / (2√a)',
    keteranganSimbol: 'a: koefisien x² pada kedua akar (harus sama); b: koefisien x akar pertama; p: koefisien x akar kedua.',
    contohSoal: 'lim(x→∞) [√(4x² + 8x - 3) - √(4x² - 4x + 1)] => L = (8 - (-4)) / (2√4) = 12 / 4 = 3.',
    caraCepat: 'Langsung hitung (b - p) dibagi dengan 2 kali akar koefisien a.'
  },
  {
    id: 'f-lim-2',
    kategori: 'Limit',
    kelas: 12,
    nama: 'Dalil L\'Hopital untuk Bentuk 0/0',
    rumus: 'lim(x→a) f(x) / g(x) = lim(x→a) f\'(x) / g\'(x)',
    keteranganSimbol: 'f\'(x): turunan pertama pembilang; g\'(x): turunan pertama penyebut.',
    contohSoal: 'lim(x→3) (x² - 9)/(2x - 6) => Turunkan: lim(x→3) (2x / 2) = 2(3)/2 = 3.',
    caraCepat: 'Turunkan pembilang dan penyebut secara terpisah saat menemukan bentuk tak tentu 0/0.'
  },

  // 11. Turunan
  {
    id: 'f-tur-1',
    kategori: 'Turunan',
    kelas: 12,
    nama: 'Nilai Maksimum & Minimum (Titik Stasioner)',
    rumus: 'f\'(x) = 0',
    keteranganSimbol: 'Turunan pertama sama dengan nol menentukan waktu/kuantitas agar laba maksimum atau biaya minimum.',
    contohSoal: 'Laba L(x) = -2x² + 40x - 50. Stasioner: L\'(x) = -4x + 40 = 0 => x = 10 unit. Laba maks = -2(100) + 400 - 50 = Rp150 juta.',
    caraCepat: 'Turunkan fungsi biaya/laba dan samakan dengan nol untuk mencari unit optimum dalam 10 detik.'
  },
  {
    id: 'f-tur-2',
    kategori: 'Turunan',
    kelas: 12,
    nama: 'Persamaan Garis Singgung Kurva',
    rumus: 'y - y₁ = m(x - x₁)  dengan  m = f\'(x₁)',
    keteranganSimbol: 'm: gradien garis singgung; (x₁, y₁): titik singgung pada kurva.',
    contohSoal: 'Kurva y = x² + 2x di titik (1, 3). Gradien m = y\'(1) = 2(1) + 2 = 4. Garis singgung: y - 3 = 4(x - 1) => y = 4x - 1.',
    caraCepat: 'Gradien selalu turunan fungsi pada titik absis x₁.'
  },

  // 12. Integral
  {
    id: 'f-int-1',
    kategori: 'Integral',
    kelas: 12,
    nama: 'Trik Kilat Luas Daerah Parabola & Garis',
    rumus: 'Luas = (D √D) / (6a²)',
    keteranganSimbol: 'D = b² - 4ac adalah diskriminan dari persamaan gabungan y₁ - y₂ = 0 (ax² + bx + c = 0).',
    contohSoal: 'Luas daerah antara y = x² dan y = 2x. Gabungan: x² - 2x = 0 (a=1, b=-2, c=0). D = (-2)² - 0 = 4. Luas = (4 × √4) / (6 × 1²) = 8/6 = 4/3 satuan luas.',
    caraCepat: 'Hitung diskriminan D dari selisih kurva, lalu masukkan ke formula D√D / 6a² tanpa perlu integrasi batas.'
  },
  {
    id: 'f-int-2',
    kategori: 'Integral',
    kelas: 12,
    nama: 'Integral Dasar Tak Tentu',
    rumus: '∫ a xⁿ dx = [a / (n + 1)] · xⁿ⁺¹ + C',
    keteranganSimbol: 'a: koefisien; n: pangkat (n ≠ -1); C: konstanta integrasi.',
    contohSoal: '∫ (6x² - 4x + 3) dx = 2x³ - 2x² + 3x + C.',
    caraCepat: 'Pangkat bertambah 1, koefisien dibagi pangkat baru.'
  },

  // 13. Keuangan
  {
    id: 'f-keu-1',
    kategori: 'Keuangan',
    kelas: 12,
    nama: 'Bunga Majemuk Modal Usaha',
    rumus: 'Mₙ = M₀ (1 + i)ⁿ',
    keteranganSimbol: 'M₀: modal awal; i: persentase bunga per periode; n: banyak periode waktu.',
    contohSoal: 'Modal Rp5.000.000 bunga 10% per tahun selama 2 tahun => M₂ = 5.000.000 × (1,1)² = 5.000.000 × 1,21 = Rp6.050.000.',
    caraCepat: 'Gunakan faktor pengali (1 + i)ⁿ yang dikalikan langsung dengan modal awal.'
  },
  {
    id: 'f-keu-2',
    kategori: 'Keuangan',
    kelas: 12,
    nama: 'Anuitas Pembayaran Cicilan',
    rumus: 'A = aₙ + bₙ  dan  aₙ = a₁ (1 + i)ⁿ⁻¹',
    keteranganSimbol: 'A: besaran anuitas berkala tetap; aₙ: porsi angsuran pokok ke-n; bₙ: porsi bunga ke-n; b₁ = M₀ × i.',
    contohSoal: 'Pinjaman Rp10.000.000 bunga 2% per bulan dicicil anuitas Rp1.200.000. Bunga ke-1 b₁ = 10.000.000 × 2% = Rp200.000. Angsuran pokok ke-1 a₁ = 1.200.000 - 200.000 = Rp1.000.000.',
    caraCepat: 'Angsuran pokok ke-1 adalah Anuitas dikurangi bunga pertama (M₀ × i).'
  },
  {
    id: 'f-keu-3',
    kategori: 'Keuangan',
    kelas: 12,
    nama: 'Diskon Bertingkat & PPN',
    rumus: 'Harga Akhir = Harga Pokok × (1 - d₁) × (1 - d₂) × (1 + tarif PPN)',
    keteranganSimbol: 'd₁, d₂: persentase diskon pertama dan kedua; PPN: Pajak Pertambahan Nilai (misal 11% = 0,11).',
    contohSoal: 'Barang Rp100.000 diskon 20% + 10% => Harga = 100.000 × 0,8 × 0,9 = Rp72.000.',
    caraCepat: 'Jangan pernah menjumlahkan diskon 20% + 10% menjadi 30%!'
  }
];
