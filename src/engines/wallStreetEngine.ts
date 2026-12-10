/**
 * Wall Street Lab — Corporate Financial Analysis, Ratios, WACC, DCF, NPV, IRR & Sensitivity Engine.
 * All preloaded companies are explicitly classified (fictional illustrative cases for pedagogy).
 */

export interface CompanyFinancials {
  id: string;
  name: string;
  ticker: string;
  sector: string;
  classification: 'Empresa ficticia ilustrativa';
  description: string;
  currency: 'USD';
  // Market data (synthetic illustrative)
  sharePrice: number;
  sharesOutstanding: number; // in millions
  // Income Statement (in millions USD)
  revenue: number;
  costOfGoodsSold: number;
  operatingExpenses: number;
  depreciationAmortization: number;
  interestExpense: number;
  taxRatePct: number;
  // Balance Sheet (in millions USD)
  cashAndEquivalents: number;
  accountsReceivable: number;
  inventory: number;
  otherCurrentAssets: number;
  nonCurrentAssets: number;
  accountsPayable: number;
  shortTermDebt: number;
  otherCurrentLiabilities: number;
  longTermDebt: number;
  otherNonCurrentLiabilities: number;
  // Cash Flow Statement (in millions USD)
  operatingCashFlow: number;
  capex: number; // positive number representing cash outflow
  dividendsPaid: number; // positive number
  // Valuation inputs
  riskFreeRatePct: number;
  beta: number;
  equityRiskPremiumPct: number;
  costOfDebtPreTaxPct: number;
  fcfGrowthYears1To5Pct: number;
  terminalGrowthPct: number;
  exitEvEbitdaMultiple: number;
}

export interface ComputedStatements {
  grossProfit: number;
  ebitda: number;
  ebit: number;
  ebt: number;
  taxes: number;
  netIncome: number;
  currentAssets: number;
  totalAssets: number;
  currentLiabilities: number;
  totalLiabilities: number;
  totalDebt: number;
  netDebt: number;
  shareholdersEquity: number;
  investedCapital: number;
  freeCashFlow: number;
  balanceSheetBalanced: boolean;
}

export interface CorporateRatios {
  marketCap: number;
  enterpriseValue: number;
  eps: number;
  peRatio: number | null;
  pbRatio: number | null;
  evToEbitda: number | null;
  grossMarginPct: number;
  operatingMarginPct: number;
  netMarginPct: number;
  ebitdaMarginPct: number;
  roePct: number;
  roaPct: number;
  roicPct: number;
  currentRatio: number;
  quickRatio: number;
  debtToEquity: number;
  netDebtToEbitda: number | null;
  interestCoverage: number | null;
}

export interface WaccResult {
  costOfEquityPct: number;
  afterTaxCostOfDebtPct: number;
  equityWeightPct: number;
  debtWeightPct: number;
  waccPct: number;
}

export interface DcfYearProjection {
  year: number;
  projectedFcf: number;
  discountFactor: number;
  presentValueFcf: number;
}

export interface DcfResult {
  valid: boolean;
  warning?: string;
  projections: DcfYearProjection[];
  pvOfExplicitFcf: number;
  terminalValueGordon: number;
  pvTerminalValueGordon: number;
  enterpriseValueGordon: number;
  equityValueGordon: number;
  intrinsicSharePriceGordon: number;
  marginOfSafetyPct: number;
  intrinsicSharePriceMultiple: number;
}

export interface SensitivityCell {
  waccPct: number;
  terminalGrowthPct: number;
  intrinsicPrice: number | null;
}

