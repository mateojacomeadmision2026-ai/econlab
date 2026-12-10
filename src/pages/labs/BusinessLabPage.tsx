import React, { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, Building, Play, RefreshCw } from 'lucide-react';
import {
  BUSINESS_SECTORS,
  SUPPLIER_CONFIG,
  computeBusinessBreakEven,
  createBusinessSimulation,
  simulateBusinessMonth,
  type BusinessSectorId,
  type BusinessState,
  type SupplierTier,
} from '../../engines/businessEngine';
import { MultiLineChart } from '../../components/charts/InteractiveCharts';
import { useApp } from '../../context/AppContext';

export const BusinessLabPage: React.FC = () => {
  const { userData, saveSimulationState } = useApp();

  const [state, setState] = useState<BusinessState>(() => {
    const saved = userData.savedSimulations.business as BusinessState | undefined;
    if (saved && saved.sector && saved.competitors) return saved;
    return createBusinessSimulation({ companyName: 'Andes Café Artesanal', sector: 'cafeteria' });
  });

  // Setup inputs for new company
  const [newName, setNewName] = useState(state.companyName);
  const [newSector, setNewSector] = useState<BusinessSectorId>(state.sector);

  // Monthly executive decision controls
  const profile = BUSINESS_SECTORS[state.sector];
  const [price, setPrice] = useState(state.price);
  const [orderUnits, setOrderUnits] = useState(Math.round(profile.baseMonthlyMarketDemand * 0.7));
  const [supplier, setSupplier] = useState<SupplierTier>(state.supplier);
  const [employees, setEmployees] = useState(state.employees);
  const [salary, setSalary] = useState(state.salaryPerEmployee);
  const [marketingSpend, setMarketingSpend] = useState(state.marketingSpend);
  const [newLoan, setNewLoan] = useState(0);
  const [loanRepay, setLoanRepay] = useState(0);
  const [expand, setExpand] = useState(false);

  useEffect(() => {
    saveSimulationState('business', state);
  }, [state]);

  const estimatedUnitCost = profile.baseUnitCost * SUPPLIER_CONFIG[supplier].costMult;
  const estFixedCosts =
    profile.baseRentAndOverhead * (1 + (state.expansionLevel - 1) * 0.42) +
    employees * salary +
    marketingSpend +
    state.equipmentValue * 0.015 +
    state.debtBalance * (state.annualLoanRatePct / 100 / 12);

  const breakEvenPreview = useMemo(
    () => computeBusinessBreakEven(price, estimatedUnitCost, estFixedCosts),
    [price, estimatedUnitCost, estFixedCosts]
  );

  const latest = state.history[state.history.length - 1];

  const handleRunMonth = () => {
    const next = simulateBusinessMonth(state, {
      price,
      inventoryOrderUnits: orderUnits,
      supplier,
      employees,
      salaryPerEmployee: salary,
      marketingSpend,
      newLoanAmount: newLoan,
      loanRepaymentAmount: loanRepay,
      expandFacility: expand,
    });
    setState(next);
    setNewLoan(0);
    setLoanRepay(0);
    setExpand(false);
  };

  const handleCreateCompany = () => {
    const fresh = createBusinessSimulation({ companyName: newName, sector: newSector });
    const prof = BUSINESS_SECTORS[newSector];
    setState(fresh);
    setPrice(fresh.price);
    setOrderUnits(Math.round(prof.baseMonthlyMarketDemand * 0.7));
    setSupplier('estandar');
    setEmployees(fresh.employees);
    setSalary(fresh.salaryPerEmployee);
    setMarketingSpend(fresh.marketingSpend);
    setNewLoan(0);
    setLoanRepay(0);
    setExpand(false);
  };

  const historyChart = state.history.map((h) => ({
    label: `M${h.month}`,
    value: h.revenue,
    secondaryValue: h.netIncome,
    tertiaryValue: h.endingCash,
  }));

  return (
    <div className="stack-lg">
      {/* Company Creation / Reset */}
      <section className="card stack-md">
        <div className="row-between">
          <div>
            <h2 className="h2" style={{ marginBottom: 2 }}>
              <Building size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              {state.companyName} · Mes {state.month}
            </h2>
            <p className="xs muted" style={{ margin: 0 }}>
              Sector: {profile.name} — {profile.description}
            </p>
          </div>
          <span className={`badge ${state.bankrupt ? 'badge-red' : 'badge-green'}`}>
            {state.bankrupt ? 'En quiebra técnica' : `Nivel expansión ${state.expansionLevel} · Marca ${(state.brandEquity * 100).toFixed(0)}pts`}
          </span>
        </div>

        <div className="grid-3" style={{ alignItems: 'end' }}>
          <div className="field">
            <label htmlFor="biz-name">Nombre de nueva empresa</label>
            <input
              id="biz-name"
              className="input"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="biz-sector">Sector económico</label>
            <select
              id="biz-sector"
              className="select"
              value={newSector}
              onChange={(e) => setNewSector(e.target.value as BusinessSectorId)}
            >
              {Object.values(BUSINESS_SECTORS).map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
          <button className="btn" onClick={handleCreateCompany}>
            <RefreshCw size={15} /> Fundar / Reiniciar Empresa
          </button>
        </div>
      </section>

      {state.bankrupt && (
        <div className="notice notice-danger">
          <AlertTriangle size={20} style={{ flexShrink: 0 }} />
          <div>
            <strong>Empresa declarada en quiebra:</strong> {state.bankruptcyReason} Analiza tu punto de equilibrio, liquidez y deuda antes de fundar una nueva simulación.
          </div>
        </div>
      )}

      {/* Executive KPIs */}
      <section className="grid-4">
        <div className="card">
          <div className="kpi-label">Caja disponible</div>
          <div className={`kpi-value num ${state.cash < 2000 ? 'text-red' : ''}`}>
            ${state.cash.toLocaleString('es-ES', { minimumFractionDigits: 2 })}
          </div>
          <div className="kpi-sub num">Deuda bancaria: ${state.debtBalance.toLocaleString('es-ES')}</div>
        </div>
        <div className="card">
          <div className="kpi-label">Inventario en bodega</div>
          <div className="kpi-value num">{state.inventoryUnits.toLocaleString('es-ES')} u.</div>
          <div className="kpi-sub num">Costo prom.: ${state.inventoryAvgCost.toFixed(2)}/u</div>
        </div>
        <div className="card">
          <div className="kpi-label">Punto de equilibrio proyectado</div>
          <div className="kpi-value num">
            {Number.isFinite(breakEvenPreview.breakEvenUnits)
              ? `${breakEvenPreview.breakEvenUnits.toLocaleString('es-ES')} u.`
              : 'Imposible'}
          </div>
          <div className="kpi-sub num">
            Margen contrib.: ${breakEvenPreview.contributionMargin.toFixed(2)}/u · Fijos: ${Math.round(estFixedCosts).toLocaleString('es-ES')}
          </div>
        </div>
        <div className="card">
          <div className="kpi-label">Última utilidad neta / Liquidez</div>
          <div className={`kpi-value num ${(latest?.netIncome ?? 0) >= 0 ? 'text-green' : 'text-red'}`}>
            {latest ? `${latest.netIncome >= 0 ? '+' : ''}$${latest.netIncome.toFixed(2)}` : 'Sin meses'}
          </div>
          <div className="kpi-sub num">
            {latest
              ? `Margen Bruto ${latest.grossMarginPct}% · Ratio Corriente ${latest.currentRatio}x`
              : 'Ejecuta el Mes 1'}
          </div>
        </div>
      </section>

      {/* Decisions Panel + Market Monitor */}
      <div className="grid-sidebar">
        <div className="card stack-md">
          <h3 className="h2" style={{ margin: 0 }}>
            Decisiones operativas del Mes {state.month + 1}
          </h3>

          <div className="grid-2">
            <div className="field">
              <label htmlFor="biz-price">
                Precio de venta ($)
                <span className="num">Ref. sector: ${profile.referencePrice}</span>
              </label>
              <input
                id="biz-price"
                className="input num"
                type="number"
                min={0.5}
                step={0.5}
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
              />
            </div>

            <div className="field">
              <label htmlFor="biz-sup">
                Proveedor ({SUPPLIER_CONFIG[supplier].name})
                <span className="num">Costo/u: ${estimatedUnitCost.toFixed(2)}</span>
              </label>
              <select
                id="biz-sup"
                className="select"
                value={supplier}
                onChange={(e) => setSupplier(e.target.value as SupplierTier)}
              >
                {Object.entries(SUPPLIER_CONFIG).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v.name} (Calidad {Math.round(v.qualityFactor * 100)}%, Merma {(v.defectRate * 100).toFixed(1)}%)
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="biz-inv">
                Compra de inventario (unidades)
                <span className="num">Desembolso: ${(orderUnits * estimatedUnitCost).toFixed(0)}</span>
              </label>
              <input
                id="biz-inv"
                className="input num"
                type="number"
                min={0}
                step={50}
                value={orderUnits}
                onChange={(e) => setOrderUnits(Math.max(0, Number(e.target.value)))}
              />
            </div>

            <div className="field">
              <label htmlFor="biz-mkt">Presupuesto mensual de publicidad ($)</label>
              <input
                id="biz-mkt"
                className="input num"
                type="number"
                min={0}
                step={100}
                value={marketingSpend}
                onChange={(e) => setMarketingSpend(Math.max(0, Number(e.target.value)))}
              />
            </div>

            <div className="field">
              <label htmlFor="biz-emp">
                Empleados ({employees})
                <span className="num">Cap. laboral ≈ {Math.round(employees * profile.unitsPerEmployee)} u.</span>
              </label>
              <input
                id="biz-emp"
                type="range"
                min={1}
                max={20}
                value={employees}
                onChange={(e) => setEmployees(Number(e.target.value))}
              />
            </div>

            <div className="field">
              <label htmlFor="biz-sal">
                Salario mensual por empleado ($)
                <span className="num">Nómina: ${(employees * salary).toLocaleString('es-ES')}</span>
              </label>
              <input
                id="biz-sal"
                className="input num"
                type="number"
                min={Math.round(profile.baseSalary * 0.7)}
                step={25}
                value={salary}
                onChange={(e) => setSalary(Number(e.target.value))}
              />
            </div>

            <div className="field">
              <label htmlFor="biz-loan">
                Solicitar crédito ({state.annualLoanRatePct}% anual)
                <span className="num">Disp.: ${Math.max(0, state.creditLimit - state.debtBalance).toFixed(0)}</span>
              </label>
              <input
                id="biz-loan"
                className="input num"
                type="number"
                min={0}
                max={Math.max(0, state.creditLimit - state.debtBalance)}
                step={500}
                value={newLoan}
                onChange={(e) => setNewLoan(Math.max(0, Number(e.target.value)))}
              />
            </div>

            <div className="field">
              <label htmlFor="biz-repay">Amortizar deuda existente ($)</label>
              <input
                id="biz-repay"
                className="input num"
                type="number"
                min={0}
                max={state.debtBalance}
                step={500}
                value={loanRepay}
                onChange={(e) => setLoanRepay(Math.max(0, Number(e.target.value)))}
              />
            </div>
          </div>

          <label className="row small" style={{ cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={expand}
              disabled={state.cash < profile.expansionCost}
              onChange={(e) => setExpand(e.target.checked)}
            />
            Expandir instalaciones este mes (Costo: ${profile.expansionCost.toLocaleString('es-ES')} · +{profile.expansionCapacityBonus} u. capacidad)
          </label>

          <button
            className="btn btn-primary"
            disabled={state.bankrupt}
            onClick={handleRunMonth}
          >
            <Play size={16} /> Ejecutar Mes {state.month + 1}
          </button>
        </div>

        {/* Competitors & Latest Report */}
        <div className="stack-md">
          <div className="card stack-sm">
            <h3 className="h3">Competidores simulados</h3>
            {state.competitors.map((c) => (
              <div key={c.name} className="card-subtle row-between small">
                <div>
                  <strong>{c.name}</strong>
                  <div className="xs muted">Índice calidad: {Math.round(c.qualityIndex * 100)} pts</div>
                </div>
                <div className="right num">
                  <strong>${c.price.toFixed(2)}</strong>
                  <div className="xs muted">Mkt: ${c.marketingSpend}</div>
                </div>
              </div>
            ))}
          </div>

          {latest && (
            <div className="card stack-sm">
              <h3 className="h3">Resumen contable · Mes {latest.month}</h3>
              <div className="notice notice-info xs">{latest.eventNote}</div>
              <div className="stack-sm xs">
                <div className="row-between">
                  <span className="muted">Demanda / Vendidas</span>
                  <strong className="num">
                    {latest.marketDemand} u. / {latest.unitsSold} u. (Sin cubrir: {latest.unmetDemand})
                  </strong>
                </div>
                <div className="row-between">
                  <span className="muted">Ingresos</span>
                  <strong className="num">${latest.revenue.toLocaleString('es-ES')}</strong>
                </div>
                <div className="row-between">
                  <span className="muted">Costo de ventas (COGS)</span>
                  <strong className="num">-${latest.cogs.toLocaleString('es-ES')}</strong>
                </div>
                <div className="row-between">
                  <span className="muted">Costos fijos totales</span>
                  <strong className="num">-${latest.fixedCosts.toLocaleString('es-ES')}</strong>
                </div>
                <div className="row-between">
                  <span className="muted">Utilidad Operativa (EBIT)</span>
                  <strong className={`num ${latest.operatingIncome >= 0 ? 'text-green' : 'text-red'}`}>
                    ${latest.operatingIncome.toFixed(2)} ({latest.operatingMarginPct}%)
                  </strong>
                </div>
                <div className="row-between">
                  <span className="muted">Flujo de Caja Operativo</span>
                  <strong className={`num ${latest.operatingCashFlow >= 0 ? 'text-green' : 'text-red'}`}>
                    ${latest.operatingCashFlow.toFixed(2)}
                  </strong>
                </div>
                <div className="row-between">
                  <span className="muted">Patrimonio / Deuda-Patrimonio</span>
                  <strong className="num">
                    ${latest.endingEquity.toLocaleString('es-ES')} ({latest.debtToEquity}x)
                  </strong>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Multi-month Chart & History Table */}
      {state.history.length > 0 && (
        <div className="card stack-md">
          <h3 className="h2" style={{ margin: 0 }}>
            Evolución mensual: Ingresos, Utilidad Neta y Caja
          </h3>
          <MultiLineChart
            points={historyChart}
            primaryLabel="Ingresos"
            secondaryLabel="Utilidad Neta"
            tertiaryLabel="Caja Final"
            unit="USD"
            ariaLabel="Evolución financiera mensual de la empresa simulada"
          />
        </div>
      )}
    </div>
  );
};
