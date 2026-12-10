import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  Landmark,
  LineChart,
  Megaphone,
  Play,
  ShieldCheck,
  Sparkles,
  Wallet,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CURRICULUM_MODULES } from '../data/curriculum';
import { ActivityRing } from '../components/charts/InteractiveCharts';
import { buildAdaptiveLearningPath, diagnoseWeakTopics } from '../engines/tutorEngine';
import { formatISODate, isCardDue } from '../engines/sm2';
import { DiagnosticModal } from '../components/DiagnosticModal';
import type { AppRoute } from '../types';

export const DashboardPage: React.FC = () => {
  const { userData, navigate, startTimer } = useApp();
  const [showDiagnostic, setShowDiagnostic] = useState(false);

  const today = formatISODate();
  const minutesToday = userData.studySessions
    .filter((s) => s.date === today)
    .reduce((acc, s) => acc + s.durationMinutes, 0);
  const dailyGoalPct = Math.min(100, (minutesToday / Math.max(1, userData.preferences.dailyGoalMinutes)) * 100);
  const academyPct = (userData.completedModules.length / Math.max(1, CURRICULUM_MODULES.length)) * 100;
  const dueCards = Object.values(userData.flashcards).filter((c) => isCardDue(c)).length;

  const weakTopics = diagnoseWeakTopics(
    CURRICULUM_MODULES,
    userData.completedModules,
    userData.examAttempts,
    userData.errorLog
  );
  const recommendedModules = buildAdaptiveLearningPath(
    CURRICULUM_MODULES,
    userData.completedModules,
    userData.preferences.guidedLevel,
    weakTopics
  );

  const labs: Array<{
    route: AppRoute;
    title: string;
    subtitle: string;
    icon: React.ReactNode;
    accent: string;
  }> = [
    {
      route: 'lab-stock-market',
      title: 'Stock Market Lab',
      subtitle: 'Velas japonesas sintéticas, órdenes límite, ETF, bonos y riesgo.',
      icon: <LineChart size={20} />,
      accent: 'var(--accent)',
    },
    {
      route: 'lab-business',
      title: 'Business Lab',
      subtitle: 'Gestiona empresa, costos, empleados, créditos y punto de equilibrio.',
      icon: <Briefcase size={20} />,
      accent: 'var(--green)',
    },
    {
      route: 'lab-marketing',
      title: 'Marketing Lab',
      subtitle: 'Embudos, CAC, LTV, ROAS vs beneficio neto y pruebas A/B.',
      icon: <Megaphone size={20} />,
      accent: 'var(--purple)',
    },
    {
      route: 'lab-economics',
      title: 'Economics Lab',
      subtitle: 'Oferta, demanda, elasticidad, política fiscal, monetaria y dolarización.',
      icon: <Landmark size={20} />,
      accent: 'var(--amber)',
    },
    {
      route: 'lab-wealth',
      title: 'Wealth Lab',
      subtitle: 'Presupuesto, interés compuesto, préstamos, inflación y jubilación.',
      icon: <Wallet size={20} />,
      accent: 'var(--teal)',
    },
    {
      route: 'lab-wall-street',
      title: 'Wall Street Lab',
      subtitle: 'Estados financieros, ROE/ROIC, WACC, DCF, VPN/TIR y sensibilidad.',
      icon: <Building2 size={20} />,
      accent: 'var(--red)',
    },
  ];

  return (
    <div className="stack-lg">
      {/* Hero Banner */}
      <section className="hero-card">
        <div className="row-between" style={{ alignItems: 'flex-start' }}>
          <div className="stack-sm" style={{ maxWidth: 680 }}>
            <div className="row">
              <span className="badge badge-blue">Nivel guiado: {userData.preferences.guidedLevel}</span>
              <span className="badge badge-green">
                <ShieldCheck size={13} /> 100% Offline · Sin IA externa
              </span>
            </div>
            <h2 className="h1">Domina la economía, las finanzas y la gestión desde cero hasta avanzado</h2>
            <p className="muted" style={{ margin: 0 }}>
              Explora los 35 módulos académicos verificables, experimenta en 6 laboratorios cuantitativos interactivos y consolida tu aprendizaje con repetición espaciada SM-2 y tutor determinista offline.
            </p>
            <div className="row" style={{ marginTop: 8 }}>
              <button
                className="btn btn-primary"
                onClick={() =>
                  navigate('module', recommendedModules[0]?.id ?? 'mod-01')
                }
              >
                <BookOpen size={16} />
                {userData.completedModules.length === 0
                  ? 'Comenzar Módulo 1'
                  : `Continuar: Módulo ${recommendedModules[0]?.number ?? 1}`}
              </button>
              <button className="btn" onClick={() => setShowDiagnostic(true)}>
                <Sparkles size={16} />
                {userData.preferences.diagnosticCompleted
                  ? `Repetir diagnóstico (${userData.preferences.diagnosticScore}%)`
                  : 'Hacer prueba diagnóstica'}
              </button>
            </div>
          </div>

          {/* Apple Health-inspired Activity Rings */}
          <div className="row" style={{ gap: 18 }}>
            <div className="stack-sm" style={{ alignItems: 'center' }}>
              <ActivityRing
                percent={dailyGoalPct}
                color="var(--green)"
                label={`${minutesToday}m`}
                sublabel={`/${userData.preferences.dailyGoalMinutes}m`}
              />
              <span className="xs muted" style={{ fontWeight: 600 }}>
                Meta diaria
              </span>
            </div>
            <div className="stack-sm" style={{ alignItems: 'center' }}>
              <ActivityRing
                percent={academyPct}
                color="var(--accent)"
                label={`${userData.completedModules.length}`}
                sublabel={`/${CURRICULUM_MODULES.length}`}
              />
              <span className="xs muted" style={{ fontWeight: 600 }}>
                Academia
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Quick KPI Strip & Session Starter */}
      <section className="grid-4">
        <div className="card">
          <div className="kpi-label">Tarjetas SM-2 pendientes</div>
          <div className="kpi-value num">{dueCards}</div>
          <div className="kpi-sub">
            <button className="btn btn-sm btn-ghost" style={{ paddingLeft: 0 }} onClick={() => navigate('study')}>
              Repasar ahora <ArrowRight size={13} />
            </button>
          </div>
        </div>
        <div className="card">
          <div className="kpi-label">Evaluaciones realizadas</div>
          <div className="kpi-value num">{userData.examAttempts.length}</div>
          <div className="kpi-sub">
            Errores activos: <strong className="num">{userData.errorLog.filter((e) => !e.resolved).length}</strong>
          </div>
        </div>
        <div className="card">
          <div className="kpi-label">Marcadores y notas</div>
          <div className="kpi-value num">{userData.bookmarkedModules.length}</div>
          <div className="kpi-sub">
            Notas guardadas: {Object.values(userData.notesByModule).filter((n) => n.trim().length > 0).length}
          </div>
        </div>
        <div className="card">
          <div className="kpi-label">
            <Clock size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
            Iniciar sesión enfocada
          </div>
          <div className="row" style={{ marginTop: 8, gap: 6 }}>
            {([15, 30, 45] as const).map((min) => (
              <button
                key={min}
                className="btn btn-sm"
                onClick={() => startTimer(min, recommendedModules[0]?.id)}
              >
                <Play size={12} /> {min}m
              </button>
            ))}
          </div>
          <div className="kpi-sub">Registra automáticamente en IndexedDB</div>
        </div>
      </section>

      {/* Guided Path */}
      <section className="stack-md">
        <div className="row-between">
          <div>
            <h3 className="h2" style={{ marginBottom: 2 }}>
              Ruta recomendada para ti
            </h3>
            <p className="small muted" style={{ margin: 0 }}>
              Calculada localmente según tu nivel ({userData.preferences.guidedLevel}), prerrequisitos y temas por reforzar.
            </p>
          </div>
          <button className="btn btn-sm" onClick={() => navigate('academy')}>
            Ver los 35 módulos <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid-3">
          {recommendedModules.slice(0, 6).map((mod) => {
            const done = userData.completedModules.includes(mod.id);
            return (
              <article
                key={mod.id}
                className="card card-interactive stack-sm"
                onClick={() => navigate('module', mod.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') navigate('module', mod.id);
                }}
              >
                <div className="row-between">
                  <span className="badge badge-blue">Módulo {mod.number}</span>
                  <span className="badge">{mod.level}</span>
                </div>
                <h4 className="h3" style={{ marginTop: 4 }}>
                  {mod.title}
                </h4>
                <p className="xs muted" style={{ margin: 0, flex: 1 }}>
                  {mod.objectives[0]}
                </p>
                <div className="row-between xs muted" style={{ paddingTop: 6 }}>
                  <span>{mod.estimatedMinutes} min · {mod.quiz.length} preguntas</span>
                  {done ? (
                    <span className="text-green row" style={{ gap: 4 }}>
                      <CheckCircle2 size={14} /> Completado
                    </span>
                  ) : (
                    <span className="text-accent">Estudiar →</span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 6 Interactive Labs Grid */}
      <section className="stack-md">
        <div className="row-between">
          <div>
            <h3 className="h2" style={{ marginBottom: 2 }}>
              Laboratorios cuantitativos interactivos
            </h3>
            <p className="small muted" style={{ margin: 0 }}>
              Modelos matemáticos verificables y simuladores sintéticos para aprender practicando sin arriesgar capital real.
            </p>
          </div>
          <button className="btn btn-sm" onClick={() => navigate('tutor')}>
            <Compass size={14} /> Abrir Tutor Offline
          </button>
        </div>

        <div className="grid-3">
          {labs.map((lab) => (
            <article
              key={lab.route}
              className="card card-interactive stack-sm"
              onClick={() => navigate(lab.route)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') navigate(lab.route);
              }}
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 11,
                  display: 'grid',
                  placeItems: 'center',
                  background: 'var(--bg-surface-secondary)',
                  color: lab.accent,
                }}
              >
                {lab.icon}
              </div>
              <h4 className="h3">{lab.title}</h4>
              <p className="small muted" style={{ margin: 0 }}>
                {lab.subtitle}
              </p>
            </article>
          ))}
        </div>
      </section>

      {showDiagnostic && <DiagnosticModal onClose={() => setShowDiagnostic(false)} />}
    </div>
  );
};