export const SAMPLE_COMPANIES: CompanyFinancials[] = [
  {
    id: 'andestech',
    name: 'AndesTech Software S.A.',
    ticker: 'ANDT (Ficticio)',
    sector: 'Software Empresarial B2B',
    classification: 'Empresa ficticia ilustrativa',
    description:
      'Empresa ficticia de software en la nube con altos márgenes operativos, bajo endeudamiento y fuerte generación de flujo de caja libre.',
    currency: 'USD',
    sharePrice: 54.0,
    sharesOutstanding: 20,
    revenue: 320,
    costOfGoodsSold: 64,
    operatingExpenses: 148,
    depreciationAmortization: 18,
    interestExpense: 4,
    taxRatePct: 25,
    cashAndEquivalents: 110,
    accountsReceivable: 42,
    inventory: 0,
    otherCurrentAssets: 12,
    nonCurrentAssets: 196,
    accountsPayable: 26,
    shortTermDebt: 10,
    otherCurrentLiabilities: 24,
    longTermDebt: 60,
    otherNonCurrentLiabilities: 18,
    operatingCashFlow: 102,
    capex: 22,
    dividendsPaid: 10,
    riskFreeRatePct: 4.2,
    beta: 1.15,
    equityRiskPremiumPct: 5.5,
    costOfDebtPreTaxPct: 5.8,
    fcfGrowthYears1To5Pct: 11.0,
    terminalGrowthPct: 3.0,
    exitEvEbitdaMultiple: 13.0,
  },
  {
    id: 'pacifico-consumo',
    name: 'Pacífico Consumo Masivo Corp.',
    ticker: 'PCMC (Ficticio)',
    sector: 'Consumo Básico y Alimentos',
    classification: 'Empresa ficticia ilustrativa',
    description:
      'Compañía ficticia madura de alimentos y bebidas con demanda defensiva, dividendos estables, inventario rotativo y crecimiento moderado.',
    currency: 'USD',
    sharePrice: 38.5,
    sharesOutstanding: 50,
    revenue: 1450,
    costOfGoodsSold: 870,
    operatingExpenses: 340,
    depreciationAmortization: 65,
    interestExpense: 28,
    taxRatePct: 25,
    cashAndEquivalents: 140,
    accountsReceivable: 165,
    inventory: 210,
    otherCurrentAssets: 35,
    nonCurrentAssets: 1120,
    accountsPayable: 195,
    shortTermDebt: 80,
    otherCurrentLiabilities: 85,
    longTermDebt: 410,
    otherNonCurrentLiabilities: 110,
    operatingCashFlow: 235,
    capex: 85,
    dividendsPaid: 75,
    riskFreeRatePct: 4.2,
    beta: 0.72,
    equityRiskPremiumPct: 5.5,
    costOfDebtPreTaxPct: 5.6,
    fcfGrowthYears1To5Pct: 4.5,
    terminalGrowthPct: 2.5,
    exitEvEbitdaMultiple: 9.5,
  },
  {
    id: 'solverde-energia',
    name: 'SolVerde Infraestructura S.A.',
    ticker: 'SVEN (Ficticio)',
    sector: 'Energía Renovable e Infraestructura',
    classification: 'Empresa ficticia ilustrativa',
    description:
      'Generadora ficticia de energía limpia intensiva en capital (alto CapEx y deuda de largo plazo), útil para estudiar apalancamiento, ROIC y sensibilidad al WACC.',
    currency: 'USD',
    sharePrice: 22.0,
    sharesOutstanding: 40,
    revenue: 610,
    costOfGoodsSold: 290,
    operatingExpenses: 115,
    depreciationAmortization: 95,
    interestExpense: 52,
    taxRatePct: 24,
    cashAndEquivalents: 95,
    accountsReceivable: 78,
    inventory: 24,
    otherCurrentAssets: 18,
    nonCurrentAssets: 1585,
    accountsPayable: 72,
    shortTermDebt: 110,
    otherCurrentLiabilities: 48,
    longTermDebt: 760,
    otherNonCurrentLiabilities: 130,
    operatingCashFlow: 218,
    capex: 138,
    dividendsPaid: 20,
    riskFreeRatePct: 4.2,
    beta: 1.05,
    equityRiskPremiumPct: 5.5,
    costOfDebtPreTaxPct: 6.2,
    fcfGrowthYears1To5Pct: 6.5,
    terminalGrowthPct: 2.5,
    exitEvEbitdaMultiple: 8.5,
  },
];

