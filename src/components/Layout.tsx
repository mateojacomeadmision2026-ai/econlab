import React from 'react';
import {
  BookOpen,
  Briefcase,
  Building2,
  Compass,
  FlaskConical,
  GraduationCap,
  Home,
  Landmark,
  LineChart,
  Megaphone,
  Moon,
  Pause,
  Play,
  Settings,
  Sun,
  TrendingUp,
  Wallet,
  WifiOff,
  Download,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { AppRoute } from '../types';
import { CURRICULUM_MODULES, getModuleById } from '../data/curriculum';
import { isCardDue } from '../engines/sm2';

const ROUTE_TITLES: Record<AppRoute, string> = {
  dashboard: 'Inicio',
  academy: 'Academia EconLab',
  module: 'Lección',
  labs: 'Laboratorios Interactivos',
  'lab-stock-market': 'Stock Market Lab',
  'lab-business': 'Business Lab',
  'lab-marketing': 'Marketing Lab',
  'lab-economics': 'Economics Lab',
  'lab-wealth': 'Wealth Lab',
  'lab-wall-street': 'Wall Street Lab',
  tutor: 'Tutor Offline',
  study: 'Estudio y Progreso',
  settings: 'Ajustes y Copias de Seguridad',
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    route,
    activeModuleId,
    navigate,
    userData,
    isOffline,
    canInstallPwa,
    triggerPwaInstall,
    updatePreferences,
    timer,
    pauseTimer,
    resumeTimer,
  } = useApp();

  const dueCardsCount = Object.values(userData.flashcards).filter((c) => isCardDue(c)).length;
  const activeMod = route === 'module' ? getModuleById(activeModuleId) : undefined;
  const topTitle = activeMod ? `Módulo ${activeMod.number} · ${activeMod.shortTitle}` : ROUTE_TITLES[route];

  const isLabRoute = route === 'labs' || route.startsWith('lab-');
  const currentTheme = userData.preferences.theme;
  const prefersDark =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isEffectiveDark = currentTheme === 'dark' || (currentTheme === 'system' && prefersDark);

  const cycleTheme = () => {
    updatePreferences({ theme: isEffectiveDark ? 'light' : 'dark' });
  };

  const mins = Math.floor(timer.secondsRemaining / 60);
  const secs = String(timer.secondsRemaining % 60).padStart(2, '0');

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Saltar al contenido principal
      </a>

      {/* Desktop & iPad Sidebar */}
      <aside className="sidebar" aria-label="Navegación principal">
        <div className="sidebar-brand">
          <div className="brand-mark" aria-hidden="true">
            <TrendingUp size={20} strokeWidth={2.4} />
          </div>
          <div>
            <div className="brand-title">EconLab</div>
            <div className="brand-sub">Offline-First · v1.0</div>
          </div>
        </div>

        <nav className="stack-sm" style={{ gap: 2 }}>
          <div className="nav-section-label">Aprendizaje</div>
          <button
            className={`nav-item ${route === 'dashboard' ? 'active' : ''}`}
            onClick={() => navigate('dashboard')}
          >
            <Home size={18} />
            <span>Inicio</span>
          </button>
          <button
            className={`nav-item ${route === 'academy' || route === 'module' ? 'active' : ''}`}
            onClick={() => navigate('academy')}
          >
            <BookOpen size={18} />
            <span>Academia</span>
            <span className="nav-badge num">
              {userData.completedModules.length}/{CURRICULUM_MODULES.length}
            </span>
          </button>
          <button
            className={`nav-item ${route === 'tutor' ? 'active' : ''}`}
            onClick={() => navigate('tutor')}
          >
            <Compass size={18} />
            <span>Tutor Offline</span>
          </button>
          <button
            className={`nav-item ${route === 'study' ? 'active' : ''}`}
            onClick={() => navigate('study')}
          >
            <GraduationCap size={18} />
            <span>Estudio y SM-2</span>
            {dueCardsCount > 0 && <span className="nav-badge num">{dueCardsCount}</span>}
          </button>

          <div className="nav-section-label" style={{ marginTop: 8 }}>
            Laboratorios
          </div>
          <button
            className={`nav-item ${route === 'lab-stock-market' ? 'active' : ''}`}
            onClick={() => navigate('lab-stock-market')}
          >
            <LineChart size={18} />
            <span>Stock Market Lab</span>
          </button>
          <button
            className={`nav-item ${route === 'lab-business' ? 'active' : ''}`}
            onClick={() => navigate('lab-business')}
          >
            <Briefcase size={18} />
            <span>Business Lab</span>
          </button>
          <button
            className={`nav-item ${route === 'lab-marketing' ? 'active' : ''}`}
            onClick={() => navigate('lab-marketing')}
          >
            <Megaphone size={18} />
            <span>Marketing Lab</span>
          </button>
          <button
            className={`nav-item ${route === 'lab-economics' ? 'active' : ''}`}
            onClick={() => navigate('lab-economics')}
          >
            <Landmark size={18} />
            <span>Economics Lab</span>
          </button>
          <button
            className={`nav-item ${route === 'lab-wealth' ? 'active' : ''}`}
            onClick={() => navigate('lab-wealth')}
          >
            <Wallet size={18} />
            <span>Wealth Lab</span>
          </button>
          <button
            className={`nav-item ${route === 'lab-wall-street' ? 'active' : ''}`}
            onClick={() => navigate('lab-wall-street')}
          >
            <Building2 size={18} />
            <span>Wall Street Lab</span>
          </button>

          <div className="nav-section-label" style={{ marginTop: 8 }}>
            Sistema
          </div>
          <button
            className={`nav-item ${route === 'settings' ? 'active' : ''}`}
            onClick={() => navigate('settings')}
          >
            <Settings size={18} />
            <span>Ajustes y Backup</span>
          </button>
        </nav>

        <div style={{ marginTop: 'auto', paddingTop: 14 }}>
          <div className="card-subtle" style={{ padding: 12 }}>
            <div className="xs muted" style={{ fontWeight: 600 }}>
              100% Local y Offline
            </div>
            <div className="xs muted" style={{ marginTop: 3 }}>
              Sin suscripciones de IA, sin claves API y con datos en IndexedDB.
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <h1 className="topbar-title">{topTitle}</h1>
            {isOffline && (
              <span className="badge badge-amber" title="Modo sin conexión activo">
                <WifiOff size={13} /> Offline activo
              </span>
            )}
          </div>

          <div className="topbar-actions">
            {/* Compact Study Timer Widget */}
            {(timer.running || timer.secondsRemaining < timer.targetMinutes * 60) && (
              <button
                className="btn btn-sm"
                onClick={timer.running ? pauseTimer : resumeTimer}
                title="Temporizador de sesión de estudio"
              >
                {timer.running ? <Pause size={14} /> : <Play size={14} />}
                <span className="num">
                  {mins}:{secs}
                </span>
              </button>
            )}

            {canInstallPwa && (
              <button
                className="btn btn-primary btn-sm"
                onClick={() => void triggerPwaInstall()}
              >
                <Download size={14} /> Instalar App
              </button>
            )}

            <button
              className="btn btn-sm"
              onClick={cycleTheme}
              aria-label="Cambiar modo claro u oscuro"
              title="Cambiar tema claro/oscuro"
            >
              {isEffectiveDark ? <Sun size={15} /> : <Moon size={15} />}
              <span className="xs">{isEffectiveDark ? 'Claro' : 'Oscuro'}</span>
            </button>

            <button
              className="btn btn-sm btn-ghost"
              onClick={() => navigate('settings')}
              aria-label="Ajustes y respaldos"
            >
              <Settings size={16} />
            </button>
          </div>
        </header>

        <main id="main-content" className="page-content">
          {children}
        </main>
      </div>

      {/* iPhone / Mobile Bottom Navigation Bar */}
      <nav className="bottom-nav" aria-label="Navegación móvil">
        <button
          className={`bottom-nav-btn ${route === 'dashboard' ? 'active' : ''}`}
          onClick={() => navigate('dashboard')}
        >
          <Home size={20} />
          <span>Inicio</span>
        </button>
        <button
          className={`bottom-nav-btn ${route === 'academy' || route === 'module' ? 'active' : ''}`}
          onClick={() => navigate('academy')}
        >
          <BookOpen size={20} />
          <span>Academia</span>
        </button>
        <button
          className={`bottom-nav-btn ${isLabRoute ? 'active' : ''}`}
          onClick={() => navigate('labs')}
        >
          <FlaskConical size={20} />
          <span>Labs</span>
        </button>
        <button
          className={`bottom-nav-btn ${route === 'tutor' ? 'active' : ''}`}
          onClick={() => navigate('tutor')}
        >
          <Compass size={20} />
          <span>Tutor</span>
        </button>
        <button
          className={`bottom-nav-btn ${route === 'study' ? 'active' : ''}`}
          onClick={() => navigate('study')}
        >
          <GraduationCap size={20} />
          <span>Estudio</span>
        </button>
      </nav>
    </div>
  );
};
