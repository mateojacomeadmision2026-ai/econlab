import { SeededRNG } from './prng';

/**
 * Business Lab Engine — Coherent Management & Managerial Accounting Simulator.
 * Connects pricing, elasticity, suppliers, inventory, staff/salaries, advertising,
 * loans, expansion, simulated competitors, break-even, cash flow, solvency, and bankruptcy.
 */

export type BusinessSectorId = 'cafeteria' | 'ecommerce' | 'saas' | 'distribuidora';
export type SupplierTier = 'economico' | 'estandar' | 'premium';

export interface SectorProfile {
  id: BusinessSectorId;
  name: string;
  description: string;
  startingCash: number;
  baseRentAndOverhead: number;
  referencePrice: number;
  baseUnitCost: number;
  priceElasticity: number; // positive magnitude e.g. 1.5
  baseMonthlyMarketDemand: number; // units at reference price
  unitsPerEmployee: number;
  baseSalary: number;
  expansionCost: number;
  expansionCapacityBonus: number;
}

export const BUSINESS_SECTORS: Record<BusinessSectorId, SectorProfile> = {
  cafeteria: {
    id: 'cafeteria',
    name: 'Cafetería Artesanal',
    description: 'Alto tráfico diario, inventario perecedero moderado y peso importante del alquiler y personal.',
    startingCash: 25000,
    baseRentAndOverhead: 2600,
    referencePrice: 5.5,
    baseUnitCost: 1.85,
    priceElasticity: 1.45,
    baseMonthlyMarketDemand: 2800,
    unitsPerEmployee: 850,
    baseSalary: 680,
    expansionCost: 9000,
    expansionCapacityBonus: 1400,
  },
  ecommerce: {
    id: 'ecommerce',
    name: 'Tienda E-Commerce Especializada',
    description: 'Crecimiento sensible a inversión publicitaria y logística; requiere controlar capital de trabajo.',
    startingCash: 30000,
    baseRentAndOverhead: 1800,
    referencePrice: 48,
    baseUnitCost: 22,
    priceElasticity: 1.75,
    baseMonthlyMarketDemand: 420,
    unitsPerEmployee: 180,
    baseSalary: 850,
    expansionCost: 11000,
    expansionCapacityBonus: 320,
  },
  saas: {
    id: 'saas',
    name: 'Software B2B (Suscripciones)',
    description: 'Bajo costo variable unitario, altos costos fijos de ingeniería y excelente apalancamiento operativo.',
    startingCash: 45000,
    baseRentAndOverhead: 4200,
    referencePrice: 65,
    baseUnitCost: 7.5,
    priceElasticity: 1.25,
    baseMonthlyMarketDemand: 240,
    unitsPerEmployee: 110,
    baseSalary: 1450,
    expansionCost: 15000,
    expansionCapacityBonus: 250,
  },
  distribuidora: {
    id: 'distribuidora',
    name: 'Distribuidora de Alimentos',
    description: 'Márgenes ajustados compensados por alto volumen; gestión estricta de inventario y flujo de caja.',
    startingCash: 35000,
    baseRentAndOverhead: 3100,
    referencePrice: 24,
    baseUnitCost: 15.5,
    priceElasticity: 1.9,
    baseMonthlyMarketDemand: 1100,
    unitsPerEmployee: 420,
    baseSalary: 740,
    expansionCost: 12000,
    expansionCapacityBonus: 700,
  },
};

export const SUPPLIER_CONFIG: Record<
  SupplierTier,
  { name: string; costMult: number; qualityFactor: number; defectRate: number }
> = {
  economico: { name: 'Proveedor Económico', costMult: 0.86, qualityFactor: 0.87, defectRate: 0.05 },
  estandar: { name: 'Proveedor Estándar', costMult: 1.0, qualityFactor: 1.0, defectRate: 0.015 },
  premium: { name: 'Proveedor Premium', costMult: 1.18, qualityFactor: 1.16, defectRate: 0.004 },
};

export interface SimulatedCompetitor {
  name: string;
  price: number;
  marketingSpend: number;
  qualityIndex: number;
}

export interface MonthlyBusinessReport {
  month: number;
  price: number;
  marketDemand: number;
  productionCapacity: number;
  unitsSold: number;
  unmetDemand: number;
  revenue: number;
  cogs: number;
  grossProfit: number;
  fixedCosts: number;
  marketingSpend: number;
  payrollCost: number;
  interestExpense: number;
  operatingIncome: number;
  netIncome: number;
  operatingCashFlow: number;
  endingCash: number;
  endingInventoryUnits: number;
  endingDebt: number;
  endingEquity: number;
  grossMarginPct: number;
  operatingMarginPct: number;
  breakEvenUnits: number;
  breakEvenRevenue: number;
  currentRatio: number;
  debtToEquity: number;
  marketSharePct: number;
  eventNote: string;
}

