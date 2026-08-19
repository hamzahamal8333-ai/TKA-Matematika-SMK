import React, { useState, useEffect } from 'react';
import { 
  X, 
  FileSpreadsheet, 
  CheckCircle2, 
  ExternalLink, 
  Plus, 
  Link2, 
  User, 
  Building2, 
  GraduationCap, 
  LogOut, 
  AlertCircle,
  Loader2,
  Sparkles
} from 'lucide-react';
import { 
  initGoogleAuth, 
  signInWithGoogle, 
  signOutGoogle, 
  createTkaSpreadsheet, 
  verifySpreadsheetAccess, 
  getStoredSpreadsheetConfig, 
  setStoredSpreadsheetConfig, 
  clearStoredSpreadsheetConfig,
  getStoredStudentInfo,
  setStoredStudentInfo,
  getCachedAccessToken,
  StudentInfo
} from '../services/googleSheetsService';
import { User as FirebaseUser } from 'firebase/auth';

interface GoogleSheetsConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfigUpdated?: () => void;
}

export const GoogleSheetsConfigModal: React.FC<GoogleSheetsConfigModalProps> = ({
  isOpen,
  onClose,
  onConfigUpdated
}) => {
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(getCachedAccessToken());
  const [isLoadingAuth, setIsLoadingAuth] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Stored configs
  const [sheetConfig, setSheetConfig] = useState<{ id: string | null; name: string | null }>(getStoredSpreadsheetConfig());
  const [studentInfo, setStudentInfo] = useState<StudentInfo>(getStoredStudentInfo());

  // Input for existing spreadsheet
  const [existingUrlOrId, setExistingUrlOrId] = useState('');
  const [activeMode, setActiveMode] = useState<'create' | 'existing'>('create');

  useEffect(() => {
    const unsubscribe = initGoogleAuth(
      (user, token) => {
        setCurrentUser(user);
        setAccessToken(token);
      },
      () => {
        // Not logged in or needs fresh token
      }
    );
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (isOpen) {
      setSheetConfig(getStoredSpreadsheetConfig());
      setStudentInfo(getStoredStudentInfo());
      setFeedback(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSignIn = async () => {
    setIsLoadingAuth(true);
    setFeedback(null);
    try {
      const result = await signInWithGoogle();
      setCurrentUser(result.user);
      setAccessToken(result.accessToken);
      setFeedback({
        type: 'success',
        message: `Berhasil terhubung dengan Google Account: ${result.user.email || result.user.displayName}`,
      });
    } catch (err: any) {
      setFeedback({
        type: 'error',
        message: err?.message || 'Gagal login Google. Silakan coba kembali.',
      });
    } finally {
      setIsLoadingAuth(false);
    }
  };

  const handleSignOut = async () => {
    await signOutGoogle();
    setCurrentUser(null);
    setAccessToken(null);
    setFeedback({
      type: 'success',
      message: 'Berhasil keluar dari akun Google.',
    });
  };

  const handleCreateNewSheet = async () => {
    if (!accessToken) {
      setFeedback({ type: 'error', message: 'Silakan masuk dengan akun Google terlebih dahulu.' });
      return;
    }

    setActionLoading(true);
    setFeedback(null);
    try {
      const title = `Rekap Nilai Ujian TKA Matematika SMK (${studentInfo.kelas || 'SMK'})`;
      const created = await createTkaSpreadsheet(accessToken, title);
      setSheetConfig({ id: created.spreadsheetId, name: created.title });
      setFeedback({
        type: 'success',
        message: `Google Spreadsheet berhasil dibuat! Setiap simulasi ujian sekarang akan langsung dicatat ke spreadsheet ini.`,
      });
      if (onConfigUpdated) onConfigUpdated();
    } catch (err: any) {
      setFeedback({
        type: 'error',
        message: err?.message || 'Gagal membuat spreadsheet baru di Google Drive Anda.',
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleConnectExistingSheet = async () => {
    if (!accessToken) {
      setFeedback({ type: 'error', message: 'Silakan masuk dengan akun Google terlebih dahulu.' });
      return;
    }
    if (!existingUrlOrId.trim()) {
      setFeedback({ type: 'error', message: 'Silakan masukkan URL atau ID Google Spreadsheet.' });
      return;
    }

    setActionLoading(true);
    setFeedback(null);
    try {
      const verified = await verifySpreadsheetAccess(accessToken, existingUrlOrId);
      setStoredSpreadsheetConfig(verified.id, verified.title);
      setSheetConfig({ id: verified.id, name: verified.title });
      setFeedback({
        type: 'success',
        message: `Berhasil terhubung ke spreadsheet "${verified.title}"!`,
      });
      setExistingUrlOrId('');
      if (onConfigUpdated) onConfigUpdated();
    } catch (err: any) {
      setFeedback({
        type: 'error',
        message: err?.message || 'Gagal memverifikasi akses spreadsheet. Pastikan izin akses telah dibuka untuk akun ini.',
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleSaveStudentProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setStoredStudentInfo(studentInfo);
    setFeedback({
      type: 'success',
      message: 'Profil identitas siswa berhasil diperbarui.',
    });
    if (onConfigUpdated) onConfigUpdated();
  };

  const handleDisconnectSheet = () => {
    clearStoredSpreadsheetConfig();
    setSheetConfig({ id: null, name: null });
    setFeedback({
      type: 'success',
      message: 'Tautan Google Spreadsheet telah dilepas.',
    });
    if (onConfigUpdated) onConfigUpdated();
  };

  return (
    <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-2xl p-6 sm:p-7 space-y-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
                Integrasi Google Spreadsheet
              </h2>
              <p className="text-xs text-slate-500">
                Kirim & rekap otomatis hasil simulasi ujian TKA matematika siswa ke Google Sheets
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Feedback Alert */}
        {feedback && (
          <div
            className={`p-3.5 rounded-xl text-xs flex items-start space-x-2.5 ${
              feedback.type === 'success'
                ? 'bg-emerald-50 border border-emerald-200 text-emerald-900'
                : 'bg-rose-50 border border-rose-200 text-rose-900'
            }`}
          >
            {feedback.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            )}
            <div className="flex-1 leading-relaxed">{feedback.message}</div>
          </div>
        )}

        {/* 1. Google Account Connection Step */}
        <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="w-5 h-5 rounded-full bg-blue-600 text-white text-[11px] font-bold flex items-center justify-center">
                1
              </span>
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Akun Google Pengajar / Sekolah
              </h3>
            </div>

            {currentUser && (
              <button
                onClick={handleSignOut}
                className="text-[11px] font-bold text-slate-500 hover:text-rose-600 flex items-center space-x-1 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Keluar</span>
              </button>
            )}
          </div>

          {currentUser ? (
            <div className="p-3 bg-white rounded-xl border border-slate-200 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {currentUser.photoURL ? (
                  <img 
                    src={currentUser.photoURL} 
                    alt={currentUser.displayName || 'Google User'} 
                    className="w-9 h-9 rounded-full border border-slate-200"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-sm">
                    {currentUser.displayName?.[0] || 'G'}
                  </div>
                )}
                <div>
                  <p className="text-xs font-bold text-slate-900">{currentUser.displayName || 'Google Account'}</p>
                  <p className="text-[11px] text-slate-500 font-mono">{currentUser.email}</p>
                </div>
              </div>
              <span className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-emerald-100 text-emerald-800 flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Terhubung</span>
              </span>
            </div>
          ) : (
            <div className="space-y-2">
              <p className="text-xs text-slate-600">
                Masuk dengan Akun Google untuk mengaktifkan sinkronisasi otomatis nilai siswa ke Google Spreadsheet Anda.
              </p>
              
              {/* Google Material Sign In Button */}
              <button
                onClick={handleSignIn}
                disabled={isLoadingAuth}
                className="flex items-center space-x-2.5 px-4 py-2.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 rounded-xl font-bold text-xs shadow-xs transition-all disabled:opacity-60 cursor-pointer"
              >
                {isLoadingAuth ? (
                  <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                ) : (
                  <svg className="w-4 h-4" viewBox="0 0 48 48">
                    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                  </svg>
                )}
                <span>Masuk dengan Google</span>
              </button>
            </div>
          )}
        </div>

        {/* 2. Target Google Spreadsheet Destination */}
        <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="w-5 h-5 rounded-full bg-blue-600 text-white text-[11px] font-bold flex items-center justify-center">
                2
              </span>
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                Spreadsheet Tujuan Rekap Nilai
              </h3>
            </div>

            {sheetConfig.id && (
              <button
                onClick={handleDisconnectSheet}
                className="text-[11px] font-bold text-rose-600 hover:underline"
              >
                Putus Tautan
              </button>
            )}
          </div>

          {sheetConfig.id ? (
            <div className="p-4 bg-emerald-50/60 rounded-xl border border-emerald-200 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center">
                    <FileSpreadsheet className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{sheetConfig.name || 'Rekap Nilai TKA SMK'}</h4>
                    <p className="text-[10px] text-slate-500 font-mono truncate max-w-xs">ID: {sheetConfig.id}</p>
                  </div>
                </div>

                <a
                  href={`https://docs.google.com/spreadsheets/d/${sheetConfig.id}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center space-x-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-xs transition-colors"
                >
                  <span>Buka Spreadsheet</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <p className="text-[11px] text-emerald-800">
                ✓ Siap menerima data ujian. Setiap kali siswa menyelesaikan simulasi CBT, nilai akan otomatis ditambahkan sebagai baris baru.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {/* Tabs Mode */}
              <div className="flex items-center space-x-2 p-1 bg-slate-200/70 rounded-xl text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setActiveMode('create')}
                  className={`flex-1 py-1.5 rounded-lg transition-all flex items-center justify-center space-x-1.5 ${
                    activeMode === 'create' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Buat Spreadsheet Otomatis</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMode('existing')}
                  className={`flex-1 py-1.5 rounded-lg transition-all flex items-center justify-center space-x-1.5 ${
                    activeMode === 'existing' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Link2 className="w-3.5 h-3.5" />
                  <span>Pakai Spreadsheet yang Ada</span>
                </button>
              </div>

              {activeMode === 'create' ? (
                <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-3">
                  <div className="flex items-start space-x-2 text-xs text-slate-600">
                    <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <span>
                      Sistem akan membuat Google Spreadsheet resmi dengan tabel kolom terstruktur: <strong>Waktu, Nama Siswa, Kelas/Jurusan SMK, Paket Soal, Skor, Persentase, Kategori Kesiapan, dan Rincian Penguasaan Topik</strong>.
                    </span>
                  </div>
                  <button
                    onClick={handleCreateNewSheet}
                    disabled={!currentUser || actionLoading}
                    className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-bold rounded-xl flex items-center justify-center space-x-2 shadow-xs transition-colors cursor-pointer"
                  >
                    {actionLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                    <span>Buat Google Spreadsheet Rekap Sekarang</span>
                  </button>
                </div>
              ) : (
                <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      URL atau ID Google Spreadsheet:
                    </label>
                    <input
                      type="text"
                      placeholder="https://docs.google.com/spreadsheets/d/1abc... / ID Spreadsheet"
                      value={existingUrlOrId}
                      onChange={(e) => setExistingUrlOrId(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-mono text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <button
                    onClick={handleConnectExistingSheet}
                    disabled={!currentUser || !existingUrlOrId.trim() || actionLoading}
                    className="w-full py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-bold rounded-xl flex items-center justify-center space-x-2 transition-colors cursor-pointer"
                  >
                    {actionLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Link2 className="w-4 h-4" />
                    )}
                    <span>Hubungkan Spreadsheet</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* 3. Student Identification Info */}
        <form onSubmit={handleSaveStudentProfile} className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-3">
          <div className="flex items-center space-x-2">
            <span className="w-5 h-5 rounded-full bg-blue-600 text-white text-[11px] font-bold flex items-center justify-center">
              3
            </span>
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Identitas Siswa Pengisi Ujian
            </h3>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1 flex items-center space-x-1">
                <User className="w-3 h-3 text-slate-400" />
                <span>Nama Lengkap:</span>
              </label>
              <input
                type="text"
                value={studentInfo.nama}
                onChange={(e) => setStudentInfo({ ...studentInfo, nama: e.target.value })}
                placeholder="Contoh: Budi Santoso"
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1 flex items-center space-x-1">
                <GraduationCap className="w-3 h-3 text-slate-400" />
                <span>Kelas & Jurusan SMK:</span>
              </label>
              <input
                type="text"
                value={studentInfo.kelas}
                onChange={(e) => setStudentInfo({ ...studentInfo, kelas: e.target.value })}
                placeholder="Contoh: XII - TKJ 1 / Otomotif"
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1 flex items-center space-x-1">
                <Building2 className="w-3 h-3 text-slate-400" />
                <span>Nama Sekolah:</span>
              </label>
              <input
                type="text"
                value={studentInfo.sekolah || ''}
                onChange={(e) => setStudentInfo({ ...studentInfo, sekolah: e.target.value })}
                placeholder="Contoh: SMKN 1 Jakarta"
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="submit"
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
            >
              Simpan Identitas Siswa
            </button>
          </div>
        </form>

        {/* Modal Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <p className="text-[11px] text-slate-400">
            Akses resmi Google Workspace • Scopes: Google Sheets & Drive File
          </p>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-colors shadow-xs cursor-pointer"
          >
            Selesai
          </button>
        </div>

      </div>
    </div>
  );
};
