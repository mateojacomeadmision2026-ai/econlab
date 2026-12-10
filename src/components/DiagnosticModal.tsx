import React, { useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import {
  DIAGNOSTIC_QUESTIONS,
  evaluateDiagnosticAnswers,
} from '../data/diagnosticQuestions';
import { useApp } from '../context/AppContext';

export const DiagnosticModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { saveDiagnosticResult } = useApp();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);

  const q = DIAGNOSTIC_QUESTIONS[step];
  const evaluation = finished ? evaluateDiagnosticAnswers(answers) : null;

  const selectOption = (optIdx: number) => {
    setAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
  };

  const handleFinish = () => {
    const res = evaluateDiagnosticAnswers(answers);
    saveDiagnosticResult(res.scorePct, res.breakdown, res.recommendedLevel);
    setFinished(true);
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Prueba diagnóstica inicial">
      <div className="modal-panel stack-md">
        <div className="row-between">
          <div>
            <h2 className="h2" style={{ margin: 0 }}>
              Prueba diagnóstica inicial
            </h2>
            <p className="xs muted" style={{ margin: 0 }}>
              15 preguntas rápidas para calibrar tu ruta recomendada (puedes explorar todos los módulos libremente).
            </p>
          </div>
          <button className="btn btn-sm btn-ghost" onClick={onClose} aria-label="Cerrar">
            <X size={18} />
          </button>
        </div>

        {!finished ? (
          <>
            <div className="row-between xs muted">
              <span>
                Pregunta <strong className="num">{step + 1}</strong> de {DIAGNOSTIC_QUESTIONS.length}
              </span>
              <span className="badge">{q.level}</span>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${((step + 1) / DIAGNOSTIC_QUESTIONS.length) * 100}%` }}
              />
            </div>

            <div className="card-subtle stack-md">
              <strong style={{ fontSize: '1rem' }}>{q.question}</strong>
              <div className="stack-sm">
                {q.options.map((opt, idx) => {
                  const chosen = answers[q.id] === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => selectOption(idx)}
                      style={{
                        textAlign: 'left',
                        padding: '10px 12px',
                        borderRadius: 10,
                        border: `1.5px solid ${chosen ? 'var(--accent)' : 'var(--border-subtle)'}`,
                        background: chosen ? 'var(--accent-soft)' : 'var(--bg-surface)',
                        color: 'var(--text-primary)',
                        font: 'inherit',
                        fontSize: '0.88rem',
                        cursor: 'pointer',
                      }}
                    >
                      <strong>{String.fromCharCode(65 + idx)}.</strong> {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="row-between">
              <button
                className="btn btn-sm"
                disabled={step === 0}
                onClick={() => setStep((s) => Math.max(0, s - 1))}
              >
                Anterior
              </button>
              {step < DIAGNOSTIC_QUESTIONS.length - 1 ? (
                <button
                  className="btn btn-primary"
                  disabled={answers[q.id] === undefined}
                  onClick={() => setStep((s) => s + 1)}
                >
                  Siguiente
                </button>
              ) : (
                <button
                  className="btn btn-primary"
                  disabled={Object.keys(answers).length < DIAGNOSTIC_QUESTIONS.length}
                  onClick={handleFinish}
                >
                  Finalizar diagnóstico
                </button>
              )}
            </div>
          </>
        ) : (
          evaluation && (
            <div className="stack-md">
              <div className="notice notice-success">
                <CheckCircle2 size={20} style={{ flexShrink: 0 }} />
                <div>
                  <strong>Diagnóstico completado: {evaluation.scorePct}%</strong> ({evaluation.correctCount}/
                  {evaluation.total} aciertos). Ruta sugerida:{' '}
                  <strong>{evaluation.recommendedLevel}</strong>.
                </div>
              </div>

              <div className="grid-3">
                {(['Principiante', 'Intermedio', 'Avanzado'] as const).map((lvl) => (
                  <div key={lvl} className="card-subtle" style={{ textAlign: 'center' }}>
                    <div className="xs muted">{lvl}</div>
                    <div className="kpi-value num">{evaluation.breakdown[lvl]}%</div>
                  </div>
                ))}
              </div>

              <div className="row" style={{ justifyContent: 'flex-end' }}>
                <button className="btn btn-primary" onClick={onClose}>
                  Aplicar ruta y comenzar
                </button>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
};
