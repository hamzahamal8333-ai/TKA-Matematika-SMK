import { LessonMaterial } from '../types';

export const LESSONS_DATA: LessonMaterial[] = [
  // ==================== KELAS X ====================
  {
    id: 'mat-x-bilangan',
    kelas: 10,
    kategori: 'Bilangan',
    judul: 'Operasi Bilangan, Pangkat, Bentuk Akar & Notasi Ilmiah',
    deskripsi: 'Fondasi numerasi bilangan rasional, irasional, penyederhanaan eksponen pangkat bulat & pecahan, merasionalkan bentuk akar, serta konversi notasi ilmiah dalam pengukuran teknis.',
    estimasiMenit: 35,
    tujuanPembelajaran: [
      'Memahami sifat-sifat operasi bilangan bulat, pecahan, rasional, dan irasional.',
      'Menyederhanakan bentuk perpangkatan eksponen bulat positif, negatif, dan nol.',
      'Mengoperasikan dan merasionalkan penyebut pecahan bentuk akar kuadrat.',
      'Menerapkan notasi ilmiah dan rasio perbandingan pada perhitungan spesifikasi kejuruan SMK.'
    ],
    apersepsi: 'Dalam bengkel otomotif dan laboratorium kelistrikan, teknisi sering membaca ukuran presisi mikrometer sekrup (misal 0,000045 m = 4,5 × 10⁻⁵ m) atau menghitung toleransi rasio campuran oli samping 1:50. Penguasaan notasi ilmiah dan akar kuadrat sangat penting agar setelan mesin presisi dan tidak overheat.',
    konsepDasar: 'Eksponen (pangkat) adalah perkalian berulang dari suatu bilangan pokok yang sama: aⁿ = a × a × ... × a (sebanyak n kali). Bentuk akar √a adalah invers pangkat dua (a^(1/2)). Jika penyebut pecahan memuat akar (seperti c / √b), kita harus merasionalkannya dengan mengalikan bentuk sekawan agar bernilai rasional.',
    materiInti: [
      {
        subjudul: '1. Sifat Pokok Bilangan Berpangkat (Eksponen)',
        konten: '• aᵐ × aⁿ = aᵐ⁺ⁿ\n• aᵐ ÷ aⁿ = aᵐ⁻ⁿ\n• (aᵐ)ⁿ = aᵐⁿ\n• (a × b)ⁿ = aⁿ × bⁿ\n• (a / b)ⁿ = aⁿ / bⁿ\n• a⁻ⁿ = 1 / aⁿ (a ≠ 0)\n• a⁰ = 1 (a ≠ 0)\n• a^(m/n) = ⁿ√(aᵐ)',
        contohKasus: 'Menghitung penyederhanaan: (2³ × 2⁵) / 2⁴ = 2^(3+5-4) = 2⁴ = 16.'
      },
      {
        subjudul: '2. Operasi dan Merasionalkan Bentuk Akar',
        konten: '• Sifat akar: √(a × b) = √a × √b ; √(a / b) = √a / √b\n• Penjumlahan/Pengurangan suku sejenis: p√a ± q√a = (p ± q)√a\n• Merasionalkan penyebut 1 suku: a / √b = (a / √b) × (√b / √b) = (a/b)√b\n• Merasionalkan penyebut 2 suku sekawan: c / (√a + √b) = c(√a - √b) / (a - b).',
        contohKasus: 'Merasionalkan 6 / (√5 - √2) = 6(√5 + √2) / (5 - 2) = 6(√5 + √2) / 3 = 2(√5 + √2).'
      },
      {
        subjudul: '3. Rasio, Perbandingan & Notasi Ilmiah',
        konten: '• Notasi Ilmiah: a × 10ⁿ, dengan 1 ≤ |a| < 10 dan n bilangan bulat.\n• Perbandingan Senilai: a1 / b1 = a2 / b2 (contoh: pemakaian BBM vs jarak tempuh).\n• Perbandingan Berbalik Nilai: a1 × b1 = a2 × b2 (contoh: jumlah pekerja vs waktu proyek bengkel).',
        contohKasus: 'Jika 4 mekanik merakit 1 mesin dalam 6 jam, maka 8 mekanik membutuhkan (4 × 6) / 8 = 3 jam.'
      }
    ],
    rumusPenting: [
      { nama: 'Sifat Dasar Eksponen', rumus: 'aᵐ × aⁿ = aᵐ⁺ⁿ ; aᵐ ÷ aⁿ = aᵐ⁻ⁿ', keterangan: 'Berlaku jika bilangan pokok (basis a) sama persis.' },
      { nama: 'Bentuk Pangkat Pecahan', rumus: 'a^(m/n) = ⁿ√(aᵐ)', keterangan: 'Penyebut n menjadi indeks akar, pembilang m menjadi pangkat dalam.' },
      { nama: 'Rasional Sekawan Selisih Kuadrat', rumus: '(√a + √b)(√a - √b) = a - b', keterangan: 'Kunci menghilangkan bentuk akar pada penyebut pecahan.' }
    ],
    contohSoal: [
      {
        tingkat: 'Mudah',
        soal: 'Tentukan nilai paling sederhana dari (3⁴ × 9²) ÷ 27² !',
        pembahasanLangkah: [
          'Langkah 1: Ubah semua basis ke basis 3.',
          '9 = 3², sehingga 9² = (3²)² = 3⁴.',
          '27 = 3³, sehingga 27² = (3³)² = 3⁶.',
          'Langkah 2: Gabungkan pangkat: (3⁴ × 3⁴) ÷ 3⁶ = 3^(4 + 4 - 6) = 3² = 9.',
          'Jawaban akhir: 9.'
        ],
        trikCepat: 'Samakan selalu basis terkecil (faktor prima) sebelum mengoperasikan eksponen.'
      },
      {
        tingkat: 'Sedang',
        soal: 'Rasionalkan bentuk penyebut dari pecahan: 12 / (3 + √3) !',
        pembahasanLangkah: [
          'Langkah 1: Kalikan pembilang dan penyebut dengan sekawannya, yaitu (3 - √3).',
          'Pecahan = [12 × (3 - √3)] / [(3 + √3)(3 - √3)]',
          'Langkah 2: Hitung penyebut dengan selisih kuadrat: 3² - (√3)² = 9 - 3 = 6.',
          'Langkah 3: Sederhanakan: 12(3 - √3) / 6 = 2(3 - √3) = 6 - 2√3.',
          'Jawaban akhir: 6 - 2√3.'
        ]
      },
      {
        tingkat: 'Sulit / HOTS',
        soal: 'Sebuah resistor presisi pada rangkaian elektronika otomotif memiliki nilai hambatan R = (√6 + √2) / (√6 - √2) ohm. Hitung nilai hambatan R tersebut dan tentukan dayanya jika dialiri arus I = 2 Ampere (P = I² × R)!',
        stimulus: 'Rangkaian Electronic Control Unit (ECU) membutuhkan perhitungan impedansi murni dalam bentuk desimal / bilangan bulat sederhana untuk kalibrasi sensor.',
        pembahasanLangkah: [
          'Langkah 1: Rasionalkan nilai R = (√6 + √2) / (√6 - √2).',
          'Kalikan sekawan (√6 + √2): R = (√6 + √2)² / [(√6)² - (√2)²]',
          'Pembilang = (√6)² + 2(√6)(√2) + (√2)² = 6 + 2√12 + 2 = 8 + 4√3.',
          'Penyebut = 6 - 2 = 4.',
          'R = (8 + 4√3) / 4 = 2 + √3 ohm.',
          'Langkah 2: Hitung daya P = I² × R dengan I = 2 A:',
          'P = 2² × (2 + √3) = 4(2 + √3) = 8 + 4√3 Watt (atau ≈ 8 + 4(1,732) = 14,928 Watt).'
        ],
        trikCepat: 'Bentuk (√a + √b)/(√a - √b) selalu sama dengan (a + b + 2√ab) / (a - b).'
      }
    ],
    tipsTKA: [
      'Jika basis berbeda, faktorkan terlebih dahulu ke bilangan prima (2, 3, 5, 7).',
      'Ingat tanda minus pada pangkat (a⁻ⁿ = 1/aⁿ), jangan sampai mengubah tanda positif/negatif bilangan dasarnya.',
      'Perhatikan selisih kuadrat: (x + y)(x - y) = x² - y², selalu hilangkan suku silang.'
    ],
    kesalahanUmum: [
      'Menjumlahkan bilangan berpangkat dengan pangkat dijumlahkan (contoh salah: 2³ + 2⁴ = 2⁷; yang benar: 8 + 16 = 24).',
      'Lupa mengalikan 2ab saat mengkuadratkan dua suku: (a + b)² ≠ a² + b², melainkan a² + 2ab + b².',
      'Mencoret akar penyebut tanpa mengalikan sekawan pada seluruh pembilang.'
    ],
    latihanSingkat: [
      {
        id: 'q-x-bil-1',
        pertanyaan: 'Bentuk sederhana dari (2a³b⁻²)⁴ × (a⁻²b)³ adalah...',
        pilihan: ['16a⁶b⁻⁵', '16a¹²b⁻⁸', '8a⁶b⁻⁵', '16a¹⁰b⁻⁵'],
        jawabanBenarIndex: 0,
        penjelasan: 'Pangkatkan masing-masing: (2⁴ a¹² b⁻⁸) × (a⁻⁶ b³) = 16 a^(12-6) b^(-8+3) = 16a⁶b⁻⁵.'
      },
      {
        id: 'q-x-bil-2',
        pertanyaan: 'Nilai dari 4^(3/2) + 27^(2/3) - 16^(1/2) adalah...',
        pilihan: ['13', '15', '17', '11'],
        jawabanBenarIndex: 0,
        penjelasan: '4^(3/2) = (2²)^(3/2) = 2³ = 8; 27^(2/3) = (3³)^(2/3) = 3² = 9; 16^(1/2) = 4. Maka 8 + 9 - 4 = 13.'
      }
    ],
    refleksi: [
      'Apakah saya sudah lancar merasionalkan bentuk akar tanpa menghafal buta?',
      'Bagaimana penerapan eksponen dan bentuk akar dalam bidang kejuruan saya?'
    ]
  },
  {
    id: 'mat-x-aljabar-spldv',
    kelas: 10,
    kategori: 'Aljabar',
    judul: 'Aljabar, SPLDV & Persamaan Kuadrat',
    deskripsi: 'Penguasaan manipulasi aljabar, pemfaktoran cepat, penyelesaian Sistem Persamaan Linear Dua Variabel (SPLDV), serta akar-akar dan diskriminan persamaan kuadrat pada studi kasus produksi.',
    estimasiMenit: 40,
    tujuanPembelajaran: [
      'Memfaktorkan bentuk kuadrat ax² + bx + c dengan metode efisien.',
      'Menyelesaikan SPLDV menggunakan metode eliminasi, substitusi, atau determinan matriks.',
      'Menentukan jenis akar persamaan kuadrat menggunakan nilai diskriminan (D = b² - 4ac).',
      'Membuat model matematika dari masalah kontekstual biaya dan keuntungan kejuruan SMK.'
    ],
    apersepsi: 'Bagian gudang logistik dan kasir bengkel memesan 2 jenis suku cadang (busi dan kampas rem). Dengan memodelkan jumlah barang dan total kuitansi ke dalam SPLDV, bagian akuntansi dapat mencari harga satuan masing-masing part secara akurat tanpa salah audit.',
    konsepDasar: 'Aljabar mengubah persoalan kata menjadi simbol matematika. SPLDV mencari titik potong dua garis linear (x, y) yang memenuhi kedua persamaan sekaligus. Persamaan kuadrat ax² + bx + c = 0 memodelkan kurva lengkung seperti lintasan proyektil, tegangan pegas, atau kurva keuntungan maksimum.',
    materiInti: [
      {
        subjudul: '1. Pemfaktoran Aljabar Bentuk Kuadrat',
        konten: '• Bentuk ax² + bx + c = 0:\n  Cari dua bilangan p dan q sehingga p × q = a × c dan p + q = b.\n  Faktorkan menjadi: 1/a (ax + p)(ax + q) = 0.\n• Selisih kuadrat: x² - y² = (x - y)(x + y).',
        contohKasus: 'Faktorkan 2x² + 5x - 3 = 0. a×c = -6. Nilai p=6, q=-1. Faktorisasi: 1/2(2x + 6)(2x - 1) = (x + 3)(2x - 1) = 0. Akar: x = -3 atau x = 1/2.'
      },
      {
        subjudul: '2. Penyelesaian SPLDV Cepat (Metode Determinan Crammer)',
        konten: 'Bentuk: a1 x + b1 y = c1 dan a2 x + b2 y = c2.\n• Determinan Utama D = a1×b2 - a2×b1\n• Determinan Dx = c1×b2 - c2×b1\n• Determinan Dy = a1×c2 - a2×c1\n• Solusi: x = Dx / D dan y = Dy / D (syarat D ≠ 0).',
        contohKasus: '2x + 3y = 12 dan x - y = 1. D = 2(-1) - 1(3) = -5. Dx = 12(-1) - 1(3) = -15. x = -15/-5 = 3. y = 2.'
      },
      {
        subjudul: '3. Rumus Kuadrat (ABC) dan Hubungan Akar-Akar (Vieta)',
        konten: '• Rumus ABC: x1,2 = (-b ± √D) / 2a dengan D = b² - 4ac.\n• Karakteristik Diskriminan D:\n  - D > 0: Dua akar real berbeda.\n  - D = 0: Dua akar real kembar (menyinggung sumbu X).\n  - D < 0: Tidak ada akar real (akar imajiner).\n• Teorema Vieta: x1 + x2 = -b / a dan x1 × x2 = c / a.',
        contohKasus: 'Jika x1 dan x2 akar dari x² - 4x + 3 = 0, maka x1 + x2 = 4 dan x1 × x2 = 3.'
      }
    ],
    rumusPenting: [
      { nama: 'Diskriminan Kuadrat', rumus: 'D = b² - 4ac', keterangan: 'Menentukan jenis dan sifat akar-akar persamaan kuadrat.' },
      { nama: 'Teorema Jumlah & Kali Akar (Vieta)', rumus: 'x₁ + x₂ = -b/a  dan  x₁ × x₂ = c/a', keterangan: 'Menghitung nilai ekspresi akar tanpa mencari x₁ dan x₂ satu per satu.' },
      { nama: 'Rumus ABC', rumus: 'x₁,₂ = (-b ± √D) / (2a)', keterangan: 'Rumus universal solusi persamaan kuadrat.' }
    ],
    contohSoal: [
      {
        tingkat: 'Mudah',
        soal: 'Tentukan himpunan penyelesaian dari sistem persamaan: 3x + 2y = 19 dan 2x - y = 1 !',
        pembahasanLangkah: [
          'Langkah 1: Kalikan persamaan kedua dengan 2 agar koefisien y sama.',
          'Persamaan 1: 3x + 2y = 19',
          'Persamaan 2 (×2): 4x - 2y = 2',
          'Langkah 2: Jumlahkan kedua persamaan: (3x + 4x) = 19 + 2 => 7x = 21 => x = 3.',
          'Langkah 3: Substitusi x = 3 ke persamaan 2: 2(3) - y = 1 => 6 - y = 1 => y = 5.',
          'Himpunan penyelesaian: {(3, 5)}.'
        ]
      },
      {
        tingkat: 'Sedang',
        soal: 'Jika α dan β adalah akar-akar dari persamaan 2x² - 6x + 1 = 0, tentukan nilai dari (α/β) + (β/α) !',
        pembahasanLangkah: [
          'Langkah 1: Gunakan rumus Vieta pada 2x² - 6x + 1 = 0 (a=2, b=-6, c=1):',
          'α + β = -(-6)/2 = 3 dan α × β = 1/2.',
          'Langkah 2: Samakan penyebut bentuk yang ditanyakan:',
          '(α/β) + (β/α) = (α² + β²) / (αβ) = [(α + β)² - 2αβ] / (αβ).',
          'Langkah 3: Masukkan nilai:',
          'Pembilang = 3² - 2(1/2) = 9 - 1 = 8.',
          'Penyebut = 1/2.',
          'Hasil = 8 / (1/2) = 16.'
        ],
        trikCepat: 'Selalu ubah bentuk simetris α² + β² menjadi (α + β)² - 2αβ.'
      },
      {
        tingkat: 'Sulit / HOTS',
        soal: 'Sebuah unit produksi SMK Teknik Mesin menerima pesanan pembuatan dua jenis mur baut A dan B. Total bahan baku logam yang tersedia adalah 180 kg dan total waktu mesin bubut adalah 240 jam. Tiap unit mur A memerlukan 3 kg logam dan 2 jam bubut. Tiap unit mur B memerlukan 2 kg logam dan 4 jam bubut. Jika keuntungan mur A adalah Rp15.000 dan mur B adalah Rp20.000, tentukan keuntungan maksimum yang diperoleh!',
        stimulus: 'Analisis optimasi produksi pabrikasi presisi berbasis SPLDV dan titik potong kendala.',
        pembahasanLangkah: [
          'Langkah 1: Susun model matematika:',
          'Misal x = jumlah mur A, y = jumlah mur B.',
          'Kendala Logam: 3x + 2y = 180 ... (1)',
          'Kendala Waktu Bubut: 2x + 4y = 240 => x + 2y = 120 ... (2)',
          'Fungsi Keuntungan: f(x, y) = 15.000x + 20.000y',
          'Langkah 2: Cari titik potong kendala (eliminasi (1) dan (2)):',
          'Kurangkan persamaan (1) dengan (2): (3x + 2y) - (x + 2y) = 180 - 120 => 2x = 60 => x = 30.',
          'Substitusi x = 30 ke (2): 30 + 2y = 120 => 2y = 90 => y = 45 unit.',
          'Langkah 3: Evaluasi titik sudut DHP:',
          'Titik potong (30, 45): f(30, 45) = 15.000(30) + 20.000(45) = 450.000 + 900.000 = Rp1.350.000.',
          'Titik sumbu (60, 0): f(60, 0) = 15.000(60) = Rp900.000.',
          'Titik sumbu (0, 60): f(0, 60) = 20.000(60) = Rp1.200.000.',
          'Keuntungan maksimum adalah Rp1.350.000 (dengan memproduksi 30 unit A dan 45 unit B).'
        ]
      }
    ],
    tipsTKA: [
      'Pada soal cerita, langsung tetapkan variabel x dan y dengan menuliskan satuannya.',
      'Untuk mencari akar kuadrat dengan cepat, cek apakah c = 0 (maka salah satu akar pasti x = 0).',
      'Jika b = 0 (contoh: x² - 25 = 0), maka akar-akarnya simetris berlawanan tanda (x = ±5).'
    ],
    kesalahanUmum: [
      'Salah tanda saat mengeliminasi (lupa mengubah tanda suku yang dikurangkan).',
      'Mengira D = 0 berarti persamaan tidak punya solusi; faktanya D = 0 memiliki 1 akar kembar real.',
      'Lupa mengalikan semua ruas saat menyamakan koefisien pecahan.'
    ],
    latihanSingkat: [
      {
        id: 'q-x-alj-1',
        pertanyaan: 'Nilai diskriminan dari persamaan kuadrat 3x² - 5x + 2 = 0 adalah...',
        pilihan: ['1', '49', '-1', '25'],
        jawabanBenarIndex: 0,
        penjelasan: 'D = b² - 4ac = (-5)² - 4(3)(2) = 25 - 24 = 1.'
      },
      {
        id: 'q-x-alj-2',
        pertanyaan: 'Harga 2 kg cat dan 3 kuas adalah Rp85.000, sedangkan harga 1 kg cat dan 2 kuas adalah Rp48.000. Harga 1 kg cat adalah...',
        pilihan: ['Rp26.000', 'Rp24.000', 'Rp30.000', 'Rp28.000'],
        jawabanBenarIndex: 0,
        penjelasan: '2x + 3y = 85.000 dan x + 2y = 48.000 => x = 48.000 - 2y. Substitusi: 2(48.000 - 2y) + 3y = 85.000 => 96.000 - y = 85.000 => y = 11.000. Maka cat x = 48.000 - 2(11.000) = Rp26.000.'
      }
    ],
    refleksi: [
      'Bagaimana memilih metode terbaik (eliminasi vs matriks vs rumus kuadrat) sesuai bentuk soal?',
      'Apakah saya mampu memeriksa kembali solusi SPLDV ke persamaan semula?'
    ]
  },
  {
    id: 'mat-x-geometri-trigo',
    kelas: 10,
    kategori: 'Geometri',
    judul: 'Geometri Bidang, Pythagoras & Kesebangunan',
    deskripsi: 'Konsep sudut, bangun datar, dalil Pythagoras, kesebangunan, kekongruenan, keliling, dan luas pada proyek gambar teknik dan rancang bangun.',
    estimasiMenit: 35,
    tujuanPembelajaran: [
      'Menghitung panjang sisi segitiga siku-siku menggunakan Teorema Pythagoras dan tripel Pythagoras.',
      'Menganalisis sifat-sifat kesebangunan dan kekongruenan dua bangun datar.',
      'Menghitung keliling dan luas lingkaran, segitiga, trapesium, dan jajaran genjang.',
      'Menyelesaikan masalah kontekstual arsitektur dan konstruksi rangka bangunan.'
    ],
    apersepsi: 'Tukang kayu dan juru gambar teknik (DPIB) menggunakan prinsip tripel Pythagoras 3-4-5 untuk memastikan sudut siku-siku pada pondasi dinding tidak miring (siku 90°). Ketelitian perhitungan sudut dan luas mencegah pemborosan material semen dan keramik.',
    konsepDasar: 'Pada segitiga siku-siku, kuadrat sisi miring (hipotenusa c) sama dengan jumlah kuadrat sisi tegaknya (a² + b² = c²). Dua segitiga dikatakan sebangun jika sudut-sudut yang bersesuaian sama besar dan perbandingan panjang sisi-sisi yang bersesuaian adalah sebanding (a1/a2 = b1/b2 = c1/c2).',
    materiInti: [
      {
        subjudul: '1. Teorema Pythagoras & Tripel Pythagoras Populer',
        konten: '• Rumus: c² = a² + b²  =>  c = √(a² + b²)\n• Tripel Pythagoras Wajib Hafal:\n  - (3, 4, 5) dan kelipatannya (6, 8, 10), (9, 12, 15)\n  - (5, 12, 13) dan kelipatannya (10, 24, 26)\n  - (7, 24, 25)\n  - (8, 15, 17)\n  - (9, 40, 41)',
        contohKasus: 'Sebuah tangga panjang 13 m disandarkan ke dinding. Jika jarak kaki tangga ke dinding 5 m, maka tinggi dinding yang dicapai = √(13² - 5²) = 12 m.'
      },
      {
        subjudul: '2. Kesebangunan Segitiga & Bangun Datar',
        konten: 'Dua bangun sebangun memiliki rasio perbandingan sisi tetap k = p₁/p₂.\n• Luas bangun sebangun sebanding dengan kuadrat rasio: Luas₁ / Luas₂ = k²\n• Volume sebanding dengan pangkat tiga: Vol₁ / Vol₂ = k³.',
        contohKasus: 'Sebuah foto berukuran 4 cm × 6 cm diperbesar sebangun sehingga lebarnya menjadi 12 cm (k = 3). Maka tingginya menjadi 6 × 3 = 18 cm.'
      },
      {
        subjudul: '3. Lingkaran & Tembereng',
        konten: '• Keliling Lingkaran K = 2πr = πd\n• Luas Lingkaran L = πr² = 1/4 πd²\n• Panjang Busur = (θ / 360°) × 2πr\n• Luas Juring = (θ / 360°) × πr²',
        contohKasus: 'Roda sepeda motor berdiameter 70 cm berputar 1.000 kali. Jarak tempuh = 1.000 × (22/7 × 70 cm) = 220.000 cm = 2,2 km.'
      }
    ],
    rumusPenting: [
      { nama: 'Teorema Pythagoras', rumus: 'c² = a² + b²', keterangan: 'c adalah sisi terpanjang di depan sudut 90°.' },
      { nama: 'Luas Segitiga Sembarang', rumus: 'L = √(s(s-a)(s-b)(s-c))', keterangan: 'Rumus Heron dengan s = 1/2 (a + b + c) keliling.' },
      { nama: 'Luas Trapesium', rumus: 'L = 1/2 × (jumlah sisi sejajar) × t', keterangan: 'Sering keluar pada perhitungan luas atap dan potongan jalan raya.' }
    ],
    contohSoal: [
      {
        tingkat: 'Mudah',
        soal: 'Tentukan panjang hipotenusa segitiga siku-siku yang memiliki sisi tegak 8 cm dan 15 cm !',
        pembahasanLangkah: [
          'Langkah 1: Terapkan rumus c = √(a² + b²).',
          'c = √(8² + 15²) = √(64 + 225) = √289.',
          'Langkah 2: √289 = 17 cm (Tripel Pythagoras 8-15-17).',
          'Jawaban: 17 cm.'
        ]
      },
      {
        tingkat: 'Sedang',
        soal: 'Sebuah tiang bendera setinggi 6 meter memiliki bayangan sepanjang 8 meter di tanah. Pada saat yang sama, sebuah gedung workshop SMK memiliki bayangan sepanjang 36 meter. Tentukan tinggi gedung workshop tersebut!',
        pembahasanLangkah: [
          'Langkah 1: Gunakan konsep kesebangunan sinar matahari:',
          'Tinggi Tiang / Bayangan Tiang = Tinggi Gedung / Bayangan Gedung',
          '6 / 8 = Tinggi Gedung / 36',
          'Langkah 2: Selesaikan persamaan:',
          'Tinggi Gedung = (6 × 36) / 8 = 216 / 8 = 27 meter.',
          'Jawaban: 27 meter.'
        ]
      },
      {
        tingkat: 'Sulit / HOTS',
        soal: 'Sebuah pelat baja berbentuk lingkaran berdiameter 28 cm akan dipotong menjadi bentuk segi delapan beraturan terbesar yang mungkin. Tentukan luas sisa potongan pelat baja yang terbuang (gunakan π = 22/7, sin 45° = 1/2 √2)!',
        stimulus: 'Efisiensi pemotongan material lembaran logam (sheet metal fabrication) pada industri manufaktur.',
        pembahasanLangkah: [
          'Langkah 1: Jari-jari lingkaran r = 28 / 2 = 14 cm.',
          'Luas Lingkaran total = π × r² = (22/7) × 14 × 14 = 616 cm².',
          'Langkah 2: Luas segi delapan beraturan terdiri dari 8 segitiga sama kaki dengan sudut pusat θ = 360° / 8 = 45°:',
          'Luas 1 segitiga = 1/2 × r × r × sin(45°) = 1/2 × 14 × 14 × (1/2 √2) = 49√2 cm².',
          'Luas segi delapan = 8 × 49√2 = 392√2 ≈ 392 × 1,414 = 554,288 cm².',
          'Langkah 3: Luas sisa yang terbuang = Luas Lingkaran - Luas Segi Delapan:',
          'Sisa = 616 - 392√2 cm² (atau ≈ 61,71 cm²).'
        ]
      }
    ],
    tipsTKA: [
      'Hafalkan tripel pythagoras dasar (3,4,5), (5,12,13), (8,15,17), (7,24,25) untuk menghemat waktu ujian.',
      'Pada soal kesebangunan, pastikan membandingkan sisi yang bersesuaian di depan sudut yang sama.'
    ],
    kesalahanUmum: [
      'Salah memasukkan sisi miring ke sisi tegak saat Pythagoras.',
      'Mengira rasio luas sama dengan rasio sisi (ingat: rasio luas = k², rasio volume = k³).'
    ],
    latihanSingkat: [
      {
        id: 'q-x-geo-1',
        pertanyaan: 'Sebuah trapesium sama kaki memiliki panjang sisi sejajar 10 cm dan 22 cm serta panjang kaki 10 cm. Luas trapesium tersebut adalah...',
        pilihan: ['128 cm²', '160 cm²', '96 cm²', '144 cm²'],
        jawabanBenarIndex: 0,
        penjelasan: 'Selisih alas = (22 - 10)/2 = 6 cm. Tinggi t = √(10² - 6²) = √(100 - 36) = √64 = 8 cm. Luas = 1/2 × (10 + 22) × 8 = 16 × 8 = 128 cm².'
      }
    ],
    refleksi: [
      'Apakah saya dapat membayangkan gambar sketsa dari teks narasi geometri secara tepat?'
    ]
  },

  // ==================== KELAS XI ====================
  {
    id: 'mat-xi-barisan-deret',
    kelas: 11,
    kategori: 'Barisan dan Deret',
    judul: 'Barisan & Deret Aritmetika, Geometri, serta Deret Tak Hingga',
    deskripsi: 'Karakteristik beda (b) dan rasio (r), suku ke-n (Un), jumlah n suku pertama (Sn), deret konvergen tak hingga, dan pemodelan pertumbuhan/penyusutan nilai aset mesin industri.',
    estimasiMenit: 40,
    tujuanPembelajaran: [
      'Menentukan rumus suku ke-n dan jumlah n suku pertama barisan aritmetika.',
      'Menentukan suku ke-n dan jumlah deret geometri berhingga dan tak hingga (S∞).',
      'Menerapkan barisan dan deret dalam pemodelan depresiasi mesin dan pertumbuhan omzet bisnis SMK.'
    ],
    apersepsi: 'Mesin bubut CNC di bengkel manufaktur mengalami penurunan kapasitas produksi secara bertahap tiap bulan (deret aritmetika), atau nilai jual kendaraan bekas yang menyusut 10% setiap tahun (deret geometri). Dengan rumus deret, siswa akuntansi dan manajemen dapat merencanakan anggaran penyusutan aset secara terstruktur.',
    konsepDasar: 'Barisan Aritmetika memiliki selisih tetap yang disebut beda (b = Uₙ - Uₙ₋₁). Barisan Geometri memiliki pengali tetap yang disebut rasio (r = Uₙ / Uₙ₋₁). Deret geometri tak hingga konvergen jika nilai rasio -1 < r < 1 dengan jumlah S∞ = a / (1 - r).',
    materiInti: [
      {
        subjudul: '1. Barisan dan Deret Aritmetika',
        konten: '• Suku ke-n: Uₙ = a + (n - 1)b\n• Jumlah n suku pertama: Sₙ = n/2 (2a + (n - 1)b) = n/2 (a + Uₙ)\n• Beda: b = Uₙ - Uₙ₋₁\n• Suku tengah (jika n ganjil): Uₜ = (a + Uₙ) / 2',
        contohKasus: 'Suku ke-3 suatu barisan aritmetika adalah 11 dan suku ke-7 adalah 23. Beda b = (23 - 11)/(7 - 3) = 12/4 = 3. Suku pertama a = 11 - 2(3) = 5.'
      },
      {
        subjudul: '2. Barisan dan Deret Geometri',
        konten: '• Suku ke-n: Uₙ = a × rⁿ⁻¹\n• Jumlah n suku pertama:\n  - Untuk r > 1: Sₙ = a(rⁿ - 1) / (r - 1)\n  - Untuk r < 1: Sₙ = a(1 - rⁿ) / (1 - r)',
        contohKasus: 'Barisan 3, 6, 12, 24, ... Memiliki a = 3, r = 2. U₆ = 3 × 2⁵ = 3 × 32 = 96.'
      },
      {
        subjudul: '3. Deret Geometri Tak Hingga (S∞) & Pantulan Bola',
        konten: '• Deret konvergen (|r| < 1): S∞ = a / (1 - r)\n• Lintasan total pantulan bola dijatuhkan dari tinggi h dengan rasio pantul b/a:\n  Panjang Lintasan = h × [(a + b) / (a - b)].',
        contohKasus: 'Bola dijatuhkan dari tinggi 10 m dan memantul kembali dengan ketinggian 3/4 kali tinggi sebelumnya. Panjang lintasan = 10 × [(4 + 3)/(4 - 3)] = 10 × 7 = 70 meter.'
      }
    ],
    rumusPenting: [
      { nama: 'Suku ke-n Aritmetika', rumus: 'Uₙ = a + (n - 1)b', keterangan: 'a = suku pertama, b = beda.' },
      { nama: 'Jumlah n Suku Aritmetika', rumus: 'Sₙ = n/2 [2a + (n - 1)b]', keterangan: 'Menghitung akumulasi total produksi selama n periode.' },
      { nama: 'Deret Geometri Tak Hingga', rumus: 'S∞ = a / (1 - r)', keterangan: 'Syarat mutlak konvergen: -1 < r < 1.' },
      { nama: 'Trik Pantulan Bola', rumus: 'Panjang = h × [(pembilang + penyebut)/(penyebut - pembilang)]', keterangan: 'Rumus kilat soal TKA fisika dan numerasi pantulan bola.' }
    ],
    contohSoal: [
      {
        tingkat: 'Mudah',
        soal: 'Jumlah 20 suku pertama deret aritmetika 3 + 7 + 11 + 15 + ... adalah...',
        pembahasanLangkah: [
          'Langkah 1: Identifikasi a = 3, b = 7 - 3 = 4, n = 20.',
          'Langkah 2: Gunakan rumus Sₙ = n/2 [2a + (n - 1)b]:',
          'S₂₀ = 20/2 [2(3) + (19)(4)] = 10 [6 + 76] = 10 [82] = 820.',
          'Jawaban: 820.'
        ]
      },
      {
        tingkat: 'Sedang',
        soal: 'Sebuah bola tenis meja dijatuhkan dari ketinggian 12 meter dan memantul kembali dengan ketinggian 2/3 kali tinggi sebelumnya. Panjang seluruh lintasan bola sampai berhenti adalah...',
        pembahasanLangkah: [
          'Langkah 1: Gunakan rumus cepat lintasan pantul bola:',
          'Tinggi awal h = 12 m, rasio pantul r = a/b = 2/3.',
          'Langkah 2: Panjang Lintasan = h × [(b + a) / (b - a)]',
          'Panjang = 12 × [(3 + 2) / (3 - 2)] = 12 × (5 / 1) = 60 meter.',
          'Jawaban: 60 meter.'
        ],
        trikCepat: 'Trik cepat: h × (penyebut + pembilang)/(penyebut - pembilang).'
      },
      {
        tingkat: 'Sulit / HOTS',
        soal: 'Sebuah bengkel karoseri otomotif memproduksi bak truk pada bulan Januari sebanyak 120 unit. Karena penambahan armada dan mesin las otomatis, produksi ditingkatkan sebesar 15 unit setiap bulan berikutnya. Jika harga satu unit bak truk adalah Rp8.000.000, tentukan total penerimaan bengkel tersebut selama 1 tahun penuh (12 bulan)!',
        stimulus: 'Proyeksi kapasitas produksi dan arus kas industri manufaktur otomotif.',
        pembahasanLangkah: [
          'Langkah 1: Identifikasi deret aritmetika: a = 120, b = 15, n = 12.',
          'Langkah 2: Hitung total unit yang diproduksi selama 12 bulan (S₁₂):',
          'S₁₂ = 12/2 [2(120) + (12 - 1)(15)] = 6 [240 + 165] = 6 [405] = 2.430 unit.',
          'Langkah 3: Hitung total penerimaan = Total Unit × Harga per unit:',
          'Penerimaan = 2.430 unit × Rp8.000.000 = Rp19.440.000.000 (19,44 Miliar Rupiah).'
        ]
      }
    ],
    tipsTKA: [
      'Untuk mencari beda pada dua suku acak: b = (U_q - U_p) / (q - p).',
      'Pada deret geometri, jika r = 1/2 atau pecahan, cek apakah ditanyakan jumlah tak hingga S∞.'
    ],
    kesalahanUmum: [
      'Lupa mengalikan 2 pada lintasan naik saat menghitung pantulan bola secara manual.',
      'Tertukar antara rumus suku ke-n (Un) dan jumlah seluruh suku (Sn).'
    ],
    latihanSingkat: [
      {
        id: 'q-xi-bd-1',
        pertanyaan: 'Suku ke-10 dari barisan geometri 64, 32, 16, 8, ... adalah...',
        pilihan: ['1/8', '1/4', '1/16', '1/2'],
        jawabanBenarIndex: 0,
        penjelasan: 'a = 64 = 2⁶, r = 1/2 = 2⁻¹. U₁₀ = a × r⁹ = 2⁶ × (2⁻¹)⁹ = 2⁶ × 2⁻⁹ = 2⁻³ = 1/8.'
      }
    ],
    refleksi: [
      'Kapan situasi di dunia kerja membutuhkan deret aritmetika vs deret geometri?'
    ]
  },
  {
    id: 'mat-xi-matriks',
    kelas: 11,
    kategori: 'Matriks',
    judul: 'Operasi Matriks, Determinan, Invers & Transformasi',
    deskripsi: 'Operasi penjumlahan, perkalian baris × kolom, determinan ordo 2x2 dan 3x3 (metode Sarrus), matriks singular, invers matriks, dan pemodelan sistem persamaan.',
    estimasiMenit: 45,
    tujuanPembelajaran: [
      'Melakukan operasi perkalian matriks dengan syarat jumlah kolom A = jumlah baris B.',
      'Menghitung nilai determinan matriks 2x2 dan 3x3.',
      'Menentukan invers matriks ordo 2x2 dan memecahkan persamaan matriks A · X = B.',
      'Mengidentifikasi syarat matriks singular (det = 0).'
    ],
    apersepsi: 'Dalam grafik komputer 3D (jurusan Multimedia / Rekayasa Perangkat Lunak), matriks digunakan untuk translasi, rotasi, dan scaling objek visual pada layar game. Dalam teknik elektro, matriks menyelesaikan persamaan loop arus Kirchhoff berorde banyak.',
    konsepDasar: 'Matriks adalah susunan bilangan dalam baris dan kolom berordo m × n. Perkalian dua matriks dilakukan dengan menjumlahkan hasil kali elemen baris matriks pertama dengan elemen kolom matriks kedua. Matriks memiliki invers jika dan hanya jika determinannya tidak bernilai nol (|A| ≠ 0).',
    materiInti: [
      {
        subjudul: '1. Perkalian Matriks (Baris × Kolom)',
        konten: 'Syarat: Matriks A(m × p) × B(p × n) menghasilkan C(m × n).\nJika A = [a  b; c  d] dan B = [e  f; g  h], maka:\nA × B = [ae + bg    af + bh;\n         ce + dg    cf + dh]',
        contohKasus: '[2  1; 0  3] × [4  5; 1  2] = [2(4)+1(1)  2(5)+1(2); 0(4)+3(1)  0(5)+3(2)] = [9  12; 3  6].'
      },
      {
        subjudul: '2. Determinan & Matriks Singular',
        konten: '• Matriks 2x2: |A| = ad - bc\n• Matriks 3x3 (Metode Sarrus): Tambahkan 2 kolom pertama di sebelah kanan, jumlahkan diagonal utama dan kurangkan diagonal sekunder.\n• Matriks Singular: Matriks yang memiliki nilai determinan = 0, sehingga TIDAK memiliki invers.',
        contohKasus: 'Tentukan x agar matriks [x  6; 2  3] singular. Jawab: det = 0 => 3x - 12 = 0 => 3x = 12 => x = 4.'
      },
      {
        subjudul: '3. Invers Matriks 2x2 & Persamaan Matriks',
        konten: '• A⁻¹ = (1 / det(A)) × [d  -b; -c  a]\n• Menyelesaikan Persamaan Matriks:\n  - Jika A · X = B  =>  X = A⁻¹ · B\n  - Jika X · A = B  =>  X = B · A⁻¹ (ingat: urutan perkalian matriks tidak komutatif!)',
        contohKasus: 'Invers dari A = [3  5; 1  2]. det = 3(2) - 5(1) = 1. Maka A⁻¹ = 1/1 × [2  -5; -1  3] = [2  -5; -1  3].'
      }
    ],
    rumusPenting: [
      { nama: 'Determinan 2x2', rumus: '|A| = ad - bc', keterangan: 'Perkalian diagonal utama dikurangi perkalian diagonal samping.' },
      { nama: 'Invers Matriks 2x2', rumus: 'A⁻¹ = 1/(ad - bc) × [d  -b; -c  a]', keterangan: 'Tukar posisi a dan d, ganti tanda b dan c menjadi negatif.' },
      { nama: 'Sifat Determinan', rumus: '|A · B| = |A| × |B|  dan  |A⁻¹| = 1 / |A|', keterangan: 'Sering digunakan untuk menyelesaikan soal TKA tanpa menghitung matriks hasil.' }
    ],
    contohSoal: [
      {
        tingkat: 'Mudah',
        soal: 'Diketahui matriks A = [2  -1; 3  4] dan B = [1  2; -2  5]. Tentukan determinan dari matriks (A + B) !',
        pembahasanLangkah: [
          'Langkah 1: Jumlahkan elemen yang seletak:',
          'A + B = [(2+1)  (-1+2); (3-2)  (4+5)] = [3  1; 1  9].',
          'Langkah 2: Hitung determinan: det(A + B) = (3)(9) - (1)(1) = 27 - 1 = 26.',
          'Jawaban: 26.'
        ]
      },
      {
        tingkat: 'Sedang',
        soal: 'Tentukan matriks X yang memenuhi persamaan: [2  1; 5  3] · X = [4  2; 1  3] !',
        pembahasanLangkah: [
          'Langkah 1: Karena A · X = B, maka X = A⁻¹ · B.',
          'Langkah 2: Cari A⁻¹ untuk A = [2  1; 5  3]:',
          'det(A) = 2(3) - 1(5) = 6 - 5 = 1.',
          'A⁻¹ = 1/1 · [3  -1; -5  2] = [3  -1; -5  2].',
          'Langkah 3: Kalikan A⁻¹ dengan B:',
          'X = [3  -1; -5  2] · [4  2; 1  3]',
          'Baris 1: [3(4)+(-1)(1)  3(2)+(-1)(3)] = [12-1  6-3] = [11  3]',
          'Baris 2: [(-5)(4)+2(1)  (-5)(2)+2(3)] = [-20+2  -10+6] = [-18  -4]',
          'Hasil matriks X = [11  3; -18  -4].'
        ]
      },
      {
        tingkat: 'Sulit / HOTS',
        soal: 'Sebuah unit usaha catering SMK Tata Boga menerima pesanan paket sarapan A dan paket sarapan B. Tiga hari berturut-turut pesanan dicatat dalam bentuk matriks konsumsi bahan baku telur (kg) dan tepung (kg): Matriks Kebutuhan Bahan P = [2  3; 1  2] (baris 1: paket A, baris 2: paket B). Matriks Harga Satuan Bahan H = [30.000; 12.000] (telur Rp30.000/kg, tepung Rp12.000/kg). Jika pada hari Senin dipesan 50 paket A dan 80 paket B (Matriks Pesanan Q = [50  80]), tentukan total biaya bahan baku yang harus dikeluarkan hari itu menggunakan perkalian matriks!',
        stimulus: 'Manajemen biaya operasional tata boga dengan transformasi matriks.',
        pembahasanLangkah: [
          'Langkah 1: Biaya per paket dihitung dengan P · H:',
          'Biaya = [2  3; 1  2] · [30.000; 12.000]',
          'Paket A = 2(30.000) + 3(12.000) = 60.000 + 36.000 = Rp96.000 per paket.',
          'Paket B = 1(30.000) + 2(12.000) = 30.000 + 24.000 = Rp54.000 per paket.',
          'Langkah 2: Total biaya dihitung dengan mengalikan matriks pesanan Q · (P · H):',
          'Total = [50  80] · [96.000; 54.000]',
          'Total = 50(96.000) + 80(54.000) = 4.800.000 + 4.320.000 = Rp9.120.000.'
        ]
      }
    ],
    tipsTKA: [
      'Jangan membalik posisi perkalian A · B ≠ B · A.',
      'Jika ditanya det(A · B), tidak perlu mengalikan matriksnya; cukup hitung det(A) × det(B).'
    ],
    kesalahanUmum: [
      'Mengalikan elemen per elemen yang seletak saat perkalian matriks (ingat: baris kali kolom).',
      'Lupa menukar letak elemen diagonal utama saat membuat invers.'
    ],
    latihanSingkat: [
      {
        id: 'q-xi-mat-1',
        pertanyaan: 'Jika matriks A berordo 2×3 dan B berordo 3×2, maka matriks hasil A · B memiliki ordo...',
        pilihan: ['2×2', '3×3', '2×3', '3×2'],
        jawabanBenarIndex: 0,
        penjelasan: 'Ordo (2×3) × (3×2) menghasilkan ordo (2×2).'
      }
    ],
    refleksi: [
      'Bagaimana matriks menyederhanakan perhitungan ribuan data inventori secara otomatis?'
    ]
  },
  {
    id: 'mat-xi-program-linear',
    kelas: 11,
    kategori: 'Program Linear',
    judul: 'Program Linear, DHP & Optimasi Fungsi Objektif',
    deskripsi: 'Membuat model pertidaksamaan linear, menentukan Daerah Himpunan Penyelesaian (DHP), metode uji titik sudut (ekstrem), dan garis selidik untuk laba maksimum / biaya minimum.',
    estimasiMenit: 40,
    tujuanPembelajaran: [
      'Menyusun model matematika (fungsi kendala dan fungsi objektif) dari soal cerita.',
      'Menggambar dan mengidentifikasi DHP pada bidang Cartesius.',
      'Menentukan nilai optimum maksimum/minimum dengan metode titik sudut.',
      'Menerapkan optimasi alokasi bahan baku industri dan kapasitas angkut armada kargo.'
    ],
    apersepsi: 'Perusahaan logistik dan ekspedisi memiliki armada truk berdaya angkut terbatas dan volume boks terbatas. Program linear membantu manajer operasional menentukan proporsi muatan paket agar keuntungan sewa truk maksimal dengan konsumsi bahan bakar terendah.',
    konsepDasar: 'Program linear adalah teknik optimasi matematika untuk memaksimalkan fungsi tujuan z = ax + by di bawah batasan-batasan sistem pertidaksamaan linear. Titik optimum (maksimum atau minimum) selalu terletak pada titik-titik sudut dari Daerah Himpunan Penyelesaian (DHP).',
    materiInti: [
      {
        subjudul: '1. Menyusun Model Matematika',
        konten: 'Langkah:\n1. Tentukan variabel independen x dan y (biasanya objek yang diproduksi).\n2. Buat tabel ringkasan sumber daya (kapasitas maksimal ≤ , syarat minimal ≥).\n3. Tulis fungsi objektif f(x, y) = ax + by (target laba/biaya).',
        contohKasus: 'Membuat roti A (butuh 200g tepung, 50g mentega) dan roti B (butuh 100g tepung, 100g mentega). Stok tepung 4 kg (4000g), mentega 2 kg (2000g). Model: 200x + 100y ≤ 4000 (2x + y ≤ 40) dan 50x + 100y ≤ 2000 (x + 2y ≤ 40), x ≥ 0, y ≥ 0.'
      },
      {
        subjudul: '2. Menentukan Titik Sudut DHP',
        konten: '• Titik potong sumbu X (y=0) dan sumbu Y (x=0).\n• Titik potong antar garis kendala didapatkan dengan metode eliminasi/substitusi.\n• DHP adalah irisan daerah yang memenuhi semua pertidaksamaan sekaligus.',
        contohKasus: 'Perpotongan 2x + y = 40 dan x + 2y = 40. Kalikan persamaan kedua dengan 2: 2x + 4y = 80. Kurangkan: 3y = 40 => y = 40/3, x = 40/3.'
      },
      {
        subjudul: '3. Uji Titik Sudut untuk Nilai Maksimum/Minimum',
        konten: 'Substitusikan setiap koordinat titik sudut (x, y) ke fungsi tujuan f(x, y) = ax + by. Nilai terbesar adalah nilai maksimum, nilai terkecil adalah nilai minimum.',
        contohKasus: 'Titik (0,0)->0, (20,0)->600k, (0,20)->800k, (13,13)->910k. Nilai max = 910k.'
      }
    ],
    rumusPenting: [
      { nama: 'Fungsi Objektif', rumus: 'Z = ax + by', keterangan: 'Fungsi sasaran untuk dimaksimalkan (laba) atau diminimalkan (biaya).' },
      { nama: 'Garis Persamaan dari Titik Sumbu', rumus: 'bx + ay = a · b', keterangan: 'Garis yang memotong sumbu Y di (0, a) dan memotong sumbu X di (b, 0).' }
    ],
    contohSoal: [
      {
        tingkat: 'Sedang',
        soal: 'Tentukan nilai maksimum dari fungsi objektif f(x, y) = 5x + 4y pada daerah penyelesaian sistem pertidaksamaan: x + 2y ≤ 8,  x + y ≤ 5,  x ≥ 0,  y ≥ 0 !',
        pembahasanLangkah: [
          'Langkah 1: Tentukan titik-titik potong garis kendala:',
          'Garis 1 (x + 2y = 8): Titik potong sumbu adalah (8, 0) dan (0, 4).',
          'Garis 2 (x + y = 5): Titik potong sumbu adalah (5, 0) dan (0, 5).',
          'Langkah 2: Cari titik potong kedua garis:',
          '(x + 2y) - (x + y) = 8 - 5 => y = 3.',
          'Substitusi y = 3 ke x + y = 5 => x = 2. Titik potong = (2, 3).',
          'Langkah 3: Titik-titik sudut DHP yang memenuhi (arah ≤ ke arah titik asal (0,0)):',
          'A(0, 0), B(5, 0), C(2, 3), D(0, 4).',
          'Langkah 4: Uji ke fungsi f(x, y) = 5x + 4y:',
          '• f(0, 0) = 0',
          '• f(5, 0) = 5(5) + 4(0) = 25',
          '• f(2, 3) = 5(2) + 4(3) = 10 + 12 = 22',
          '• f(0, 4) = 5(0) + 4(4) = 16',
          'Nilai maksimum adalah 25 pada titik (5, 0).'
        ]
      }
    ],
    tipsTKA: [
      'Selalu gambar sketsa kasar garis kendala dengan menghubungkan titik potong sumbu (0, y) dan (x, 0).',
      'Jika koefisien x pada pertidaksamaan bertanda positif, tanda ≤ berarti daerah kiri/bawah dan tanda ≥ berarti daerah kanan/atas.'
    ],
    kesalahanUmum: [
      'Memasukkan titik potong yang berada di luar daerah feasible DHP.',
      'Lupa menambahkan syarat non-negatif x ≥ 0 dan y ≥ 0 pada soal cerita nyata.'
    ],
    latihanSingkat: [
      {
        id: 'q-xi-prog-1',
        pertanyaan: 'Titik potong antara garis 2x + y = 10 dan x + 3y = 15 adalah...',
        pilihan: ['(3, 4)', '(4, 2)', '(2, 6)', '(5, 0)'],
        jawabanBenarIndex: 0,
        penjelasan: 'Kalikan garis pertama dengan 3: 6x + 3y = 30. Kurangkan: (6x+3y)-(x+3y) = 30-15 => 5x = 15 => x = 3. y = 10 - 2(3) = 4. Titik = (3, 4).'
      }
    ],
    refleksi: [
      'Bagaimana industri modern menggunakan program linear untuk menghemat biaya operasional?'
    ]
  },
  {
    id: 'mat-xi-trigonometri',
    kelas: 11,
    kategori: 'Trigonometri',
    judul: 'Trigonometri, Aturan Sinus & Cosinus, dan Aplikasi Sudut',
    deskripsi: 'Perbandingan sudut istimewa kuadran I-IV, identitas dasar, aturan sinus, aturan cosinus, sudut elevasi/depresi, dan pengukuran navigasi arah kapal.',
    estimasiMenit: 45,
    tujuanPembelajaran: [
      'Menghitung nilai sinus, cosinus, dan tangen pada keempat kuadran.',
      'Menerapkan aturan sinus untuk mencari sisi/sudut jika diketahui pasangan sisi-sudut berhadapan.',
      'Menerapkan aturan cosinus untuk mencari sisi ketiga pada segitiga sembarang (diketahui 2 sisi dan 1 sudut apit).',
      'Menghitung tinggi objek nyata menggunakan sudut elevasi klinometer.'
    ],
    apersepsi: 'Teknisi instalasi antena jaringan telekomunikasi (TKJ) dan juru ukur tanah (surveyor konstruksi) mengukur tinggi tower dan jarak bentang kabel menggunakan teodolit berprinsip trigonometri tanpa harus memanjat tiang secara berbahaya.',
    konsepDasar: 'Trigonometri menghubungkan rasio sisi segitiga siku-siku dengan besar sudutnya. Aturan Sinus menyatakan a/sin A = b/sin B = c/sin C. Aturan Cosinus adalah generalisasi Pythagoras untuk segitiga sembarang: c² = a² + b² - 2ab cos C.',
    materiInti: [
      {
        subjudul: '1. Sudut Istimewa dan Tanda Kuadran',
        konten: '• Kuadran I (0°-90°): Semua bernilai Positif (+)\n• Kuadran II (90°-180°): Hanya Sinus (+)\n• Kuadran III (180°-270°): Hanya Tangen (+)\n• Kuadran IV (270°-360°): Hanya Cosinus (+)\n(Jembatan keledai: Semua SIndikat TAnpa COStum).',
        contohKasus: 'sin(150°) = sin(180° - 30°) = +sin(30°) = 1/2. cos(120°) = -cos(60°) = -1/2.'
      },
      {
        subjudul: '2. Aturan Sinus & Cosinus',
        konten: '• Aturan Sinus (gunakan jika diketahui sisi dan sudut yang saling berhadapan):\n  a / sin(A) = b / sin(B) = c / sin(C)\n• Aturan Cosinus (gunakan jika diketahui 2 sisi mengapit 1 sudut atau diketahui 3 sisi):\n  a² = b² + c² - 2bc cos(A)\n  cos(A) = (b² + c² - a²) / 2bc',
        contohKasus: 'Segitiga dengan b=4 cm, c=6 cm, sudut A=60°. a² = 4² + 6² - 2(4)(6)cos 60° = 16 + 36 - 48(1/2) = 52 - 24 = 28 => a = √28 = 2√7 cm.'
      },
      {
        subjudul: '3. Sudut Elevasi dan Depresi',
        konten: '• Sudut Elevasi: Sudut pandang mata mendongak ke atas terhadap garis horizontal.\n• Sudut Depresi: Sudut pandang mata menunduk ke bawah terhadap garis horizontal.\n• Hubungan: tan(θ) = tinggi objek / jarak mendatar.',
        contohKasus: 'Pengamat berjarak 20 m dari pohon melihat puncak pohon dengan elevasi 45°. Jika tinggi mata 1,5 m, maka tinggi pohon = (20 × tan 45°) + 1,5 = 20(1) + 1,5 = 21,5 meter.'
      }
    ],
    rumusPenting: [
      { nama: 'Aturan Sinus', rumus: 'a / sin A = b / sin B = c / sin C', keterangan: 'Mencari panjang sisi jika pasangan sudut di depannya diketahui.' },
      { nama: 'Aturan Cosinus', rumus: 'c² = a² + b² - 2ab cos C', keterangan: 'Dipakai jika diketahui dua sisi dan satu sudut yang diapit.' },
      { nama: 'Identitas Pokok Trigonometri', rumus: 'sin² α + cos² α = 1  dan  1 + tan² α = sec² α', keterangan: 'Menyederhanakan bentuk persamaan trigonometri.' }
    ],
    contohSoal: [
      {
        tingkat: 'Sedang',
        soal: 'Pada segitiga ABC, panjang sisi a = 6 cm, panjang sisi b = 10 cm, dan besar sudut C = 120°. Tentukan panjang sisi c !',
        pembahasanLangkah: [
          'Langkah 1: Gunakan Aturan Cosinus: c² = a² + b² - 2ab cos C.',
          'Langkah 2: Hitung cos 120° = cos(180° - 60°) = -cos 60° = -1/2.',
          'Langkah 3: Masukkan angka ke rumus:',
          'c² = 6² + 10² - 2(6)(10)(-1/2)',
          'c² = 36 + 100 + 60 = 196.',
          'c = √196 = 14 cm.',
          'Jawaban: 14 cm.'
        ]
      }
    ],
    tipsTKA: [
      'Ingat nilai cosinus di kuadran II selalu bertanda negatif (-), sehingga rumus aturan cosinus berubah menjadi penjumlahan (+).',
      'Gunakan tan 45° = 1 dan tan 30° = 1/3 √3 serta tan 60° = √3 pada soal sudut elevasi.'
    ],
    kesalahanUmum: [
      'Lupa memberi tanda minus pada cos 120° atau cos 150°.',
      'Menjumlahkan a² + b² lalu dikurangi 2ab sebelum dikalikan dengan nilai cosinus (pelanggaran urutan operasi kabataku).'
    ],
    latihanSingkat: [
      {
        id: 'q-xi-tri-1',
        pertanyaan: 'Nilai dari cos 300° sama dengan...',
        pilihan: ['1/2', '-1/2', '1/2 √3', '-1/2 √3'],
        jawabanBenarIndex: 0,
        penjelasan: 'Sudut 300° di Kuadran IV (cosinus bernilai positif). cos 300° = cos(360° - 60°) = +cos 60° = 1/2.'
      }
    ],
    refleksi: [
      'Bagaimana trigonometri mempermudah navigasi pesawat dan pengukuran konstruksi jembatan?'
    ]
  },

  // ==================== KELAS XII ====================
  {
    id: 'mat-xii-limit',
    kelas: 12,
    kategori: 'Limit',
    judul: 'Limit Fungsi Aljabar Mendekati Titik & Tak Hingga',
    deskripsi: 'Konsep pendekatan limit, eliminasi bentuk tak tentu 0/0 (metode pemfaktoran & perkalian sekawan akar), Dalil L\'Hopital, serta limit x mendekati tak hingga.',
    estimasiMenit: 35,
    tujuanPembelajaran: [
      'Menyelesaikan limit aljabar bentuk tentu dengan metode substitusi langsung.',
      'Mengatasi bentuk tak tentu 0/0 dengan pemfaktoran dan perkalian akar sekawan.',
      'Menerapkan Teorema L\'Hopital (turunan pembilang / turunan penyebut) untuk solusi cepat.',
      'Menentukan nilai limit fungsi rasional untuk x mendekati tak hingga (x → ∞).'
    ],
    apersepsi: 'Dalam aerodinamika bodi mobil balap dan batas toleransi tegangan material chip komputer, limit digunakan untuk mengetahui nilai ekstrem suatu variabel ketika laju atau arus mendekati batas kritis tanpa menyebabkan kerusakan sistem.',
    konsepDasar: 'Limit mendeskripsikan perilaku nilai f(x) ketika x bergerak sangat dekat menuju suatu nilai c (tetapi tidak harus sama dengan c). Jika substitusi menghasilkan 0/0 (bentuk tak tentu), fungsi harus disederhanakan terlebih dahulu.',
    materiInti: [
      {
        subjudul: '1. Metode Pemfaktoran Bentuk 0/0',
        konten: 'Jika lim(x→c) f(x)/g(x) menghasilkan 0/0, cari faktor persekutuan (x - c) pada pembilang dan penyebut lalu coret pembuat nol tersebut.',
        contohKasus: 'lim(x→3) (x² - 9)/(x - 3) = lim(x→3) [(x-3)(x+3)]/(x-3) = lim(x→3) (x + 3) = 3 + 3 = 6.'
      },
      {
        subjudul: '2. Metode Perkalian Akar Sekawan',
        konten: 'Jika terdapat bentuk akar pada pembilang atau penyebut, kalikan dengan sekawannya agar bentuk akar dapat diuraikan dengan selisih kuadrat (a - b)(a + b) = a² - b².',
        contohKasus: 'lim(x→4) (x - 4)/(√(x) - 2) = lim(x→4) [(x - 4)(√x + 2)] / (x - 4) = √4 + 2 = 4.'
      },
      {
        subjudul: '3. Limit Menuju Tak Hingga (x → ∞)',
        konten: 'Bentuk: lim(x→∞) (axᵐ + ...) / (pxⁿ + ...)\n• Jika pangkat tertinggi m = n: Hasil = a / p (koefisien suku tertinggi)\n• Jika m < n: Hasil = 0\n• Jika m > n: Hasil = ∞ (atau -∞)\n• Bentuk Selisih Akar Kuadrat:\n  lim(x→∞) [√(ax² + bx + c) - √(ax² + px + q)] = (b - p) / (2√a)',
        contohKasus: 'lim(x→∞) [√(4x² + 6x - 1) - √(4x² - 2x + 5)] = (b - p)/(2√a) = (6 - (-2)) / (2√4) = 8 / (2×2) = 8/4 = 2.'
      }
    ],
    rumusPenting: [
      { nama: 'Trik Cepat Selisih Akar Tak Hingga', rumus: 'L = (b - p) / (2√a)', keterangan: 'Berlaku jika koefisien x² pada kedua akar sama persis (a = a).' },
      { nama: 'Dalil L\'Hopital', rumus: 'lim f(x)/g(x) = lim f\'(x)/g\'(x)', keterangan: 'Turunkan pembilang dan penyebut secara terpisah jika menghasilkan 0/0.' }
    ],
    contohSoal: [
      {
        tingkat: 'Mudah',
        soal: 'Nilai dari lim(x→2) (x² + 3x - 10) / (x - 2) adalah...',
        pembahasanLangkah: [
          'Langkah 1: Cek substitusi: 2² + 3(2) - 10 = 0 dan 2 - 2 = 0 (Bentuk 0/0).',
          'Langkah 2: Faktorkan pembilang: x² + 3x - 10 = (x - 2)(x + 5).',
          'Langkah 3: Coret (x - 2): lim(x→2) (x + 5) = 2 + 5 = 7.',
          'Jawaban: 7.'
        ]
      },
      {
        tingkat: 'Sedang',
        soal: 'Tentukan nilai dari: lim(x→∞) [√(9x² - 12x + 1) - (3x - 2)] !',
        pembahasanLangkah: [
          'Langkah 1: Ubah (3x - 2) ke dalam bentuk akar: (3x - 2) = √((3x - 2)²) = √(9x² - 12x + 4).',
          'Langkah 2: Bentuk limit sekarang: lim(x→∞) [√(9x² - 12x + 1) - √(9x² - 12x + 4)].',
          'Langkah 3: Identifikasi parameter: a = 9, b = -12, p = -12.',
          'Langkah 4: Terapkan rumus kilat L = (b - p) / (2√a):',
          'L = (-12 - (-12)) / (2√9) = 0 / 6 = 0.',
          'Jawaban: 0.'
        ]
      }
    ],
    tipsTKA: [
      'Jika limit menghasilkan 0/0, gunakan Dalil L\'Hopital untuk turunan pertama agar cepat selesai dalam 15 detik.',
      'Pada limit tak hingga rasional, abaikan semua suku berpangkat rendah dan fokus hanya pada suku berpangkat tertinggi.'
    ],
    kesalahanUmum: [
      'Menurunkan fungsi limit bentuk 0/0 menggunakan rumus turunan pembagian u/v (yang benar: turunkan atas sendiri, turunkan bawah sendiri).',
      'Lupa menguadratkan bentuk (ax + b) saat memasukkannya ke dalam tanda akar.'
    ],
    latihanSingkat: [
      {
        id: 'q-xii-lim-1',
        pertanyaan: 'Nilai dari lim(x→∞) (4x³ - 2x + 5) / (2x³ + x² - 1) adalah...',
        pilihan: ['2', '4', '0', '∞'],
        jawabanBenarIndex: 0,
        penjelasan: 'Pangkat tertinggi pembilang dan penyebut sama-sama x³. Nilai limit = 4 / 2 = 2.'
      }
    ],
    refleksi: [
      'Bagaimana konsep limit menjadi pondasi utama dari kalkulus diferensial dan integral?'
    ]
  },
  {
    id: 'mat-xii-turunan',
    kelas: 12,
    kategori: 'Turunan',
    judul: 'Turunan Fungsi Aljabar & Nilai Optimum Maksimum/Minimum',
    deskripsi: 'Aturan turunan aljabar dasar, perkalian & pembagian fungsi, fungsi naik/turun, titik stasioner, serta aplikasi optimasi luas, volume, dan efisiensi biaya proyek.',
    estimasiMenit: 45,
    tujuanPembelajaran: [
      'Menentukan turunan pertama fungsi aljabar f\'(x) menggunakan rumus dasar dan aturan rantai.',
      'Menentukan interval fungsi naik (f\'(x) > 0) dan fungsi turun (f\'(x) < 0).',
      'Menentukan titik stasioner (f\'(x) = 0) untuk mencari nilai maksimum dan minimum.',
      'Menyelesaikan soal kontekstual optimasi biaya produksi dan luas penampang material SMK.'
    ],
    apersepsi: 'Insinyur teknik mesin dan perancang produk kemasan kuliner menghitung dimensi kaleng atau tangki bensin silinder agar dengan lembaran logam yang sama diperoleh volume penyimpanan bahan bakar terbesar (volume maksimum) dengan biaya material terendah.',
    konsepDasar: 'Turunan f\'(x) atau dy/dx adalah laju perubahan sesaat dari fungsi f(x). Gradien garis singgung kurva di titik x = a adalah m = f\'(a). Titik puncak (maksimum) atau titik lembah (minimum) terjadi ketika garis singgungnya mendatar sempurna, yaitu saat turunan pertama f\'(x) = 0.',
    materiInti: [
      {
        subjudul: '1. Rumus Dasar Turunan Fungsi Aljabar',
        konten: '• Jika f(x) = c (konstanta)  =>  f\'(x) = 0\n• Jika f(x) = a xⁿ  =>  f\'(x) = a · n xⁿ⁻¹\n• Perkalian: y = u · v  =>  y\' = u\'v + uv\'\n• Pembagian: y = u / v  =>  y\' = (u\'v - uv\') / v²\n• Aturan Rantai: y = [u(x)]ⁿ  =>  y\' = n [u(x)]ⁿ⁻¹ · u\'(x)',
        contohKasus: 'f(x) = (2x² - 3)⁴. Turunan f\'(x) = 4(2x² - 3)³ · (4x) = 16x(2x² - 3)³.'
      },
      {
        subjudul: '2. Fungsi Naik, Turun, dan Titik Stasioner',
        konten: '• Fungsi Naik jika f\'(x) > 0\n• Fungsi Turun jika f\'(x) < 0\n• Stasioner jika f\'(x) = 0\n• Jenis Titik:\n  - Titik Balik Maksimum jika f\'\'(x) < 0\n  - Titik Balik Minimum jika f\'\'(x) > 0\n  - Titik Belok jika f\'\'(x) = 0',
        contohKasus: 'Kurva f(x) = x³ - 3x² - 9x + 5. Turunan f\'(x) = 3x² - 6x - 9 = 0 => x² - 2x - 3 = 0 => (x - 3)(x + 1) = 0. Stasioner di x = 3 dan x = -1.'
      },
      {
        subjudul: '3. Aplikasi Optimasi Soal Cerita Kejuruan',
        konten: 'Langkah pemecahan:\n1. Tulis fungsi yang ingin dimaksimalkan/diminimalkan (misal: Keuntungan = Penjualan - Biaya).\n2. Buat fungsi hanya memuat 1 variabel saja (misal x).\n3. Syarat optimum: Turunkan fungsi tersebut dan samakan dengan nol (f\'(x) = 0).\n4. Hitung nilai variabel x lalu hitung nilai optimum yang diminta.',
        contohKasus: 'Biaya proyek pembuatan x unit mesin per hari adalah B(x) = (2x² - 80x + 1000) ribu rupiah. Biaya minimum tercapai saat B\'(x) = 0 => 4x - 80 = 0 => x = 20 unit.'
      }
    ],
    rumusPenting: [
      { nama: 'Rumus Utama Turunan', rumus: 'f\'(x) = n · a · xⁿ⁻¹', keterangan: 'Turunkan pangkat sebagai pengali di depan, kurangi pangkat semula dengan 1.' },
      { nama: 'Syarat Nilai Ekstrem (Maks/Min)', rumus: 'f\'(x) = 0', keterangan: 'Garis singgung mendatar pada titik stasioner.' }
    ],
    contohSoal: [
      {
        tingkat: 'Sedang',
        soal: 'Sebuah peluru ditembakkan vertikal ke atas dengan tinggi lintasan h(t) = (120t - 5t²) meter setelah t detik. Tentukan tinggi maksimum yang dapat dicapai peluru tersebut!',
        pembahasanLangkah: [
          'Langkah 1: Syarat tinggi maksimum adalah turunan pertama h\'(t) = 0.',
          'h\'(t) = 120 - 10t = 0 => 10t = 120 => t = 12 detik.',
          'Langkah 2: Substitusi waktu t = 12 ke fungsi ketinggian awal h(t):',
          'h(12) = 120(12) - 5(12²)',
          'h(12) = 1.440 - 5(144) = 1.440 - 720 = 720 meter.',
          'Jawaban: 720 meter.'
        ]
      },
      {
        tingkat: 'Sulit / HOTS',
        soal: 'Sebuah lembaran seng berbentuk persegi panjang dengan keliling 160 cm akan dibuat menjadi talang air saluran pembuangan bengkel dengan melipat kedua sisinya ke atas sehingga penampangnya berbentuk persegi panjang terbuka atas. Tentukan luas penampang maksimum talang air tersebut!',
        stimulus: 'Optimalisasi desain geometri saluran fluida pada sistem drainase bengkel otomotif.',
        pembahasanLangkah: [
          'Langkah 1: Misal lebar lembaran seng = L = 40 cm. Sisi seng dilipat ke atas sebesar x cm di sisi kiri dan x cm di sisi kanan.',
          'Maka tinggi talang = x, dan alas talang = (40 - 2x) cm.',
          'Langkah 2: Luas penampang A(x) = alas × tinggi = (40 - 2x) · x = 40x - 2x².',
          'Langkah 3: Syarat luas maksimum A\'(x) = 0:',
          'A\'(x) = 40 - 4x = 0 => 4x = 40 => x = 10 cm.',
          'Langkah 4: Hitung Luas maksimum:',
          'A(10) = 40(10) - 2(10²) = 400 - 200 = 200 cm².'
        ]
      }
    ],
    tipsTKA: [
      'Jika fungsi biaya berbentuk persamaan kuadrat ax² + bx + c, nilai minimum selalu terjadi pada x = -b / (2a).',
      'Untuk perkalian u · v, jangan mengalikan langsung u\' · v\'; ingat rumus u\'v + uv\'.'
    ],
    kesalahanUmum: [
      'Hanya mencari nilai x saat f\'(x)=0 padahal soal menanyakan nilai f(x) maksimumnya.',
      'Lupa menurunkan fungsi bagian dalam pada aturan rantai.'
    ],
    latihanSingkat: [
      {
        id: 'q-xii-tur-1',
        pertanyaan: 'Turunan pertama dari f(x) = 2x³ - 5x² + 7x - 4 adalah...',
        pilihan: ['6x² - 10x + 7', '6x² - 5x + 7', '3x² - 10x + 7', '6x³ - 10x + 7'],
        jawabanBenarIndex: 0,
        penjelasan: 'f\'(x) = 2(3)x² - 5(2)x + 7(1) - 0 = 6x² - 10x + 7.'
      }
    ],
    refleksi: [
      'Bagaimana konsep turunan diterapkan dalam mencari keuntungan maksimum pada bisnis?'
    ]
  },
  {
    id: 'mat-xii-integral',
    kelas: 12,
    kategori: 'Integral',
    judul: 'Integral Tak Tentu, Integral Tentu & Perhitungan Luas Daerah',
    deskripsi: 'Anti-turunan aljabar, penentuan konstanta C, integral tentu dengan Teorema Fundamental Kalkulus, luas daerah kurva terhadap sumbu X, serta volume benda putar.',
    estimasiMenit: 45,
    tujuanPembelajaran: [
      'Menentukan hasil integral tak tentu ∫ a xⁿ dx = (a / (n+1)) xⁿ⁺¹ + C.',
      'Menghitung nilai integral tentu dengan batas atas dan batas bawah ∫[a to b] f(x) dx.',
      'Menghitung luas daerah yang dibatasi oleh kurva parabola dan garis linear.',
      'Menerapkan integral pada perhitungan total konsumsi energi dan kerja mekanik mesin.'
    ],
    apersepsi: 'Integral digunakan untuk menghitung total kerja listrik yang dihasilkan generator dinamis (luas di bawah kurva daya vs waktu), atau menghitung luas penampang pelat bodi kendaraan melengkung yang tidak beraturan secara presisi.',
    konsepDasar: 'Integral adalah operasi invers (kebalikan) dari turunan, sering disebut anti-diferensial. Integral tentu merepresentasikan akumulasi luas total bidang yang dibatasi oleh fungsi f(x), sumbu X, serta garis batas x = a dan x = b.',
    materiInti: [
      {
        subjudul: '1. Rumus Dasar Integral Tak Tentu',
        konten: '• ∫ a xⁿ dx = [a / (n + 1)] xⁿ⁺¹ + C (syarat n ≠ -1)\n• ∫ k dx = kx + C\n• Sifat linearitas: ∫ [f(x) ± g(x)] dx = ∫ f(x) dx ± ∫ g(x) dx',
        contohKasus: '∫ (6x² - 4x + 5) dx = (6/3)x³ - (4/2)x² + 5x + C = 2x³ - 2x² + 5x + C.'
      },
      {
        subjudul: '2. Integral Tentu (Fundamental Calculus)',
        konten: '∫[a to b] f(x) dx = [F(x)][a to b] = F(b) - F(a), di mana F\'(x) = f(x).',
        contohKasus: '∫[1 to 3] (3x² + 2x) dx = [x³ + x²][1 to 3] = (3³ + 3²) - (1³ + 1²) = (27 + 9) - (1 + 1) = 36 - 2 = 34.'
      },
      {
        subjudul: '3. Menghitung Luas Daerah Kurva & Trik Rumus Cepat',
        konten: '• Luas daerah di atas sumbu X dari x=a ke x=b: L = ∫[a to b] f(x) dx\n• Luas antara 2 kurva: L = ∫[a to b] (y_atas - y_bawah) dx\n• TRIK KILAT LUAS PARABOLA DAN GARIS:\n  Jika persamaan selisihnya menghasilkan ax² + bx + c = 0 dengan diskriminan D = b² - 4ac, maka:\n  Luas L = (D √D) / (6a²)',
        contohKasus: 'Luas daerah yang dibatasi kurva y = x² dan garis y = 4. Selisih: x² - 4 = 0 (a=1, b=0, c=-4). D = 0 - 4(1)(-4) = 16. Luas = (16 × √16) / (6 × 1²) = (16 × 4) / 6 = 64/6 = 32/3 = 10 2/3 satuan luas.'
      }
    ],
    rumusPenting: [
      { nama: 'Integral Dasar', rumus: '∫ a xⁿ dx = a/(n+1) · xⁿ⁺¹ + C', keterangan: 'Tambahkan 1 pada pangkat, bagi koefisien dengan pangkat baru.' },
      { nama: 'Trik Luas Parabola & Garis', rumus: 'Luas = (D √D) / (6 a²)', keterangan: 'Menghitung luas daerah antara kurva kuadrat dan garis tanpa integral manual.' }
    ],
    contohSoal: [
      {
        tingkat: 'Sedang',
        soal: 'Tentukan luas daerah yang dibatasi oleh kurva y = 6x - x² dan sumbu X !',
        pembahasanLangkah: [
          'Langkah 1: Tentukan titik potong dengan sumbu X (y = 0):',
          '6x - x² = 0 => x(6 - x) = 0 => Batas x = 0 dan x = 6.',
          'Langkah 2: Integralkan fungsi dari 0 sampai 6:',
          'L = ∫[0 to 6] (6x - x²) dx = [3x² - (1/3)x³][0 to 6]',
          'Langkah 3: Hitung nilai batas atas dikurangi batas bawah:',
          'L = [3(6²) - (1/3)(6³)] - [0] = [3(36) - (1/3)(216)] = 108 - 72 = 36 satuan luas.',
          'Jawaban: 36 satuan luas.'
        ],
        trikCepat: 'Gunakan D = 6² - 4(-1)(0) = 36. Luas = (36 × √36) / (6 × 1²) = (36 × 6)/6 = 36.'
      }
    ],
    tipsTKA: [
      'Gunakan trik D√D / 6a² untuk soal luas daerah antara kurva kuadrat dan garis lurus.',
      'Jika daerah berada di bawah sumbu X, hasil integral tentu bertanda negatif, sehingga nilai luas diambil harga mutlaknya |L|.'
    ],
    kesalahanUmum: [
      'Lupa menuliskan tanda + C pada hasil integral tak tentu.',
      'Tertukar antara batas atas dan batas bawah saat memasukkan nilai ke F(b) - F(a).'
    ],
    latihanSingkat: [
      {
        id: 'q-xii-int-1',
        pertanyaan: 'Hasil dari ∫ (4x³ - 6x² + 2) dx adalah...',
        pilihan: ['x⁴ - 2x³ + 2x + C', '4x⁴ - 6x³ + 2x + C', 'x⁴ - 3x³ + 2x + C', '12x² - 12x + C'],
        jawabanBenarIndex: 0,
        penjelasan: '∫ (4x³ - 6x² + 2) dx = (4/4)x⁴ - (6/3)x³ + 2x + C = x⁴ - 2x³ + 2x + C.'
      }
    ],
    refleksi: [
      'Bagaimana integral membantu insinyur menghitung volume benda putar seperti tabung piston atau kubah bangunan?'
    ]
  },
  {
    id: 'mat-xii-keuangan',
    kelas: 12,
    kategori: 'Matematika Keuangan',
    judul: 'Matematika Keuangan, Bunga, Pajak & Anuitas Pinjaman',
    deskripsi: 'Perhitungan persentase diskon bertingkat, PPN/PPh, bunga tunggal, bunga majemuk, nilai akhir modal, anuitas cicilan kredit modal usaha UMKM SMK.',
    estimasiMenit: 40,
    tujuanPembelajaran: [
      'Menghitung harga akhir setelah diskon bertingkat dan perhitungan pajak PPN/PPh.',
      'Membedakan dan menghitung bunga tunggal (I = M × i × t) dan bunga majemuk Mn = M(1 + i)ⁿ.',
      'Menghitung besaran anuitas pinjaman usaha dan tabel rencana angsuran (angsuran pokok + bunga).',
      'Menyelesaikan studi kasus kelayakan pembiayaan usaha kejuruan mandiri.'
    ],
    apersepsi: 'Lulusan SMK yang berwirausaha mandiri (bisnis bengkel, kafe kuliner, studio animasi) harus memahami kalkulasi bunga modal usaha bank, perpajakan omzet, serta skema anuitas cicilan agar terhindar dari lilitan kredit macet dan usaha tetap profitabel.',
    konsepDasar: 'Bunga tunggal dihitung hanya berdasarkan modal awal saja. Bunga majemuk dihitung dari modal ditambah akumulasi bunga sebelumnya ("bunga berbunga"). Anuitas adalah sejumlah pembayaran berkala yang sama besarnya yang terdiri dari porsi angsuran pokok dan bunga.',
    materiInti: [
      {
        subjudul: '1. Diskon Bertingkat & Pajak Pertambahan Nilai (PPN)',
        konten: '• Diskon Bertingkat d1% + d2%: Harga Akhir = Harga Awal × (1 - d1) × (1 - d2)\n• Pajak (PPN): Harga Bayar = Harga Pokok × (1 + tarif PPN)',
        contohKasus: 'Barang seharga Rp200.000 diskon 50% + 20%. Harga = 200.000 × 0,5 × 0,8 = Rp80.000 (Bukan diskon 70% yang menghasilkan Rp60.000).'
      },
      {
        subjudul: '2. Bunga Tunggal vs Bunga Majemuk',
        konten: '• Bunga Tunggal: Modal Akhir M_t = M₀ (1 + i · t)\n• Bunga Majemuk: Modal Akhir M_n = M₀ (1 + i)ⁿ\n  (dengan M₀ = modal awal, i = suku bunga per periode, n/t = jumlah periode waktu)',
        contohKasus: 'Modal Rp10.000.000 dibungakan majemuk 10% per tahun selama 3 tahun. M₃ = 10.000.000 × (1 + 0,10)³ = 10.000.000 × 1,331 = Rp13.310.000.'
      },
      {
        subjudul: '3. Anuitas Pinjaman Kredit (A = a_n + b_n)',
        konten: '• Anuitas A adalah tetap tiap bulan: A = Angsuran Pokok ke-n (a_n) + Bunga ke-n (b_n)\n• Bunga bulan pertama: b₁ = M₀ × i\n• Angsuran pokok pertama: a₁ = A - b₁\n• Rumus Angsuran ke-n: a_n = a₁ · (1 + i)ⁿ⁻¹\n• Rumus Sisa Pinjaman ke-n: S_n = b_(n+1) / i',
        contohKasus: 'Pinjaman Rp5.000.000 dengan bunga 2% per bulan dicicil anuitas Rp600.000 per bulan. Bunga bulan ke-1 b₁ = 5.000.000 × 0,02 = Rp100.000. Angsuran pokok bulan ke-1 a₁ = 600.000 - 100.000 = Rp500.000.'
      }
    ],
    rumusPenting: [
      { nama: 'Bunga Majemuk', rumus: 'Mₙ = M₀ (1 + i)ⁿ', keterangan: 'Pertumbuhan modal dengan sistem bunga berbunga.' },
      { nama: 'Anuitas Pembayaran', rumus: 'A = aₙ + bₙ', keterangan: 'Porsi angsuran pokok makin membesar sedangkan porsi bunga makin mengecil seiring waktu.' },
      { nama: 'Hubungan Angsuran Anuitas', rumus: 'aₙ = a₁ (1 + i)ⁿ⁻¹', keterangan: 'Pertumbuhan angsuran pokok mengikuti barisan geometri dengan rasio (1 + i).' }
    ],
    contohSoal: [
      {
        tingkat: 'Sedang',
        soal: 'Pak Budi meminjam uang di bank sebesar Rp20.000.000 untuk modal bengkel dengan sistem anuitas bulanan Rp1.200.000 pada suku bunga 1,5% per bulan. Tentukan besar angsuran pokok pada bulan pertama!',
        pembahasanLangkah: [
          'Langkah 1: Hitung bunga pada bulan pertama b₁ = Modal Awal × Suku Bunga:',
          'b₁ = Rp20.000.000 × 1,5% = Rp20.000.000 × 0,015 = Rp300.000.',
          'Langkah 2: Hitung angsuran pokok pertama a₁ = Anuitas - Bunga pertama:',
          'a₁ = Rp1.200.000 - Rp300.000 = Rp900.000.',
          'Jawaban: Rp900.000.'
        ]
      }
    ],
    tipsTKA: [
      'Perhatikan satuan periode suku bunga (tahunan, semesteran, bulanan). Jika bunga tahunan 12% dan dicicil bulanan, ubah i = 12%/12 = 1% per bulan.',
      'Diskon bertingkat tidak boleh dijumlahkan langsung secara aljabar sederhana.'
    ],
    kesalahanUmum: [
      'Menjumlahkan diskon 50% + 20% menjadi 70%.',
      'Mengira porsi bunga dan pokok selalu bernilai sama setiap bulannya pada sistem anuitas.'
    ],
    latihanSingkat: [
      {
        id: 'q-xii-keu-1',
        pertanyaan: 'Harga sebuah laptop setelah dikenakan PPN 11% adalah Rp11.100.000. Harga pokok laptop sebelum pajak adalah...',
        pilihan: ['Rp10.000.000', 'Rp9.879.000', 'Rp10.500.000', 'Rp9.500.000'],
        jawabanBenarIndex: 0,
        penjelasan: 'Harga Akhir = Harga Pokok × (1 + 0,11) => Harga Pokok = Rp11.100.000 / 1,11 = Rp10.000.000.'
      }
    ],
    refleksi: [
      'Bagaimana perencanaan keuangan dan anuitas membantu menjaga kesehatan arus kas usaha?'
    ]
  }
];
