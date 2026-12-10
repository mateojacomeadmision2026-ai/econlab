import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Clock,
  Layers,
  Pause,
  Play,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CURRICULUM_MODULES, MODULE_TRACKS } from '../data/curriculum';
import { formatISODate, isCardDue, type SM2Quality } from '../engines/sm2';
import { ActivityRing } from '../components/charts/InteractiveCharts';

export const StudyPage: React.FC = () => {
  const {
    userData,
    navigate,
    reviewFlashcard,
    addCustomFlashcard,
    timer,
    startTimer,
    pauseTimer,
    resumeTimer,
    resetTimer,
    completeSessionEarly,
  } = useApp();

  const [tab, setTab] = useState<'flashcards' | 'sessions' | 'mastery'>('flashcards');
  const [revealed, setRevealed] = useState(false);

  // Custom flashcard form
  const [cfFront, setCfFront] = useState('');
  const [cfBack, setCfBack] = useState('');
  const [cfTag, setCfTag] = useState('Personal');

  const today = formatISODate();
  const allCards = useMemo(() => Object.values(userData.flashcards), [userData.flashcards]);
  const dueCards = useMemo(() => allCards.filter((c) => isCardDue(c, today)), [allCards, today]);
  const activeCard = dueCards[0];

  const todayMinutes = userData.studySessions
    .filter((s) => s.date === today)
    .reduce((a, b) => a + b.durationMinutes, 0);
  const totalMinutes = userData.studySessions.reduce((a, b) => a + b.durationMinutes, 0);

  const handleGrade = (q: SM2Quality) => {
    if (!activeCard) return;
    reviewFlashcard(activeCard.cardId, q);
    setRevealed(false);
  };

  const mins = Math.floor(timer.secondsRemaining / 60);
  const secs = String(timer.secondsRemaining % 60).padStart(2, '0');

  return (
    <div className="stack-lg">
      <div className="card row-between">
        <div>
          <h2 className="h2" style={{ marginBottom: 2 }}>
            Centro de Estudio, Repetición Espaciada SM-2 y Dominio
          </h2>
          <p className="xs muted" style={{ margin: 0 }}>
            Consolida la memoria a largo plazo con tarjetas SM-2, sesiones cronometradas de 15/30/45 min y seguimiento de dominio.
          </p>
        </div>
        <div className="segmented">
          <button className={`segmented-btn ${tab === 'flashcards' ? 'active' : ''}`} onClick={() => setTab('flashcards')}>
            <Layers size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} />
            Tarjetas SM-2 ({dueCards.length})
          </button>
          <button className={`segmented-btn ${tab === 'sessions' ? 'active' : ''}`} onClick={() => setTab('sessions')}>
            <Clock size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} />
            Sesiones 15/30/45m
          </button>
          <button className={`segmented-btn ${tab === 'mastery' ? 'active' : ''}`} onClick={() => setTab('mastery')}>
            Estadísticas y Notas
          </button>
        </div>
      </div>

      {/* TAB 1: SPACED REPETITION SM-2 */}
      {tab === 'flashcards' && (
        <div className="grid-sidebar">
          <div className="card stack-md">
            <div className="row-between">
              <h3 className="h2" style={{ margin: 0 }}>
                Sesión de Repetición Espaciada (Algoritmo SM-2)
              </h3>
              <span className="badge badge-blue num">
                {dueCards.length} pendientes hoy · {allCards.length} totales
              </span>
            </div>

            {!activeCard ? (
              <div className="notice notice-success">
                <CheckCircle2 size={20} />
                <div>
                  <strong>¡Al día!</strong> Completaste todas las tarjetas programadas para hoy. El algoritmo SM-2 te las volverá a presentar justo antes de olvidarlas.
                </div>
              </div>
            ) : (
              <div className="card-subtle stack-md" style={{ minHeight: 230, justifyContent: 'space-between' }}>
                <div className="row-between xs muted">
                  <span className="badge">{activeCard.tag}</span>
                  <span>
                    Repeticiones: {activeCard.repetitions} · Factor facilidad: {activeCard.easeFactor}
                  </span>
                </div>

                <div style={{ padding: '14px 4px' }}>
                  <div className="xs muted" style={{ marginBottom: 6 }}>
                    PREGUNTA / CONCEPTO
                  </div>
                  <div style={{ fontSize: '1.14rem', fontWeight: 600, lineHeight: 1.45 }}>
                    {activeCard.front}
                  </div>

                  {revealed && (
                    <div
                      style={{
                        marginTop: 18,
                        paddingTop: 16,
                        borderTop: '1px solid var(--border-subtle)',
                      }}
                    >
                      <div className="xs muted" style={{ marginBottom: 6 }}>
                        RESPUESTA
                      </div>
                      <div style={{ lineHeight: 1.6 }}>{activeCard.back}</div>
                    </div>
                  )}
                </div>

                {!revealed ? (
                  <button className="btn btn-primary" onClick={() => setRevealed(true)}>
                    Mostrar respuesta
                  </button>
                ) : (
                  <div className="stack-sm">
                    <div className="xs muted">¿Qué tan bien recordaste esta tarjeta?</div>
                    <div className="grid-4">
                      <button className="btn btn-danger btn-sm" onClick={() => handleGrade(1)}>
                        Otra vez (1d)
                      </button>
                      <button className="btn btn-sm" onClick={() => handleGrade(3)}>
                        Difícil
                      </button>
                      <button className="btn btn-primary btn-sm" onClick={() => handleGrade(4)}>
                        Bien
                      </button>
                      <button className="btn btn-success btn-sm" onClick={() => handleGrade(5)}>
                        Fácil
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Add Custom Flashcard */}
          <form
            className="card stack-md"
            onSubmit={(e) => {
              e.preventDefault();
              if (!cfFront.trim() || !cfBack.trim()) return;
              addCustomFlashcard('mod-01', cfFront, cfBack, cfTag);
              setCfFront('');
              setCfBack('');
            }}
          >
            <h3 className="h3">Crear tarjeta personalizada</h3>
            <div className="field">
              <label htmlFor="cf-front">Frente (Pregunta o concepto)</label>
              <input
                id="cf-front"
                className="input"
                placeholder="Ej. ¿Cómo se calcula el margen de seguridad?"
                value={cfFront}
                onChange={(e) => setCfFront(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="cf-back">Reverso (Respuesta clara)</label>
              <textarea
                id="cf-back"
                className="textarea"
                placeholder="Diferencia porcentual entre valor intrínseco estimado y precio de mercado..."
                value={cfBack}
                onChange={(e) => setCfBack(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="cf-tag">Etiqueta</label>
              <input id="cf-tag" className="input" value={cfTag} onChange={(e) => setCfTag(e.target.value)} />
            </div>
            <button type="submit" className="btn btn-primary">
              <Plus size={15} /> Agregar al mazo SM-2
            </button>
          </form>
        </div>
      )}

      {/* TAB 2: TIMED STUDY SESSIONS */}
      {tab === 'sessions' && (
        <div className="grid-2">
          <div className="card stack-md" style={{ alignItems: 'center', textAlign: 'center' }}>
            <h3 className="h2" style={{ margin: 0 }}>
              Temporizador de Sesión Enfocada
            </h3>
            <div className="segmented">
              {([15, 30, 45] as const).map((m) => (
                <button
                  key={m}
                  className={`segmented-btn ${timer.targetMinutes === m ? 'active' : ''}`}
                  onClick={() => resetTimer(m)}
                >
                  {m} minutos
                </button>
              ))}
            </div>

            <div className="num" style={{ fontSize: '3.2rem', fontWeight: 700, letterSpacing: '-0.03em' }}>
              {String(mins).padStart(2, '0')}:{secs}
            </div>

            <div className="row">
              {!timer.running ? (
                <button
                  className="btn btn-primary"
                  onClick={() =>
                    timer.secondsRemaining < timer.targetMinutes * 60
                      ? resumeTimer()
                      : startTimer(timer.targetMinutes)
                  }
                >
                  <Play size={16} /> {timer.secondsRemaining < timer.targetMinutes * 60 ? 'Reanudar' : 'Iniciar sesión'}
                </button>
              ) : (
                <button className="btn" onClick={pauseTimer}>
                  <Pause size={16} /> Pausar
                </button>
              )}
              <button className="btn" onClick={() => resetTimer()}>
                <RotateCcw size={15} /> Reiniciar
              </button>
              {timer.secondsRemaining < timer.targetMinutes * 60 && (
                <button className="btn btn-success" onClick={completeSessionEarly}>
                  <CheckCircle2 size={15} /> Registrar avance
                </button>
              )}
            </div>
          </div>

          <div className="card stack-md">
            <div className="row-between">
              <div>
                <h3 className="h2" style={{ margin: 0 }}>
                  Meta Diaria y Registro
                </h3>
                <p className="xs muted" style={{ margin: 0 }}>
                  Hoy: {todayMinutes} min · Acumulado total: {totalMinutes} min ({userData.studySessions.length} sesiones)
                </p>
              </div>
              <ActivityRing
                percent={(todayMinutes / Math.max(1, userData.preferences.dailyGoalMinutes)) * 100}
                color="var(--green)"
                size={74}
                label={`${todayMinutes}m`}
              />
            </div>

            {userData.studySessions.length === 0 ? (
              <p className="small muted">Inicia una sesión de 15, 30 o 45 minutos para empezar a registrar tu constancia diaria.</p>
            ) : (
              <div className="stack-sm">
                {userData.studySessions.slice(0, 8).map((s) => (
                  <div key={s.id} className="row-between card-subtle xs">
                    <span>{s.date}</span>
                    <strong className="num">{s.durationMinutes} min completados</strong>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: MASTERY STATS, BOOKMARKS & NOTES */}
      {tab === 'mastery' && (
        <div className="stack-lg">
          <div className="card stack-md">
            <h3 className="h2" style={{ margin: 0 }}>
              Dominio por Área Temática
            </h3>
            <div className="grid-2">
              {MODULE_TRACKS.map((track) => {
                const trackMods = CURRICULUM_MODULES.filter((m) => m.track === track);
                const doneCount = trackMods.filter((m) =>
                  userData.completedModules.includes(m.id)
                ).length;
                const pct = Math.round((doneCount / Math.max(1, trackMods.length)) * 100);
                return (
                  <div key={track} className="card-subtle stack-sm">
                    <div className="row-between small">
                      <strong>{track}</strong>
                      <span className="num muted">
                        {doneCount}/{trackMods.length} ({pct}%)
                      </span>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid-2">
            <div className="card stack-sm">
              <h3 className="h3">
                <Bookmark size={15} style={{ verticalAlign: 'middle', marginRight: 5 }} />
                Módulos marcados ({userData.bookmarkedModules.length})
              </h3>
              {userData.bookmarkedModules.length === 0 ? (
                <p className="small muted">Marca lecciones clave en la Academia para acceder rápidamente desde aquí.</p>
              ) : (
                userData.bookmarkedModules.map((id) => {
                  const m = CURRICULUM_MODULES.find((x) => x.id === id);
                  if (!m) return null;
                  return (
                    <button
                      key={id}
                      className="btn"
                      style={{ justifyContent: 'space-between' }}
                      onClick={() => navigate('module', m.id)}
                    >
                      <span>Módulo {m.number}: {m.shortTitle}</span>
                      <span className="xs muted">Abrir →</span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="card stack-sm">
              <h3 className="h3">Notas personales guardadas</h3>
              {Object.entries(userData.notesByModule).filter(([, v]) => v.trim().length > 0).length === 0 ? (
                <p className="small muted">Tus notas personales por lección aparecerán listadas aquí.</p>
              ) : (
                Object.entries(userData.notesByModule)
                  .filter(([, v]) => v.trim().length > 0)
                  .map(([id, text]) => {
                    const m = CURRICULUM_MODULES.find((x) => x.id === id);
                    return (
                      <div key={id} className="card-subtle stack-sm">
                        <div className="row-between xs">
                          <strong>Módulo {m?.number}: {m?.shortTitle}</strong>
                          <button className="btn btn-sm btn-ghost" onClick={() => navigate('module', id)}>
                            Editar
                          </button>
                        </div>
                        <p className="xs muted" style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
                          {text.slice(0, 180)}
                          {text.length > 180 ? '…' : ''}
                        </p>
                      </div>
                    );
                  })
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
