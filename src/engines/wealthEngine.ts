/**
 * Wealth Lab Mathematical Engine
 * All formulas are deterministic, documented, and unit-tested.
 * Note: Projections are mathematical models based on user assumptions, never guaranteed returns.
 */

export interface SimpleInterestResult {
  principal: number;
  interestEarned: number;
  finalAmount: number;
  effectiveTotalReturnPct: number;
}

export function calculateSimpleInterest(
  principal: number,
  annualRatePct: number,
  years: number
): SimpleInterestResult {
  const p = Math.max(0, principal);
  const r = annualRatePct / 100;
  const t = Math.max(0, years);
  const interestEarned = p * r * t;
  const finalAmount = p + interestEarned;
  return {
    principal: round2(p),
    interestEarned: round2(interestEarned),
    finalAmount: round2(finalAmount),
    effectiveTotalReturnPct: p > 0 ? round2((interestEarned / p) * 100) : 0,
  };
}

export interface CompoundYearPoint {
  year: number;
  totalContributed: number;
  nominalBalance: number;
  realBalance: number;
  interestEarned: number;
}

export interface CompoundInterestResult {
  finalNominal: number;
  finalReal: number;
  totalContributed: number;
  totalInterest: number;
  effectiveAnnualRatePct: number;
  realAnnualRatePct: number;
  schedule: CompoundYearPoint[];
}

/** Exact Fisher equation: (1 + r_real) = (1 + r_nom) / (1 + inflation) */
export function calculateRealReturnPct(nominalPct: number, inflationPct: number): number {
  const nom = nominalPct / 100;
  const inf = inflationPct / 100;
  if (1 + inf <= 0) return 0;
  return round2(((1 + nom) / (1 + inf) - 1) * 100);
}

export function calculateCompoundInterest(params: {
  initialCapital: number;
  monthlyContribution: number;
  annualRatePct: number;
  years: number;
  compoundingPerYear?: number; // default 12
  annualInflationPct?: number;
}): CompoundInterestResult {
  const initial = Math.max(0, params.initialCapital);
  const monthly = Math.max(0, params.monthlyContribution);
  const rNom = params.annualRatePct / 100;
  const years = Math.max(0, Math.min(80, Math.round(params.years)));
  const n = Math.max(1, params.compoundingPerYear ?? 12);
  const inflation = (params.annualInflationPct ?? 0) / 100;

  const ear = Math.pow(1 + rNom / n, n) - 1;
  const monthlyEffectiveRate = Math.pow(1 + ear, 1 / 12) - 1;
  const realAnnualRatePct = calculateRealReturnPct(ear * 100, inflation * 100);

  let balance = initial;
  let contributed = initial;
  const schedule: CompoundYearPoint[] = [
    {
      year: 0,
      totalContributed: round2(contributed),
      nominalBalance: round2(balance),
      realBalance: round2(balance),
      interestEarned: 0,
    },
  ];

  for (let y = 1; y <= years; y++) {
    for (let m = 0; m < 12; m++) {
      balance = balance * (1 + monthlyEffectiveRate) + monthly;
      contributed += monthly;
    }
    const deflator = Math.pow(1 + inflation, y);
    const realBalance = deflator > 0 ? balance / deflator : balance;
    schedule.push({
      year: y,
      totalContributed: round2(contributed),
      nominalBalance: round2(balance),
      realBalance: round2(realBalance),
      interestEarned: round2(balance - contributed),
    });
  }

  const last = schedule[schedule.length - 1];
  return {
    finalNominal: last.nominalBalance,
    finalReal: last.realBalance,
    totalContributed: last.totalContributed,
    totalInterest: last.interestEarned,
    effectiveAnnualRatePct: round2(ear * 100),
    realAnnualRatePct,
    schedule,
  };
}

export interface AmortizationRow {
  month: number;
  payment: number;
  principalPaid: number;
  interestPaid: number;
  extraPayment: number;
  remainingBalance: number;
}