export interface BusinessDecisions {
  price: number;
  inventoryOrderUnits: number;
  supplier: SupplierTier;
  employees: number;
  salaryPerEmployee: number;
  marketingSpend: number;
  newLoanAmount: number;
  loanRepaymentAmount: number;
  expandFacility: boolean;
}

export interface BusinessState {
  companyName: string;
  sector: BusinessSectorId;
  seed: string;
  rngState: number;
  month: number;
  cash: number;
  inventoryUnits: number;
  inventoryAvgCost: number;
  equipmentValue: number;
  debtBalance: number;
  annualLoanRatePct: number;
  creditLimit: number;
  expansionLevel: number;
  brandEquity: number; // 0.7 - 1.6
  employees: number;
  salaryPerEmployee: number;
  price: number;
  supplier: SupplierTier;
  marketingSpend: number;
  bankrupt: boolean;
  bankruptcyReason: string | null;
  competitors: SimulatedCompetitor[];
  history: MonthlyBusinessReport[];
}

export function createBusinessSimulation(params: {
  companyName: string;
  sector: BusinessSectorId;
  seed?: string;
}): BusinessState {
  const profile = BUSINESS_SECTORS[params.sector];
  const seed = params.seed ?? 'EMPRESA-01';
  const rng = new SeededRNG(`${seed}:${params.sector}`);

  const initialEmployees = 3;
  const initialInventory = Math.round(profile.baseMonthlyMarketDemand * 0.6);

  return {
    companyName: params.companyName.trim() || `Mi ${profile.name}`,
    sector: params.sector,
    seed,
    rngState: rng.getState(),
    month: 0,
    cash: r2(profile.startingCash - initialInventory * profile.baseUnitCost * 0.4),
    inventoryUnits: initialInventory,
    inventoryAvgCost: profile.baseUnitCost,
    equipmentValue: r2(profile.expansionCost * 0.8),
    debtBalance: 0,
    annualLoanRatePct: 12.0,
    creditLimit: r2(profile.startingCash * 1.2),
    expansionLevel: 1,
    brandEquity: 1.0,
    employees: initialEmployees,
    salaryPerEmployee: profile.baseSalary,
    price: profile.referencePrice,
    supplier: 'estandar',
    marketingSpend: Math.round(profile.baseRentAndOverhead * 0.35),
    bankrupt: false,
    bankruptcyReason: null,
    competitors: [
      {
        name: 'Alfa Comercial (Simulado)',
        price: r2(profile.referencePrice * 0.96),
        marketingSpend: Math.round(profile.baseRentAndOverhead * 0.3),
        qualityIndex: 0.95,
      },
      {
        name: 'Vértice Calidad (Simulado)',
        price: r2(profile.referencePrice * 1.12),
        marketingSpend: Math.round(profile.baseRentAndOverhead * 0.45),
        qualityIndex: 1.12,
      },
    ],
    history: [],
  };
}

export function computeBusinessBreakEven(
  price: number,
  unitVariableCost: number,
  totalFixedMonthlyCosts: number
): { breakEvenUnits: number; breakEvenRevenue: number; contributionMargin: number } {
  const cm = price - unitVariableCost;
  if (cm <= 0.01) {
    return { breakEvenUnits: Infinity, breakEvenRevenue: Infinity, contributionMargin: r2(cm) };
  }
  const units = Math.ceil(totalFixedMonthlyCosts / cm);
  return {
    breakEvenUnits: units,
    breakEvenRevenue: r2(units * price),
    contributionMargin: r2(cm),
  };
}

