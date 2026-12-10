import React, { useMemo, useState } from 'react';
import { Info, Plus, Trash2 } from 'lucide-react';
import {
  analyzeDebtHealth,
  calculateCompoundInterest,
  calculateInflationImpact,
  calculateLoanAmortization,
  calculateRequiredMonthlySavings,
  calculateSimpleInterest,
  simulateRetirementScenarios,
} from '../../engines/wealthEngine';
import { DonutChart, MultiLineChart } from '../../components/charts/InteractiveCharts';
import { useApp } from '../../context/AppContext';

export const WealthLabPage: React.FC = () => {
  const {
    userData,
    updateWealthData,
    addBudgetEntry,
    removeBudgetEntry,
    addFinancialGoal,
    removeFinancialGoal,
  } = useApp();

  const [tab, setTab] = useState<'compound' | 'budget' | 'loans' | 'retirement'>('compound');

  // Compound & Simple + Inflation + Comparator
  const [principal, setPrincipal] = useState(5000);
  const [monthlyAdd, setMonthlyAdd] = useState(250);
  const [annualRate, setAnnualRate] = useState(8);
  const [compYears, setCompYears] = useState(15);
  const [inflationPct, setInflationPct] = useState(3);
  const [altRate, setAltRate] = useState(4.5);

  const simpleRes = useMemo(
    () => calculateSimpleInterest(principal, annualRate, compYears),
    [principal, annualRate, compYears]
  );
  const compoundRes = useMemo(
    () =>
      calculateCompoundInterest({
        initialCapital: principal,
        monthlyContribution: monthlyAdd,
        annualRatePct: annualRate,
        years: compYears,
        annualInflationPct: inflationPct,
      }),
    [principal, monthlyAdd, annualRate, compYears, inflationPct]
  );
  const altCompoundRes = useMemo(
    () =>
      calculateCompoundInterest({
        initialCapital: principal,
        monthlyContribution: monthlyAdd,
        annualRatePct: altRate,
        years: compYears,
        annualInflationPct: inflationPct,
      }),
    [principal, monthlyAdd, altRate, compYears, inflationPct]
  );
  const inflationRes = useMemo(
    () => calculateInflationImpact(principal, inflationPct, compYears),
    [principal, inflationPct, compYears]
  );

  // Budget & Emergency Fund form
  const [newBName, setNewBName] = useState('');
  const [newBCat, setNewBCat] = useState<'necesidades' | 'deseos' | 'ahorro'>('necesidades');
  const [newBAmt, setNewBAmt] = useState(100);
  const [monthlyDebt, setMonthlyDebt] = useState(320);

  const budgetTotals = useMemo(() => {
    const totals = { necesidades: 0, deseos: 0, ahorro: 0 };
    for (const e of userData.wealthData.budgetEntries) {
      totals[e.category] += e.amount;
    }
    const allocated = totals.necesidades + totals.deseos + totals.ahorro;
    return { ...totals, allocated };
  }, [userData.wealthData.budgetEntries]);

  const debtHealth = useMemo(
    () => analyzeDebtHealth(monthlyDebt, userData.wealthData.monthlyIncome),
    [monthlyDebt, userData.wealthData.monthlyIncome]
  );

  const emergencyTarget =
    Math.max(1, budgetTotals.necesidades) * userData.wealthData.targetEmergencyMonths;
  const emergencyMonthsCovered =
    budgetTotals.necesidades > 0
      ? userData.wealthData.emergencyFundBalance / budgetTotals.necesidades
      : 0;

  // Loans & Amortization
  const [loanPrincipal, setLoanPrincipal] = useState(25000);
  const [loanRate, setLoanRate] = useState(9.5);
  const [loanMonths, setLoanMonths] = useState(60);
  const [loanSystem, setLoanSystem] = useState<'frances' | 'aleman'>('frances');
  const [extraPay, setExtraPay] = useState(0);

  const loanRes = useMemo(
    () =>
      calculateLoanAmortization({
        principal: loanPrincipal,
        annualRatePct: loanRate,
        termMonths: loanMonths,
        system: loanSystem,
        extraMonthlyPayment: extraPay,
      }),
    [loanPrincipal, loanRate, loanMonths, loanSystem, extraPay]
  );

  // Retirement & Goals
  const [currAge, setCurrAge] = useState(28);
  const [retAge, setRetAge] = useState(65);
  const [retSavings, setRetSavings] = useState(6000);
  const [retMonthly, setRetMonthly] = useState(350);
  const [desiredMonthly, setDesiredMonthly] = useState(1800);
  const [baseRetRate, setBaseRetRate] = useState(7.0);

  const retScenarios = useMemo(
    () =>
      simulateRetirementScenarios({
        currentAge: currAge,
        retirementAge: retAge,
        currentSavings: retSavings,
        monthlyContribution: retMonthly,
        annualInflationPct: inflationPct,
        desiredMonthlyExpenseToday: desiredMonthly,
        baseReturnPct: baseRetRate,
      }),
    [currAge, retAge, retSavings, retMonthly, inflationPct, desiredMonthly, baseRetRate]
  );

  // New goal form
  const [gName, setGName] = useState('');
  const [gTarget, setGTarget] = useState(5000);
  const [gCurr, setGCurr] = useState(500);
  const [gMonths, setGMonths] = useState(24);
  const [gRate, setGRate] = useState(5);

  return (
    <div className="stack-lg">
      <div className="card row-between">
        <div>
          <h2 className="h2" style={{ marginBottom: 2 }}>
            Wealth Lab · Finanzas Personales y Planificación Patrimonial
          </h2>
          <p className="xs muted" style={{ margin: 0 }}>
            Fórmulas auditadas con pruebas unitarias. Tu presupuesto, fondo de emergencia y metas se guardan en IndexedDB.
          </p>
        </div>
        <div className="segmented">
          <button className={`segmented-btn ${tab === 'compound' ? 'active' : ''}`} onClick={() => setTab('compound')}>
            Interés e Inflación
          </button>
          <button className={`segmented-btn ${tab === 'budget' ? 'active' : ''}`} onClick={() => setTab('budget')}>
            Presupuesto y Deuda
          </button>
          <button className={`segmented-btn ${tab === 'loans' ? 'active' : ''}`} onClick={() => setTab('loans')}>
            Préstamos
          </button>
          <button className={`segmented-btn ${tab === 'retirement' ? 'active' : ''}`} onClick={() => setTab('retirement')}>
            Jubilación y Metas
          </button>
        </div>
      </div>

      {/* TAB 1: INTEREST, INFLATION & COMPARATOR */}
      {tab === 'compound' && (
        <div className="stack-lg">
          <div className="grid-sidebar">
            <div className="card stack-md">
              <h3 className="h2" style={{ margin: 0 }}>
                Simulador de Interés Compuesto, Inflación y Comparador
              </h3>
              <MultiLineChart
                points={compoundRes.schedule.map((pt, idx) => ({
                  label: `Año ${pt.year}`,
                  value: pt.nominalBalance,
                  secondaryValue: pt.realBalance,
                  tertiaryValue: altCompoundRes.schedule[idx]?.nominalBalance,
                }))}
                primaryLabel={`Opción A (${annualRate}% nominal)`}
                secondaryLabel={`Opción A Real (${inflationPct}% inf.)`}
                tertiaryLabel={`Opción B (${altRate}% nominal)`}
                unit="USD"
                ariaLabel="Crecimiento patrimonial nominal y real"
              />
              <div className="grid-4">
                <div className="card-subtle">
                  <div className="xs muted">Final Nominal (A)</div>
                  <div className="h3 num">${compoundRes.finalNominal.toLocaleString('es-ES')}</div>
                </div>
                <div className="card-subtle">
                  <div className="xs muted">Poder Adquisitivo Real</div>
                  <div className="h3 num text-accent">${compoundRes.finalReal.toLocaleString('es-ES')}</div>
                </div>
                <div className="card-subtle">
                  <div className="xs muted">Tasa Real (Fisher)</div>
                  <div className="h3 num">{compoundRes.realAnnualRatePct}%</div>
                </div>
                <div className="card-subtle">
                  <div className="xs muted">Interés Simple (sin aportes)</div>
                  <div className="h3 num">${simpleRes.finalAmount.toLocaleString('es-ES')}</div>
                </div>
              </div>
              <div className="notice notice-info small">
                <Info size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>
                  Erosión por inflación: ${principal.toLocaleString('es-ES')} sin invertir equivaldrán en {compYears} años a solo <strong className="num">${inflationRes.futurePurchasingPower.toLocaleString('es-ES')}</strong> de poder adquisitivo actual (-{inflationRes.purchasingPowerLossPct}%). Las tasas son supuestos matemáticos, nunca rendimientos garantizados.
                </span>
              </div>
            </div>

            <div className="card stack-md">
              <h3 className="h3">Parámetros</h3>
              <div className="field">
                <label>Capital inicial ($)</label>
                <input className="input num" type="number" min={0} step={500} value={principal} onChange={(e) => setPrincipal(Number(e.target.value))} />
              </div>
              <div className="field">
                <label>Aporte mensual ($)</label>
                <input className="input num" type="number" min={0} step={50} value={monthlyAdd} onChange={(e) => setMonthlyAdd(Number(e.target.value))} />
              </div>
              <div className="field">
                <label>Tasa anual Opción A: {annualRate}%</label>
                <input type="range" min={0} max={18} step={0.5} value={annualRate} onChange={(e) => setAnnualRate(Number(e.target.value))} />
              </div>
              <div className="field">
                <label>Tasa anual Opción B (comparador): {altRate}%</label>
                <input type="range" min={0} max={18} step={0.5} value={altRate} onChange={(e) => setAltRate(Number(e.target.value))} />
              </div>
              <div className="field">
                <label>Inflación anual estimada: {inflationPct}%</label>
                <input type="range" min={0} max={15} step={0.5} value={inflationPct} onChange={(e) => setInflationPct(Number(e.target.value))} />
              </div>
              <div className="field">
                <label>Horizonte (años): {compYears}</label>
                <input type="range" min={1} max={45} value={compYears} onChange={(e) => setCompYears(Number(e.target.value))} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: BUDGET, EMERGENCY FUND & DEBT */}
      {tab === 'budget' && (
        <div className="stack-lg">
          <div className="grid-2">
            <div className="card stack-md">
              <h3 className="h2" style={{ margin: 0 }}>
                Administrador de Presupuesto (Regla guía 50/30/20)
              </h3>
              <div className="field">
                <label>Ingreso mensual neto ($)</label>
                <input
                  className="input num"
                  type="number"
                  min={0}
                  step={100}
                  value={userData.wealthData.monthlyIncome}
                  onChange={(e) => updateWealthData({ monthlyIncome: Math.max(0, Number(e.target.value)) })}
                />
              </div>
              <DonutChart
                slices={[
                  {
                    label: `Necesidades ($${budgetTotals.necesidades})`,
                    value: budgetTotals.necesidades,
                    pct: budgetTotals.allocated > 0 ? (budgetTotals.necesidades / budgetTotals.allocated) * 100 : 0,
                  },
                  {
                    label: `Deseos ($${budgetTotals.deseos})`,
                    value: budgetTotals.deseos,
                    pct: budgetTotals.allocated > 0 ? (budgetTotals.deseos / budgetTotals.allocated) * 100 : 0,
                  },
                  {
                    label: `Ahorro/Inv. ($${budgetTotals.ahorro})`,
                    value: budgetTotals.ahorro,
                    pct: budgetTotals.allocated > 0 ? (budgetTotals.ahorro / budgetTotals.allocated) * 100 : 0,
                  },
                ]}
              />

              <div className="stack-sm">
                {userData.wealthData.budgetEntries.map((b) => (
                  <div key={b.id} className="row-between card-subtle small">
                    <span>
                      <strong>{b.name}</strong> <span className="badge">{b.category}</span>
                    </span>
                    <div className="row">
                      <strong className="num">${b.amount}</strong>
                      <button className="btn btn-sm btn-ghost" onClick={() => removeBudgetEntry(b.id)} aria-label="Eliminar partida">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <form
                className="row"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newBName.trim() || newBAmt <= 0) return;
                  addBudgetEntry({ name: newBName.trim(), category: newBCat, amount: newBAmt });
                  setNewBName('');
                }}
              >
                <input
                  className="input"
                  style={{ flex: 2, minWidth: 140 }}
                  placeholder="Nueva partida..."
                  value={newBName}
                  onChange={(e) => setNewBName(e.target.value)}
                />
                <select className="select" style={{ flex: 1 }} value={newBCat} onChange={(e) => setNewBCat(e.target.value as 'necesidades' | 'deseos' | 'ahorro')}>
                  <option value="necesidades">Necesidades</option>
                  <option value="deseos">Deseos</option>
                  <option value="ahorro">Ahorro</option>
                </select>
                <input
                  className="input num"
                  style={{ width: 95 }}
                  type="number"
                  min={1}
                  value={newBAmt}
                  onChange={(e) => setNewBAmt(Number(e.target.value))}
                />
                <button type="submit" className="btn btn-primary btn-sm">
                  <Plus size={14} /> Añadir
                </button>
              </form>
            </div>

            <div className="stack-md">
              <div className="card stack-md">
                <h3 className="h2" style={{ margin: 0 }}>
                  Fondo de Emergencia
                </h3>
                <div className="grid-2">
                  <div className="field">
                    <label>Saldo líquido actual ($)</label>
                    <input
                      className="input num"
                      type="number"
                      min={0}
                      step={100}
                      value={userData.wealthData.emergencyFundBalance}
                      onChange={(e) =>
                        updateWealthData({ emergencyFundBalance: Math.max(0, Number(e.target.value)) })
                      }
                    />
                  </div>
                  <div className="field">
                    <label>Meta (meses de gastos esenciales)</label>
                    <input
                      className="input num"
                      type="number"
                      min={3}
                      max={12}
                      value={userData.wealthData.targetEmergencyMonths}
                      onChange={(e) =>
                        updateWealthData({ targetEmergencyMonths: Math.max(1, Number(e.target.value)) })
                      }
                    />
                  </div>
                </div>
                <div className="row-between small">
                  <span>
                    Cobertura actual: <strong className="num">{emergencyMonthsCovered.toFixed(1)} meses</strong>
                  </span>
                  <span className="muted num">Meta: ${emergencyTarget.toLocaleString('es-ES')}</span>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${Math.min(100, (userData.wealthData.emergencyFundBalance / Math.max(1, emergencyTarget)) * 100)}%`,
                      background: emergencyMonthsCovered >= userData.wealthData.targetEmergencyMonths ? 'var(--green)' : 'var(--accent)',
                    }}
                  />
                </div>
              </div>

              <div className="card stack-md">
                <h3 className="h2" style={{ margin: 0 }}>
                  Análisis de Endeudamiento (DTI)
                </h3>
                <div className="field">
                  <label>Cuotas mensuales totales de deudas ($)</label>
                  <input
                    className="input num"
                    type="number"
                    min={0}
                    step={25}
                    value={monthlyDebt}
                    onChange={(e) => setMonthlyDebt(Math.max(0, Number(e.target.value)))}
                  />
                </div>
                <div className="row-between">
                  <span className="kpi-value num">{debtHealth.debtToIncomePct}%</span>
                  <span
                    className={`badge ${
                      debtHealth.status === 'Saludable'
                        ? 'badge-green'
                        : debtHealth.status === 'Precaución'
                          ? 'badge-amber'
                          : 'badge-red'
                    }`}
                  >
                    {debtHealth.status}
                  </span>
                </div>
                <p className="small muted" style={{ margin: 0 }}>
                  {debtHealth.recommendation}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: LOANS & AMORTIZATION */}
      {tab === 'loans' && (
        <div className="grid-sidebar">
          <div className="card stack-md">
            <h3 className="h2" style={{ margin: 0 }}>
              Tabla de Amortización ({loanSystem === 'frances' ? 'Sistema Francés · Cuota fija' : 'Sistema Alemán · Capital fijo'})
            </h3>
            <div className="grid-4">
              <div className="card-subtle">
                <div className="xs muted">Primera Cuota</div>
                <div className="h3 num">${loanRes.firstMonthlyPayment.toFixed(2)}</div>
              </div>
              <div className="card-subtle">
                <div className="xs muted">Total Intereses</div>
                <div className="h3 num text-red">${loanRes.totalInterest.toLocaleString('es-ES')}</div>
              </div>
              <div className="card-subtle">
                <div className="xs muted">Total Pagado</div>
                <div className="h3 num">${loanRes.totalPaid.toLocaleString('es-ES')}</div>
              </div>
              <div className="card-subtle">
                <div className="xs muted">Plazo Efectivo</div>
                <div className="h3 num">{loanRes.monthsActual} meses</div>
              </div>
            </div>

            <div className="table-wrap" style={{ maxHeight: 340, overflowY: 'auto' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Mes</th>
                    <th className="right">Cuota</th>
                    <th className="right">Capital</th>
                    <th className="right">Interés</th>
                    <th className="right">Abono Extra</th>
                    <th className="right">Saldo Restante</th>
                  </tr>
                </thead>
                <tbody>
                  {loanRes.schedule.map((row) => (
                    <tr key={row.month}>
                      <td className="num">{row.month}</td>
                      <td className="right">${row.payment.toFixed(2)}</td>
                      <td className="right">${row.principalPaid.toFixed(2)}</td>
                      <td className="right text-red">${row.interestPaid.toFixed(2)}</td>
                      <td className="right text-green">${row.extraPayment.toFixed(2)}</td>
                      <td className="right">${row.remainingBalance.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card stack-md">
            <h3 className="h3">Configuración del préstamo</h3>
            <div className="segmented" style={{ width: '100%' }}>
              <button
                className={`segmented-btn ${loanSystem === 'frances' ? 'active' : ''}`}
                style={{ flex: 1 }}
                onClick={() => setLoanSystem('frances')}
              >
                Francés
              </button>
              <button
                className={`segmented-btn ${loanSystem === 'aleman' ? 'active' : ''}`}
                style={{ flex: 1 }}
                onClick={() => setLoanSystem('aleman')}
              >
                Alemán
              </button>
            </div>
            <div className="field">
              <label>Monto del préstamo ($)</label>
              <input className="input num" type="number" min={500} step={1000} value={loanPrincipal} onChange={(e) => setLoanPrincipal(Number(e.target.value))} />
            </div>
            <div className="field">
              <label>Tasa de interés anual (%): {loanRate}%</label>
              <input type="range" min={1} max={30} step={0.5} value={loanRate} onChange={(e) => setLoanRate(Number(e.target.value))} />
            </div>
            <div className="field">
              <label>Plazo (meses): {loanMonths}</label>
              <input type="range" min={6} max={360} step={6} value={loanMonths} onChange={(e) => setLoanMonths(Number(e.target.value))} />
            </div>
            <div className="field">
              <label>Abono extra mensual a capital ($)</label>
              <input className="input num" type="number" min={0} step={25} value={extraPay} onChange={(e) => setExtraPay(Math.max(0, Number(e.target.value)))} />
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: RETIREMENT & GOALS */}
      {tab === 'retirement' && (
        <div className="stack-lg">
          <div className="grid-sidebar">
            <div className="card stack-md">
              <h3 className="h2" style={{ margin: 0 }}>
                Simulador de Jubilación · 3 Escenarios (Poder adquisitivo real)
              </h3>
              <div className="grid-3">
                {retScenarios.map((sc) => (
                  <div key={sc.label} className="card-subtle stack-sm">
                    <div className="row-between">
                      <strong>{sc.label}</strong>
                      <span className="badge">{sc.annualNominalReturnPct}% nom.</span>
                    </div>
                    <div className="kpi-value num">${sc.finalReal.toLocaleString('es-ES', { maximumFractionDigits: 0 })}</div>
                    <div className="xs muted">
                      Renta mensual real (regla 4%):{' '}
                      <strong className={sc.coversDesiredExpense ? 'text-green' : 'text-amber'}>
                        ${sc.estimatedMonthlyIncomeReal.toLocaleString('es-ES')}/mes
                      </strong>
                    </div>
                  </div>
                ))}
              </div>
              <MultiLineChart
                points={retScenarios[1].schedule.map((pt, idx) => ({
                  label: `Edad ${currAge + pt.year}`,
                  value: retScenarios[1].schedule[idx]?.realBalance ?? 0,
                  secondaryValue: retScenarios[2].schedule[idx]?.realBalance ?? 0,
                  tertiaryValue: retScenarios[0].schedule[idx]?.realBalance ?? 0,
                }))}
                primaryLabel="Escenario Intermedio (Real)"
                secondaryLabel="Optimista (Real)"
                tertiaryLabel="Desfavorable (Real)"
                unit="USD"
                ariaLabel="Escenarios de jubilación ajustados por inflación"
              />
            </div>

            <div className="card stack-md">
              <h3 className="h3">Parámetros de retiro</h3>
              <div className="grid-2">
                <div className="field">
                  <label>Edad actual</label>
                  <input className="input num" type="number" min={18} max={75} value={currAge} onChange={(e) => setCurrAge(Number(e.target.value))} />
                </div>
                <div className="field">
                  <label>Edad jubilación</label>
                  <input className="input num" type="number" min={currAge + 1} max={85} value={retAge} onChange={(e) => setRetAge(Number(e.target.value))} />
                </div>
              </div>
              <div className="field">
                <label>Ahorro actual ($)</label>
                <input className="input num" type="number" min={0} step={500} value={retSavings} onChange={(e) => setRetSavings(Number(e.target.value))} />
              </div>
              <div className="field">
                <label>Aporte mensual ($)</label>
                <input className="input num" type="number" min={0} step={50} value={retMonthly} onChange={(e) => setRetMonthly(Number(e.target.value))} />
              </div>
              <div className="field">
                <label>Gasto mensual deseado hoy ($)</label>
                <input className="input num" type="number" min={200} step={100} value={desiredMonthly} onChange={(e) => setDesiredMonthly(Number(e.target.value))} />
              </div>
              <div className="field">
                <label>Retorno intermedio nominal (%): {baseRetRate}%</label>
                <input type="range" min={3} max={12} step={0.5} value={baseRetRate} onChange={(e) => setBaseRetRate(Number(e.target.value))} />
              </div>
            </div>
          </div>

          {/* Financial Goals Planner */}
          <div className="card stack-md">
            <h3 className="h2" style={{ margin: 0 }}>
              Planificador de Metas Financieras (Guardado en IndexedDB)
            </h3>
            <div className="grid-2">
              {userData.wealthData.goals.map((g) => {
                const calc = calculateRequiredMonthlySavings({
                  targetAmount: g.targetAmount,
                  currentAmount: g.currentAmount,
                  monthsRemaining: g.monthsRemaining,
                  annualReturnPct: g.annualReturnPct,
                });
                const pct = Math.min(100, (g.currentAmount / Math.max(1, g.targetAmount)) * 100);
                return (
                  <div key={g.id} className="card-subtle stack-sm">
                    <div className="row-between">
                      <strong>{g.name}</strong>
                      <button className="btn btn-sm btn-ghost" onClick={() => removeFinancialGoal(g.id)} aria-label="Eliminar meta">
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: `${pct}%` }} />
                    </div>
                    <div className="row-between xs muted">
                      <span className="num">
                        ${g.currentAmount.toLocaleString('es-ES')} / ${g.targetAmount.toLocaleString('es-ES')} ({g.monthsRemaining}m)
                      </span>
                      <strong className="text-accent num">Ahorrar ${calc.requiredMonthly}/mes</strong>
                    </div>
                  </div>
                );
              })}
            </div>

            <form
              className="grid-4"
              style={{ alignItems: 'end' }}
              onSubmit={(e) => {
                e.preventDefault();
                if (!gName.trim()) return;
                addFinancialGoal({
                  name: gName.trim(),
                  targetAmount: gTarget,
                  currentAmount: gCurr,
                  monthsRemaining: gMonths,
                  annualReturnPct: gRate,
                });
                setGName('');
              }}
            >
              <div className="field">
                <label>Nombre de meta</label>
                <input className="input" placeholder="Ej. Maestría o entrada vivienda" value={gName} onChange={(e) => setGName(e.target.value)} />
              </div>
              <div className="field">
                <label>Objetivo ($) / Actual ($)</label>
                <div className="row" style={{ gap: 6 }}>
                  <input className="input num" type="number" min={100} value={gTarget} onChange={(e) => setGTarget(Number(e.target.value))} />
                  <input className="input num" type="number" min={0} value={gCurr} onChange={(e) => setGCurr(Number(e.target.value))} />
                </div>
              </div>
              <div className="field">
                <label>Plazo (meses) / Retorno (%)</label>
                <div className="row" style={{ gap: 6 }}>
                  <input className="input num" type="number" min={1} value={gMonths} onChange={(e) => setGMonths(Number(e.target.value))} />
                  <input className="input num" type="number" min={0} step={0.5} value={gRate} onChange={(e) => setGRate(Number(e.target.value))} />
                </div>
              </div>
              <button type="submit" className="btn btn-primary">
                <Plus size={15} /> Guardar Meta
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
