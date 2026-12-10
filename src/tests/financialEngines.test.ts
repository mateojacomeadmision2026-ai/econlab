import { describe, expect, it } from 'vitest';
import {
  analyzeDebtHealth,
  calculateCompoundInterest,
  calculateInflationImpact,
  calculateLoanAmortization,
  calculateRealReturnPct,
  calculateRequiredMonthlySavings,
  calculateSimpleInterest,
  simulateRetirementScenarios,
} from '../engines/wealthEngine';
import {
  SAMPLE_COMPANIES,
  computeCorporateRatios,
  computeDcfSensitivityMatrix,
  computeDcfValuation,
  computeIRR,
  computeNPV,
  computeStatements,
  computeWacc,
} from '../engines/wallStreetEngine';

describe('Wealth Lab — Fórmulas financieras verificables', () => {
  it('calcula interés simple correctamente', () => {
    const res = calculateSimpleInterest(10000, 8, 5);
    expect(res.interestEarned).toBe(4000);
    expect(res.finalAmount).toBe(14000);
    expect(res.effectiveTotalReturnPct).toBe(40);
  });

  it('calcula ecuación exacta de Fisher para rentabilidad real', () => {
    // (1.10 / 1.04) - 1 = 0.057692 -> 5.77%
    expect(calculateRealReturnPct(10, 4)).toBe(5.77);
    expect(calculateRealReturnPct(5, 5)).toBe(0);
  });

  it('calcula interés compuesto con capitalización mensual y ajuste por inflación', () => {
    const res = calculateCompoundInterest({
      initialCapital: 1000,
      monthlyContribution: 0,
      annualRatePct: 12,
      years: 1,
      compoundingPerYear: 12,
      annualInflationPct: 3,
    });
    // (1 + 0.01)^12 = 1.126825 -> 1126.83
    expect(res.finalNominal).toBeCloseTo(1126.83, 1);
    expect(res.effectiveAnnualRatePct).toBeCloseTo(12.68, 1);
    expect(res.finalReal).toBeLessThan(res.finalNominal);
  });

  it('calcula amortización francesa y alemana y verifica reducción de intereses con abono extra', () => {
    const french = calculateLoanAmortization({
      principal: 20000,
      annualRatePct: 12,
      termMonths: 24,
      system: 'frances',
    });
    expect(french.monthsActual).toBe(24);
    expect(french.schedule[french.schedule.length - 1].remainingBalance).toBe(0);
    // Monthly rate 1%, 24 months: payment ≈ 941.47
    expect(french.firstMonthlyPayment).toBeCloseTo(941.47, 1);

    const german = calculateLoanAmortization({
      principal: 20000,
      annualRatePct: 12,
      termMonths: 24,
      system: 'aleman',
    });
    expect(german.firstMonthlyPayment).toBeGreaterThan(german.lastMonthlyPayment);
    expect(german.totalInterest).toBeLessThan(french.totalInterest);

    const frenchWithExtra = calculateLoanAmortization({
      principal: 20000,
      annualRatePct: 12,
      termMonths: 24,
      system: 'frances',
      extraMonthlyPayment: 200,
    });
    expect(frenchWithExtra.monthsActual).toBeLessThan(24);
    expect(frenchWithExtra.totalInterest).toBeLessThan(french.totalInterest);
  });

  it('calcula erosión inflacionaria y ahorro mensual requerido para metas', () => {
    const inf = calculateInflationImpact(10000, 5, 10);
    // 10000 / 1.05^10 ≈ 6139.13
    expect(inf.futurePurchasingPower).toBeCloseTo(6139.13, 1);
    expect(inf.equivalentFutureCost).toBeCloseTo(16288.95, 1);

    const goal = calculateRequiredMonthlySavings({
      targetAmount: 12000,
      currentAmount: 0,
      monthsRemaining: 12,
      annualReturnPct: 0,
    });
    expect(goal.requiredMonthly).toBe(1000);
  });

  it('ordena correctamente escenarios de jubilación y evalúa DTI', () => {
    const scenarios = simulateRetirementScenarios({
      currentAge: 30,
      retirementAge: 60,
      currentSavings: 5000,
      monthlyContribution: 300,
      annualInflationPct: 3,
      desiredMonthlyExpenseToday: 1500,
    });
    expect(scenarios).toHaveLength(3);
    expect(scenarios[0].finalReal).toBeLessThan(scenarios[1].finalReal);
    expect(scenarios[1].finalReal).toBeLessThan(scenarios[2].finalReal);

    expect(analyzeDebtHealth(300, 2000).status).toBe('Saludable');
    expect(analyzeDebtHealth(600, 2000).status).toBe('Precaución');
    expect(analyzeDebtHealth(900, 2000).status).toBe('Riesgo elevado');
  });
});

describe('Wall Street Lab — Contabilidad, Ratios, WACC, DCF, VPN y TIR', () => {
  it('mantiene identidad contable Activos = Pasivos + Patrimonio en todos los casos precargados', () => {
    for (const c of SAMPLE_COMPANIES) {
      const st = computeStatements(c);
      expect(st.balanceSheetBalanced).toBe(true);
      expect(st.totalAssets).toBeCloseTo(st.totalLiabilities + st.shareholdersEquity, 2);
      expect(st.freeCashFlow).toBeCloseTo(c.operatingCashFlow - c.capex, 2);
    }
  });

  it('calcula ratios fundamentales y WACC con coherencia', () => {
    const c = SAMPLE_COMPANIES[0];
    const ratios = computeCorporateRatios(c);
    const wacc = computeWacc(c);

    expect(ratios.marketCap).toBe(c.sharePrice * c.sharesOutstanding);
    expect(ratios.peRatio).toBeGreaterThan(0);
    expect(ratios.roicPct).toBeGreaterThan(0);
    expect(wacc.equityWeightPct + wacc.debtWeightPct).toBeCloseTo(100, 1);
    expect(wacc.waccPct).toBeGreaterThan(wacc.afterTaxCostOfDebtPct);
    expect(wacc.waccPct).toBeLessThan(wacc.costOfEquityPct);
  });

  it('calcula DCF, sensibilidad monotónica a WACC y rechaza WACC <= g', () => {
    const c = SAMPLE_COMPANIES[0];
    const dcfBase = computeDcfValuation(c);
    expect(dcfBase.valid).toBe(true);
    expect(dcfBase.intrinsicSharePriceGordon).toBeGreaterThan(0);

    const dcfHighWacc = computeDcfValuation(c, 12, 3);
    const dcfLowWacc = computeDcfValuation(c, 8, 3);
    expect(dcfLowWacc.intrinsicSharePriceGordon).toBeGreaterThan(dcfHighWacc.intrinsicSharePriceGordon);

    const invalid = computeDcfValuation(c, 3, 3.5);
    expect(invalid.valid).toBe(false);

    const matrix = computeDcfSensitivityMatrix(c);
    expect(matrix.cells).toHaveLength(5);
    expect(matrix.cells[0]).toHaveLength(5);
  });

  it('calcula VPN y resuelve TIR con precisión verificable', () => {
    const flows = [-1000, 400, 400, 400];
    const irr = computeIRR(flows);
    expect(irr).not.toBeNull();
    // At IRR, NPV should be very close to 0
    expect(Math.abs(computeNPV(irr!, flows))).toBeLessThan(0.5);
    expect(computeNPV(5, flows)).toBeGreaterThan(0);
    expect(computeNPV(20, flows)).toBeLessThan(0);
    // All positive flows -> IRR undefined
    expect(computeIRR([100, 200, 300])).toBeNull();
  });
});