export function simulateBusinessMonth(
  state: BusinessState,
  decisions: BusinessDecisions
): BusinessState {
  if (state.bankrupt) return state;

  const profile = BUSINESS_SECTORS[state.sector];
  const sup = SUPPLIER_CONFIG[decisions.supplier];
  const rng = SeededRNG.fromState(state.rngState);
  const nextMonth = state.month + 1;

  let cash = state.cash;
  let debt = state.debtBalance;
  let equipment = state.equipmentValue;
  let expansionLevel = state.expansionLevel;
  let eventNotes: string[] = [];

  // 1. Financing decisions (Loan request / repayment)
  const allowedNewLoan = Math.max(0, Math.min(decisions.newLoanAmount, state.creditLimit - debt));
  if (allowedNewLoan > 0) {
    debt += allowedNewLoan;
    cash += allowedNewLoan;
    eventNotes.push(`Crédito recibido: $${r2(allowedNewLoan)}.`);
  }
  const actualRepayment = Math.max(0, Math.min(decisions.loanRepaymentAmount, debt, Math.max(0, cash)));
  if (actualRepayment > 0) {
    debt -= actualRepayment;
    cash -= actualRepayment;
  }

  // 2. Expansion decision
  if (decisions.expandFacility && cash >= profile.expansionCost) {
    cash -= profile.expansionCost;
    equipment += profile.expansionCost;
    expansionLevel += 1;
    eventNotes.push(`Expansión completada (Nivel ${expansionLevel}).`);
  }

  // 3. Inventory purchase
  const orderUnits = Math.max(0, Math.round(decisions.inventoryOrderUnits));
  const unitPurchaseCost = profile.baseUnitCost * sup.costMult;
  const usableUnitsReceived = Math.round(orderUnits * (1 - sup.defectRate));
  const inventoryPurchaseCashOut = orderUnits * unitPurchaseCost;
  cash -= inventoryPurchaseCashOut;

  const prevInvValue = state.inventoryUnits * state.inventoryAvgCost;
  const totalUnitsAvail = state.inventoryUnits + usableUnitsReceived;
  const newAvgCost =
    totalUnitsAvail > 0
      ? (prevInvValue + inventoryPurchaseCashOut) / totalUnitsAvail
      : unitPurchaseCost;

  // 4. Competitors adapt modestly
  const updatedCompetitors = state.competitors.map((comp) => {
    const noise = rng.range(-0.03, 0.03);
    const reactToPlayer = decisions.price < comp.price * 0.9 ? -0.02 : 0.005;
    return {
      ...comp,
      price: r2(Math.max(profile.baseUnitCost * 1.15, comp.price * (1 + noise + reactToPlayer))),
    };
  });

  const avgCompPrice =
    updatedCompetitors.reduce((s, c) => s + c.price, 0) / updatedCompetitors.length;

  // 5. Demand model: price elasticity + competitor ratio + diminishing marketing lift + brand + seasonality
  const price = Math.max(0.5, decisions.price);
  const priceFactor = Math.pow(avgCompPrice / price, profile.priceElasticity);
  const marketingSpend = Math.max(0, decisions.marketingSpend);
  const marketingLift = 1 + 0.55 * Math.log(1 + marketingSpend / Math.max(400, profile.baseRentAndOverhead * 0.4));
  const seasonality = 1 + 0.1 * Math.sin((nextMonth / 12) * Math.PI * 2);
  const demandNoise = rng.range(0.94, 1.06);

  const employees = Math.max(1, Math.round(decisions.employees));
  const salary = Math.max(profile.baseSalary * 0.7, decisions.salaryPerEmployee);
  const salaryMorale = Math.min(1.22, Math.max(0.75, salary / profile.baseSalary));

  // Brand equity evolves with quality & marketing
  const nextBrand = Math.min(
    1.55,
    Math.max(
      0.68,
      state.brandEquity * 0.85 + sup.qualityFactor * 0.12 + (marketingSpend > 0 ? 0.03 : -0.01)
    )
  );

  const marketDemand = Math.max(
    0,
    Math.round(
      profile.baseMonthlyMarketDemand *
        priceFactor *
        marketingLift *
        nextBrand *
        seasonality *
        demandNoise
    )
  );

  // 6. Capacity & actual sales
  const facilityCapacity =
    profile.baseMonthlyMarketDemand * 0.85 + (expansionLevel - 1) * profile.expansionCapacityBonus;
  const laborCapacity = employees * profile.unitsPerEmployee * salaryMorale;
  const productionCapacity = Math.round(Math.min(facilityCapacity, laborCapacity));

  const unitsSold = Math.min(marketDemand, productionCapacity, totalUnitsAvail);
  const unmetDemand = Math.max(0, marketDemand - unitsSold);
  const endingInventoryUnits = Math.max(0, totalUnitsAvail - unitsSold);

  if (unmetDemand > marketDemand * 0.25 && marketDemand > 0) {
    eventNotes.push(
      totalUnitsAvail < marketDemand
        ? 'Quiebre de inventario: perdiste ventas por falta de stock.'
        : 'Cuello de botella operativo: aumenta personal o expande capacidad.'
    );
  }

  // 7. Financial statements (coherently linked)
  const revenue = unitsSold * price;
  const cogs = unitsSold * newAvgCost;
  const grossProfit = revenue - cogs;

  const rentAndOverhead = profile.baseRentAndOverhead * (1 + (expansionLevel - 1) * 0.42);
  const depreciation = equipment * 0.015;
  const payrollCost = employees * salary;
  const fixedCosts = rentAndOverhead + payrollCost + marketingSpend + depreciation;

  const operatingIncome = grossProfit - fixedCosts;
  const interestExpense = debt * (state.annualLoanRatePct / 100 / 12);
  const ebt = operatingIncome - interestExpense;
  const incomeTax = ebt > 0 ? ebt * 0.22 : 0;
  const netIncome = ebt - incomeTax;

  // Cash flow: cash inflows (revenue) minus cash outflows (cash fixed costs + interest + tax)
  // Note: inventoryPurchaseCashOut was already deducted from cash above!
  const cashOperatingExpenses = rentAndOverhead + payrollCost + marketingSpend + interestExpense + incomeTax;
  cash = cash + revenue - cashOperatingExpenses;
  const operatingCashFlow = revenue - inventoryPurchaseCashOut - cashOperatingExpenses;

  equipment = Math.max(0, equipment - depreciation);
  const endingInventoryValue = endingInventoryUnits * newAvgCost;
  const totalAssets = cash + endingInventoryValue + equipment;
  const endingEquity = totalAssets - debt;

  const breakEven = computeBusinessBreakEven(
    price,
    newAvgCost,
    rentAndOverhead + payrollCost + marketingSpend + depreciation + interestExpense
  );

  // Solvency & Liquidity
  const monthlyShortTermLiab = Math.max(1, rentAndOverhead + payrollCost + interestExpense);
  const currentRatio = Math.max(0, (Math.max(0, cash) + endingInventoryValue) / monthlyShortTermLiab);
  const debtToEquity = endingEquity > 0 ? debt / endingEquity : debt > 0 ? 9.99 : 0;

  // Approximate market share vs total industry pool
  const totalIndustryEst = profile.baseMonthlyMarketDemand * 2.6;
  const marketSharePct = Math.min(85, (unitsSold / Math.max(1, totalIndustryEst)) * 100);

  // Bankruptcy condition: negative cash beyond emergency overdraft or deeply negative equity
  let bankrupt = false;
  let bankruptcyReason: string | null = null;
  if (cash < -Math.max(2000, profile.baseRentAndOverhead)) {
    bankrupt = true;
    bankruptcyReason =
      'Insolvencia de caja: el efectivo cayó por debajo del límite operativo y no fue posible cubrir obligaciones del mes.';
    eventNotes.push('QUIEBRA TÉCNICA POR LIQUIDEZ.');
  } else if (endingEquity < -profile.startingCash * 0.25) {
    bankrupt = true;
    bankruptcyReason =
      'Quiebra patrimonial: las pérdidas acumuladas consumieron todo el patrimonio de la empresa.';
    eventNotes.push('QUIEBRA PATRIMONIAL.');
  }

  const report: MonthlyBusinessReport = {
    month: nextMonth,
    price: r2(price),
    marketDemand,
    productionCapacity,
    unitsSold,
    unmetDemand,
    revenue: r2(revenue),
    cogs: r2(cogs),
    grossProfit: r2(grossProfit),
    fixedCosts: r2(fixedCosts),
    marketingSpend: r2(marketingSpend),
    payrollCost: r2(payrollCost),
    interestExpense: r2(interestExpense),
    operatingIncome: r2(operatingIncome),
    netIncome: r2(netIncome),
    operatingCashFlow: r2(operatingCashFlow),
    endingCash: r2(cash),
    endingInventoryUnits,
    endingDebt: r2(debt),
    endingEquity: r2(endingEquity),
    grossMarginPct: revenue > 0 ? r2((grossProfit / revenue) * 100) : 0,
    operatingMarginPct: revenue > 0 ? r2((operatingIncome / revenue) * 100) : 0,
    breakEvenUnits: Number.isFinite(breakEven.breakEvenUnits) ? breakEven.breakEvenUnits : 0,
    breakEvenRevenue: Number.isFinite(breakEven.breakEvenRevenue) ? breakEven.breakEvenRevenue : 0,
    currentRatio: r2(currentRatio),
    debtToEquity: r2(debtToEquity),
    marketSharePct: r2(marketSharePct),
    eventNote: eventNotes.join(' ') || 'Operación mensual completada con normalidad.',
  };

  return {
    ...state,
    rngState: rng.getState(),
    month: nextMonth,
    cash: r2(cash),
    inventoryUnits: endingInventoryUnits,
    inventoryAvgCost: r2(newAvgCost),
    equipmentValue: r2(equipment),
    debtBalance: r2(debt),
    expansionLevel,
    brandEquity: r2(nextBrand),
    employees,
    salaryPerEmployee: r2(salary),
    price: r2(price),
    supplier: decisions.supplier,
    marketingSpend: r2(marketingSpend),
    bankrupt,
    bankruptcyReason,
    competitors: updatedCompetitors,
    history: [...state.history, report],
  };
}

function r2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}
