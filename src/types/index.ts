export type ModuleLevel = 'Principiante' | 'Intermedio' | 'Avanzado';

export type ModuleTrack =
  | 'Fundamentos y Economía'
  | 'Finanzas Personales y Contabilidad'
  | 'Banca, Mercados e Inversión'
  | 'Valoración y Finanzas Corporativas'
  | 'Marketing, Ventas y Empresa'
  | 'Economía Global, Riesgos y Ética';

export type LabId =
  | 'stock-market'
  | 'business'
  | 'marketing'
  | 'economics'
  | 'wealth'
  | 'wall-street';

export type AppRoute =
  | 'dashboard'
  | 'academy'
  | 'module'
  | 'labs'
  | 'lab-stock-market'
  | 'lab-business'
  | 'lab-marketing'
  | 'lab-economics'
  | 'lab-wealth'
  | 'lab-wall-street'
  | 'tutor'
  | 'study'
  | 'settings';

export interface LessonSection {
  heading: string;
  paragraphs: string[];
  keyTakeaway: string;
}

export interface GlossaryItem {
  term: string;
  definition: string;
  category: string;
}

export interface FormulaItem {
  name: string;
  expression: string;
  variables: string[];
  interpretation: string;
  limitations: string;
}

export interface NumericalExample {
  title: string;
  scenario: string;
  steps: string[];
  result: string;
  insight: string;
}

export interface ModuleChartSeriesPoint {
  label: string;
  value: number;
  secondaryValue?: number;
}

export interface ModuleChartConfig {
  title: string;
  subtitle: string;
  kind: 'line' | 'bar' | 'comparison';
  primaryLabel: string;
  secondaryLabel?: string;
  unit: string;
  dataNote: string;
  points: ModuleChartSeriesPoint[];
}

export interface CaseStudy {
  title: string;
  classification: 'Caso histórico documentado' | 'Caso ilustrativo ficticio';
  periodOrContext: string;
  narrative: string;
  lessons: string[];
}

export interface PracticalExercise {
  prompt: string;
  inputLabel: string;
  unit: string;
  expectedValue: number;
  tolerance: number;
  hint: string;
  solutionSteps: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  conceptTag: string;
}

export interface FlashcardSeed {
  id: string;
  front: string;
  back: string;
  tag: string;
}

export interface AcademicReference {
  author: string;
  year: string;
  title: string;
  publisherOrSource: string;
  note?: string;
}

export interface CurriculumModule {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  level: ModuleLevel;
  track: ModuleTrack;
  estimatedMinutes: number;
  prerequisites: string[];
  relatedLab?: LabId;
  objectives: string[];
  sections: LessonSection[];
  definitions: GlossaryItem[];
  formulas: FormulaItem[];
  numericalExample: NumericalExample;
  chartConfig: ModuleChartConfig;
  analogy: string;
  caseStudy: CaseStudy;
  commonMistakes: string[];
  summary: string[];
  practicalExercise: PracticalExercise;
  quiz: QuizQuestion[];
  flashcards: FlashcardSeed[];
  references: AcademicReference[];
  academicNote: string;
}

export interface ErrorRecord {
  id: string;
  moduleId: string;
  questionId: string;
  questionText: string;
  selectedOption: string;
  correctOption: string;
  explanation: string;
  conceptTag: string;
  timestamp: string;
  resolved: boolean;
}

export interface ExamAttempt {
  moduleId: string;
  score: number; // 0-100
  correct: number;
  total: number;
  mode: 'study' | 'exam';
  completedAt: string;
}

export interface SM2CardState {
  cardId: string;
  moduleId: string;
  front: string;
  back: string;
  tag: string;
  repetitions: number;
  intervalDays: number;
  easeFactor: number;
  nextReviewDate: string; // YYYY-MM-DD
  lastReviewedAt?: string;
  isCustom?: boolean;
}

export interface StudySessionLog {
  id: string;
  date: string; // YYYY-MM-DD
  durationMinutes: number;
  targetMinutes: 15 | 30 | 45;
  moduleId?: string;
  completedAt: string;
}

export interface BudgetEntry {
  id: string;
  name: string;
  category: 'necesidades' | 'deseos' | 'ahorro';
  amount: number;
}

export interface FinancialGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  monthsRemaining: number;
  annualReturnPct: number;
}

export interface UserPreferences {
  theme: 'system' | 'light' | 'dark';
  reducedMotion: boolean;
  dailyGoalMinutes: number;
  sessionLengthMinutes: 15 | 30 | 45;
  guidedLevel: ModuleLevel;
  diagnosticCompleted: boolean;
  diagnosticScore: number | null;
  diagnosticBreakdown: Record<ModuleLevel, number> | null;
  studyMode: 'study' | 'exam';
}

export interface PersistedUserData {
  version: 1;
  updatedAt: string;
  preferences: UserPreferences;
  completedModules: string[];
  bookmarkedModules: string[];
  notesByModule: Record<string, string>;
  examAttempts: ExamAttempt[];
  errorLog: ErrorRecord[];
  flashcards: Record<string, SM2CardState>;
  studySessions: StudySessionLog[];
  wealthData: {
    monthlyIncome: number;
    budgetEntries: BudgetEntry[];
    emergencyFundBalance: number;
    targetEmergencyMonths: number;
    goals: FinancialGoal[];
  };
  savedSimulations: {
    stockMarket?: unknown;
    business?: unknown;
    marketing?: unknown;
    wallStreet?: unknown;
  };
}

export interface EconLabBackupV1 {
  app: 'EconLab';
  schemaVersion: 1;
  exportedAt: string;
  checksum: string;
  data: PersistedUserData;
}