export interface LoanResult {
  system: 'frances' | 'aleman';
  firstMonthlyPayment: number;
  lastMonthlyPayment: number;
  totalPaid: number;
  totalInterest: number;
  monthsActual: number;
  interestRatioPct: number;
  schedule: AmortizationRow[];
}

export function calculateLoanAmortization(params: {
  principal: number;
  annualRatePct: number;
  termMonths: number;
  system: 'frances' | 'aleman';
  extraMonthlyPayment?: number;
}): LoanResult {
  const P = Math.max(0, params.principal);
  const months = Math.max(1, Math.min(600, Math.round(params.termMonths)));
  const r = Math.max(0, params.annualRatePct) / 100 / 12;
  const extra = Math.max(0, params.extraMonthlyPayment ?? 0);

  if (P === 0) {
    return {
      system: params.system,
      firstMonthlyPayment: 0,
      lastMonthlyPayment: 0,
      totalPaid: 0,
      totalInterest: 0,
      monthsActual: 0,
      interestRatioPct: 0,
      schedule: [],
    };
  }

  const schedule: AmortizationRow[] = [];
  let balance = P;
  let totalPaid = 0;
  let totalInterest = 0;

  const frenchBasePayment =
    r === 0 ? P / months : (P * (r * Math.pow(1 + r, months))) / (Math.pow(1 + r, months) - 1);
  const germanFixedPrincipal = P / months;

  for (let m = 1; m <= months && balance > 0.005; m++) {
    const interest = balance * r;
    let basePrincipal =
      params.system === 'frances' ? frenchBasePayment - interest : germanFixedPrincipal;
    if (basePrincipal > balance) basePrincipal = balance;

    const remainingAfterBase = balance - basePrincipal;
    const actualExtra = Math.min(extra, remainingAfterBase);
    const totalPrincipal = basePrincipal + actualExtra;
    const payment = interest + totalPrincipal;

    balance = Math.max(0, balance - totalPrincipal);
    totalPaid += payment;
    totalInterest += interest;

    schedule.push({
      month: m,
      payment: round2(payment),
      principalPaid: round2(basePrincipal),
      interestPaid: round2(interest),
      extraPayment: round2(actualExtra),
      remainingBalance: round2(balance),
    });
  }

  return {
    system: params.system,
    firstMonthlyPayment: schedule[0]?.payment ?? 0,
    lastMonthlyPayment: schedule[schedule.length - 1]?.payment ?? 0,
    totalPaid: round2(totalPaid),
    totalInterest: round2(totalInterest),
    monthsActual: schedule.length,
    interestRatioPct: round2((totalInterest / P) * 100),
    schedule,
  };
}

export interface InflationImpactResult {
  initialAmount: number;
  years: number;
  annualInflationPct: number;
  futurePurchasingPower: number;
  purchasingPowerLossPct: number;
  equivalentFutureCost: number;
}

export function calculateInflationImpact(
  amount: number,
  annualInflationPct: number,
  years: number
): InflationImpactResult {
  const a = Math.max(0, amount);
  const inf = annualInflationPct / 100;
  const t = Math.max(0, years);
  const factor = Math.pow(1 + inf, t);
  const futurePurchasingPower = factor > 0 ? a / factor : a;
  const equivalentFutureCost = a * factor;
  const lossPct = a > 0 ? ((a - futurePurchasingPower) / a) * 100 : 0;
  return {
    initialAmount: round2(a),
    years: t,
    annualInflationPct,
    futurePurchasingPower: round2(futurePurchasingPower),
    purchasingPowerLossPct: round2(lossPct),
    equivalentFutureCost: round2(equivalentFutureCost),
  };
}

export interface RequiredMonthlySavingsResult {
  requiredMonthly: number;
  projectedFromCurrent: number;
  fundingGap: number;
}

