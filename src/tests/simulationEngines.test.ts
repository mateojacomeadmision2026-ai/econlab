import { describe, expect, it } from 'vitest';
import {
  advanceMarketDays,
  computePortfolioMetrics,
  createStockMarketSimulation,
  getLatestPrice,
  placeLimitOrder,
  placeMarketOrder,
} from '../engines/stockMarketEngine';
import {
  computeBusinessBreakEven,
  createBusinessSimulation,
  simulateBusinessMonth,
} from '../engines/businessEngine';
import {
  evaluateABTest,
  optimizeBudgetAllocation,
  simulateCampaign,
} from '../engines/marketingEngine';
import {
  compareMarketStructures,
  simulateDollarization,
  simulateMacroPolicy,
  solveMarketEquilibrium,
} from '../engines/economicsEngine';

describe('Stock Market Lab — Operaciones bursátiles y reproducibilidad', () => {
  it('genera precios sintéticos 100% reproducibles para la misma semilla y escenario', () => {
    const s1 = advanceMarketDays(createStockMarketSimulation({ seed: 'SEMILLA-42', scenario: 'alcista' }), 15);
    const s2 = advanceMarketDays(createStockMarketSimulation({ seed: 'SEMILLA-42', scenario: 'alcista' }), 15);
    expect(getLatestPrice(s1, 'SOLX')).toBe(getLatestPrice(s2, 'SOLX'));
    expect(s1.benchmarkCandles[s1.benchmarkCandles.length - 1].close).toBe(
      s2.benchmarkCandles[s2.benchmarkCandles.length - 1].close
    );
  });

  it('ejecuta compra, venta, comisiones, P&L realizado y valida fondos insuficientes', () => {
    let sim = createStockMarketSimulation({ initialCapital: 10000, commissionPct: 0.1, minCommission: 1 });
    const badBuy = placeMarketOrder(sim, 'BUY', 'SOLX', 99999);
    expect(badBuy.ok).toBe(false);

    const buy = placeMarketOrder(sim, 'BUY', 'SOLX', 10);
    expect(buy.ok).toBe(true);
    if (!buy.ok) return;
    sim = buy.state;
    expect(sim.positions['SOLX'].quantity).toBe(10);
    expect(sim.totalCommissionsPaid).toBeGreaterThan(0);

    sim = advanceMarketDays(sim, 5);
    const sell = placeMarketOrder(sim, 'SELL', 'SOLX', 10);
    expect(sell.ok).toBe(true);
    if (!sell.ok) return;
    sim = sell.state;
    expect(sim.positions['SOLX']).toBeUndefined();
    expect(sim.transactions.length).toBeGreaterThanOrEqual(2);
  });

  it('registra órdenes límite y paga dividendos simulados al avanzar un trimestre', () => {
    let sim = createStockMarketSimulation({ initialCapital: 50000, warmupDays: 20 });
    const px = getLatestPrice(sim, 'EDIV');
    const buy = placeMarketOrder(sim, 'BUY', 'EDIV', 100);
    expect(buy.ok).toBe(true);
    if (!buy.ok) return;
    sim = buy.state;

    // Place a limit buy far below current price so it stays pending
    const lim = placeLimitOrder(sim, 'BUY', 'SOLX', 5, Math.max(1, px * 0.2));
    expect(lim.ok).toBe(true);
    if (lim.ok) {
      expect(lim.state.pendingOrders.length).toBe(1);
    }

    // Advance enough trading days to cross day 63 dividend event
    sim = advanceMarketDays(sim, 50);
    expect(sim.totalDividendsReceived).toBeGreaterThan(0);
    const metrics = computePortfolioMetrics(sim);
    expect(metrics.totalEquity).toBeGreaterThan(0);
    expect(metrics.maxDrawdownPct).toBeGreaterThanOrEqual(0);
  });
});

describe('Business Lab — Coherencia contable y quiebra', () => {
  it('calcula punto de equilibrio y mantiene coherencia de estados en simulación mensual', () => {
    const be = computeBusinessBreakEven(20, 8, 6000);
    expect(be.contributionMargin).toBe(12);
    expect(be.breakEvenUnits).toBe(500);

    const biz = createBusinessSimulation({ companyName: 'Test Cafe', sector: 'cafeteria' });
    const m1 = simulateBusinessMonth(biz, {
      price: 5.5,
      inventoryOrderUnits: 1500,
      supplier: 'estandar',
      employees: 3,
      salaryPerEmployee: 680,
      marketingSpend: 800,
      newLoanAmount: 0,
      loanRepaymentAmount: 0,
      expandFacility: false,
    });
    expect(m1.month).toBe(1);
    const r = m1.history[0];
    expect(r.grossProfit).toBeCloseTo(r.revenue - r.cogs, 1);
    expect(r.operatingIncome).toBeCloseTo(r.grossProfit - r.fixedCosts, 1);
  });

  it('detecta quiebra por insolvencia de caja en escenarios extremos', () => {
    let biz = createBusinessSimulation({ companyName: 'Riesgo Extremo', sector: 'cafeteria' });
    // Over-order massive inventory and overspend marketing with exorbitant price (0 demand)
    biz = simulateBusinessMonth(biz, {
      price: 90,
      inventoryOrderUnits: 25000,
      supplier: 'premium',
      employees: 15,
      salaryPerEmployee: 1500,
      marketingSpend: 15000,
      newLoanAmount: 0,
      loanRepaymentAmount: 0,
      expandFacility: false,
    });
    expect(biz.bankrupt).toBe(true);
    expect(biz.bankruptcyReason).toBeTruthy();
  });
});