export function computeStatements(c: CompanyFinancials): ComputedStatements {
  const grossProfit = c.revenue - c.costOfGoodsSold;
  const ebit = grossProfit - c.operatingExpenses;
  const ebitda = ebit + c.depreciationAmortization;
  const ebt = ebit - c.interestExpense;
  const taxes = ebt > 0 ? ebt * (c.taxRatePct / 100) : 0;
  const netIncome = ebt - taxes;

  const currentAssets =
    c.cashAndEquivalents + c.accountsReceivable + c.inventory + c.otherCurrentAssets;
  const totalAssets = currentAssets + c.nonCurrentAssets;

  const currentLiabilities =
    c.accountsPayable + c.shortTermDebt + c.otherCurrentLiabilities;
  const totalLiabilities =
    currentLiabilities + c.longTermDebt + c.otherNonCurrentLiabilities;

  const totalDebt = c.shortTermDebt + c.longTermDebt;
  const netDebt = totalDebt - c.cashAndEquivalents;
  const shareholdersEquity = totalAssets - totalLiabilities;
  const investedCapital = Math.max(1, totalDebt + shareholdersEquity - c.cashAndEquivalents);
  const freeCashFlow = c.operatingCashFlow - c.capex;

  const balanceSheetBalanced =
    Math.abs(totalAssets - (totalLiabilities + shareholdersEquity)) < 0.001;

  return {
    grossProfit: r2(grossProfit),
    ebitda: r2(ebitda),
    ebit: r2(ebit),
    ebt: r2(ebt),
    taxes: r2(taxes),
    netIncome: r2(netIncome),
    currentAssets: r2(currentAssets),
    totalAssets: r2(totalAssets),
    currentLiabilities: r2(currentLiabilities),
    totalLiabilities: r2(totalLiabilities),
    totalDebt: r2(totalDebt),
    netDebt: r2(netDebt),
    shareholdersEquity: r2(shareholdersEquity),
    investedCapital: r2(investedCapital),
    freeCashFlow: r2(freeCashFlow),
    balanceSheetBalanced,
  };
}

export function computeCorporateRatios(c: CompanyFinancials): CorporateRatios {
  const st = computeStatements(c);
  const marketCap = c.sharePrice * c.sharesOutstanding;
  const enterpriseValue = marketCap + st.totalDebt - c.cashAndEquivalents;
  const eps = c.sharesOutstanding > 0 ? st.netIncome / c.sharesOutstanding : 0;
  const bookValuePerShare =
    c.sharesOutstanding > 0 ? st.shareholdersEquity / c.sharesOutstanding : 0;

  const peRatio = eps > 0 ? r2(c.sharePrice / eps) : null;
  const pbRatio = bookValuePerShare > 0 ? r2(c.sharePrice / bookValuePerShare) : null;
  const evToEbitda = st.ebitda > 0 ? r2(enterpriseValue / st.ebitda) : null;

  const rev = c.revenue > 0 ? c.revenue : 1;
  const nopat = st.ebit * (1 - c.taxRatePct / 100);

  return {
    marketCap: r2(marketCap),
    enterpriseValue: r2(enterpriseValue),
    eps: r2(eps),
    peRatio,
    pbRatio,
    evToEbitda,
    grossMarginPct: r2((st.grossProfit / rev) * 100),
    operatingMarginPct: r2((st.ebit / rev) * 100),
    netMarginPct: r2((st.netIncome / rev) * 100),
    ebitdaMarginPct: r2((st.ebitda / rev) * 100),
    roePct: st.shareholdersEquity > 0 ? r2((st.netIncome / st.shareholdersEquity) * 100) : 0,
    roaPct: st.totalAssets > 0 ? r2((st.netIncome / st.totalAssets) * 100) : 0,
    roicPct: st.investedCapital > 0 ? r2((nopat / st.investedCapital) * 100) : 0,
    currentRatio: st.currentLiabilities > 0 ? r2(st.currentAssets / st.currentLiabilities) : 0,
    quickRatio:
      st.currentLiabilities > 0
        ? r2((st.currentAssets - c.inventory) / st.currentLiabilities)
        : 0,
    debtToEquity: st.shareholdersEquity > 0 ? r2(st.totalDebt / st.shareholdersEquity) : 0,
    netDebtToEbitda: st.ebitda > 0 ? r2(st.netDebt / st.ebitda) : null,
    interestCoverage: c.interestExpense > 0 ? r2(st.ebit / c.interestExpense) : null,
  };
}

