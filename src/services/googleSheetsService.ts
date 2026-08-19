import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getAuth, 
  signInWithPopup, 
  GoogleAuthProvider, 
  onAuthStateChanged, 
  signOut,
  User 
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';
import { TryoutResult } from '../types';

// Scopes required for Google Sheets and creating files in user's Drive
export const WORKSPACE_SCOPES = [
  'https://www.googleapis.com/auth/spreadsheets',
  'https://www.googleapis.com/auth/drive.file'
];

// Initialize Firebase App instance safely (avoid duplicate init)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);

const provider = new GoogleAuthProvider();
WORKSPACE_SCOPES.forEach(scope => provider.addScope(scope));

// In-memory token cache (never stored in localStorage as per security rules)
let cachedAccessToken: string | null = null;
let isSigningIn = false;

export interface StudentInfo {
  nama: string;
  kelas: string;
  sekolah?: string;
}

const STORAGE_SHEET_ID = 'tka_google_spreadsheet_id';
const STORAGE_SHEET_NAME = 'tka_google_spreadsheet_name';
const STORAGE_STUDENT_INFO = 'tka_student_profile_info';

export const getStoredStudentInfo = (): StudentInfo => {
  try {
    const raw = localStorage.getItem(STORAGE_STUDENT_INFO);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error('Error loading student profile info:', e);
  }
  return {
    nama: 'Siswa SMK Mandiri',
    kelas: 'XII - Teknik Komputer & Jaringan',
    sekolah: 'SMK Negeri 1'
  };
};

export const setStoredStudentInfo = (info: StudentInfo): void => {
  try {
    localStorage.setItem(STORAGE_STUDENT_INFO, JSON.stringify(info));
  } catch (e) {
    console.error('Error saving student info:', e);
  }
};

export const getStoredSpreadsheetConfig = (): { id: string | null; name: string | null } => {
  try {
    const id = localStorage.getItem(STORAGE_SHEET_ID);
    const name = localStorage.getItem(STORAGE_SHEET_NAME);
    return { id, name };
  } catch (e) {
    return { id: null, name: null };
  }
};

export const setStoredSpreadsheetConfig = (id: string, name: string): void => {
  try {
    localStorage.setItem(STORAGE_SHEET_ID, id);
    localStorage.setItem(STORAGE_SHEET_NAME, name);
  } catch (e) {
    console.error('Error saving spreadsheet config:', e);
  }
};

export const clearStoredSpreadsheetConfig = (): void => {
  try {
    localStorage.removeItem(STORAGE_SHEET_ID);
    localStorage.removeItem(STORAGE_SHEET_NAME);
  } catch (e) {
    console.error('Error clearing spreadsheet config:', e);
  }
};

// Initialize Auth listener
export const initGoogleAuth = (
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthFailure?: () => void
) => {
  return onAuthStateChanged(auth, async (user: User | null) => {
    if (user) {
      if (cachedAccessToken) {
        if (onAuthSuccess) onAuthSuccess(user, cachedAccessToken);
      } else if (!isSigningIn) {
        // Token might need re-prompt if expired or fresh session
        if (onAuthFailure) onAuthFailure();
      }
    } else {
      cachedAccessToken = null;
      if (onAuthFailure) onAuthFailure();
    }
  });
};

// Google Sign-In with popup
export const signInWithGoogle = async (): Promise<{ user: User; accessToken: string }> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Gagal mendapatkan token akses dari Google.');
    }
    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } catch (error: any) {
    console.error('Google Sign in error:', error);
    throw error;
  } finally {
    isSigningIn = false;
  }
};

export const getCachedAccessToken = (): string | null => {
  return cachedAccessToken;
};

export const signOutGoogle = async () => {
  await signOut(auth);
  cachedAccessToken = null;
};

/**
 * Creates a brand new Google Spreadsheet formatted with official TKA header columns
 */
