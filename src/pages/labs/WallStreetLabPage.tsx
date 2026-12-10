import React, { useMemo, useState } from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import {
  SAMPLE_COMPANIES,
  computeCorporateRatios,
  computeDcfSensitivityMatrix,
  computeDcfValuation,
  computeIRR,
  computeNPV,
  computeStatements,
  computeWacc,
  type CompanyFinancials,
} from '../../engines/wallStreetEngine';

export const WallStreetLabPage: React.FC = () => {
  const [company, setCompany] = useState<CompanyFinancials>(() => ({ ...SAMPLE_COMPANIES[0] }));
  const [tab, setTab] = useState<'statements' | 'dcf' | 'projects'>('statements');

  // Project NPV / IRR evaluator state
  const [projRate, setProjRate] = useState(10);
  const [cashFlowsStr, setCashFlowsStr] = useState('-100000, 32000, 36000, 40000, 42000');

  const statements = useMemo(() => computeStatements(company), [company]);
  const ratios = useMemo(() => computeCorporateRatios(company), [company]);
  const wacc = useMemo(() => computeWacc(company), [company]);
  const dcf = useMemo(() => computeDcfValuation(company), [company]);
  const sensitivity = useMemo(() => computeDcfSensitivityMatrix(company), [company]);

  const parsedFlows = useMemo(
    () =>
      cashFlowsStr
        .split(',')
        .map((s) => Number(s.trim()))
        .filter((n) => !Number.isNaN(n)),
    [cashFlowsStr]
  );
  const projectNpv = useMemo(() => computeNPV(projRate, parsedFlows), [projRate, parsedFlows]);
  const projectIrr = useMemo(() => computeIRR(parsedFlows), [parsedFlows]);

  const patch = (key: keyof CompanyFinancials, val: number) => {
    setCompany((c) => ({ ...c, [key]: val }));
  };

  return (
    <div className="stack-lg">
      <div className="notice notice-info">
        <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} />
        <span className="small">
          <strong>Laboratorio educativo de análisis fundamental y valoración:</strong> Las empresas precargadas son <strong>casos ficticios ilustrativos</strong> (cifras en millones de USD) diseñados para practicar lectura contable, múltiplos, WACC, DCF y sensibilidad. Puedes editar cualquier supuesto en vivo.
        </span>
      </div>

      {/* Company Switcher & Tabs */}
      <div className="card stack-md">
        <div className="row-between">
          <div>
            <div className="row" style={{ marginBottom: 4 }}>
              <span className="badge badge-amber">{company.classification}</span>
              <span className="badge">{company.sector}</span>
            </div>
            <h2 className="h2" style={{ margin: 0 }}>
              {company.name} ({company.ticker})
            </h2>
            <p className="xs muted" style={{ margin: '3px 0 0' }}>
              {company.description}
            </p>
          </div>
          <div className="row">
            {SAMPLE_COMPANIES.map((sc) => (
              <button
                key={sc.id}
                className={`btn btn-sm ${company.id === sc.id ? 'btn-primary' : ''}`}
                onClick={() => setCompany({ ...sc })}
              >
                {sc.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="segmented">
          <button
            className={`segmented-btn ${tab === 'statements' ? 'active' : ''}`}
            onClick={() => setTab('statements')}
          >
            Estados Financieros y Ratios
          </button>
          <button
            className={`segmented-btn ${tab === 'dcf' ? 'active' : ''}`}
            onClick={() => setTab('dcf')}
          >
            WACC, DCF y Sensibilidad
          </button>
          <button
            className={`segmented-btn ${tab === 'projects' ? 'active' : ''}`}
            onClick={() => setTab('projects')}
          >
            VPN (NPV) y TIR (IRR)
          </button>
        </div>
      </div>

      {/* TAB 1: 3 STATEMENTS & RATIOS */}
      {tab === 'statements' && (
        <div className="stack-lg">
          <section className="grid-4">
            <div className="card">
              <div className="kpi-label">Capitalización / Valor Empresarial (EV)</div>
              <div className="kpi-value num">${ratios.marketCap}M</div>
              <div className="kpi-sub num">EV: ${ratios.enterpriseValue}M · EV/EBITDA: {ratios.evToEbitda ?? 'N/A'}x</div>
            </div>
            <div className="card">
              <div className="kpi-label">EPS / P/E / P/B</div>
              <div className="kpi-value num">${ratios.eps}</div>
              <div className="kpi-sub num">
                P/E: {ratios.peRatio ?? 'N/A'}x · P/B: {ratios.pbRatio ?? 'N/A'}x
              </div>
            </div>
            <div className="card">
              <div className="kpi-label">Rentabilidad (ROE / ROA / ROIC)</div>
              <div className="kpi-value num text-green">{ratios.roicPct}% ROIC</div>
              <div className="kpi-sub num">
                ROE: {ratios.roePct}% · ROA: {ratios.roaPct}%
              </div>
            </div>
            <div className="card">
              <div className="kpi-label">Liquidez y Endeudamiento</div>
              <div className="kpi-value num">{ratios.currentRatio}x</div>
              <div className="kpi-sub num">
                Deuda/Patrimonio: {ratios.debtToEquity}x · Deuda Neta/EBITDA: {ratios.netDebtToEbitda ?? 'N/A'}x
              </div>
            </div>
          </section>

          <div className="grid-3">
            {/* Income Statement */}
            <div className="card stack-sm">
              <h3 className="h3">Estado de Resultados ($M)</h3>
              <div className="field">
                <label>Ingresos (Ventas)</label>
                <input className="input num" type="number" value={company.revenue} onChange={(e) => patch('revenue', Number(e.target.value))} />
              </div>
              <div className="field">
                <label>Costo de Ventas (COGS)</label>
                <input className="input num" type="number" value={company.costOfGoodsSold} onChange={(e) => patch('costOfGoodsSold', Number(e.target.value))} />
              </div>
              <div className="field">
                <label>Gastos Operativos (OpEx)</label>
                <input className="input num" type="number" value={company.operatingExpenses} onChange={(e) => patch('operatingExpenses', Number(e.target.value))} />
              </div>
              <div className="card-subtle stack-sm xs">
                <div className="row-between"><span>Utilidad Bruta ({ratios.grossMarginPct}%)</span><strong className="num">${statements.grossProfit}M</strong></div>
                <div className="row-between"><span>EBITDA ({ratios.ebitdaMarginPct}%)</span><strong className="num">${statements.ebitda}M</strong></div>
                <div className="row-between"><span>EBIT ({ratios.operatingMarginPct}%)</span><strong className="num">${statements.ebit}M</strong></div>
                <div className="row-between"><span>Intereses / Impuestos ({company.taxRatePct}%)</span><strong className="num">-${company.interestExpense}M / -${statements.taxes}M</strong></div>
                <div className="row-between"><strong>Utilidad Neta ({ratios.netMarginPct}%)</strong><strong className="num text-green">${statements.netIncome}M</strong></div>
              </div>
            </div>

            {/* Balance Sheet */}
            <div className="card stack-sm">
              <div className="row-between">
                <h3 className="h3" style={{ margin: 0 }}>Balance General ($M)</h3>
                {statements.balanceSheetBalanced && (
                  <span className="badge badge-green">
                    <CheckCircle2 size={12} /> A = P + PN
                  </span>
                )}
              </div>
              <div className="field">
                <label>Efectivo y Equivalentes</label>
                <input className="input num" type="number" value={company.cashAndEquivalents} onChange={(e) => patch('cashAndEquivalents', Number(e.target.value))} />
              </div>
              <div className="field">
                <label>Deuda de Largo Plazo</label>
                <input className="input num" type="number" value={company.longTermDebt} onChange={(e) => patch('longTermDebt', Number(e.target.value))} />
              </div>
              <div className="card-subtle stack-sm xs">
                <div className="row-between"><span>Activos Corrientes</span><strong className="num">${statements.currentAssets}M</strong></div>
                <div className="row-between"><span>Activos No Corrientes</span><strong className="num">${company.nonCurrentAssets}M</strong></div>
                <div className="row-between"><strong>Total Activos</strong><strong className="num">${statements.totalAssets}M</strong></div>
                <div className="row-between"><span>Total Pasivos (Deuda: ${statements.totalDebt}M)</span><strong className="num">${statements.totalLiabilities}M</strong></div>
                <div className="row-between"><strong>Patrimonio Neto</strong><strong className="num text-accent">${statements.shareholdersEquity}M</strong></div>
              </div>
            </div>

            {/* Cash Flow & Market Inputs */}
            <div className="card stack-sm">
              <h3 className="h3">Flujo de Efectivo y Mercado ($M)</h3>
              <div className="field">
                <label>Flujo de Caja Operativo (OCF)</label>
                <input className="input num" type="number" value={company.operatingCashFlow} onChange={(e) => patch('operatingCashFlow', Number(e.target.value))} />
              </div>
              <div className="field">
                <label>Gasto de Capital (CapEx)</label>
                <input className="input num" type="number" value={company.capex} onChange={(e) => patch('capex', Number(e.target.value))} />
              </div>
              <div className="field">
                <label>Precio de acción simulado ($)</label>
                <input className="input num" type="number" step={0.5} value={company.sharePrice} onChange={(e) => patch('sharePrice', Math.max(0.5, Number(e.target.value)))} />
              </div>
              <div className="card-subtle stack-sm xs">
                <div className="row-between"><strong>Flujo de Caja Libre (FCF)</strong><strong className="num text-green">${statements.freeCashFlow}M</strong></div>
                <div className="row-between"><span>Dividendos pagados</span><strong className="num">-${company.dividendsPaid}M</strong></div>
                <div className="row-between"><span>Acciones en circulación</span><strong className="num">{company.sharesOutstanding}M</strong></div>
                <div className="row-between"><span>Cobertura de intereses (EBIT/Int.)</span><strong className="num">{ratios.interestCoverage ?? '∞'}x</strong></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: WACC, DCF & SENSITIVITY */}
      {tab === 'dcf' && (
        <div className="stack-lg">
          <div className="grid-sidebar">
            <div className="card stack-md">
              <h3 className="h2" style={{ margin: 0 }}>
                Valoración por Flujos de Caja Descontados (DCF)
              </h3>
              {!dcf.valid ? (
                <div className="notice notice-danger">{dcf.warning}</div>
              ) : (
                <>
                  <div className="grid-4">
                    <div className="card-subtle">
                      <div className="xs muted">WACC (CAPM)</div>
                      <div className="kpi-value num">{wacc.waccPct}%</div>
                      <div className="xs muted">Ke {wacc.costOfEquityPct}% · Kd(1-t) {wacc.afterTaxCostOfDebtPct}%</div>
                    </div>
                    <div className="card-subtle">
                      <div className="xs muted">Valor Intrínseco (Gordon)</div>
                      <div className="kpi-value num text-accent">${dcf.intrinsicSharePriceGordon}</div>
                      <div className="xs muted">Precio actual: ${company.sharePrice}</div>
                    </div>
                    <div className="card-subtle">
                      <div className="xs muted">Margen de Seguridad</div>
                      <div className={`kpi-value num ${dcf.marginOfSafetyPct >= 0 ? 'text-green' : 'text-red'}`}>
                        {dcf.marginOfSafetyPct >= 0 ? '+' : ''}
                        {dcf.marginOfSafetyPct}%
                      </div>
                    </div>
                    <div className="card-subtle">
                      <div className="xs muted">Cruce Múltiplo EV/EBITDA</div>
                      <div className="kpi-value num">${dcf.intrinsicSharePriceMultiple}</div>
                      <div className="xs muted">Salida {company.exitEvEbitdaMultiple}x</div>
                    </div>
                  </div>

                  <div className="table-wrap">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Año</th>
                          <th className="right">FCF Proyectado ($M)</th>
                          <th className="right">Factor Descuento</th>
                          <th className="right">Valor Presente ($M)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {dcf.projections.map((p) => (
                          <tr key={p.year}>
                            <td className="num">Año {p.year}</td>
                            <td className="right">${p.projectedFcf}M</td>
                            <td className="right">{p.discountFactor}</td>
                            <td className="right">${p.presentValueFcf}M</td>
                          </tr>
                        ))}
                        <tr>
                          <td><strong>Valor Terminal (Gordon)</strong></td>
                          <td className="right">${dcf.terminalValueGordon}M</td>
                          <td className="right">—</td>
                          <td className="right"><strong>${dcf.pvTerminalValueGordon}M</strong></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </div>

            <div className="card stack-md">
              <h3 className="h3">Supuestos WACC y Crecimiento</h3>
              <div className="field">
                <label>Tasa libre de riesgo (Rf): {company.riskFreeRatePct}%</label>
                <input type="range" min={1} max={8} step={0.1} value={company.riskFreeRatePct} onChange={(e) => patch('riskFreeRatePct', Number(e.target.value))} />
              </div>
              <div className="field">
                <label>Beta de la acción (β): {company.beta}</label>
                <input type="range" min={0.4} max={2.0} step={0.05} value={company.beta} onChange={(e) => patch('beta', Number(e.target.value))} />
              </div>
              <div className="field">
                <label>Prima de riesgo mercado (ERP): {company.equityRiskPremiumPct}%</label>
                <input type="range" min={3} max={9} step={0.25} value={company.equityRiskPremiumPct} onChange={(e) => patch('equityRiskPremiumPct', Number(e.target.value))} />
              </div>
              <div className="field">
                <label>Crecimiento FCF Años 1-5: {company.fcfGrowthYears1To5Pct}%</label>
                <input type="range" min={-5} max={25} step={0.5} value={company.fcfGrowthYears1To5Pct} onChange={(e) => patch('fcfGrowthYears1To5Pct', Number(e.target.value))} />
              </div>
              <div className="field">
                <label>Crecimiento perpetuo (g): {company.terminalGrowthPct}%</label>
                <input type="range" min={0.5} max={5.0} step={0.25} value={company.terminalGrowthPct} onChange={(e) => patch('terminalGrowthPct', Number(e.target.value))} />
              </div>
            </div>
          </div>

          {/* 2D Sensitivity Matrix */}
          <div className="card stack-md">
            <div>
              <h3 className="h2" style={{ marginBottom: 2 }}>
                Análisis de Sensibilidad (Valor por acción según WACC vs Crecimiento Perpetuo g)
              </h3>
              <p className="xs muted" style={{ margin: 0 }}>
                Verde indica valor intrínseco estimado superior al precio actual (${company.sharePrice}); rojo indica valoración inferior. Muestra lo sensible que es el DCF a pequeños cambios de supuestos.
              </p>
            </div>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>WACC \ g</th>
                    {sensitivity.growthSteps.map((g) => (
                      <th key={g} className="right">
                        g = {g}%
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sensitivity.cells.map((row, rIdx) => (
                    <tr key={sensitivity.waccSteps[rIdx]}>
                      <td>
                        <strong className="num">{sensitivity.waccSteps[rIdx]}%</strong>
                      </td>
                      {row.map((cell, cIdx) => {
                        const undervalued =
                          cell.intrinsicPrice !== null && cell.intrinsicPrice > company.sharePrice;
                        return (
                          <td
                            key={cIdx}
                            className="right"
                            style={{
                              background:
                                cell.intrinsicPrice === null
                                  ? 'var(--bg-surface-secondary)'
                                  : undervalued
                                    ? 'var(--green-soft)'
                                    : 'var(--red-soft)',
                              fontWeight: rIdx === 2 && cIdx === 2 ? 700 : 500,
                            }}
                          >
                            {cell.intrinsicPrice !== null ? `$${cell.intrinsicPrice.toFixed(2)}` : 'N/A'}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: NPV & IRR */}
      {tab === 'projects' && (
        <div className="grid-2">
          <div className="card stack-md">
            <h3 className="h2">Evaluación de Proyectos: VPN y TIR</h3>
            <div className="field">
              <label>Tasa de descuento / Costo de oportunidad (%): {projRate}%</label>
              <input type="range" min={1} max={30} step={0.5} value={projRate} onChange={(e) => setProjRate(Number(e.target.value))} />
            </div>
            <div className="field">
              <label htmlFor="cf-input">Flujos de caja separados por coma (t=0 inicial negativo, t=1, t=2...)</label>
              <input
                id="cf-input"
                className="input mono"
                value={cashFlowsStr}
                onChange={(e) => setCashFlowsStr(e.target.value)}
              />
            </div>
          </div>

          <div className="card stack-md">
            <h3 className="h2">Decisión financiera del proyecto</h3>
            <div className="grid-2">
              <div className="card-subtle">
                <div className="xs muted">Valor Presente Neto (VPN)</div>
                <div className={`kpi-value num ${projectNpv >= 0 ? 'text-green' : 'text-red'}`}>
                  ${projectNpv.toLocaleString('es-ES')}
                </div>
              </div>
              <div className="card-subtle">
                <div className="xs muted">Tasa Interna de Retorno (TIR)</div>
                <div className="kpi-value num">
                  {projectIrr !== null ? `${projectIrr}%` : 'No definida'}
                </div>
              </div>
            </div>
            <div className={`notice ${projectNpv > 0 ? 'notice-success' : 'notice-warn'} small`}>
              {projectNpv > 0
                ? `Con VPN positivo ($${projectNpv.toLocaleString('es-ES')}) y TIR (${projectIrr ?? 'N/A'}%) superior a la tasa exigida (${projRate}%), el proyecto crea valor bajo estos supuestos.`
                : `El proyecto destruye valor al descontarse al ${projRate}% (VPN ≤ 0). Revisa la inversión inicial, el riesgo o los flujos proyectados.`}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