export function computeWacc(c: CompanyFinancials): WaccResult {
  const st = computeStatements(c);
  const equityVal = Math.max(0.01, c.sharePrice * c.sharesOutstanding);
  const debtVal = Math.max(0, st.totalDebt);
  const totalCapital = equityVal + debtVal;

  const ke = c.riskFreeRatePct + c.beta * c.equityRiskPremiumPct;
  const kdAfterTax = c.costOfDebtPreTaxPct * (1 - c.taxRatePct / 100);
  const we = equityVal / totalCapital;
  const wd = debtVal / totalCapital;
  const wacc = we * ke + wd * kdAfterTax;

  return {
    costOfEquityPct: r2(ke),
    afterTaxCostOfDebtPct: r2(kdAfterTax),
    equityWeightPct: r2(we * 100),
    debtWeightPct: r2(wd * 100),
    waccPct: r2(wacc),
  };
}

export function computeDcfValuation(
  c: CompanyFinancials,
  overrideWaccPct?: number,
  overrideTerminalGrowthPct?: number
): DcfResult {
  const st = computeStatements(c);
  const waccCalc = computeWacc(c);
  const wacc = (overrideWaccPct ?? waccCalc.waccPct) / 100;
  const g = (overrideTerminalGrowthPct ?? c.terminalGrowthPct) / 100;
  const fcfGrowth = c.fcfGrowthYears1To5Pct / 100;

  if (wacc <= g + 0.002) {
    return {
      valid: false,
      warning:
        'El WACC debe ser estrictamente mayor que la tasa de crecimiento perpetuo (g) para aplicar el modelo de Gordon-Shapiro.',
      projections: [],
      pvOfExplicitFcf: 0,
      terminalValueGordon: 0,
      pvTerminalValueGordon: 0,
      enterpriseValueGordon: 0,
      equityValueGordon: 0,
      intrinsicSharePriceGordon: 0,
      marginOfSafetyPct: 0,
      intrinsicSharePriceMultiple: 0,
    };
  }

  const projections: DcfYearProjection[] = [];
  let pvSum = 0;
  let fcf = st.freeCashFlow;

  for (let year = 1; year <= 5; year++) {
    fcf = fcf * (1 + fcfGrowth);
    const df = 1 / Math.pow(1 + wacc, year);
    const pv = fcf * df;
    pvSum += pv;
    projections.push({
      year,
      projectedFcf: r2(fcf),
      discountFactor: Math.round(df * 10000) / 10000,
      presentValueFcf: r2(pv),
    });
  }

  const fcfYear5 = projections[4].projectedFcf;
  const terminalValueGordon = (fcfYear5 * (1 + g)) / (wacc - g);
  const pvTerminalValueGordon = terminalValueGordon / Math.pow(1 + wacc, 5);
  const enterpriseValueGordon = pvSum + pvTerminalValueGordon;
  const equityValueGordon = enterpriseValueGordon - st.totalDebt + c.cashAndEquivalents;
  const intrinsicSharePriceGordon =
    c.sharesOutstanding > 0 ? equityValueGordon / c.sharesOutstanding : 0;

  // Exit multiple cross-check
  const projectedYear5Ebitda = st.ebitda * Math.pow(1 + fcfGrowth, 5);
  const tvMultiple = projectedYear5Ebitda * c.exitEvEbitdaMultiple;
  const evMultiple = pvSum + tvMultiple / Math.pow(1 + wacc, 5);
  const eqMultiple = evMultiple - st.totalDebt + c.cashAndEquivalents;
  const intrinsicSharePriceMultiple =
    c.sharesOutstanding > 0 ? eqMultiple / c.sharesOutstanding : 0;

  const marginOfSafetyPct =
    intrinsicSharePriceGordon > 0
      ? ((intrinsicSharePriceGordon - c.sharePrice) / intrinsicSharePriceGordon) * 100
      : -100;

  return {
    valid: true,
    projections,
    pvOfExplicitFcf: r2(pvSum),
    terminalValueGordon: r2(terminalValueGordon),
    pvTerminalValueGordon: r2(pvTerminalValueGordon),
    enterpriseValueGordon: r2(enterpriseValueGordon),
    equityValueGordon: r2(equityValueGordon),
    intrinsicSharePriceGordon: r2(intrinsicSharePriceGordon),
    marginOfSafetyPct: r2(marginOfSafetyPct),
    intrinsicSharePriceMultiple: r2(intrinsicSharePriceMultiple),
  };
}

