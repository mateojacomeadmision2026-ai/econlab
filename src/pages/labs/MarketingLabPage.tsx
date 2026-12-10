import React, { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Sparkles } from 'lucide-react';
import {
  CHANNEL_PRESETS,
  SEGMENT_MODIFIERS,
  evaluateABTest,
  optimizeBudgetAllocation,
  simulateCampaign,
  type AudienceSegmentId,
  type MarketingChannelId,
} from '../../engines/marketingEngine';
import { BarChart, FunnelChart } from '../../components/charts/InteractiveCharts';

export const MarketingLabPage: React.FC = () => {
  const [tab, setTab] = useState<'funnel' | 'ab' | 'optimizer'>('funnel');

  // Campaign simulator state
  const [channel, setChannel] = useState<MarketingChannelId>('social');
  const [segment, setSegment] = useState<AudienceSegmentId>('high_intent');
  const [budget, setBudget] = useState(2500);
  const [aov, setAov] = useState(65);
  const [grossMarginPct, setGrossMarginPct] = useState(42);
  const [retentionPct, setRetentionPct] = useState(72);
  const [ordersPerMonth, setOrdersPerMonth] = useState(0.5);

  const preset = CHANNEL_PRESETS[channel];
  const segMod = SEGMENT_MODIFIERS[segment];

  const campaign = useMemo(
    () =>
      simulateCampaign({
        channel,
        segment,
        budget,
        cpm: preset.cpm * segMod.cpmMult,
        ctrPct: preset.ctrPct * segMod.ctrMult,
        leadConversionPct: preset.leadConversionPct * segMod.convMult,
        salesConversionPct: preset.salesConversionPct,
        averageOrderValue: aov,
        grossMarginPct,
        affiliateCommissionPct: preset.affiliateCommissionPct,
        monthlyRetentionPct: retentionPct,
        ordersPerActiveMonth: ordersPerMonth,
      }),
    [channel, segment, budget, aov, grossMarginPct, retentionPct, ordersPerMonth, preset, segMod]
  );

  // A/B Testing state
  const [visA, setVisA] = useState(1500);
  const [convA, setConvA] = useState(52);
  const [visB, setVisB] = useState(1500);
  const [convB, setConvB] = useState(76);
  const abResult = useMemo(
    () => evaluateABTest({ visitorsA: visA, conversionsA: convA, visitorsB: visB, conversionsB: convB }),
    [visA, convA, visB, convB]
  );

  // Budget optimizer state
  const [totalOptBudget, setTotalOptBudget] = useState(8000);
  const optRows = useMemo(
    () => optimizeBudgetAllocation(totalOptBudget, grossMarginPct, aov),
    [totalOptBudget, grossMarginPct, aov]
  );

  return (
    <div className="stack-lg">
      <div className="card stack-md">
        <div className="row-between">
          <div>
            <h2 className="h2" style={{ marginBottom: 3 }}>
              Marketing Lab · Adquisición, Retención y Rentabilidad Real
            </h2>
            <p className="small muted" style={{ margin: 0 }}>
              Aprende a distinguir ingresos brutos, retorno publicitario (ROAS) y beneficio neto real tras margen bruto y comisiones.
            </p>
          </div>
          <div className="segmented">
            <button
              className={`segmented-btn ${tab === 'funnel' ? 'active' : ''}`}
              onClick={() => setTab('funnel')}
            >
              Campaña y Embudo
            </button>
            <button
              className={`segmented-btn ${tab === 'ab' ? 'active' : ''}`}
              onClick={() => setTab('ab')}
            >
              Pruebas A/B
            </button>
            <button
              className={`segmented-btn ${tab === 'optimizer' ? 'active' : ''}`}
              onClick={() => setTab('optimizer')}
            >
              Optimizador
            </button>
          </div>
        </div>
      </div>

      {tab === 'funnel' && (
        <>
          <div className="grid-sidebar">
            <div className="card stack-md">
              <h3 className="h3">Configuración de campaña</h3>
              <div className="grid-2">
                <div className="field">
                  <label htmlFor="mk-ch">Canal de adquisición</label>
                  <select
                    id="mk-ch"
                    className="select"
                    value={channel}
                    onChange={(e) => setChannel(e.target.value as MarketingChannelId)}
                  >
                    {Object.entries(CHANNEL_PRESETS).map(([k, v]) => (
                      <option key={k} value={k}>
                        {v.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="mk-seg">Segmento de consumidores</label>
                  <select
                    id="mk-seg"
                    className="select"
                    value={segment}
                    onChange={(e) => setSegment(e.target.value as AudienceSegmentId)}
                  >
                    {Object.entries(SEGMENT_MODIFIERS).map(([k, v]) => (
                      <option key={k} value={k}>
                        {v.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="field">
                <label htmlFor="mk-bud">
                  Presupuesto publicitario <strong className="num">${budget.toLocaleString('es-ES')}</strong>
                </label>
                <input
                  id="mk-bud"
                  type="range"
                  min={200}
                  max={15000}
                  step={100}
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                />
              </div>

              <div className="grid-2">
                <div className="field">
                  <label htmlFor="mk-aov">Ticket promedio (AOV $)</label>
                  <input
                    id="mk-aov"
                    className="input num"
                    type="number"
                    min={5}
                    value={aov}
                    onChange={(e) => setAov(Math.max(5, Number(e.target.value)))}
                  />
                </div>
                <div className="field">
                  <label htmlFor="mk-gm">
                    Margen bruto producto (%) <strong className="num">{grossMarginPct}%</strong>
                  </label>
                  <input
                    id="mk-gm"
                    type="range"
                    min={10}
                    max={90}
                    value={grossMarginPct}
                    onChange={(e) => setGrossMarginPct(Number(e.target.value))}
                  />
                </div>
                <div className="field">
                  <label htmlFor="mk-ret">
                    Retención mensual clientes <strong className="num">{retentionPct}%</strong>
                  </label>
                  <input
                    id="mk-ret"
                    type="range"
                    min={20}
                    max={95}
                    value={retentionPct}
                    onChange={(e) => setRetentionPct(Number(e.target.value))}
                  />
                </div>
                <div className="field">
                  <label htmlFor="mk-freq">Pedidos por mes activo</label>
                  <input
                    id="mk-freq"
                    className="input num"
                    type="number"
                    min={0.1}
                    max={5}
                    step={0.1}
                    value={ordersPerMonth}
                    onChange={(e) => setOrdersPerMonth(Math.max(0.1, Number(e.target.value)))}
                  />
                </div>
              </div>
            </div>

            <div className="card stack-md">
              <h3 className="h3">Embudo de conversión</h3>
              <FunnelChart
                stages={[
                  { label: 'Impresiones', count: campaign.impressions, rateNote: `CPM $${campaign.cpm}` },
                  { label: 'Clics', count: campaign.clicks, rateNote: `CTR ${campaign.ctrPct}% · CPC $${campaign.cpc}` },
                  { label: 'Prospectos (Leads)', count: campaign.leads, rateNote: 'Intención capturada' },
                  { label: 'Clientes nuevos', count: campaign.customers, rateNote: `CAC/CPA $${campaign.cac}` },
                ]}
              />
              <div className={`notice ${campaign.profitableOnFirstOrder ? 'notice-success' : 'notice-warn'}`}>
                {campaign.profitableOnFirstOrder ? <CheckCircle2 size={18} style={{ flexShrink: 0 }} /> : <AlertTriangle size={18} style={{ flexShrink: 0 }} />}
                <span className="xs">{campaign.diagnosticMessage}</span>
              </div>
            </div>
          </div>

          {/* Explicit Distinction: Revenue vs ROAS vs Net Profit */}
          <section className="grid-4">
            <div className="card">
              <div className="kpi-label">Ingresos Brutos</div>
              <div className="kpi-value num">${campaign.grossRevenue.toLocaleString('es-ES')}</div>
              <div className="kpi-sub">NO equivale a ganancia neta</div>
            </div>
            <div className="card">
              <div className="kpi-label">ROAS (vs Equilibrio)</div>
              <div className="kpi-value num">{campaign.roas.toFixed(2)}x</div>
              <div className="kpi-sub num">ROAS mínimo equilibrio: {campaign.breakEvenRoas.toFixed(2)}x</div>
            </div>
            <div className="card">
              <div className="kpi-label">Beneficio Neto (1er Pedido)</div>
              <div className={`kpi-value num ${campaign.netProfitFirstOrder >= 0 ? 'text-green' : 'text-red'}`}>
                {campaign.netProfitFirstOrder >= 0 ? '+' : ''}${campaign.netProfitFirstOrder.toFixed(2)}
              </div>
              <div className="kpi-sub num">ROI Neto real: {campaign.roiPct.toFixed(1)}%</div>
            </div>
            <div className="card">
              <div className="kpi-label">LTV / Relación LTV:CAC</div>
              <div className="kpi-value num">${campaign.ltv.toFixed(0)}</div>
              <div className="kpi-sub num">
                LTV:CAC = {campaign.ltvToCac.toFixed(2)}x · Payback {campaign.paybackMonths.toFixed(1)} meses
              </div>
            </div>
          </section>

          <div className="card stack-md">
            <h3 className="h3">Desglose financiero: Por qué ROAS ≠ Beneficio Neto</h3>
            <BarChart
              items={[
                { label: 'Ingresos Brutos', value: campaign.grossRevenue, color: 'var(--accent)' },
                { label: 'Margen Bruto', value: campaign.grossProfitBeforeAds, color: 'var(--teal)' },
                { label: 'Costo Marketing', value: -campaign.totalMarketingCost, color: 'var(--amber)' },
                {
                  label: 'Beneficio Neto',
                  value: campaign.netProfitFirstOrder,
                  color: campaign.netProfitFirstOrder >= 0 ? 'var(--green)' : 'var(--red)',
                },
              ]}
              unit="USD"
              ariaLabel="Comparación entre ingresos brutos, margen bruto, costo de marketing y beneficio neto"
            />
          </div>
        </>
      )}

      {tab === 'ab' && (
        <div className="grid-2">
          <div className="card stack-md">
            <h3 className="h2">Simulador de Prueba A/B (Prueba Z bilateral)</h3>
            <div className="grid-2">
              <div className="field">
                <label htmlFor="ab-va">Visitantes Variante A (Control)</label>
                <input id="ab-va" className="input num" type="number" min={1} value={visA} onChange={(e) => setVisA(Number(e.target.value))} />
              </div>
              <div className="field">
                <label htmlFor="ab-ca">Conversiones A</label>
                <input id="ab-ca" className="input num" type="number" min={0} value={convA} onChange={(e) => setConvA(Number(e.target.value))} />
              </div>
              <div className="field">
                <label htmlFor="ab-vb">Visitantes Variante B (Propuesta)</label>
                <input id="ab-vb" className="input num" type="number" min={1} value={visB} onChange={(e) => setVisB(Number(e.target.value))} />
              </div>
              <div className="field">
                <label htmlFor="ab-cb">Conversiones B</label>
                <input id="ab-cb" className="input num" type="number" min={0} value={convB} onChange={(e) => setConvB(Number(e.target.value))} />
              </div>
            </div>
          </div>

          <div className="card stack-md">
            <h3 className="h2">Resultado estadístico</h3>
            <div className="grid-2">
              <div className="card-subtle">
                <div className="xs muted">Tasa Variante A</div>
                <div className="kpi-value num">{abResult.rateAPct}%</div>
              </div>
              <div className="card-subtle">
                <div className="xs muted">Tasa Variante B</div>
                <div className="kpi-value num">{abResult.rateBPct}%</div>
              </div>
              <div className="card-subtle">
                <div className="xs muted">Mejora relativa</div>
                <div className={`kpi-value num ${abResult.relativeLiftPct >= 0 ? 'text-green' : 'text-red'}`}>
                  {abResult.relativeLiftPct >= 0 ? '+' : ''}
                  {abResult.relativeLiftPct}%
                </div>
              </div>
              <div className="card-subtle">
                <div className="xs muted">Valor p (Z = {abResult.zScore})</div>
                <div className="kpi-value num">{abResult.pValue.toFixed(4)}</div>
              </div>
            </div>
            <div className={`notice ${abResult.statisticallySignificant ? 'notice-success' : 'notice-warn'}`}>
              <span className="small">
                <strong>{abResult.winner}:</strong> {abResult.interpretation}
              </span>
            </div>
          </div>
        </div>
      )}

      {tab === 'optimizer' && (
        <div className="card stack-md">
          <div className="row-between">
            <div>
              <h3 className="h2" style={{ marginBottom: 2 }}>
                <Sparkles size={17} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                Optimizador de Presupuesto con Rendimientos Decrecientes
              </h3>
              <p className="xs muted" style={{ margin: 0 }}>
                Asigna marginalmente cada bloque de presupuesto al canal que maximiza la contribución neta antes de saturarse.
              </p>
            </div>
            <div className="field" style={{ width: 220 }}>
              <label htmlFor="opt-bud">Presupuesto total: ${totalOptBudget.toLocaleString('es-ES')}</label>
              <input
                id="opt-bud"
                type="range"
                min={1000}
                max={30000}
                step={500}
                value={totalOptBudget}
                onChange={(e) => setTotalOptBudget(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Canal</th>
                  <th className="right">Asignación Óptima</th>
                  <th className="right">Ingresos Est.</th>
                  <th className="right">ROAS Efectivo</th>
                  <th className="right">Beneficio Neto Est.</th>
                </tr>
              </thead>
              <tbody>
                {optRows.map((row) => (
                  <tr key={row.channel}>
                    <td><strong>{row.name}</strong></td>
                    <td className="right">${row.recommendedBudget.toLocaleString('es-ES')}</td>
                    <td className="right">${row.expectedRevenue.toLocaleString('es-ES')}</td>
                    <td className="right">{row.effectiveRoas.toFixed(2)}x</td>
                    <td className={`right ${row.expectedNetProfit >= 0 ? 'text-green' : 'text-red'}`}>
                      ${row.expectedNetProfit.toLocaleString('es-ES')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