export function calculateRequiredMonthlySavings(params: {
  targetAmount: number;
  currentAmount: number;
  monthsRemaining: number;
  annualReturnPct: number;
}): RequiredMonthlySavingsResult {
  const target = Math.max(0, params.targetAmount);
  const current = Math.max(0, params.currentAmount);
  const n = Math.max(1, Math.round(params.monthsRemaining));
  const r = params.annualReturnPct / 100 / 12;

  const fvCurrent = current * Math.pow(1 + r, n);
  const gap = Math.max(0, target - fvCurrent);

  let requiredMonthly = 0;
  if (gap > 0) {
    if (Math.abs(r) < 1e-9) {
      requiredMonthly = gap / n;
    } else {
      requiredMonthly = (gap * r) / (Math.pow(1 + r, n) - 1);
    }
  }

  return {
    requiredMonthly: round2(requiredMonthly),
    projectedFromCurrent: round2(fvCurrent),
    fundingGap: round2(gap),
  };
}

export interface RetirementScenarioResult {
  label: 'Desfavorable' | 'Intermedio' | 'Optimista';
  annualNominalReturnPct: number;
  finalNominal: number;
  finalReal: number;
  estimatedMonthlyIncomeReal: number;
  coversDesiredExpense: boolean;
  schedule: CompoundYearPoint[];
}

export function simulateRetirementScenarios(params: {
  currentAge: number;
  retirementAge: number;
  currentSavings: number;
  monthlyContribution: number;
  annualInflationPct: number;
  desiredMonthlyExpenseToday: number;
  safeWithdrawalRatePct?: number; // default 4%
  baseReturnPct?: number; // default 7%
}): RetirementScenarioResult[] {
  const years = Math.max(1, params.retirementAge - params.currentAge);
  const swr = (params.safeWithdrawalRatePct ?? 4) / 100;
  const base = params.baseReturnPct ?? 7;

  const configs: Array<{ label: 'Desfavorable' | 'Intermedio' | 'Optimista'; rate: number }> = [
    { label: 'Desfavorable', rate: Math.max(1, base - 3) },
    { label: 'Intermedio', rate: base },
    { label: 'Optimista', rate: base + 2.5 },
  ];

  return configs.map((cfg) => {
    const res = calculateCompoundInterest({
      initialCapital: params.currentSavings,
      monthlyContribution: params.monthlyContribution,
      annualRatePct: cfg.rate,
      years,
      annualInflationPct: params.annualInflationPct,
    });
    const monthlyReal = (res.finalReal * swr) / 12;
    return {
      label: cfg.label,
      annualNominalReturnPct: cfg.rate,
      finalNominal: res.finalNominal,
      finalReal: res.finalReal,
      estimatedMonthlyIncomeReal: round2(monthlyReal),
      coversDesiredExpense: monthlyReal >= params.desiredMonthlyExpenseToday,
      schedule: res.schedule,
    };
  });
}

export interface DebtHealthAnalysis {
  debtToIncomePct: number;
  status: 'Saludable' | 'Precaución' | 'Riesgo elevado';
  recommendation: string;
}

export function analyzeDebtHealth(
  monthlyDebtPayments: number,
  monthlyNetIncome: number
): DebtHealthAnalysis {
  if (monthlyNetIncome <= 0) {
    return {
      debtToIncomePct: 100,
      status: 'Riesgo elevado',
      recommendation: 'Registra un ingreso mensual positivo para evaluar la capacidad de pago.',
    };
  }
  const dti = round2((Math.max(0, monthlyDebtPayments) / monthlyNetIncome) * 100);
  if (dti <= 25) {
    return {
      debtToIncomePct: dti,
      status: 'Saludable',
      recommendation:
        'La carga financiera se mantiene en un rango prudente (≤ 25% del ingreso neto), preservando margen de ahorro.',
    };
  }
  if (dti <= 36) {
    return {
      debtToIncomePct: dti,
      status: 'Precaución',
      recommendation:
        'La relación deuda/ingreso exige cautela (25%-36%). Evita nuevas deudas de consumo y prioriza amortizar la tasa más alta.',
    };
  }
  return {
    debtToIncomePct: dti,
    status: 'Riesgo elevado',
    recommendation:
      'Más del 36% del ingreso se destina a servicio de deuda. Riesgo alto de iliquidez ante imprevistos; considera reestructuración y recorte de gastos discrecionales.',
  };
}

export function round2(val: number): number {
  return Math.round((val + Number.EPSILON) * 100) / 100;
}
