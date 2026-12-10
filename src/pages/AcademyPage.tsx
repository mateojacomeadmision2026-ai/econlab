import React, { useMemo, useState } from 'react';
import { Bookmark, CheckCircle2, Search, SlidersHorizontal } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CURRICULUM_MODULES, MODULE_TRACKS } from '../data/curriculum';
import { normalizeSpanish } from '../engines/tutorEngine';
import type { ModuleLevel, ModuleTrack } from '../types';

export const AcademyPage: React.FC = () => {
  const { userData, navigate, toggleBookmark } = useApp();
  const [query, setQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<ModuleLevel | 'Todos'>('Todos');
  const [trackFilter, setTrackFilter] = useState<ModuleTrack | 'Todas'>('Todas');
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);

  const filtered = useMemo(() => {
    const q = normalizeSpanish(query);
    return CURRICULUM_MODULES.filter((mod) => {
      if (levelFilter !== 'Todos' && mod.level !== levelFilter) return false;
      if (trackFilter !== 'Todas' && mod.track !== trackFilter) return false;
      if (onlyBookmarked && !userData.bookmarkedModules.includes(mod.id)) return false;
      if (!q) return true;
      const haystack = normalizeSpanish(
        `${mod.number} ${mod.title} ${mod.track} ${mod.objectives.join(' ')} ${mod.definitions
          .map((d) => d.term)
          .join(' ')}`
      );
      return haystack.includes(q);
    });
  }, [query, levelFilter, trackFilter, onlyBookmarked, userData.bookmarkedModules]);

  const completedPct = Math.round(
    (userData.completedModules.length / Math.max(1, CURRICULUM_MODULES.length)) * 100
  );

  return (
    <div className="stack-lg">
      <div className="card stack-md">
        <div className="row-between">
          <div>
            <h2 className="h2" style={{ marginBottom: 4 }}>
              Academia EconLab · 35 Módulos Estructurados
            </h2>
            <p className="small muted" style={{ margin: 0 }}>
              Currículo progresivo desde fundamentos del dinero hasta valoración avanzada, dolarización, economía conductual y prevención de fraudes.
            </p>
          </div>
          <div style={{ minWidth: 200 }}>
            <div className="row-between xs" style={{ marginBottom: 5 }}>
              <span className="muted">Avance total</span>
              <strong className="num">
                {userData.completedModules.length}/{CURRICULUM_MODULES.length} ({completedPct}%)
              </strong>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${completedPct}%` }} />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="grid-3" style={{ alignItems: 'end' }}>
          <div className="field">
            <label htmlFor="academy-search">Buscar módulo o concepto</label>
            <div style={{ position: 'relative' }}>
              <Search
                size={15}
                style={{
                  position: 'absolute',
                  left: 11,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-tertiary)',
                }}
              />
              <input
                id="academy-search"
                className="input"
                style={{ paddingLeft: 34 }}
                placeholder="Ej. inflación, DCF, bonos, dolarización..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="track-select">Área temática</label>
            <select
              id="track-select"
              className="select"
              value={trackFilter}
              onChange={(e) => setTrackFilter(e.target.value as ModuleTrack | 'Todas')}
            >
              <option value="Todas">Todas las áreas (35 módulos)</option>
              {MODULE_TRACKS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label>Nivel</label>
            <div className="segmented" role="group" aria-label="Filtrar por nivel" style={{ flexWrap: 'nowrap', width: '100%' }}>
              {(['Todos', 'Principiante', 'Intermedio', 'Avanzado'] as const).map((lvl) => (
                <button
                  key={lvl}
                  className={`segmented-btn ${levelFilter === lvl ? 'active' : ''}`}
                  style={{ flex: 1, padding: '7px 8px', whiteSpace: 'nowrap', fontSize: '0.78rem' }}
                  onClick={() => setLevelFilter(lvl)}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="row-between xs muted">
          <span>
            <SlidersHorizontal size={12} style={{ verticalAlign: 'middle', marginRight: 5 }} />
            Mostrando <strong>{filtered.length}</strong> de {CURRICULUM_MODULES.length} módulos
          </span>
          <button
            className={`btn btn-sm ${onlyBookmarked ? 'btn-primary' : ''}`}
            onClick={() => setOnlyBookmarked((v) => !v)}
          >
            <Bookmark size={13} /> Solo marcadores ({userData.bookmarkedModules.length})
          </button>
        </div>
      </div>

      {/* Module Cards */}
      <div className="grid-3">
        {filtered.map((mod) => {
          const isCompleted = userData.completedModules.includes(mod.id);
          const isBookmarked = userData.bookmarkedModules.includes(mod.id);
          const bestExam = userData.examAttempts
            .filter((a) => a.moduleId === mod.id)
            .reduce<number | null>((max, a) => (max === null || a.score > max ? a.score : max), null);

          const levelBadgeClass =
            mod.level === 'Principiante'
              ? 'badge-green'
              : mod.level === 'Intermedio'
                ? 'badge-blue'
                : 'badge-purple';

          return (
            <article key={mod.id} className="card card-interactive stack-sm">
              <div className="row-between">
                <div className="row" style={{ gap: 6 }}>
                  <span className="badge num">#{String(mod.number).padStart(2, '0')}</span>
                  <span className={`badge ${levelBadgeClass}`}>{mod.level}</span>
                </div>
                <button
                  className="btn btn-sm btn-ghost"
                  aria-label={isBookmarked ? 'Quitar marcador' : 'Guardar marcador'}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleBookmark(mod.id);
                  }}
                >
                  <Bookmark
                    size={15}
                    fill={isBookmarked ? 'var(--accent)' : 'none'}
                    color={isBookmarked ? 'var(--accent)' : 'currentColor'}
                  />
                </button>
              </div>

              <div
                style={{ cursor: 'pointer', flex: 1 }}
                onClick={() => navigate('module', mod.id)}
              >
                <div className="xs muted" style={{ marginBottom: 3 }}>
                  {mod.track}
                </div>
                <h3 className="h3">{mod.title}</h3>
                <p className="xs muted" style={{ margin: '4px 0 0' }}>
                  {mod.objectives[0]}
                </p>
              </div>

              <div
                className="row-between xs"
                style={{
                  borderTop: '1px solid var(--border-subtle)',
                  paddingTop: 10,
                  marginTop: 6,
                }}
              >
                <span className="muted">
                  {mod.estimatedMinutes} min
                  {bestExam !== null ? ` · Mejor: ${bestExam}%` : ''}
                </span>
                <button
                  className={`btn btn-sm ${isCompleted ? '' : 'btn-primary'}`}
                  onClick={() => navigate('module', mod.id)}
                >
                  {isCompleted ? (
                    <>
                      <CheckCircle2 size={14} className="text-green" /> Repasar
                    </>
                  ) : (
                    'Abrir lección'
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="card" style={{ textAlign: 'center', padding: 36 }}>
          <p className="muted">No se encontraron módulos con los filtros seleccionados.</p>
          <button
            className="btn"
            onClick={() => {
              setQuery('');
              setLevelFilter('Todos');
              setTrackFilter('Todas');
              setOnlyBookmarked(false);
            }}
          >
            Restablecer filtros
          </button>
        </div>
      )}
    </div>
  );
};
