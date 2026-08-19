import { UserProgress, TryoutResult, WrongQuestionRecord, Question } from '../types';

const STORAGE_KEY = 'tka_matematika_smk_progress_v1';

const INITIAL_PROGRESS: UserProgress = {
  materiSelesai: ['mat-x-bilangan'],
  soalDikerjakan: 14,
  jawabanBenar: 11,
  jawabanSalah: 3,
  streakHari: 4,
  lastActiveDate: new Date().toISOString().split('T')[0],
  favorit: {
    materi: ['mat-x-bilangan', 'mat-xi-barisan-deret'],
    rumus: ['f-bil-1', 'f-alj-1', 'f-lim-1', 'f-int-1'],
    soal: ['soal-x-002', 'soal-xi-002', 'soal-xii-003']
  },
  soalSalahList: [
    {
      soalId: 'soal-x-004',
      timestamp: new Date(Date.now() - 86400000).toISOString(),
      jawabanSiswa: 'A',
      jawabanBenar: 'C',
      materi: 'Aljabar',
      kelas: 10
    },
    {
      soalId: 'soal-xi-004',
      timestamp: new Date(Date.now() - 172800000).toISOString(),
      jawabanSiswa: 'B',
      jawabanBenar: 'C',
      materi: 'Program Linear',
      kelas: 11
    }
  ],
  historyTryout: [
    {
      id: 'to-sample-01',
      tanggal: new Date(Date.now() - 259200000).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }),
      namaPaket: 'Simulasi TKA Matematika SMK - Paket 1',
      durasiDetik: 2450,
      totalSoal: 30,
      benar: 24,
      salah: 5,
      tidakDijawab: 1,
      skor: 800,
      persentase: 80,
      kategori: 'Sangat Siap (Istimewa)',
      jawabanUser: {},
      raguRagu: [],
      kategoriBreakdown: {
        'Bilangan': { total: 5, benar: 5 },
        'Aljabar': { total: 6, benar: 5 },
        'Geometri': { total: 4, benar: 3 },
        'Trigonometri': { total: 4, benar: 3 },
        'Kalkulus': { total: 6, benar: 5 },
        'Keuangan': { total: 5, benar: 3 }
      }
    }
  ],
  studyPlanChecklist: {
    1: true,
    2: true
  },
  customQuestions: []
};

export function loadUserProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      saveUserProgress(INITIAL_PROGRESS);
      return INITIAL_PROGRESS;
    }
    const parsed = JSON.parse(raw);
    return { ...INITIAL_PROGRESS, ...parsed };
  } catch (e) {
    console.error('Error loading progress:', e);
    return INITIAL_PROGRESS;
  }
}

export function saveUserProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    console.error('Error saving progress:', e);
  }
}

export function resetUserProgress(): UserProgress {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_PROGRESS));
    return INITIAL_PROGRESS;
  } catch (e) {
    console.error('Error resetting progress:', e);
    return INITIAL_PROGRESS;
  }
}

export function recordQuestionAnswer(
  soalId: string,
  kelas: 10 | 11 | 12,
  materi: string,
  jawabanSiswa: string,
  jawabanBenar: string
): UserProgress {
  const current = loadUserProgress();
  const isCorrect = jawabanSiswa === jawabanBenar;

  current.soalDikerjakan += 1;
  if (isCorrect) {
    current.jawabanBenar += 1;
    current.soalSalahList = current.soalSalahList.filter(s => s.soalId !== soalId);
  } else {
    current.jawabanSalah += 1;
    if (!current.soalSalahList.some(s => s.soalId === soalId)) {
      current.soalSalahList.unshift({
        soalId,
        timestamp: new Date().toISOString(),
        jawabanSiswa,
        jawabanBenar,
        materi,
        kelas
      });
    }
  }

  // Update streak
  const today = new Date().toISOString().split('T')[0];
  if (current.lastActiveDate !== today) {
    current.streakHari += 1;
    current.lastActiveDate = today;
  }

  saveUserProgress(current);
  return current;
}

export function toggleFavorite(type: 'materi' | 'rumus' | 'soal', id: string): UserProgress {
  const current = loadUserProgress();
  const list = current.favorit[type];
  const index = list.indexOf(id);

  if (index > -1) {
    list.splice(index, 1);
  } else {
    list.push(id);
  }

  saveUserProgress(current);
  return current;
}

export function toggleLessonComplete(lessonId: string): UserProgress {
  const current = loadUserProgress();
  const index = current.materiSelesai.indexOf(lessonId);

  if (index > -1) {
    current.materiSelesai.splice(index, 1);
  } else {
    current.materiSelesai.push(lessonId);
  }

  saveUserProgress(current);
  return current;
}

export const toggleLessonCompleted = toggleLessonComplete;

export function saveTryoutResult(result: TryoutResult): UserProgress {
  const current = loadUserProgress();
  current.historyTryout.unshift(result);
  current.soalDikerjakan += result.totalSoal;
  current.jawabanBenar += result.benar;
  current.jawabanSalah += result.salah;

  saveUserProgress(current);
  return current;
}

export function toggleWeeklyPlan(weekNum: number): UserProgress {
  const current = loadUserProgress();
  current.studyPlanChecklist[weekNum] = !current.studyPlanChecklist[weekNum];
  saveUserProgress(current);
  return current;
}

export const toggleStudyPlanWeek = toggleWeeklyPlan;

export function addCustomQuestion(question: Question): UserProgress {
  const current = loadUserProgress();
  current.customQuestions.unshift(question);
  saveUserProgress(current);
  return current;
}

export function deleteCustomQuestion(questionId: string): UserProgress {
  const current = loadUserProgress();
  current.customQuestions = current.customQuestions.filter(q => q.id !== questionId);
  saveUserProgress(current);
  return current;
}