describe('Marketing Lab — ROAS vs Beneficio Neto y Pruebas A/B', () => {
  it('demuestra que un ROAS > 1x puede generar pérdida neta cuando el margen bruto es bajo', () => {
    const res = simulateCampaign({
      channel: 'social',
      segment: 'high_intent',
      budget: 1000,
      cpm: 10,
      ctrPct: 2,
      leadConversionPct: 10,
      salesConversionPct: 20,
      averageOrderValue: 50, // 1000/10*1000=100k imp -> 2000 clicks -> 200 leads -> 40 cust -> $2000 rev -> ROAS 2x
      grossMarginPct: 40, // Gross profit = $800 < $1000 budget => net -$200
      affiliateCommissionPct: 0,
      monthlyRetentionPct: 60,
      ordersPerActiveMonth: 0.5,
    });
    expect(res.roas).toBeCloseTo(2.0, 1);
    expect(res.breakEvenRoas).toBeCloseTo(2.5, 2);
    expect(res.netProfitFirstOrder).toBeLessThan(0);
    expect(res.profitableOnFirstOrder).toBe(false);
  });

  it('evalúa significancia estadística en pruebas A/B y optimiza presupuestos', () => {
    const sig = evaluateABTest({ visitorsA: 2000, conversionsA: 60, visitorsB: 2000, conversionsB: 110 });
    expect(sig.statisticallySignificant).toBe(true);
    expect(sig.winner).toBe('Variante B');

    const noise = evaluateABTest({ visitorsA: 100, conversionsA: 5, visitorsB: 100, conversionsB: 6 });
    expect(noise.statisticallySignificant).toBe(false);

    const opt = optimizeBudgetAllocation(5000, 50, 80);
    const totalAlloc = opt.reduce((acc, r) => acc + r.recommendedBudget, 0);
    expect(totalAlloc).toBeCloseTo(5000, 0);
  });
});

describe('Economics Lab — Equilibrio, Impuestos, Monopolio, Macro y Dolarización', () => {
  it('resuelve equilibrio lineal e incidencia impositiva con pérdida irrecuperable (DWL)', () => {
    const eq = solveMarketEquilibrium({
      demandIntercept: 120,
      demandSlope: 1,
      supplyIntercept: 0,
      supplySlope: 1,
      perUnitTax: 0,
      priceControl: null,
      controlType: 'none',
      worldPrice: null,
      tariffPerUnit: 0,
    });
    expect(eq.freePrice).toBe(60);
    expect(eq.freeQuantity).toBe(60);
    expect(eq.deadweightLoss).toBe(0);

    const taxed = solveMarketEquilibrium({
      demandIntercept: 120,
      demandSlope: 1,
      supplyIntercept: 0,
      supplySlope: 1,
      perUnitTax: 20,
      priceControl: null,
      controlType: 'none',
      worldPrice: null,
      tariffPerUnit: 0,
    });
    expect(taxed.buyerPrice).toBe(70);
    expect(taxed.sellerPrice).toBe(50);
    expect(taxed.tradedQuantity).toBe(50);
    expect(taxed.deadweightLoss).toBe(100);
    expect(taxed.buyerTaxBurdenPct + taxed.sellerTaxBurdenPct).toBeCloseTo(100, 1);
  });

  it('muestra menor cantidad y mayor precio en monopolio y coherencia en macro/dolarización', () => {
    const cmp = compareMarketStructures({
      maxWillingnessToPay: 100,
      demandSlopeInv: 1,
      marginalCost: 20,
      externalCostPerUnit: 10,
    });
    expect(cmp.monopolyQty).toBeLessThan(cmp.perfectCompQty);
    expect(cmp.monopolyPrice).toBeGreaterThan(cmp.perfectCompPrice);
    expect(cmp.monopolyDeadweightLoss).toBeGreaterThan(0);

    const macroTight = simulateMacroPolicy({
      baseGdpGrowthPct: 2.5,
      policyInterestRatePct: 9,
      neutralRatePct: 3.5,
      fiscalSpendingChangePctGdp: 0,
      taxChangePctGdp: 0,
      marginalPropensityConsume: 0.7,
      naturalUnemploymentPct: 4.5,
      expectedInflationPct: 2.5,
      supplyShockPct: 0,
    });
    expect(macroTight.outputGapPct).toBeLessThan(0);

    const dolStress = simulateDollarization({
      usFedRatePct: 5,
      countryRiskBps: 1600,
      oilAndExportsIndex: 75,
      remittancesGrowthPct: -2,
      fiscalDeficitPctGdp: 5.5,
      usInflationPct: 3,
    });
    expect(dolStress.fiscalSustainabilityAlert).toBe('Presión crítica');
    expect(dolStress.externalFinancingRatePct).toBe(21);
  });
});
