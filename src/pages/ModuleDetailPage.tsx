import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Calculator,
  CheckCircle2,
  FlaskConical,
  HelpCircle,
  Info,
  Lightbulb,
  Save,
  ShieldAlert,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CURRICULUM_MODULES, getModuleById } from '../data/curriculum';
import { BarChart, MultiLineChart } from '../components/charts/InteractiveCharts';
import type { AppRoute, ErrorRecord, LabId } from '../types';

const LAB_ROUTE_MAP: Record<LabId, { route: AppRoute; label: string }> = {
  'stock-market': { route: 'lab-stock-market', label: 'Practicar en Stock Market Lab' },
  business: { route: 'lab-business', label: 'Practicar en Business Lab' },
  marketing: { route: 'lab-marketing', label: 'Practicar en Marketing Lab' },
  economics: { route: 'lab-economics', label: 'Practicar en Economics Lab' },
  wealth: { route: 'lab-wealth', label: 'Practicar en Wealth Lab' },
  'wall-street': { route: 'lab-wall-street', label: 'Practicar en Wall Street Lab' },
};

export const ModuleDetailPage: React.FC = () => {
  const {
    activeModuleId,
    navigate,
    userData,
    toggleModuleComplete,
    toggleBookmark,
    saveNote,
    recordExamAttempt,
    updatePreferences,
  } = useApp();

  const mod = getModuleById(activeModuleId) ?? CURRICULUM_MODULES[0];
  const isCompleted = userData.completedModules.includes(mod.id);
  const isBookmarked = userData.bookmarkedModules.includes(mod.id);

  const [tab, setTab] = useState<'lesson' | 'practice' | 'quiz' | 'notes'>('lesson');
  const [exerciseInput, setExerciseInput] = useState('');
  const [exerciseStatus, setExerciseStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [showSolution, setShowSolution] = useState(false);

  // Quiz state
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [lastScore, setLastScore] = useState<number | null>(null);

  // Notes state
  const [noteText, setNoteText] = useState(userData.notesByModule[mod.id] ?? '');
  const [noteSavedToast, setNoteSavedToast] = useState(false);

  useEffect(() => {
    setTab('lesson');
    setExerciseInput('');
    setExerciseStatus('idle');
    setShowSolution(false);
    setAnswers({});
    setQuizSubmitted(false);
    setLastScore(null);
    setNoteText(userData.notesByModule[mod.id] ?? '');
  }, [mod.id]);

  const prevMod = CURRICULUM_MODULES.find((m) => m.number === mod.number - 1);
  const nextMod = CURRICULUM_MODULES.find((m) => m.number === mod.number + 1);

  const checkExercise = () => {
    const parsed = Number(exerciseInput.replace(',', '.'));
    if (Number.isNaN(parsed)) {
      setExerciseStatus('wrong');
      return;
    }
    const ok = Math.abs(parsed - mod.practicalExercise.expectedValue) <= mod.practicalExercise.tolerance;
    setExerciseStatus(ok ? 'correct' : 'wrong');
    if (ok) setShowSolution(true);
  };

  const submitQuiz = () => {
    let correct = 0;
    const newErrors: ErrorRecord[] = [];
    for (const q of mod.quiz) {
      const selected = answers[q.id];
      if (selected === q.correctIndex) {
        correct += 1;
      } else {
        newErrors.push({
          id: `err-${Date.now()}-${q.id}`,
          moduleId: mod.id,
          questionId: q.id,
          questionText: q.question,
          selectedOption:
            selected !== undefined ? q.options[selected] : 'Sin respuesta seleccionada',
          correctOption: q.options[q.correctIndex],
          explanation: q.explanation,
          conceptTag: q.conceptTag,
          timestamp: new Date().toISOString(),
          resolved: false,
        });
      }
    }
    const score = Math.round((correct / mod.quiz.length) * 100);
    setLastScore(score);
    setQuizSubmitted(true);
    recordExamAttempt(
      {
        moduleId: mod.id,
        score,
        correct,
        total: mod.quiz.length,
        mode: userData.preferences.studyMode,
        completedAt: new Date().toISOString(),
      },
      newErrors
    );
  };

  const handleSaveNote = () => {
    saveNote(mod.id, noteText);
    setNoteSavedToast(true);
    window.setTimeout(() => setNoteSavedToast(false), 2000);
  };

  return (
    <div className="stack-lg">
      {/* Header Bar */}
      <div className="card stack-md">
        <div className="row-between">
          <button className="btn btn-sm btn-ghost" onClick={() => navigate('academy')}>
            <ArrowLeft size={15} /> Volver a Academia
          </button>
          <div className="row">
            <button className="btn btn-sm" onClick={() => toggleBookmark(mod.id)}>
              <Bookmark
                size={14}
                fill={isBookmarked ? 'var(--accent)' : 'none'}
                color={isBookmarked ? 'var(--accent)' : 'currentColor'}
              />
              {isBookmarked ? 'Guardado' : 'Marcar'}
            </button>
            <button
              className={`btn btn-sm ${isCompleted ? 'btn-success' : ''}`}
              onClick={() => toggleModuleComplete(mod.id)}
            >
              <CheckCircle2 size={14} />
              {isCompleted ? 'Completado' : 'Marcar completado'}
            </button>
          </div>
        </div>

        <div>
          <div className="row" style={{ marginBottom: 8 }}>
            <span className="badge badge-blue">Módulo {mod.number} de 35</span>
            <span className="badge">{mod.level}</span>
            <span className="badge">{mod.track}</span>
            <span className="badge">{mod.estimatedMinutes} min estimados</span>
          </div>
          <h2 className="h1">{mod.title}</h2>
        </div>

        {/* Sub-navigation */}
        <div className="row-between">
          <div className="segmented" role="tablist">
            <button
              role="tab"
              aria-selected={tab === 'lesson'}
              className={`segmented-btn ${tab === 'lesson' ? 'active' : ''}`}
              onClick={() => setTab('lesson')}
            >
              <BookOpen size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} />
              Lección y Casos
            </button>
            <button
              role="tab"
              aria-selected={tab === 'practice'}
              className={`segmented-btn ${tab === 'practice' ? 'active' : ''}`}
              onClick={() => setTab('practice')}
            >
              <Calculator size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} />
              Ejercicio y Fórmulas
            </button>
            <button
              role="tab"
              aria-selected={tab === 'quiz'}
              className={`segmented-btn ${tab === 'quiz' ? 'active' : ''}`}
              onClick={() => setTab('quiz')}
            >
              <HelpCircle size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} />
              Evaluación ({mod.quiz.length})
            </button>
            <button
              role="tab"
              aria-selected={tab === 'notes'}
              className={`segmented-btn ${tab === 'notes' ? 'active' : ''}`}
              onClick={() => setTab('notes')}
            >
              Notas y Referencias
            </button>
          </div>

          {mod.relatedLab && (
            <button
              className="btn btn-sm btn-primary"
              onClick={() => navigate(LAB_ROUTE_MAP[mod.relatedLab!].route)}
            >
              <FlaskConical size={14} />
              {LAB_ROUTE_MAP[mod.relatedLab].label}
            </button>
          )}
        </div>
      </div>

      {/* TAB 1: LESSON */}
      {tab === 'lesson' && (
        <div className="stack-lg">
          {/* Objectives */}
          <section className="card stack-sm">
            <h3 className="h2">Objetivos de aprendizaje</h3>
            <ul style={{ margin: 0, paddingLeft: 20 }} className="stack-sm">
              {mod.objectives.map((obj, idx) => (
                <li key={idx}>{obj}</li>
              ))}
            </ul>
          </section>

          {/* Progressive Sections */}
          {mod.sections.map((sec, idx) => (
            <section key={idx} className="card stack-md">
              <h3 className="h2">{sec.heading}</h3>
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx} style={{ margin: 0, lineHeight: 1.68 }}>
                  {p}
                </p>
              ))}
              <div className="notice notice-info">
                <Lightbulb size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <strong>Idea clave:</strong> {sec.keyTakeaway}
                </div>
              </div>
            </section>
          ))}

          {/* Intuitive Analogy */}
          <section className="card stack-sm">
            <h3 className="h2">Analogía intuitiva</h3>
            <p style={{ margin: 0, lineHeight: 1.65 }}>{mod.analogy}</p>
          </section>

          {/* Interactive Module Chart */}
          <section className="card stack-md">
            <div>
              <h3 className="h2" style={{ marginBottom: 2 }}>
                {mod.chartConfig.title}
              </h3>
              <p className="small muted" style={{ margin: 0 }}>
                {mod.chartConfig.subtitle}
              </p>
            </div>
            {mod.chartConfig.kind === 'bar' ? (
              <BarChart
                items={mod.chartConfig.points.map((pt) => ({
                  label: pt.label,
                  value: pt.value,
                  secondaryValue: pt.secondaryValue,
                }))}
                unit={mod.chartConfig.unit}
                ariaLabel={mod.chartConfig.title}
              />
            ) : (
              <MultiLineChart
                points={mod.chartConfig.points}
                primaryLabel={mod.chartConfig.primaryLabel}
                secondaryLabel={mod.chartConfig.secondaryLabel}
                unit={mod.chartConfig.unit}
                ariaLabel={mod.chartConfig.title}
              />
            )}
            <div className="notice">
              <Info size={16} style={{ flexShrink: 0, marginTop: 2 }} />
              <span className="xs muted">{mod.chartConfig.dataNote}</span>
            </div>
          </section>

          {/* Worked Numerical Example */}
          <section className="card stack-md">
            <h3 className="h2">Ejemplo numérico desarrollado: {mod.numericalExample.title}</h3>
            <p className="muted" style={{ margin: 0 }}>
              {mod.numericalExample.scenario}
            </p>
            <ol style={{ margin: 0, paddingLeft: 20 }} className="stack-sm">
              {mod.numericalExample.steps.map((st, idx) => (
                <li key={idx} className="num">
                  {st}
                </li>
              ))}
            </ol>
            <div className="notice notice-success">
              <CheckCircle2 size={17} style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong>Resultado:</strong> {mod.numericalExample.result}
                <div className="small" style={{ marginTop: 4 }}>
                  {mod.numericalExample.insight}
                </div>
              </div>
            </div>
          </section>

          {/* Case Study */}
          <section className="card stack-md">
            <div className="row-between">
              <h3 className="h2" style={{ margin: 0 }}>
                Caso práctico: {mod.caseStudy.title}
              </h3>
              <span
                className={`badge ${
                  mod.caseStudy.classification === 'Caso histórico documentado'
                    ? 'badge-blue'
                    : 'badge-amber'
                }`}
              >
                {mod.caseStudy.classification} · {mod.caseStudy.periodOrContext}
              </span>
            </div>
            <p style={{ margin: 0, lineHeight: 1.66 }}>{mod.caseStudy.narrative}</p>
            <div className="card-subtle stack-sm">
              <strong className="small">Lecciones clave del caso</strong>
              <ul style={{ margin: 0, paddingLeft: 18 }} className="stack-sm small">
                {mod.caseStudy.lessons.map((l, idx) => (
                  <li key={idx}>{l}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* Common Mistakes + Summary + Glossary */}
          <div className="grid-2">
            <section className="card stack-sm">
              <h3 className="h2">Errores frecuentes</h3>
              <ul style={{ margin: 0, paddingLeft: 18 }} className="stack-sm small">
                {mod.commonMistakes.map((m, idx) => (
                  <li key={idx}>{m}</li>
                ))}
              </ul>
            </section>
            <section className="card stack-sm">
              <h3 className="h2">Resumen del módulo</h3>
              <ul style={{ margin: 0, paddingLeft: 18 }} className="stack-sm small">
                {mod.summary.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ul>
            </section>
          </div>

          <section className="card stack-md">
            <h3 className="h2">Glosario contextual</h3>
            <div className="grid-2">
              {mod.definitions.map((d, idx) => (
                <div key={idx} className="card-subtle stack-sm" style={{ gap: 4 }}>
                  <div className="row-between">
                    <strong>{d.term}</strong>
                    <span className="badge">{d.category}</span>
                  </div>
                  <p className="small muted" style={{ margin: 0 }}>
                    {d.definition}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: FORMULAS & PRACTICAL EXERCISE */}
      {tab === 'practice' && (
        <div className="stack-lg">
          <section className="card stack-md">
            <h3 className="h2">Fórmulas clave y limitaciones</h3>
            {mod.formulas.map((f, idx) => (
              <div key={idx} className="card-subtle stack-sm">
                <div className="row-between">
                  <strong>{f.name}</strong>
                  <code
                    className="mono"
                    style={{
                      padding: '4px 10px',
                      borderRadius: 8,
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border-subtle)',
                      fontWeight: 600,
                    }}
                  >
                    {f.expression}
                  </code>
                </div>
                <div className="xs muted">
                  <strong>Variables:</strong> {f.variables.join(' · ')}
                </div>
                <p className="small" style={{ margin: 0 }}>
                  <strong>Interpretación:</strong> {f.interpretation}
                </p>
                <p className="xs muted" style={{ margin: 0 }}>
                  <strong>Supuestos y limitaciones:</strong> {f.limitations}
                </p>
              </div>
            ))}
          </section>

          <section className="card stack-md">
            <h3 className="h2">Ejercicio práctico interactivo</h3>
            <p style={{ margin: 0, lineHeight: 1.6 }}>{mod.practicalExercise.prompt}</p>

            <div className="row" style={{ alignItems: 'flex-end' }}>
              <div className="field" style={{ maxWidth: 280, flex: 1 }}>
                <label htmlFor="practical-input">
                  {mod.practicalExercise.inputLabel} ({mod.practicalExercise.unit})
                </label>
                <input
                  id="practical-input"
                  className="input num"
                  type="text"
                  inputMode="decimal"
                  placeholder="Ingresa tu resultado numérico"
                  value={exerciseInput}
                  onChange={(e) => {
                    setExerciseInput(e.target.value);
                    setExerciseStatus('idle');
                  }}
                />
              </div>
              <button className="btn btn-primary" onClick={checkExercise}>
                Verificar resultado
              </button>
              <button className="btn" onClick={() => setShowSolution((s) => !s)}>
                {showSolution ? 'Ocultar solución' : 'Ver pista y solución'}
              </button>
            </div>

            {exerciseStatus === 'correct' && (
              <div className="notice notice-success">
                <CheckCircle2 size={17} />
                <span>
                  ¡Correcto! Tu cálculo coincide con el valor esperado (
                  <strong className="num">
                    {mod.practicalExercise.expectedValue} {mod.practicalExercise.unit}
                  </strong>
                  ).
                </span>
              </div>
            )}

            {exerciseStatus === 'wrong' && (
              <div className="notice notice-warn">
                <AlertTriangle size={17} />
                <div>
                  <strong>Aún no coincide.</strong> Pista: {mod.practicalExercise.hint}
                </div>
              </div>
            )}

            {showSolution && (
              <div className="card-subtle stack-sm">
                <strong className="small">Resolución paso a paso</strong>
                <ol style={{ margin: 0, paddingLeft: 18 }} className="stack-sm small num">
                  {mod.practicalExercise.solutionSteps.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ol>
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 3: MASTERY QUIZ */}
      {tab === 'quiz' && (
        <section className="card stack-md">
          <div className="row-between">
            <div>
              <h3 className="h2" style={{ marginBottom: 3 }}>
                Evaluación de dominio · Módulo {mod.number}
              </h3>
              <p className="small muted" style={{ margin: 0 }}>
                {userData.preferences.studyMode === 'study'
                  ? 'Modo estudio libre: puedes revisar las explicaciones al enviar y repetir cuantas veces quieras.'
                  : 'Modo examen: responde todas las preguntas antes de recibir retroalimentación; tus errores se envían al Tutor Offline.'}
              </p>
            </div>
            <div className="segmented">
              <button
                className={`segmented-btn ${userData.preferences.studyMode === 'study' ? 'active' : ''}`}
                onClick={() => updatePreferences({ studyMode: 'study' })}
              >
                Estudio libre
              </button>
              <button
                className={`segmented-btn ${userData.preferences.studyMode === 'exam' ? 'active' : ''}`}
                onClick={() => updatePreferences({ studyMode: 'exam' })}
              >
                Modo examen
              </button>
            </div>
          </div>

          {mod.quiz.map((q, qIdx) => {
            const selected = answers[q.id];
            const showFeedback =
              quizSubmitted || (userData.preferences.studyMode === 'study' && selected !== undefined);
            return (
              <div key={q.id} className="card-subtle stack-sm">
                <div className="row-between">
                  <strong>
                    {qIdx + 1}. {q.question}
                  </strong>
                  <span className="badge">{q.conceptTag}</span>
                </div>
                <div className="stack-sm" style={{ gap: 6 }}>
                  {q.options.map((opt, oIdx) => {
                    const isSelected = selected === oIdx;
                    const isRight = oIdx === q.correctIndex;
                    let borderColor = 'var(--border-subtle)';
                    let bg = 'var(--bg-surface)';
                    if (showFeedback && isRight) {
                      borderColor = 'var(--green)';
                      bg = 'var(--green-soft)';
                    } else if (showFeedback && isSelected && !isRight) {
                      borderColor = 'var(--red)';
                      bg = 'var(--red-soft)';
                    } else if (isSelected) {
                      borderColor = 'var(--accent)';
                      bg = 'var(--accent-soft)';
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => {
                          if (!quizSubmitted) setAnswers((prev) => ({ ...prev, [q.id]: oIdx }));
                        }}
                        style={{
                          textAlign: 'left',
                          padding: '10px 12px',
                          borderRadius: 10,
                          border: `1.5px solid ${borderColor}`,
                          background: bg,
                          color: 'var(--text-primary)',
                          font: 'inherit',
                          fontSize: '0.88rem',
                          cursor: quizSubmitted ? 'default' : 'pointer',
                        }}
                      >
                        <strong>{String.fromCharCode(65 + oIdx)}.</strong> {opt}
                      </button>
                    );
                  })}
                </div>
                {showFeedback && (
                  <div
                    className={`notice ${
                      selected === q.correctIndex ? 'notice-success' : 'notice-warn'
                    }`}
                  >
                    <span className="small">
                      <strong>
                        {selected === q.correctIndex ? 'Correcto: ' : 'Explicación: '}
                      </strong>
                      {q.explanation}
                    </span>
                  </div>
                )}
              </div>
            );
          })}

          <div className="row-between">
            {!quizSubmitted ? (
              <button
                className="btn btn-primary"
                onClick={submitQuiz}
                disabled={Object.keys(answers).length < mod.quiz.length}
              >
                Calificar evaluación ({Object.keys(answers).length}/{mod.quiz.length})
              </button>
            ) : (
              <div className="row">
                <span className={`badge ${lastScore !== null && lastScore >= 70 ? 'badge-green' : 'badge-amber'}`}>
                  Puntaje obtenido: {lastScore}%
                </span>
                <button
                  className="btn btn-sm"
                  onClick={() => {
                    setAnswers({});
                    setQuizSubmitted(false);
                    setLastScore(null);
                  }}
                >
                  Reintentar evaluación
                </button>
                <button className="btn btn-sm" onClick={() => navigate('tutor')}>
                  Revisar errores en Tutor Offline
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* TAB 4: NOTES & REFERENCES */}
      {tab === 'notes' && (
        <div className="stack-lg">
          <section className="card stack-md">
            <h3 className="h2">Notas personales (guardadas en IndexedDB)</h3>
            <textarea
              className="textarea"
              placeholder="Escribe tus resúmenes, dudas o ejemplos personales para este módulo..."
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
            />
            <div className="row">
              <button className="btn btn-primary" onClick={handleSaveNote}>
                <Save size={15} /> Guardar nota
              </button>
              {noteSavedToast && <span className="small text-green">Nota guardada localmente.</span>}
            </div>
          </section>

          <section className="card stack-md">
            <h3 className="h2">Referencias bibliográficas verificables</h3>
            <ul style={{ margin: 0, paddingLeft: 20 }} className="stack-sm small">
              {mod.references.map((ref, idx) => (
                <li key={idx}>
                  <strong>{ref.author}</strong> ({ref.year}). <em>{ref.title}</em>.{' '}
                  {ref.publisherOrSource}.
                  {ref.note ? <span className="muted"> — {ref.note}</span> : null}
                </li>
              ))}
            </ul>
            <div className="notice notice-warn">
              <ShieldAlert size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <div className="small">
                <strong>Nota de integridad académica y alcance:</strong> {mod.academicNote}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Previous / Next Module Footer */}
      <div className="row-between">
        {prevMod ? (
          <button className="btn" onClick={() => navigate('module', prevMod.id)}>
            <ArrowLeft size={15} /> Módulo {prevMod.number}: {prevMod.shortTitle}
          </button>
        ) : (
          <div />
        )}
        {nextMod && (
          <button className="btn btn-primary" onClick={() => navigate('module', nextMod.id)}>
            Siguiente: Módulo {nextMod.number}: {nextMod.shortTitle} <ArrowRight size={15} />
          </button>
        )}
      </div>
    </div>
  );
};