export function computeDcfSensitivityMatrix(c: CompanyFinancials): {
  waccSteps: number[];
  growthSteps: number[];
  cells: SensitivityCell[][];
} {
  const baseWacc = computeWacc(c).waccPct;
  const baseG = c.terminalGrowthPct;
  const waccSteps = [-1.5, -0.75, 0, 0.75, 1.5].map((d) => r2(Math.max(2, baseWacc + d)));
  const growthSteps = [-1.0, -0.5, 0, 0.5, 1.0].map((d) => r2(Math.max(0.5, baseG + d)));

  const cells: SensitivityCell[][] = waccSteps.map((w) =>
    growthSteps.map((g) => {
      const res = computeDcfValuation(c, w, g);
      return {
        waccPct: w,
        terminalGrowthPct: g,
        intrinsicPrice: res.valid ? res.intrinsicSharePriceGordon : null,
      };
    })
  );

  return { waccSteps, growthSteps, cells };
}

/** Net Present Value (VPN) for cashFlows[0] at t=0, cashFlows[1] at t=1, ... */
export function computeNPV(discountRatePct: number, cashFlows: number[]): number {
  const r = discountRatePct / 100;
  let npv = 0;
  for (let t = 0; t < cashFlows.length; t++) {
    npv += cashFlows[t] / Math.pow(1 + r, t);
  }
  return r2(npv);
}

/**
 * Internal Rate of Return (TIR) solved via safeguarded bisection + Newton-Raphson.
 * Returns percentage (e.g. 14.87) or null if cash flows do not change sign.
 */
export function computeIRR(cashFlows: number[]): number | null {
  if (cashFlows.length < 2) return null;
  const hasPos = cashFlows.some((cf) => cf > 0);
  const hasNeg = cashFlows.some((cf) => cf < 0);
  if (!hasPos || !hasNeg) return null;

  const npvAt = (rate: number): number => {
    let sum = 0;
    for (let t = 0; t < cashFlows.length; t++) {
      sum += cashFlows[t] / Math.pow(1 + rate, t);
    }
    return sum;
  };

  let low = -0.95;
  let high = 5.0;
  let fLow = npvAt(low);
  let fHigh = npvAt(high);

  if (fLow * fHigh > 0) {
    // Try wider upper bound
    high = 20.0;
    fHigh = npvAt(high);
    if (fLow * fHigh > 0) return null;
  }

  for (let i = 0; i < 100; i++) {
    const mid = (low + high) / 2;
    const fMid = npvAt(mid);
    if (Math.abs(fMid) < 1e-7 || Math.abs(high - low) < 1e-8) {
      return r2(mid * 100);
    }
    if (fLow * fMid <= 0) {
      high = mid;
      fHigh = fMid;
    } else {
      low = mid;
      fLow = fMid;
    }
  }
  return r2(((low + high) / 2) * 100);
}

function r2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}
