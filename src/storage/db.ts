import type { EconLabBackupV1, PersistedUserData } from '../types';

const DB_NAME = 'econlab_db_v1';
const DB_VERSION = 1;
const STORE_NAME = 'app_state';
const STATE_KEY = 'user_data';
const FALLBACK_LS_KEY = 'econlab_user_data_v1';

export function createDefaultUserData(): PersistedUserData {
  return {
    version: 1,
    updatedAt: new Date().toISOString(),
    preferences: {
      theme: 'system',
      reducedMotion: false,
      dailyGoalMinutes: 30,
      sessionLengthMinutes: 30,
      guidedLevel: 'Principiante',
      diagnosticCompleted: false,
      diagnosticScore: null,
      diagnosticBreakdown: null,
      studyMode: 'study',
    },
    completedModules: [],
    bookmarkedModules: [],
    notesByModule: {},
    examAttempts: [],
    errorLog: [],
    flashcards: {},
    studySessions: [],
    wealthData: {
      monthlyIncome: 1800,
      budgetEntries: [
        { id: 'b1', name: 'Vivienda y servicios básicos', category: 'necesidades', amount: 550 },
        { id: 'b2', name: 'Alimentación y supermercado', category: 'necesidades', amount: 280 },
        { id: 'b3', name: 'Transporte y salud', category: 'necesidades', amount: 140 },
        { id: 'b4', name: 'Ocio y suscripciones', category: 'deseos', amount: 220 },
        { id: 'b5', name: 'Restaurantes y compras', category: 'deseos', amount: 180 },
        { id: 'b6', name: 'Fondo de emergencia e inversión', category: 'ahorro', amount: 430 },
      ],
      emergencyFundBalance: 2400,
      targetEmergencyMonths: 6,
      goals: [
        {
          id: 'g1',
          name: 'Fondo de emergencia completo (6 meses)',
          targetAmount: 5820,
          currentAmount: 2400,
          monthsRemaining: 12,
          annualReturnPct: 4.5,
        },
        {
          id: 'g2',
          name: 'Capital inicial para portafolio diversificado',
          targetAmount: 15000,
          currentAmount: 1500,
          monthsRemaining: 36,
          annualReturnPct: 7.0,
        },
      ],
    },
    savedSimulations: {},
  };
}

function hasIndexedDB(): boolean {
  return typeof indexedDB !== 'undefined' && indexedDB !== null;
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('No se pudo abrir IndexedDB'));
  });
}

let memoryFallback: PersistedUserData | null = null;

export async function loadUserData(): Promise<PersistedUserData> {
  const defaults = createDefaultUserData();
  if (hasIndexedDB()) {
    try {
      const db = await openDatabase();
      const result = await new Promise<PersistedUserData | undefined>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.get(STATE_KEY);
        req.onsuccess = () => resolve(req.result as PersistedUserData | undefined);
        req.onerror = () => reject(req.error);
      });
      db.close();
      if (result && result.version === 1) {
        return mergeWithDefaults(defaults, result);
      }
    } catch {
      // Fallback gracefully to localStorage or memory
    }
  }

  if (typeof localStorage !== 'undefined') {
    try {
      const raw = localStorage.getItem(FALLBACK_LS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as PersistedUserData;
        if (parsed && parsed.version === 1) {
          return mergeWithDefaults(defaults, parsed);
        }
      }
    } catch {
      // ignore corrupted storage
    }
  }

  if (memoryFallback) {
    return mergeWithDefaults(defaults, memoryFallback);
  }

  return defaults;
}

export async function saveUserData(data: PersistedUserData): Promise<void> {
  const toSave: PersistedUserData = {
    ...data,
    version: 1,
    updatedAt: new Date().toISOString(),
  };
  memoryFallback = toSave;

  if (hasIndexedDB()) {
    try {
      const db = await openDatabase();
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        const req = store.put(toSave, STATE_KEY);
        req.onsuccess = () => resolve();
        req.onerror = () => reject(req.error);
      });
      db.close();
    } catch {
      // fallback below
    }
  }

  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(FALLBACK_LS_KEY, JSON.stringify(toSave));
    } catch {
      // Quota or private mode
    }
  }
}

export async function clearUserData(): Promise<PersistedUserData> {
  const fresh = createDefaultUserData();
  await saveUserData(fresh);
  return fresh;
}

function mergeWithDefaults(
  defaults: PersistedUserData,
  incoming: Partial<PersistedUserData>
): PersistedUserData {
  return {
    ...defaults,
    ...incoming,
    preferences: {
      ...defaults.preferences,
      ...(incoming.preferences ?? {}),
    },
    wealthData: {
      ...defaults.wealthData,
      ...(incoming.wealthData ?? {}),
    },
    savedSimulations: {
      ...defaults.savedSimulations,
      ...(incoming.savedSimulations ?? {}),
    },
    completedModules: Array.isArray(incoming.completedModules) ? incoming.completedModules : [],
    bookmarkedModules: Array.isArray(incoming.bookmarkedModules) ? incoming.bookmarkedModules : [],
    notesByModule: incoming.notesByModule ?? {},
    examAttempts: Array.isArray(incoming.examAttempts) ? incoming.examAttempts : [],
    errorLog: Array.isArray(incoming.errorLog) ? incoming.errorLog : [],
    flashcards: incoming.flashcards ?? {},
    studySessions: Array.isArray(incoming.studySessions) ? incoming.studySessions : [],
  };
}

/** Deterministic FNV-1a hex checksum for JSON backup integrity verification */
export function computeBackupChecksum(data: PersistedUserData): string {
  const str = JSON.stringify(data);
  let hash = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

export function createBackupPayload(data: PersistedUserData): EconLabBackupV1 {
  return {
    app: 'EconLab',
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    checksum: computeBackupChecksum(data),
    data,
  };
}

export function parseAndValidateBackup(rawJson: string): {
  ok: true;
  backup: EconLabBackupV1;
  checksumVerified: boolean;
} | {
  ok: false;
  error: string;
} {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return { ok: false, error: 'El archivo no contiene JSON válido.' };
  }

  if (!parsed || typeof parsed !== 'object') {
    return { ok: false, error: 'Estructura de respaldo inválida.' };
  }

  const obj = parsed as Partial<EconLabBackupV1>;
  if (obj.app !== 'EconLab' || obj.schemaVersion !== 1 || !obj.data) {
    return {
      ok: false,
      error: 'El archivo no corresponde a una copia de seguridad compatible de EconLab (v1).',
    };
  }

  const data = obj.data as Partial<PersistedUserData>;
  if (data.version !== 1 || !data.preferences) {
    return { ok: false, error: 'Los datos internos del respaldo están incompletos o dañados.' };
  }

  const defaults = createDefaultUserData();
  const normalizedData = mergeWithDefaults(defaults, data);
  const expectedChecksum = computeBackupChecksum(data as PersistedUserData);
  const checksumVerified = typeof obj.checksum === 'string' && obj.checksum === expectedChecksum;

  return {
    ok: true,
    backup: {
      app: 'EconLab',
      schemaVersion: 1,
      exportedAt: obj.exportedAt ?? new Date().toISOString(),
      checksum: obj.checksum ?? expectedChecksum,
      data: normalizedData,
    },
    checksumVerified,
  };
}
