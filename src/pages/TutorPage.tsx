import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Compass,
  RefreshCw,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ALL_GLOSSARY_TERMS, CURRICULUM_MODULES } from '../data/curriculum';
import {
  diagnoseWeakTopics,
  generateSimilarExercise,
  normalizeSpanish,
  searchOfflineKnowledgeBase,
} from '../engines/tutorEngine';

export const TutorPage: React.FC = () => {
  const { userData, navigate, markErrorResolved } = useApp();
  const [tab, setTab] = useState<'search' | 'diagnosis' | 'drills' | 'glossary'>('search');

  // Search state
  const [query, setQuery] = useState('');
  const hits = useMemo(
    () => searchOfflineKnowledgeBase(query, CURRICULUM_MODULES, 16),
    [query]
  );

  // Weak topics diagnosis
  const weakTopics = useMemo(
    () =>
      diagnoseWeakTopics(
        CURRICULUM_MODULES,
        userData.completedModules,
        userData.examAttempts,
        userData.errorLog
      ),
    [userData.completedModules, userData.examAttempts, userData.errorLog]
  );

  const unresolvedErrors = useMemo(
    () => userData.errorLog.filter((e) => !e.resolved),
    [userData.errorLog]
  );

  // Drill generator state
  const [drillSeed, setDrillSeed] = useState(1);
  const [drillTopicIdx, setDrillTopicIdx] = useState<number | undefined>(undefined);
  const drill = useMemo(
    () => generateSimilarExercise(drillSeed, drillTopicIdx),
    [drillSeed, drillTopicIdx]
  );
  const [drillInput, setDrillInput] = useState('');
  const [drillState, setDrillState] = useState<'idle' | 'correct' | 'wrong'>('idle');

  // Glossary state
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const filteredGlossary = useMemo(() => {
    const q = normalizeSpanish(glossaryQuery);
    if (!q) return ALL_GLOSSARY_TERMS;
    return ALL_GLOSSARY_TERMS.filter((g) =>
      normalizeSpanish(`${g.term} ${g.definition} ${g.category} ${g.moduleTitle}`).includes(q)
    );
  }, [glossaryQuery]);

  const checkDrill = () => {
    const val = Number(drillInput.replace(',', '.'));
    if (Number.isNaN(val)) {
      setDrillState('wrong');
      return;
    }
    setDrillState(Math.abs(val - drill.expectedValue) <= drill.tolerance ? 'correct' : 'wrong');
  };

  const nextDrill = (topicIdx?: number) => {
    setDrillTopicIdx(topicIdx);
    setDrillSeed((s) => s + 1);
    setDrillInput('');
    setDrillState('idle');
  };

  return (
    <div className="stack-lg">
      {/* Transparency Disclaimer */}
      <div className="notice notice-info">
        <ShieldCheck size={18} style={{ flexShrink: 0, marginTop: 2 }} />
        <div className="small">
          <strong>Tutor Educativo Determinista Offline (Sin IA generativa):</strong> Funciona 100% en tu dispositivo mediante búsqueda textual indexada, motor de reglas pedagógicas sobre tu historial de errores y generador paramétrico de ejercicios. Seguirá operando aunque pierdas conexión o cualquier suscripción externa.
        </div>
      </div>

      <div className="card row-between">
        <div>
          <h2 className="h2" style={{ marginBottom: 2 }}>
            <Compass size={19} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Tutor Offline y Glosario Conectado
          </h2>
          <p className="xs muted" style={{ margin: 0 }}>
            Busca conceptos, detecta temas débiles, revisa errores explicados y practica ejercicios numéricos ilimitados.
          </p>
        </div>
        <div className="segmented">
          <button className={`segmented-btn ${tab === 'search' ? 'active' : ''}`} onClick={() => setTab('search')}>
            Buscador Indexado
          </button>
          <button className={`segmented-btn ${tab === 'diagnosis' ? 'active' : ''}`} onClick={() => setTab('diagnosis')}>
            Temas Débiles ({unresolvedErrors.length})
          </button>
          <button className={`segmented-btn ${tab === 'drills' ? 'active' : ''}`} onClick={() => setTab('drills')}>
            Ejercicios Similares
          </button>
          <button className={`segmented-btn ${tab === 'glossary' ? 'active' : ''}`} onClick={() => setTab('glossary')}>
            Glosario ({ALL_GLOSSARY_TERMS.length})
          </button>
        </div>
      </div>

      {/* TAB 1: SEARCH */}
      {tab === 'search' && (
        <div className="stack-md">
          <div className="card stack-md">
            <div className="field">
              <label htmlFor="tutor-search">Buscar en los 35 módulos, definiciones y fórmulas</label>
              <div style={{ position: 'relative' }}>
                <Search
                  size={16}
                  style={{
                    position: 'absolute',
                    left: 12,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--text-tertiary)',
                  }}
                />
                <input
                  id="tutor-search"
                  className="input"
                  style={{ paddingLeft: 36 }}
                  placeholder="Ej. WACC, inflación, elasticidad, ROAS, Ponzi, dolarización, liquidez..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="row">
              <span className="xs muted">Consultas sugeridas:</span>
              {['interés compuesto', 'WACC', 'dolarización', 'ROAS', 'elasticidad', 'Ponzi'].map((term) => (
                <button key={term} className="btn btn-sm" onClick={() => setQuery(term)}>
                  {term}
                </button>
              ))}
            </div>
          </div>

          {query.trim().length > 0 && (
            <div className="stack-sm">
              <div className="xs muted">
                Se encontraron <strong>{hits.length}</strong> coincidencias indexadas localmente.
              </div>
              {hits.map((h, idx) => (
                <article
                  key={`${h.moduleId}-${h.type}-${idx}`}
                  className="card card-interactive stack-sm"
                  onClick={() => navigate('module', h.moduleId)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') navigate('module', h.moduleId);
                  }}
                >
                  <div className="row-between">
                    <strong>{h.title}</strong>
                    <span className="badge badge-blue">
                      {h.type === 'glossary'
                        ? 'Glosario'
                        : h.type === 'formula'
                          ? 'Fórmula'
                          : 'Lección'}{' '}
                      · M{h.moduleNumber}
                    </span>
                  </div>
                  <p className="small muted" style={{ margin: 0 }}>
                    {h.snippet}
                  </p>
                </article>
              ))}
              {hits.length === 0 && (
                <div className="card muted small">
                  No se encontraron resultados exactos para "{query}". Prueba con otro término clave o explora el glosario completo.
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: WEAK TOPICS & ERROR LOG */}
      {tab === 'diagnosis' && (
        <div className="grid-2">
          <div className="card stack-md">
            <h3 className="h2" style={{ margin: 0 }}>
              Detección adaptativa de temas débiles
            </h3>
            {weakTopics.map((wt) => (
              <div key={wt.moduleId} className="card-subtle stack-sm">
                <div className="row-between">
                  <strong>
                    Módulo {wt.moduleNumber}: {wt.moduleTitle}
                  </strong>
                  <span
                    className={`badge ${
                      wt.priority === 'Alta'
                        ? 'badge-red'
                        : wt.priority === 'Media'
                          ? 'badge-amber'
                          : 'badge-blue'
                    }`}
                  >
                    Prioridad {wt.priority}
                  </span>
                </div>
                <p className="xs muted" style={{ margin: 0 }}>
                  {wt.reason}
                </p>
                <div className="row-between">
                  <span className="xs">{wt.recommendedAction}</span>
                  <button
                    className="btn btn-sm btn-primary"
                    onClick={() => navigate('module', wt.moduleId)}
                  >
                    <BookOpen size={13} /> Repasar
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="card stack-md">
            <h3 className="h2" style={{ margin: 0 }}>
              Registro de respuestas incorrectas ({unresolvedErrors.length} pendientes)
            </h3>
            {unresolvedErrors.length === 0 ? (
              <div className="notice notice-success small">
                <CheckCircle2 size={18} />
                <span>
                  No tienes errores sin resolver. Realiza evaluaciones en la Academia para recibir recomendaciones personalizadas aquí.
                </span>
              </div>
            ) : (
              unresolvedErrors.slice(0, 15).map((err) => (
                <div key={err.id} className="card-subtle stack-sm">
                  <div className="row-between">
                    <span className="badge badge-amber">{err.conceptTag}</span>
                    <button
                      className="btn btn-sm"
                      onClick={() => markErrorResolved(err.id)}
                    >
                      <CheckCircle2 size={13} /> Marcar entendido
                    </button>
                  </div>
                  <strong className="small">{err.questionText}</strong>
                  <div className="xs text-red">Tu respuesta: {err.selectedOption}</div>
                  <div className="xs text-green">Respuesta correcta: {err.correctOption}</div>
                  <p className="xs muted" style={{ margin: 0 }}>
                    <strong>Explicación:</strong> {err.explanation}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 3: SIMILAR DRILLS GENERATOR */}
      {tab === 'drills' && (
        <div className="card stack-md">
          <div className="row-between">
            <div>
              <h3 className="h2" style={{ marginBottom: 2 }}>
                Generador Determinista de Ejercicios Similares
              </h3>
              <p className="xs muted" style={{ margin: 0 }}>
                Practica cálculos reales con datos frescos generados localmente sin internet.
              </p>
            </div>
            <div className="row">
              {[
                'Interés Compuesto',
                'Punto de Equilibrio',
                'Tasa Real Fisher',
                'ROAS vs Beneficio',
                'ROE',
                'Elasticidad',
              ].map((lbl, idx) => (
                <button
                  key={lbl}
                  className={`btn btn-sm ${drillTopicIdx === idx ? 'btn-primary' : ''}`}
                  onClick={() => nextDrill(idx)}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div className="card-subtle stack-md">
            <div className="row-between">
              <span className="badge badge-blue">{drill.topic}</span>
              <button className="btn btn-sm" onClick={() => navigate('module', drill.moduleId)}>
                Ver teoría del módulo
              </button>
            </div>
            <p style={{ margin: 0, fontSize: '1.02rem', lineHeight: 1.6 }}>{drill.prompt}</p>
            <div className="row" style={{ alignItems: 'flex-end' }}>
              <div className="field" style={{ maxWidth: 260, flex: 1 }}>
                <label htmlFor="drill-ans">Tu respuesta ({drill.unit})</label>
                <input
                  id="drill-ans"
                  className="input num"
                  type="text"
                  inputMode="decimal"
                  value={drillInput}
                  onChange={(e) => {
                    setDrillInput(e.target.value);
                    setDrillState('idle');
                  }}
                />
              </div>
              <button className="btn btn-primary" onClick={checkDrill}>
                Comprobar
              </button>
              <button className="btn" onClick={() => nextDrill(drillTopicIdx)}>
                <RefreshCw size={14} /> Nuevo ejercicio
              </button>
            </div>

            {drillState === 'correct' && (
              <div className="notice notice-success small">
                <CheckCircle2 size={17} />
                <div>
                  <strong>¡Correcto!</strong> {drill.explanation}
                </div>
              </div>
            )}
            {drillState === 'wrong' && (
              <div className="notice notice-warn small">
                <AlertCircle size={17} />
                <div>
                  <strong>Revisa tu cálculo.</strong> Pista: {drill.hint} · Solución: {drill.explanation}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: CONNECTED GLOSSARY */}
      {tab === 'glossary' && (
        <div className="stack-md">
          <div className="card">
            <div className="field">
              <label htmlFor="gloss-q">Filtrar glosario conectado ({filteredGlossary.length} términos)</label>
              <input
                id="gloss-q"
                className="input"
                placeholder="Escribe un término económico o financiero..."
                value={glossaryQuery}
                onChange={(e) => setGlossaryQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="grid-2">
            {filteredGlossary.map((g, idx) => (
              <article key={`${g.moduleId}-${g.term}-${idx}`} className="card stack-sm">
                <div className="row-between">
                  <strong>{g.term}</strong>
                  <span className="badge">{g.category}</span>
                </div>
                <p className="small muted" style={{ margin: 0 }}>
                  {g.definition}
                </p>
                <div className="row-between xs" style={{ paddingTop: 6 }}>
                  <span className="muted">Módulo {g.moduleNumber}: {g.moduleTitle}</span>
                  <button
                    className="btn btn-sm btn-ghost"
                    onClick={() => navigate('module', g.moduleId)}
                  >
                    Ir a lección →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
