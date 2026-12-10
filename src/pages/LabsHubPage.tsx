import React from 'react';
import {
  Briefcase,
  Building2,
  Landmark,
  LineChart,
  Megaphone,
  Wallet,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { AppRoute } from '../types';

export const LabsHubPage: React.FC = () => {
  const { navigate } = useApp();

  const labs: Array<{
    route: AppRoute;
    title: string;
    tag: string;
    description: string;
    highlights: string[];
    icon: React.ReactNode;
    color: string;
  }> = [
    {
      route: 'lab-stock-market',
      title: 'Stock Market Lab',
      tag: 'Simulador bursátil sintético',
      description:
        'Opera acciones ficticias, ETF y bonos sintéticos con velas japonesas, órdenes de mercado y límite, dividendos, comisiones y semillas reproducibles.',
      highlights: ['Velas OHLC y SMA', 'Escenarios y crisis', 'Volatilidad y Drawdown'],
      icon: <LineChart size={22} />,
      color: 'var(--accent)',
    },
    {
      route: 'lab-business',
      title: 'Business Lab',
      tag: 'Simulador empresarial',
      description:
        'Dirige una empresa mes a mes: define precios, inventario, proveedores, personal, marketing, créditos, punto de equilibrio y solvencia frente a competidores.',
      highlights: ['Costos fijos y variables', 'Flujo de caja y solvencia', 'Competidores simulados'],
      icon: <Briefcase size={22} />,
      color: 'var(--green)',
    },
    {
      route: 'lab-marketing',
      title: 'Marketing Lab',
      tag: 'Economía de adquisición',
      description:
        'Modela embudos, CTR, CPC, CPM, CPA, LTV/CAC, pruebas A/B con significancia estadística y distingue claramente ingresos, ROAS y beneficio neto.',
      highlights: ['ROAS vs Beneficio neto', 'Pruebas A/B (Z-test)', 'Optimizador de presupuesto'],
      icon: <Megaphone size={22} />,
      color: 'var(--purple)',
    },
    {
      route: 'lab-economics',
      title: 'Economics Lab',
      tag: 'Micro, Macro y Dolarización',
      description:
        'Manipula curvas de oferta y demanda, elasticidad, impuestos, aranceles, monopolios, externalidades, política fiscal/monetaria y transmisión en economías dolarizadas.',
      highlights: ['Equilibrio y DWL', 'IS-MP / Phillips / Okun', 'Laboratorio de dolarización'],
      icon: <Landmark size={22} />,
      color: 'var(--amber)',
    },
    {
      route: 'lab-wealth',
      title: 'Wealth Lab',
      tag: 'Finanzas personales',
      description:
        'Gestiona presupuestos, fondo de emergencia, interés simple y compuesto, amortización francesa/alemana, inflación real, metas y escenarios de jubilación.',
      highlights: ['Tablas de amortización', 'Rentabilidad real Fisher', '3 escenarios de retiro'],
      icon: <Wallet size={22} />,
      color: 'var(--teal)',
    },
    {
      route: 'lab-wall-street',
      title: 'Wall Street Lab',
      tag: 'Análisis y valoración',
      description:
        'Analiza Balance, Estado de Resultados y Flujo de Efectivo, calcula EPS, P/E, P/B, ROE, ROA, ROIC, WACC, DCF, VPN, TIR y matriz de sensibilidad 2D.',
      highlights: ['3 estados financieros', 'Valoración DCF y WACC', 'VPN, TIR y sensibilidad'],
      icon: <Building2 size={22} />,
      color: 'var(--red)',
    },
  ];

  return (
    <div className="stack-lg">
      <div className="card">
        <h2 className="h2">Laboratorios Interactivos EconLab</h2>
        <p className="small muted" style={{ margin: 0 }}>
          Todos los simuladores funcionan 100% sin conexión con motores matemáticos verificados mediante pruebas unitarias. Los precios y casos ficticios están etiquetados explícitamente para fines educativos.
        </p>
      </div>

      <div className="grid-2">
        {labs.map((lab) => (
          <article
            key={lab.route}
            className="card card-interactive stack-md"
            onClick={() => navigate(lab.route)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') navigate(lab.route);
            }}
          >
            <div className="row-between">
              <div className="row">
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 12,
                    display: 'grid',
                    placeItems: 'center',
                    background: 'var(--bg-surface-secondary)',
                    color: lab.color,
                  }}
                >
                  {lab.icon}
                </div>
                <div>
                  <h3 className="h3" style={{ margin: 0 }}>
                    {lab.title}
                  </h3>
                  <span className="xs muted">{lab.tag}</span>
                </div>
              </div>
              <span className="btn btn-sm btn-primary">Abrir</span>
            </div>
            <p className="small muted" style={{ margin: 0 }}>
              {lab.description}
            </p>
            <div className="row">
              {lab.highlights.map((h) => (
                <span key={h} className="badge">
                  {h}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
