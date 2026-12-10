import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import type {
  AppRoute,
  BudgetEntry,
  ErrorRecord,
  ExamAttempt,
  FinancialGoal,
  ModuleLevel,
  PersistedUserData,
  SM2CardState,
  StudySessionLog,
  UserPreferences,
} from '../types';
import {
  clearUserData,
  createBackupPayload,
  createDefaultUserData,
  loadUserData,
  parseAndValidateBackup,
  saveUserData,
} from '../storage/db';
import { createInitialCardState, formatISODate, reviewCardSM2, type SM2Quality } from '../engines/sm2';
import { CURRICULUM_MODULES } from '../data/curriculum';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

interface TimerState {
  running: boolean;
  targetMinutes: 15 | 30 | 45;
  secondsRemaining: number;
  activeModuleId?: string;
}

interface AppContextValue {
  loaded: boolean;
  route: AppRoute;
  activeModuleId: string;
  navigate: (route: AppRoute, moduleId?: string) => void;
  userData: PersistedUserData;
  isOffline: boolean;
  canInstallPwa: boolean;
  triggerPwaInstall: () => Promise<boolean>;
  // Preferences & learning actions
  updatePreferences: (patch: Partial<UserPreferences>) => void;
  toggleModuleComplete: (moduleId: string) => void;
  toggleBookmark: (moduleId: string) => void;
  saveNote: (moduleId: string, text: string) => void;
  recordExamAttempt: (attempt: ExamAttempt, newErrors: ErrorRecord[]) => void;
  markErrorResolved: (errorId: string) => void;
  reviewFlashcard: (cardId: string, quality: SM2Quality) => void;
  addCustomFlashcard: (moduleId: string, front: string, back: string, tag: string) => void;
  saveDiagnosticResult: (score: number, breakdown: Record<ModuleLevel, number>, recommended: ModuleLevel) => void;
  // Wealth persistence
  updateWealthData: (patch: Partial<PersistedUserData['wealthData']>) => void;
  addBudgetEntry: (entry: Omit<BudgetEntry, 'id'>) => void;
  removeBudgetEntry: (id: string) => void;
  addFinancialGoal: (goal: Omit<FinancialGoal, 'id'>) => void;
  removeFinancialGoal: (id: string) => void;
  // Simulation persistence
  saveSimulationState: (key: keyof PersistedUserData['savedSimulations'], value: unknown) => void;
  // Backup & restore
  exportBackupJson: () => string;
  importBackupJson: (raw: string) => { ok: boolean; message: string };
  resetAllData: () => Promise<void>;
  // Study session timer
  timer: TimerState;
  startTimer: (minutes: 15 | 30 | 45, moduleId?: string) => void;
  pauseTimer: () => void;
  resumeTimer: () => void;
  resetTimer: (minutes?: 15 | 30 | 45) => void;
  completeSessionEarly: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [loaded, setLoaded] = useState(false);
  const [route, setRoute] = useState<AppRoute>('dashboard');
  const [activeModuleId, setActiveModuleId] = useState<string>('mod-01');
  const [userData, setUserData] = useState<PersistedUserData>(() => createDefaultUserData());
  const [isOffline, setIsOffline] = useState<boolean>(
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [timer, setTimer] = useState<TimerState>({
    running: false,
    targetMinutes: 30,
    secondsRemaining: 30 * 60,
  });

  const saveTimeoutRef = useRef<number | null>(null);

  // Hydrate from IndexedDB on mount and seed SM-2 flashcards for all 35 modules
  useEffect(() => {
    let mounted = true;
    loadUserData().then((data) => {
      if (!mounted) return;
      const mergedCards: Record<string, SM2CardState> = { ...data.flashcards };
      const today = formatISODate();
      for (const mod of CURRICULUM_MODULES) {
        for (const fc of mod.flashcards) {
          if (!mergedCards[fc.id]) {
            mergedCards[fc.id] = createInitialCardState(fc.id, mod.id, fc.front, fc.back, fc.tag, today);
          }
        }
      }
      const hydrated: PersistedUserData = { ...data, flashcards: mergedCards };
      setUserData(hydrated);
      setTimer((prev) => ({
        ...prev,
        targetMinutes: hydrated.preferences.sessionLengthMinutes,
        secondsRemaining: hydrated.preferences.sessionLengthMinutes * 60,
      }));
      setLoaded(true);
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Persist to IndexedDB with short debounce whenever userData changes after hydration
  useEffect(() => {
    if (!loaded) return;
    if (saveTimeoutRef.current) window.clearTimeout(saveTimeoutRef.current);
    saveTimeoutRef.current = window.setTimeout(() => {
      void saveUserData(userData);
    }, 250);
    return () => {
      if (saveTimeoutRef.current) window.clearTimeout(saveTimeoutRef.current);
    };
  }, [userData, loaded]);

  // Apply light/dark theme & reduced motion attributes to <html>
  useEffect(() => {
    const root = document.documentElement;
    const prefersDark =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;
    const effective =
      userData.preferences.theme === 'system'
        ? prefersDark
          ? 'dark'
          : 'light'
        : userData.preferences.theme;
    root.setAttribute('data-theme', effective);
    root.setAttribute('data-reduced-motion', userData.preferences.reducedMotion ? 'true' : 'false');
  }, [userData.preferences.theme, userData.preferences.reducedMotion]);

  // Network status & PWA install listener
  useEffect(() => {
    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
    };
  }, []);

  // Study Session Countdown Timer
  useEffect(() => {
    if (!timer.running) return;
    const id = window.setInterval(() => {
      setTimer((prev) => {
        if (!prev.running) return prev;
        if (prev.secondsRemaining <= 1) {
          const log: StudySessionLog = {
            id: `sess-${Date.now()}`,
            date: formatISODate(),
            durationMinutes: prev.targetMinutes,
            targetMinutes: prev.targetMinutes,
            moduleId: prev.activeModuleId,
            completedAt: new Date().toISOString(),
          };
          setUserData((ud) => ({
            ...ud,
            studySessions: [log, ...ud.studySessions],
          }));
          return {
            ...prev,
            running: false,
            secondsRemaining: prev.targetMinutes * 60,
          };
        }
        return { ...prev, secondsRemaining: prev.secondsRemaining - 1 };
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timer.running]);

  const navigate = (nextRoute: AppRoute, moduleId?: string) => {
    if (moduleId) setActiveModuleId(moduleId);
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: userData.preferences.reducedMotion ? 'auto' : 'smooth' });
  };

  const triggerPwaInstall = async (): Promise<boolean> => {
    if (!installPrompt) return false;
    await installPrompt.prompt();
    const res = await installPrompt.userChoice;
    if (res.outcome === 'accepted') {
      setInstallPrompt(null);
      return true;
    }
    return false;
  };

  const updatePreferences = (patch: Partial<UserPreferences>) => {
    setUserData((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, ...patch },
    }));
  };

  const toggleModuleComplete = (moduleId: string) => {
    setUserData((prev) => {
      const exists = prev.completedModules.includes(moduleId);
      return {
        ...prev,
        completedModules: exists
          ? prev.completedModules.filter((id) => id !== moduleId)
          : [...prev.completedModules, moduleId],
      };
    });
  };

  const toggleBookmark = (moduleId: string) => {
    setUserData((prev) => {
      const exists = prev.bookmarkedModules.includes(moduleId);
      return {
        ...prev,
        bookmarkedModules: exists
          ? prev.bookmarkedModules.filter((id) => id !== moduleId)
          : [...prev.bookmarkedModules, moduleId],
      };
    });
  };

  const saveNote = (moduleId: string, text: string) => {
    setUserData((prev) => ({
      ...prev,
      notesByModule: { ...prev.notesByModule, [moduleId]: text },
    }));
  };

  const recordExamAttempt = (attempt: ExamAttempt, newErrors: ErrorRecord[]) => {
    setUserData((prev) => {
      const nextCompleted =
        attempt.score >= 70 && !prev.completedModules.includes(attempt.moduleId)
          ? [...prev.completedModules, attempt.moduleId]
          : prev.completedModules;
      return {
        ...prev,
        completedModules: nextCompleted,
        examAttempts: [attempt, ...prev.examAttempts],
        errorLog: [...newErrors, ...prev.errorLog].slice(0, 200),
      };
    });
  };

  const markErrorResolved = (errorId: string) => {
    setUserData((prev) => ({
      ...prev,
      errorLog: prev.errorLog.map((e) => (e.id === errorId ? { ...e, resolved: true } : e)),
    }));
  };

  const reviewFlashcard = (cardId: string, quality: SM2Quality) => {
    setUserData((prev) => {
      const existing = prev.flashcards[cardId];
      if (!existing) return prev;
      return {
        ...prev,
        flashcards: {
          ...prev.flashcards,
          [cardId]: reviewCardSM2(existing, quality),
        },
      };
    });
  };

  const addCustomFlashcard = (moduleId: string, front: string, back: string, tag: string) => {
    const id = `custom-${Date.now()}`;
    const card = createInitialCardState(id, moduleId, front.trim(), back.trim(), tag.trim() || 'Personal', formatISODate(), true);
    setUserData((prev) => ({
      ...prev,
      flashcards: { ...prev.flashcards, [id]: card },
    }));
  };

  const saveDiagnosticResult = (
    score: number,
    breakdown: Record<ModuleLevel, number>,
    recommended: ModuleLevel
  ) => {
    updatePreferences({
      diagnosticCompleted: true,
      diagnosticScore: score,
      diagnosticBreakdown: breakdown,
      guidedLevel: recommended,
    });
  };

  const updateWealthData = (patch: Partial<PersistedUserData['wealthData']>) => {
    setUserData((prev) => ({
      ...prev,
      wealthData: { ...prev.wealthData, ...patch },
    }));
  };

  const addBudgetEntry = (entry: Omit<BudgetEntry, 'id'>) => {
    const id = `b-${Date.now()}`;
    setUserData((prev) => ({
      ...prev,
      wealthData: {
        ...prev.wealthData,
        budgetEntries: [...prev.wealthData.budgetEntries, { ...entry, id }],
      },
    }));
  };

  const removeBudgetEntry = (id: string) => {
    setUserData((prev) => ({
      ...prev,
      wealthData: {
        ...prev.wealthData,
        budgetEntries: prev.wealthData.budgetEntries.filter((b) => b.id !== id),
      },
    }));
  };

  const addFinancialGoal = (goal: Omit<FinancialGoal, 'id'>) => {
    const id = `g-${Date.now()}`;
    setUserData((prev) => ({
      ...prev,
      wealthData: {
        ...prev.wealthData,
        goals: [...prev.wealthData.goals, { ...goal, id }],
      },
    }));
  };

  const removeFinancialGoal = (id: string) => {
    setUserData((prev) => ({
      ...prev,
      wealthData: {
        ...prev.wealthData,
        goals: prev.wealthData.goals.filter((g) => g.id !== id),
      },
    }));
  };

  const saveSimulationState = (
    key: keyof PersistedUserData['savedSimulations'],
    value: unknown
  ) => {
    setUserData((prev) => ({
      ...prev,
      savedSimulations: { ...prev.savedSimulations, [key]: value },
    }));
  };

  const exportBackupJson = (): string => {
    const payload = createBackupPayload(userData);
    return JSON.stringify(payload, null, 2);
  };

  const importBackupJson = (raw: string): { ok: boolean; message: string } => {
    const res = parseAndValidateBackup(raw);
    if (!res.ok) return { ok: false, message: res.error };
    setUserData(res.backup.data);
    void saveUserData(res.backup.data);
    return {
      ok: true,
      message: res.checksumVerified
        ? 'Copia de seguridad restaurada correctamente (integridad verificada).'
        : 'Copia de seguridad restaurada (advertencia: el archivo fue editado manualmente).',
    };
  };

  const resetAllData = async () => {
    const fresh = await clearUserData();
    const seededCards: Record<string, SM2CardState> = {};
    const today = formatISODate();
    for (const mod of CURRICULUM_MODULES) {
      for (const fc of mod.flashcards) {
        seededCards[fc.id] = createInitialCardState(fc.id, mod.id, fc.front, fc.back, fc.tag, today);
      }
    }
    const completeFresh = { ...fresh, flashcards: seededCards };
    await saveUserData(completeFresh);
    setUserData(completeFresh);
  };

  const startTimer = (minutes: 15 | 30 | 45, moduleId?: string) => {
    updatePreferences({ sessionLengthMinutes: minutes });
    setTimer({
      running: true,
      targetMinutes: minutes,
      secondsRemaining: minutes * 60,
      activeModuleId: moduleId,
    });
  };

  const pauseTimer = () => setTimer((t) => ({ ...t, running: false }));
  const resumeTimer = () => setTimer((t) => ({ ...t, running: true }));
  const resetTimer = (minutes?: 15 | 30 | 45) =>
    setTimer((t) => {
      const target = minutes ?? t.targetMinutes;
      return { ...t, running: false, targetMinutes: target, secondsRemaining: target * 60 };
    });

  const completeSessionEarly = () => {
    const elapsedMin = Math.max(
      1,
      Math.round((timer.targetMinutes * 60 - timer.secondsRemaining) / 60)
    );
    const log: StudySessionLog = {
      id: `sess-${Date.now()}`,
      date: formatISODate(),
      durationMinutes: elapsedMin,
      targetMinutes: timer.targetMinutes,
      moduleId: timer.activeModuleId,
      completedAt: new Date().toISOString(),
    };
    setUserData((ud) => ({ ...ud, studySessions: [log, ...ud.studySessions] }));
    resetTimer();
  };

  return (
    <AppContext.Provider
      value={{
        loaded,
        route,
        activeModuleId,
        navigate,
        userData,
        isOffline,
        canInstallPwa: installPrompt !== null,
        triggerPwaInstall,
        updatePreferences,
        toggleModuleComplete,
        toggleBookmark,
        saveNote,
        recordExamAttempt,
        markErrorResolved,
        reviewFlashcard,
        addCustomFlashcard,
        saveDiagnosticResult,
        updateWealthData,
        addBudgetEntry,
        removeBudgetEntry,
        addFinancialGoal,
        removeFinancialGoal,
        saveSimulationState,
        exportBackupJson,
        importBackupJson,
        resetAllData,
        timer,
        startTimer,
        pauseTimer,
        resumeTimer,
        resetTimer,
        completeSessionEarly,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp debe utilizarse dentro de AppProvider');
  return ctx;
}