export const createTkaSpreadsheet = async (
  accessToken: string,
  title: string = 'Rekap Nilai Simulasi Ujian TKA Matematika SMK'
): Promise<{ spreadsheetId: string; spreadsheetUrl: string; title: string }> => {
  const response = await fetch('https://sheets.googleapis.com/v4/spreadsheets', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      properties: {
        title: title,
      },
      sheets: [
        {
          properties: {
            title: 'Rekap Nilai TKA SMK',
            gridProperties: {
              frozenRowCount: 1,
            },
          },
          data: [
            {
              startRow: 0,
              startColumn: 0,
              rowData: [
                {
                  values: [
                    { userEnteredValue: { stringValue: 'Timestamp Waktu' } },
                    { userEnteredValue: { stringValue: 'Nama Siswa' } },
                    { userEnteredValue: { stringValue: 'Kelas / Jurusan SMK' } },
                    { userEnteredValue: { stringValue: 'Paket Simulasi' } },
                    { userEnteredValue: { stringValue: 'Skor Akhir (Skala 1000)' } },
                    { userEnteredValue: { stringValue: 'Persentase Nilai' } },
                    { userEnteredValue: { stringValue: 'Kategori Kesiapan' } },
                    { userEnteredValue: { stringValue: 'Jumlah Benar' } },
                    { userEnteredValue: { stringValue: 'Jumlah Salah' } },
                    { userEnteredValue: { stringValue: 'Kosong' } },
                    { userEnteredValue: { stringValue: 'Durasi Pengerjaan' } },
                    { userEnteredValue: { stringValue: 'Penguasaan Materi (Rincian)' } },
                  ],
                },
              ],
            },
          ],
        },
      ],
    }),
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData?.error?.message || 'Gagal membuat Google Spreadsheet baru.');
  }

  const data = await response.json();
  const spreadsheetId = data.spreadsheetId;
  const spreadsheetUrl = data.spreadsheetUrl || `https://docs.google.com/spreadsheets/d/${spreadsheetId}`;

  // Store in localStorage for automatic future syncs
  setStoredSpreadsheetConfig(spreadsheetId, title);

  return {
    spreadsheetId,
    spreadsheetUrl,
    title,
  };
};

/**
 * Appends a student's exam simulation result to Google Sheet
 */
export const appendExamResultToSpreadsheet = async (
  accessToken: string,
  spreadsheetId: string,
  result: TryoutResult,
  student: StudentInfo,
  sheetName: string = 'Rekap Nilai TKA SMK'
): Promise<{ updatedRows: number; spreadsheetUrl: string }> => {
  // Format topic breakdown string
  const topicBreakdownStr = result.kategoriBreakdown
    ? Object.entries(result.kategoriBreakdown)
        .map(([topic, stat]) => `${topic}: ${stat.benar}/${stat.total} (${Math.round((stat.benar / stat.total) * 100)}%)`)
        .join(' | ')
    : '-';

  const formatDuration = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}m ${s}s`;
  };

  const timestamp = new Date().toLocaleString('id-ID', {
    dateStyle: 'medium',
    timeStyle: 'medium',
  });

  const rowValues = [
    timestamp,
    student.nama || 'Siswa SMK',
    student.kelas || 'SMK',
    result.namaPaket,
    result.skor,
    `${result.persentase}%`,
    result.kategori,
    result.benar,
    result.salah,
    result.tidakDijawab,
    formatDuration(result.durasiDetik),
    topicBreakdownStr,
  ];

  // Try appending to the designated sheet name first, or fallback to Sheet1 if not found
  let targetRange = `${sheetName}!A1`;
  let appendRes = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(targetRange)}:append?valueInputOption=USER_ENTERED`,
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        values: [rowValues],
      }),
    }
  );

  // If designated sheet tab name fails (e.g. user supplied their own sheet with 'Sheet1' or 'Sheet 1'), fetch sheet info
  if (!appendRes.ok) {
    const metaRes = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}`, {
      headers: { 'Authorization': `Bearer ${accessToken}` },
    });
    if (metaRes.ok) {
      const meta = await metaRes.json();
      const firstSheetTitle = meta.sheets?.[0]?.properties?.title || 'Sheet1';
      targetRange = `${firstSheetTitle}!A1`;
      appendRes = await fetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(targetRange)}:append?valueInputOption=USER_ENTERED`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            values: [rowValues],
          }),
        }
      );
    }
  }

  if (!appendRes.ok) {
    const errData = await appendRes.json().catch(() => ({}));
    throw new Error(errData?.error?.message || 'Gagal mengirim nilai ke Google Spreadsheet.');
  }

  const appendData = await appendRes.json();
  const spreadsheetUrl = `https://docs.google.com/spreadsheets/d/${spreadsheetId}`;

  return {
    updatedRows: appendData.updates?.updatedRows || 1,
    spreadsheetUrl,
  };
};

/**
 * Verifies and reads metadata of a spreadsheet by ID or URL
 */
export const verifySpreadsheetAccess = async (
  accessToken: string,
  spreadsheetIdOrUrl: string
): Promise<{ id: string; title: string; sheetNames: string[] }> => {
  // Extract spreadsheet ID if full URL was pasted
  let id = spreadsheetIdOrUrl.trim();
  const urlMatch = id.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (urlMatch && urlMatch[1]) {
    id = urlMatch[1];
  }

  const res = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${id}`, {
    headers: { 'Authorization': `Bearer ${accessToken}` },
  });

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData?.error?.message || 'Tidak dapat mengakses Google Spreadsheet ini. Pastikan ID atau URL benar dan akun Anda memiliki izin akses.');
  }

  const data = await res.json();
  const title = data.properties?.title || 'Google Spreadsheet';
  const sheetNames = (data.sheets || []).map((s: any) => s.properties?.title || 'Sheet');

  return {
    id,
    title,
    sheetNames,
  };
};
