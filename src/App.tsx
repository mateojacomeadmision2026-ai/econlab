import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Layout } from './components/Layout';
import { DashboardPage } from './pages/DashboardPage';
import { AcademyPage } from './pages/AcademyPage';
import { ModuleDetailPage } from './pages/ModuleDetailPage';
import { LabsHubPage } from './pages/LabsHubPage';
import { StockMarketLabPage } from './pages/labs/StockMarketLabPage';
import { BusinessLabPage } from './pages/labs/BusinessLabPage';
import { MarketingLabPage } from './pages/labs/MarketingLabPage';
import { EconomicsLabPage } from './pages/labs/EconomicsLabPage';
import { WealthLabPage } from './pages/labs/WealthLabPage';
import { WallStreetLabPage } from './pages/labs/WallStreetLabPage';
import { TutorPage } from './pages/TutorPage';
import { StudyPage } from './pages/StudyPage';
import { SettingsPage } from './pages/SettingsPage';

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error?.message ?? 'Error inesperado de renderizado.' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="page-content">
          <div className="card stack-md">
            <h1 className="h2">Se detectó un problema temporal en EconLab</h1>
            <p className="muted small">{this.state.message}</p>
            <button className="btn btn-primary" onClick={() => window.location.reload()}>
              Recargar aplicación
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const RouterView: React.FC = () => {
  const { route, loaded } = useApp();

  if (!loaded) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: 48 }}>
        <div className="h3">Cargando almacenamiento offline de EconLab…</div>
        <p className="xs muted">Sincronizando IndexedDB local</p>
      </div>
    );
  }

  switch (route) {
    case 'dashboard':
      return <DashboardPage />;
    case 'academy':
      return <AcademyPage />;
    case 'module':
      return <ModuleDetailPage />;
    case 'labs':
      return <LabsHubPage />;
    case 'lab-stock-market':
      return <StockMarketLabPage />;
    case 'lab-business':
      return <BusinessLabPage />;
    case 'lab-marketing':
      return <MarketingLabPage />;
    case 'lab-economics':
      return <EconomicsLabPage />;
    case 'lab-wealth':
      return <WealthLabPage />;
    case 'lab-wall-street':
      return <WallStreetLabPage />;
    case 'tutor':
      return <TutorPage />;
    case 'study':
      return <StudyPage />;
    case 'settings':
      return <SettingsPage />;
    default:
      return <DashboardPage />;
  }
};

export const App: React.FC = () => {
  return (
    <AppErrorBoundary>
      <AppProvider>
        <Layout>
          <RouterView />
        </Layout>
      </AppProvider>
    </AppErrorBoundary>
  );
};

export default App;
