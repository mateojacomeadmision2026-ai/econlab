import { describe, expect, it } from 'vitest';
import { CURRICULUM_MODULES } from '../data/curriculum';
import {
  DIAGNOSTIC_QUESTIONS,
  evaluateDiagnosticAnswers,
} from '../data/diagnosticQuestions';
import {
  createInitialCardState,
  isCardDue,
  reviewCardSM2,
} from '../engines/sm2';
import {
  buildAdaptiveLearningPath,
  diagnoseWeakTopics,
  generateSimilarExercise,
  searchOfflineKnowledgeBase,
} from '../engines/tutorEngine';
import {
  createBackupPayload,
  createDefaultUserData,
  loadUserData,
  parseAndValidateBackup,
  saveUserData,
} from '../storage/db';

describe('Integridad del currículo (35 módulos obligatorios)', () => {
  it('incluye exactamente los 35 módulos secuenciales completos y verificables', () => {
    expect(CURRICULUM_MODULES).toHaveLength(35);

    const seenIds = new Set<string>();
    CURRICULUM_MODULES.forEach((mod, idx) => {
      expect(mod.number).toBe(idx + 1);
      expect(seenIds.has(mod.id)).toBe(false);
      seenIds.add(mod.id);

      expect(mod.title.length).toBeGreaterThan(3);
      expect(mod.objectives.length).toBeGreaterThanOrEqual(3);
      expect(mod.sections.length).toBeGreaterThanOrEqual(3);
      expect(mod.definitions.length).toBeGreaterThanOrEqual(3);
      expect(mod.formulas.length).toBeGreaterThanOrEqual(1);
      expect(mod.numericalExample.steps.length).toBeGreaterThanOrEqual(2);
      expect(mod.chartConfig.points.length).toBeGreaterThanOrEqual(4);
      expect(mod.analogy.length).toBeGreaterThan(20);
      expect(mod.caseStudy.narrative.length).toBeGreaterThan(40);
      expect(mod.commonMistakes.length).toBeGreaterThanOrEqual(3);
      expect(mod.summary.length).toBeGreaterThanOrEqual(3);
      expect(Number.isFinite(mod.practicalExercise.expectedValue)).toBe(true);
      expect(mod.quiz.length).toBeGreaterThanOrEqual(3);
      for (const q of mod.quiz) {
        expect(q.options).toHaveLength(4);
        expect([0, 1, 2, 3]).toContain(q.correctIndex);
        expect(q.explanation.length).toBeGreaterThan(15);
      }
      expect(mod.flashcards.length).toBeGreaterThanOrEqual(3);
      expect(mod.references.length).toBeGreaterThanOrEqual(2);
      expect(mod.academicNote.length).toBeGreaterThan(20);
    });
  });
});

describe('Sistema SM-2, Diagnóstico y Tutor Offline', () => {
  it('programa intervalos SM-2 correctamente y reinicia en fallos', () => {
    let card = createInitialCardState('c1', 'mod-01', '¿Qué es inflación?', 'Aumento sostenido...', 'Macro', '2026-11-26');
    expect(isCardDue(card, '2026-11-26')).toBe(true);

    card = reviewCardSM2(card, 4, '2026-11-26');
    expect(card.intervalDays).toBe(1);
    expect(card.repetitions).toBe(1);
    expect(card.nextReviewDate).toBe('2026-11-27');

    card = reviewCardSM2(card, 4, '2026-11-27');
    expect(card.intervalDays).toBe(6);
    expect(card.repetitions).toBe(2);

    card = reviewCardSM2(card, 5, '2026-12-03');
    expect(card.intervalDays).toBeGreaterThan(6);

    // Lapse resets repetitions and sets interval to 1 day
    card = reviewCardSM2(card, 1, '2026-12-20');
    expect(card.repetitions).toBe(0);
    expect(card.intervalDays).toBe(1);
    expect(card.easeFactor).toBeGreaterThanOrEqual(1.3);
  });

  it('evalúa la prueba diagnóstica y calibra el nivel recomendado', () => {
    const allRight: Record<string, number> = {};
    for (const q of DIAGNOSTIC_QUESTIONS) allRight[q.id] = q.correctIndex;
    const resAdv = evaluateDiagnosticAnswers(allRight);
    expect(resAdv.scorePct).toBe(100);
    expect(resAdv.recommendedLevel).toBe('Avanzado');

    const resBeg = evaluateDiagnosticAnswers({});
    expect(resBeg.scorePct).toBe(0);
    expect(resBeg.recommendedLevel).toBe('Principiante');
  });

  it('busca sin sensibilidad a tildes, diagnostica temas débiles y genera ejercicios válidos', () => {
    const hits = searchOfflineKnowledgeBase('dolarizacion', CURRICULUM_MODULES);
    expect(hits.length).toBeGreaterThan(0);
    expect(hits.some((h) => h.moduleId === 'mod-32')).toBe(true);

    const weak = diagnoseWeakTopics(
      CURRICULUM_MODULES,
      ['mod-01'],
      [{ moduleId: 'mod-06', score: 50, correct: 2, total: 4, mode: 'exam', completedAt: new Date().toISOString() }],
      [
        {
          id: 'e1',
          moduleId: 'mod-06',
          questionId: 'q-06-1',
          questionText: 'Test',
          selectedOption: 'A',
          correctOption: 'B',
          explanation: 'Exp',
          conceptTag: 'Interés',
          timestamp: new Date().toISOString(),
          resolved: false,
        },
      ]
    );
    expect(weak[0].moduleId).toBe('mod-06');
    expect(weak[0].priority).toBe('Alta');

    const path = buildAdaptiveLearningPath(CURRICULUM_MODULES, ['mod-01'], 'Principiante', weak);
    expect(path[0].id).toBe('mod-06');

    for (let i = 0; i < 6; i++) {
      const drill = generateSimilarExercise(42 + i, i);
      expect(Number.isFinite(drill.expectedValue)).toBe(true);
      expect(drill.prompt.length).toBeGreaterThan(20);
    }
  });
});

describe('Persistencia y Copias de Seguridad JSON', () => {
  it('exporta, valida checksum, detecta archivos inválidos y persiste datos', async () => {
    const data = createDefaultUserData();
    data.completedModules = ['mod-01', 'mod-02'];
    data.notesByModule['mod-01'] = 'Nota de prueba verificada';

    await saveUserData(data);
    const loaded = await loadUserData();
    expect(loaded.completedModules).toEqual(['mod-01', 'mod-02']);
    expect(loaded.notesByModule['mod-01']).toBe('Nota de prueba verificada');

    const payload = createBackupPayload(data);
    const raw = JSON.stringify(payload);
    const parsed = parseAndValidateBackup(raw);
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.checksumVerified).toBe(true);
      expect(parsed.backup.data.completedModules).toEqual(['mod-01', 'mod-02']);
    }

    const tampered = raw.replace('Nota de prueba verificada', 'Nota alterada');
    const parsedTampered = parseAndValidateBackup(tampered);
    expect(parsedTampered.ok).toBe(true);
    if (parsedTampered.ok) {
      expect(parsedTampered.checksumVerified).toBe(false);
    }

    const broken = parseAndValidateBackup('{json roto');
    expect(broken.ok).toBe(false);

    const wrongApp = parseAndValidateBackup(JSON.stringify({ app: 'OtraApp', schemaVersion: 1 }));
    expect(wrongApp.ok).toBe(false);
  });
});
