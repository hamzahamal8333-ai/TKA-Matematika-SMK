import express, { Request, Response } from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini AI client
let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Health check
app.get("/api/health", (_req: Request, res: Response) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// AI Tutor endpoint (support both /api/ai-tutor and /api/ai/tutor)
const handleAiTutor = async (req: Request, res: Response) => {
  try {
    const { prompt, mode, context, grade, topic } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const ai = getAIClient();

    let systemInstruction = `Anda adalah "Tutor Matematika AI SMK", seorang ahli pendidikan matematika terkemuka khusus untuk jenjang Sekolah Menengah Kejuruan (SMK) Kelas X, XI, dan XII di Indonesia, serta pakar penyusunan Tes Kemampuan Akademik (TKA) Matematika.

Prinsip Mengajar:
1. Bahasa: Bahasa Indonesia edukatif, komunikatif, ramah, memotivasi, dan mudah dipahami siswa SMK.
2. Kontekstual Kejuruan: Hubungkan konsep matematika dengan aplikasi nyata di dunia kerja/kejuruan SMK (Otomotif, Teknik Mesin, Listrik/Elektro, TKJ & RPL, Akuntansi & Keuangan Perbankan, Tata Boga/Kuliner, Perhotelan, Desain & Konstruksi).
3. Pendekatan Pembelajaran:
   - Jika mode = "sederhana": Jelaskan konsep inti dengan analogi visual dan bahasa yang sangat ramah pemula, hindari istilah rumit tanpa definisi.
   - Jika mode = "petunjuk": Berikan petunjuk atau 'clue' langkah awal untuk memancing nalar siswa TANPA membocorkan jawaban akhir secara langsung.
   - Jika mode = "langkah": Tuliskan langkah pengerjaan sistematis, rapi, dengan penjelasan mengapa langkah tersebut diambil.
   - Jika mode = "soal_serupa": Buatkan 1 soal latihan serupa berbobot TKA SMK lengkap dengan opsi A, B, C, D, E dan pembahasannya di bagian akhir.
   - Jika mode = "periksa": Periksa pengerjaan siswa, tunjukkan di mana letak kelebihan dan kesalahan konsep/hitungannya, lalu berikan koreksi solutif.
4. Format Matematika: Tulis rumus dengan jelas menggunakan simbol Unicode (seperti √, ², ³, ±, ≤, ≥, π, ∑, ∫, ∞, °, ∙, ×, ÷, ½, ¼) dan pemformatan teks tebal agar sangat mudah dibaca.`;

    if (grade) systemInstruction += `\nKonteks Kelas: Kelas ${grade} SMK.`;
    if (topic) systemInstruction += `\nTopik Bahasan: ${topic}.`;
    if (context) systemInstruction += `\nKonteks Soal/Materi yang sedang dipelajari: ${JSON.stringify(context)}`;

    if (!ai) {
      // Fallback response if GEMINI_API_KEY is not configured yet
      const fallbackText = generateOfflineTutorResponse(prompt, mode, topic);
      return res.json({
        reply: fallbackText,
        response: fallbackText,
        isFallback: true,
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const text = response.text || "Maaf, AI Tutor belum dapat menyusun jawaban saat ini.";
    return res.json({ reply: text, response: text, isFallback: false });
  } catch (error: any) {
    console.error("AI Tutor error:", error);
    const errText = `Terjadi kendala saat menghubungkan ke AI Studio. Namun, berikut tips belajar untuk topik ini:
1. Pastikan Anda telah mengidentifikasi apa yang diketahui dan apa yang ditanyakan.
2. Gunakan rumus baku atau strategi eliminasi pilihan jawaban.
3. Selalu periksa kembali perhitungan akhir Anda.
(Error teknis: ${error?.message || "Koneksi API gagal"})`;
    return res.json({
      reply: errText,
      response: errText,
      isFallback: true,
    });
  }
};

app.post("/api/ai/tutor", handleAiTutor);
app.post("/api/ai-tutor", handleAiTutor);

// AI Question Generator for Teacher Mode
app.post("/api/ai/generate-question", async (req: Request, res: Response) => {
  try {
    const { grade, topic, difficulty, vocationalField } = req.body;
    const ai = getAIClient();

    if (!ai) {
      return res.status(503).json({ error: "Gemini API key is not configured" });
    }

    const prompt = `Buat 1 butir soal pilihan ganda baru berstandar Tes Kemampuan Akademik (TKA) Matematika SMK.
Kelas: ${grade || "X"}
Topik: ${topic || "Aljabar"}
Tingkat Kesulitan: ${difficulty || "Sedang"} (Pilihan: Mudah / Sedang / Sulit / HOTS)
Bidang Kejuruan SMK: ${vocationalField || "Otomotif & Teknik"}

Format output HARUS murni JSON valid tanpa markdown backticks tambahan dengan skema:
{
  "pertanyaan": "Teks soal lengkap beserta stimulus cerita kontekstual",
  "stimulus": "Deskripsi tabel/data/skenario kontekstual SMK jika ada",
  "pilihan": [
    {"id": "A", "teks": "Pilihan A"},
    {"id": "B", "teks": "Pilihan B"},
    {"id": "C", "teks": "Pilihan C"},
    {"id": "D", "teks": "Pilihan D"},
    {"id": "E", "teks": "Pilihan E"}
  ],
  "jawabanBenar": "A/B/C/D/E",
  "pembahasan": "Langkah demi langkah penyelesaian yang jelas dan edukatif",
  "trikCepat": "Trik cepat atau tips khusus TKA"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.8,
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    return res.json(parsed);
  } catch (error: any) {
    console.error("AI Question generation error:", error);
    return res.status(500).json({ error: error.message || "Gagal membuat soal AI" });
  }
});

function generateOfflineTutorResponse(prompt: string, mode?: string, topic?: string): string {
  const p = prompt.toLowerCase();
  let baseMsg = "";

  if (p.includes("kuadrat") || (topic && topic.toLowerCase().includes("aljabar"))) {
    baseMsg = `### 💡 Panduan Persamaan Kuadrat (ax² + bx + c = 0)

1. **Bentuk Umum**: $ax^2 + bx + c = 0$ dengan $a \\neq 0$.
2. **Cara Menyelesaikan**:
   - **Pemfaktoran**: Cocok jika faktor dari $a \\cdot c$ yang jika dijumlahkan bernilai $b$ mudah ditemukan.
   - **Rumus ABC (Kunci Cepat)**:
     $$x_{1,2} = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$
3. **Karakteristik Diskriminan ($D = b^2 - 4ac$)**:
   - Jika $D > 0$: Memiliki 2 akar real berlainan.
   - Jika $D = 0$: Memiliki 2 akar real kembar (1 akar penyelesaian).
   - Jika $D < 0$: Tidak memiliki akar real (akar imajiner).

**Tips TKA SMK**: Dalam soal kontekstual (seperti gerak parabola pada poros mesin atau keuntungan maksimum pada akuntansi), titik puncak kurva selalu terjadi pada $x_p = -\\frac{b}{2a}$.`;
  } else if (p.includes("matriks") || (topic && topic.toLowerCase().includes("matriks"))) {
    baseMsg = `### 🧮 Panduan Matriks untuk TKA SMK

1. **Determinan Ordo 2x2**:
   Jika $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, maka $\\det(A) = |A| = (a \\cdot d) - (b \\cdot c)$.
2. **Invers Matriks Ordo 2x2**:
   $$A^{-1} = \\frac{1}{\\det(A)} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$$
3. **Aplikasi SMK**: Matriks sering digunakan untuk memodelkan sistem persamaan linear dalam inventori gudang bengkel, pesanan bahan baku restoran, atau pembagian arus listrik (Kirchhoff).`;
  } else if (p.includes("trigonometri") || (topic && topic.toLowerCase().includes("trigonometri"))) {
    baseMsg = `### 📐 Panduan Trigonometri TKA SMK

1. **Sudut Istimewa**:
   - $\\sin(30^\\circ) = \\frac{1}{2}$, $\\sin(45^\\circ) = \\frac{1}{2}\\sqrt{2}$, $\\sin(60^\\circ) = \\frac{1}{2}\\sqrt{3}$, $\\sin(90^\\circ) = 1$
   - $\\cos(30^\\circ) = \\frac{1}{2}\\sqrt{3}$, $\\cos(45^\\circ) = \\frac{1}{2}\\sqrt{2}$, $\\cos(60^\\circ) = \\frac{1}{2}$, $\\cos(90^\\circ) = 0$
   - $\\tan(30^\\circ) = \\frac{1}{3}\\sqrt{3}$, $\\tan(45^\\circ) = 1$, $\\tan(60^\\circ) = \\sqrt{3}$
2. **Ingat Hafalan Sederhana**:
   - **sin** = **de**pan / **mi**ring (**SinDeMi**)
   - **cos** = **sa**mping / **mi**ring (**CosSaMi**)
   - **tan** = **de**pan / **sa**mping (**TanDeSa**)

**Aplikasi SMK**: Mengukur tinggi tiang pemancar (TKJ), sudut kemiringan atap konstruksi (DPIB), atau vektor gaya pada lengan mekanik (Teknik Mesin).`;
  } else {
    baseMsg = `### 🎓 Bantuan Tutor Matematika TKA SMK

Berikut langkah metodis yang direkomendasikan untuk menaklukkan soal TKA:
1. **Identifikasi Variabel**: Tuliskan dengan ringkas apa yang diketahui dan apa yang ditanyakan.
2. **Ubah ke Model Matematika**: Buat persamaan matematika dari narasi soal cerita kejuruan.
3. **Pilih Rumus Efisien**: Gunakan rumus cepat atau eliminasi jika memungkinkan untuk menghemat waktu.
4. **Verifikasi Satuan**: Pastikan satuan konsisten (misal: menit ke jam, cm ke meter, persentase ke desimal).

*Ketikkan pertanyaan yang lebih spesifik atau pilih salah satu menu aksi cepat untuk bantuan lebih mendalam!*`;
  }

  if (mode === "petunjuk") {
    return `🔍 **Petunjuk Awal Soal**:
1. Amati hubungan antara data yang diketahui dengan rumus dasarnya.
2. Coba eliminasi opsi jawaban yang jelas mustahil secara logika nalar.
3. Selesaikan persamaan satu per satu mulai dari suku yang paling sederhana.

${baseMsg}`;
  }

  return baseMsg;
}

// Vite middleware or Static build serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`TKA Matematika SMK server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
