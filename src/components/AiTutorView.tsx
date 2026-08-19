import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  Trash2, 
  Copy, 
  Check, 
  Lightbulb, 
  HelpCircle, 
  ArrowRight,
  Calculator,
  Flame
} from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

interface AiTutorViewProps {
  initialPrompt?: string;
  onClearInitialPrompt?: () => void;
}

export const AiTutorView: React.FC<AiTutorViewProps> = ({
  initialPrompt,
  onClearInitialPrompt
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: 'Halo! Saya **AI Tutor Matematika SMK**, asisten belajarmu untuk persiapan **Tes Kemampuan Akademik (TKA)**.\n\nSaya bisa membantumu:\n- 📐 Membedah rumus cepat 30 detik untuk materi Kelas X, XI, dan XII\n- 🚗 Menjelaskan contoh penerapan matematika di bidang kejuruan (Otomotif, Mesin, Listrik, TKJ, Akuntansi, Kuliner, dll.)\n- 🧩 Membimbing penyelesaian soal HOTS secara langkah demi langkah\n- 🔍 Memberikan tips trik agar tidak terkecoh jebakan soal TKA.\n\nAda topik atau soal yang ingin kita bahas bersama?',
      timestamp: 'Baru saja'
    }
  ]);
  const [inputText, setInputText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Handle incoming initial prompt
  useEffect(() => {
    if (initialPrompt && initialPrompt.trim() !== '') {
      handleSendMessage(initialPrompt);
      if (onClearInitialPrompt) onClearInitialPrompt();
    }
  }, [initialPrompt]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim() || isLoading) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsLoading(true);

    try {
      // Send to server API
      const response = await fetch('/api/ai-tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: text,
          history: messages.slice(-4)
        })
      });

      if (!response.ok) {
        throw new Error('Gagal menghubungi server AI Tutor');
      }

      const data = await response.json();
      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        role: 'assistant',
        content: data.reply || 'Maaf, tidak ada respon yang diterima.',
        timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (err: any) {
      // Fallback pedagogical response
      const botMsg: Message = {
        id: `bot-fallback-${Date.now()}`,
        role: 'assistant',
        content: `Terima kasih atas pertanyaannya mengenai: "${text}".\n\n💡 **Panduan Belajar Cepat TKA Matematika SMK:**\n1. **Identifikasi Konsep Kunci**: Tentukan apakah soal ini berkaitan dengan Aljabar, Matriks, Trigonometri, atau Kalkulus Kejuruan.\n2. **Gunakan Rumus Standar**: Tuliskan variabel yang diketahui dan ditanyakan secara terstruktur.\n3. **Cek Trik Cepat**: Untuk soal pilihan ganda TKA, periksa apakah substitusi nilai atau eliminasi opsi mustahil bisa menghemat waktu!\n\n*(Catatan: Pastikan koneksi internet aktif untuk mendapatkan jawaban bertenaga Gemini AI secara live)*`,
        timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyMessage = (msg: Message) => {
    navigator.clipboard.writeText(msg.content);
    setCopiedId(msg.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleClearHistory = () => {
    if (confirm('Bersihkan percakapan dengan AI Tutor?')) {
      setMessages([
        {
          id: 'welcome',
          role: 'assistant',
          content: 'Halo! Sesi percakapan telah dibersihkan. Ada soal atau materi matematika SMK yang ingin kamu diskusikan lagi?',
          timestamp: 'Baru saja'
        }
      ]);
    }
  };

  const quickPrompts = [
    '📐 Bagaimana cara cepat menghitung determinan dan invers matriks 2x2?',
    '🚗 Berikan contoh penerapan turunan untuk efisiensi bahan bakar mesin!',
    '💰 Jelaskan rumus anuitas dan bunga majemuk akuntansi dengan trik cepat!',
    '🔥 Berikan saya 1 soal penalaran HOTS trigonometri beserta pembahasannya.'
  ];

  return (
    <div className="space-y-4 pb-16 flex flex-col h-[calc(100vh-140px)] min-h-[580px]">
      
      {/* Header */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between shrink-0">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-600/20">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
                Tutor Matematika AI (SMK Specialist)
              </h2>
              <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-emerald-100 text-emerald-800">
                Online
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              Bimbingan konsep, pembahasan soal HOTS, dan trik 30 detik
            </p>
          </div>
        </div>

        <button
          onClick={handleClearHistory}
          className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
          title="Bersihkan Percakapan"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 bg-slate-50/50 rounded-2xl border border-slate-200 p-4 sm:p-6 overflow-y-auto space-y-4 shadow-inner">
        {messages.map((msg) => {
          const isBot = msg.role === 'assistant';

          return (
            <div
              key={msg.id}
              className={`flex items-start space-x-3 ${isBot ? 'justify-start' : 'justify-end'}`}
            >
              {isBot && (
                <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 mt-1 shadow-xs">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-2xl rounded-2xl p-4 sm:p-5 space-y-2 shadow-xs ${
                  isBot
                    ? 'bg-white text-slate-800 border border-slate-200'
                    : 'bg-indigo-600 text-white'
                }`}
              >
                <div className="text-xs sm:text-sm whitespace-pre-line leading-relaxed">
                  {msg.content}
                </div>

                <div className={`flex items-center justify-between pt-1 text-[10px] ${
                  isBot ? 'text-slate-400' : 'text-indigo-200'
                }`}>
                  <span>{msg.timestamp}</span>
                  {isBot && (
                    <button
                      onClick={() => handleCopyMessage(msg)}
                      className="p-1 hover:text-slate-700 transition-colors"
                      title="Salin jawaban AI"
                    >
                      {copiedId === msg.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  )}
                </div>
              </div>

              {!isBot && (
                <div className="w-8 h-8 rounded-xl bg-slate-800 text-white flex items-center justify-center shrink-0 mt-1 font-bold text-xs">
                  Saya
                </div>
              )}
            </div>
          );
        })}

        {isLoading && (
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 animate-pulse">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center space-x-2 text-xs text-slate-500 font-medium">
              <Sparkles className="w-4 h-4 text-indigo-600 animate-spin" />
              <span>AI Tutor sedang menganalisis konsep dan menyusun langkah penyelesaian...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1 shrink-0">
        {quickPrompts.map((p, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(p)}
            className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-indigo-400 text-[11px] font-semibold text-slate-700 hover:text-indigo-600 whitespace-nowrap transition-colors shrink-0 shadow-2xs"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-xs shrink-0">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center space-x-2"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Tanyakan rumus, cara menyelesaikan soal matematika, atau materi kejuruan SMK..."
            className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-600 transition-colors"
          />

          <button
            type="submit"
            disabled={!inputText.trim() || isLoading}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-xs rounded-xl shadow-xs flex items-center space-x-1.5 transition-all"
          >
            <span>Kirim</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>

    </div>
  );
};
