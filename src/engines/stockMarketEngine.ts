import { SeededRNG } from './prng';

/**
 * Stock Market Lab Engine — 100% Synthetic Educational Market Simulator.
 * Clearly identified synthetic securities, reproducible seeded trajectories,
 * OHLC candles, market & limit orders, dividends, commissions, realized/unrealized P&L,
 * volatility, max drawdown, and benchmark comparison.
 */

export type AssetClass = 'Acción' | 'ETF' | 'Bono';
export type MarketScenario = 'alcista' | 'bajista' | 'lateral' | 'volatil' | 'crisis';

export interface Candle {
  day: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface SyntheticAsset {
  symbol: string;
  name: string;
  assetClass: AssetClass;
  sector: string;
  initialPrice: number;
  annualDrift: number; // baseline expected annual return
  annualVolatility: number;
  beta: number;
  annualDividendYieldPct: number;
  dividendEveryDays: number; // e.g., 63 trading days (quarterly)
  candles: Candle[];
}

export interface Position {
  symbol: string;
  quantity: number;
  avgCost: number;
}

export interface PendingLimitOrder {
  id: string;
  symbol: string;
  side: 'BUY' | 'SELL';
  quantity: number;
  limitPrice: number;
  createdDay: number;
}

export interface MarketTransaction {
  id: string;
  day: number;
  type: 'BUY' | 'SELL' | 'DIVIDEND';
  orderType?: 'MARKET' | 'LIMIT';
  symbol: string;
  quantity: number;
  price: number;
  commission: number;
  realizedPnL: number;
  note: string;
}

export interface EquityPoint {
  day: number;
  portfolioValue: number;
  benchmarkValue: number;
  cash: number;
}

export interface StockMarketState {
  seed: string;
  scenario: MarketScenario;
  initialCapital: number;
  commissionPct: number; // e.g. 0.1%
  minCommission: number; // e.g. $1
  day: number;
  cash: number;
  realizedPnL: number;
  totalDividendsReceived: number;
  totalCommissionsPaid: number;
  rngState: number;
  assets: SyntheticAsset[];
  benchmarkCandles: Candle[];
  positions: Record<string, Position>;
  pendingOrders: PendingLimitOrder[];
  transactions: MarketTransaction[];
  equityHistory: EquityPoint[];
}

export interface PortfolioMetrics {
  totalEquity: number;
  investedValue: number;
  cash: number;
  unrealizedPnL: number;
  realizedPnL: number;
  totalReturnPct: number;
  benchmarkReturnPct: number;
  alphaPct: number;
  maxDrawdownPct: number;
  annualizedVolatilityPct: number;
  diversificationByClass: Array<{ label: string; value: number; pct: number }>;
  diversificationBySector: Array<{ label: string; value: number; pct: number }>;
}

const ASSET_TEMPLATES: Array<Omit<SyntheticAsset, 'candles'>> = [
  {
    symbol: 'SOLX',
    name: 'Solarix Sistemas (Ficticia)',
    assetClass: 'Acción',
    sector: 'Tecnología',
    initialPrice: 120,
    annualDrift: 0.11,
    annualVolatility: 0.28,
    beta: 1.35,
    annualDividendYieldPct: 0.6,
    dividendEveryDays: 63,
  },
  {
    symbol: 'VIDA',
    name: 'BioVida Farmacéutica (Ficticia)',
    assetClass: 'Acción',
    sector: 'Salud',
    initialPrice: 88,
    annualDrift: 0.085,
    annualVolatility: 0.19,
    beta: 0.82,
    annualDividendYieldPct: 2.1,
    dividendEveryDays: 63,
  },
  {
    symbol: 'ANDC',
    name: 'Andina Consumo (Ficticia)',
    assetClass: 'Acción',
    sector: 'Consumo Básico',
    initialPrice: 64,
    annualDrift: 0.07,
    annualVolatility: 0.15,
    beta: 0.68,
    annualDividendYieldPct: 3.2,
    dividendEveryDays: 63,
  },
  {
    symbol: 'PACB',
    name: 'Banco Pacífico Sur (Ficticia)',
    assetClass: 'Acción',
    sector: 'Finanzas',
    initialPrice: 46,
    annualDrift: 0.08,
    annualVolatility: 0.24,
    beta: 1.15,
    annualDividendYieldPct: 3.8,
    dividendEveryDays: 63,
  },
  {
    symbol: 'ENRG',
    name: 'EcoEnergía Andina (Ficticia)',
    assetClass: 'Acción',
    sector: 'Energía',
    initialPrice: 54,
    annualDrift: 0.075,
    annualVolatility: 0.26,
    beta: 1.05,
    annualDividendYieldPct: 4.1,
    dividendEveryDays: 63,
  },
  {
    symbol: 'LOGI',
    name: 'TransMar Logística (Ficticia)',
    assetClass: 'Acción',
    sector: 'Industria',
    initialPrice: 72,
    annualDrift: 0.082,
    annualVolatility: 0.22,
    beta: 1.08,
    annualDividendYieldPct: 2.4,
    dividendEveryDays: 63,
  },
  {
    symbol: 'EC100',
    name: 'ETF Índice Amplio Econ-100 (Sintético)',
    assetClass: 'ETF',
    sector: 'Índice Diversificado',
    initialPrice: 200,
    annualDrift: 0.085,
    annualVolatility: 0.16,
    beta: 1.0,
    annualDividendYieldPct: 1.9,
    dividendEveryDays: 63,
  },
  {
    symbol: 'EDIV',
    name: 'ETF Dividendos Globales (Sintético)',
    assetClass: 'ETF',
    sector: 'Renta por Dividendos',
    initialPrice: 95,
    annualDrift: 0.072,
    annualVolatility: 0.13,
    beta: 0.78,
    annualDividendYieldPct: 4.2,
    dividendEveryDays: 63,
  },
  {
    symbol: 'BSOB10',
    name: 'Bono Soberano Simulado 10A (Sintético)',
    assetClass: 'Bono',
    sector: 'Renta Fija Soberana',
    initialPrice: 100,
    annualDrift: 0.042,
    annualVolatility: 0.055,
    beta: -0.15,
    annualDividendYieldPct: 4.2,
    dividendEveryDays: 63,
  },
  {
    symbol: 'BCORP5',
    name: 'Bono Corporativo Grado Inv. (Sintético)',
    assetClass: 'Bono',
    sector: 'Renta Fija Corporativa',
    initialPrice: 100,
    annualDrift: 0.054,
    annualVolatility: 0.075,
    beta: 0.18,
    annualDividendYieldPct: 5.4,
    dividendEveryDays: 63,
  },
];

function getScenarioRegimeParams(scenario: MarketScenario, day: number): {
  marketDriftAdj: number;
  volMultiplier: number;
} {
  switch (scenario) {
    case 'alcista':
      return { marketDriftAdj: 0.10, volMultiplier: 0.9 };
    case 'bajista':
      return { marketDriftAdj: -0.16, volMultiplier: 1.25 };
    case 'lateral':
      return { marketDriftAdj: -0.04, volMultiplier: 0.75 };
    case 'volatil':
      return { marketDriftAdj: 0.01, volMultiplier: 1.85 };
    case 'crisis':
      // Simulated shock between day 35 and 75, followed by gradual stabilization
      if (day >= 35 && day <= 65) return { marketDriftAdj: -0.65, volMultiplier: 2.5 };
      if (day > 65 && day <= 95) return { marketDriftAdj: -0.15, volMultiplier: 1.8 };
      return { marketDriftAdj: 0.06, volMultiplier: 1.1 };
  }
}

function generateNextCandle(
  prevClose: number,
  day: number,
  annualDrift: number,
  annualVol: number,
  beta: number,
  marketShockZ: number,
  rng: SeededRNG,
  scenario: MarketScenario
): Candle {
  const dt = 1 / 252;
  const regime = getScenarioRegimeParams(scenario, day);
  const drift = annualDrift + beta * regime.marketDriftAdj;
  const vol = annualVol * regime.volMultiplier;

  const idioZ = rng.normal(0, 1);
  const combinedZ = 0.65 * beta * marketShockZ + Math.sqrt(Math.max(0.15, 1 - Math.min(0.85, 0.42 * beta * beta))) * idioZ;
  const logReturn = (drift - 0.5 * vol * vol) * dt + vol * Math.sqrt(dt) * combinedZ;
  const clampedReturn = Math.max(-0.18, Math.min(0.18, logReturn));

  const openGap = rng.normal(0, vol * Math.sqrt(dt) * 0.25);
  const open = Math.max(1, prevClose * Math.exp(openGap));
  const close = Math.max(1, prevClose * Math.exp(clampedReturn));
  const spreadFactor = Math.abs(rng.normal(0.008, vol * Math.sqrt(dt) * 0.65));
  const high = Math.max(open, close) * (1 + spreadFactor);
  const low = Math.max(0.5, Math.min(open, close) * (1 - spreadFactor));
  const baseVol = Math.round(120000 + Math.abs(combinedZ) * 180000 + rng.range(0, 90000));

  return {
    day,
    open: r2(open),
    high: r2(high),
    low: r2(low),
    close: r2(close),
    volume: baseVol,
  };
}

export function createStockMarketSimulation(params?: {
  seed?: string;
  scenario?: MarketScenario;
  initialCapital?: number;
  commissionPct?: number;
  minCommission?: number;
  warmupDays?: number;
}): StockMarketState {
  const seed = (params?.seed ?? 'ECONLAB-2026').trim() || 'ECONLAB-2026';
  const scenario: MarketScenario = params?.scenario ?? 'alcista';
  const initialCapital = Math.max(1000, params?.initialCapital ?? 50000);
  const commissionPct = Math.max(0, params?.commissionPct ?? 0.1);
  const minCommission = Math.max(0, params?.minCommission ?? 1.0);
  const warmupDays = Math.max(15, params?.warmupDays ?? 30);

  const rng = new SeededRNG(`${seed}:${scenario}`);

  const assets: SyntheticAsset[] = ASSET_TEMPLATES.map((tpl) => ({
    ...tpl,
    candles: [
      {
        day: 0,
        open: tpl.initialPrice,
        high: r2(tpl.initialPrice * 1.008),
        low: r2(tpl.initialPrice * 0.992),
        close: tpl.initialPrice,
        volume: 150000,
      },
    ],
  }));

  const benchmarkCandles: Candle[] = [
    { day: 0, open: 1000, high: 1005, low: 995, close: 1000, volume: 1000000 },
  ];

  // Generate initial warmup history so candlestick charts look immediately meaningful
  for (let d = 1; d <= warmupDays; d++) {
    const marketShockZ = rng.normal(0, 1);
    const prevBench = benchmarkCandles[benchmarkCandles.length - 1].close;
    benchmarkCandles.push(
      generateNextCandle(prevBench, d, 0.08, 0.15, 1.0, marketShockZ, rng, 'lateral')
    );
    for (const asset of assets) {
      const prev = asset.candles[asset.candles.length - 1].close;
      asset.candles.push(
        generateNextCandle(
          prev,
          d,
          asset.annualDrift,
          asset.annualVolatility,
          asset.beta,
          marketShockZ,
          rng,
          'lateral'
        )
      );
    }
  }

  return {
    seed,
    scenario,
    initialCapital,
    commissionPct,
    minCommission,
    day: warmupDays,
    cash: r2(initialCapital),
    realizedPnL: 0,
    totalDividendsReceived: 0,
    totalCommissionsPaid: 0,
    rngState: rng.getState(),
    assets,
    benchmarkCandles,
    positions: {},
    pendingOrders: [],
    transactions: [],
    equityHistory: [
      {
        day: warmupDays,
        portfolioValue: r2(initialCapital),
        benchmarkValue: r2(initialCapital),
        cash: r2(initialCapital),
      },
    ],
  };
}

export function getLatestPrice(state: StockMarketState, symbol: string): number {
  const asset = state.assets.find((a) => a.symbol === symbol);
  if (!asset || asset.candles.length === 0) return 0;
  return asset.candles[asset.candles.length - 1].close;
}

export function calculateCommission(
  grossAmount: number,
  commissionPct: number,
  minCommission: number
): number {
  if (grossAmount <= 0) return 0;
  if (commissionPct === 0 && minCommission === 0) return 0;
  return r2(Math.max(minCommission, grossAmount * (commissionPct / 100)));
}

export function placeMarketOrder(
  state: StockMarketState,
  side: 'BUY' | 'SELL',
  symbol: string,
  quantity: number
): { ok: true; state: StockMarketState } | { ok: false; error: string } {
  const qty = Math.floor(quantity);
  if (qty <= 0) return { ok: false, error: 'La cantidad debe ser un entero positivo.' };

  const asset = state.assets.find((a) => a.symbol === symbol);
  if (!asset) return { ok: false, error: 'Activo no encontrado en el mercado sintético.' };

  const price = getLatestPrice(state, symbol);
  return executeFill(state, side, symbol, qty, price, 'MARKET');
}

export function placeLimitOrder(
  state: StockMarketState,
  side: 'BUY' | 'SELL',
  symbol: string,
  quantity: number,
  limitPrice: number
): { ok: true; state: StockMarketState } | { ok: false; error: string } {
  const qty = Math.floor(quantity);
  if (qty <= 0) return { ok: false, error: 'La cantidad debe ser un entero positivo.' };
  if (limitPrice <= 0) return { ok: false, error: 'El precio límite debe ser mayor que cero.' };

  const asset = state.assets.find((a) => a.symbol === symbol);
  if (!asset) return { ok: false, error: 'Activo no encontrado.' };

  const currentPrice = getLatestPrice(state, symbol);
  // If immediately executable, fill at current price
  if ((side === 'BUY' && currentPrice <= limitPrice) || (side === 'SELL' && currentPrice >= limitPrice)) {
    return executeFill(state, side, symbol, qty, currentPrice, 'LIMIT');
  }

  // Basic pre-validation for SELL
  if (side === 'SELL') {
    const pos = state.positions[symbol];
    if (!pos || pos.quantity < qty) {
      return { ok: false, error: 'No posees suficientes títulos para programar esta venta límite.' };
    }
  } else {
    const estCost = qty * limitPrice + calculateCommission(qty * limitPrice, state.commissionPct, state.minCommission);
    if (estCost > state.cash) {
      return { ok: false, error: 'Efectivo insuficiente para respaldar esta orden límite de compra.' };
    }
  }

  const order: PendingLimitOrder = {
    id: `ord-${state.day}-${state.pendingOrders.length + 1}-${symbol}`,
    symbol,
    side,
    quantity: qty,
    limitPrice: r2(limitPrice),
    createdDay: state.day,
  };

  return {
    ok: true,
    state: {
      ...state,
      pendingOrders: [...state.pendingOrders, order],
    },
  };
}

export function cancelLimitOrder(state: StockMarketState, orderId: string): StockMarketState {
  return {
    ...state,
    pendingOrders: state.pendingOrders.filter((o) => o.id !== orderId),
  };
}

function executeFill(
  state: StockMarketState,
  side: 'BUY' | 'SELL',
  symbol: string,
  quantity: number,
  price: number,
  orderType: 'MARKET' | 'LIMIT'
): { ok: true; state: StockMarketState } | { ok: false; error: string } {
  const gross = quantity * price;
  const commission = calculateCommission(gross, state.commissionPct, state.minCommission);
  const positions = { ...state.positions };
  const existing = positions[symbol];

  if (side === 'BUY') {
    const totalCost = gross + commission;
    if (totalCost > state.cash + 0.0001) {
      return {
        ok: false,
        error: `Efectivo insuficiente. Necesitas $${r2(totalCost).toLocaleString('es-ES')} (incluye comisión de $${commission}).`,
      };
    }
    const newQty = (existing?.quantity ?? 0) + quantity;
    const prevTotalBasis = (existing?.quantity ?? 0) * (existing?.avgCost ?? 0);
    const newAvgCost = (prevTotalBasis + totalCost) / newQty;
    positions[symbol] = { symbol, quantity: newQty, avgCost: r2(newAvgCost) };

    const tx: MarketTransaction = {
      id: `tx-${state.day}-${state.transactions.length + 1}`,
      day: state.day,
      type: 'BUY',
      orderType,
      symbol,
      quantity,
      price: r2(price),
      commission,
      realizedPnL: 0,
      note: `Compra ${orderType === 'LIMIT' ? 'límite' : 'de mercado'} de ${quantity} ${symbol}`,
    };

    const nextState: StockMarketState = {
      ...state,
      cash: r2(state.cash - totalCost),
      totalCommissionsPaid: r2(state.totalCommissionsPaid + commission),
      positions,
      transactions: [tx, ...state.transactions],
    };
    return { ok: true, state: updateLatestEquityPoint(nextState) };
  }

  // SELL
  if (!existing || existing.quantity < quantity) {
    return { ok: false, error: 'Cantidad insuficiente en portafolio para vender.' };
  }
  const proceeds = gross - commission;
  const costBasis = quantity * existing.avgCost;
  const realized = proceeds - costBasis;
  const remaining = existing.quantity - quantity;
  if (remaining === 0) {
    delete positions[symbol];
  } else {
    positions[symbol] = { ...existing, quantity: remaining };
  }

  const tx: MarketTransaction = {
    id: `tx-${state.day}-${state.transactions.length + 1}`,
    day: state.day,
    type: 'SELL',
    orderType,
    symbol,
    quantity,
    price: r2(price),
    commission,
    realizedPnL: r2(realized),
    note: `Venta ${orderType === 'LIMIT' ? 'límite' : 'de mercado'} de ${quantity} ${symbol}`,
  };

  const nextState: StockMarketState = {
    ...state,
    cash: r2(state.cash + proceeds),
    realizedPnL: r2(state.realizedPnL + realized),
    totalCommissionsPaid: r2(state.totalCommissionsPaid + commission),
    positions,
    transactions: [tx, ...state.transactions],
  };
  return { ok: true, state: updateLatestEquityPoint(nextState) };
}

export function advanceMarketDays(state: StockMarketState, days = 1): StockMarketState {
  let current = state;
  const steps = Math.max(1, Math.min(252, Math.round(days)));

  for (let s = 0; s < steps; s++) {
    const rng = SeededRNG.fromState(current.rngState);
    const nextDay = current.day + 1;
    const marketShockZ = rng.normal(0, 1);

    const prevBench = current.benchmarkCandles[current.benchmarkCandles.length - 1].close;
    const nextBenchCandle = generateNextCandle(
      prevBench,
      nextDay,
      0.085,
      0.16,
      1.0,
      marketShockZ,
      rng,
      current.scenario
    );

    const nextAssets = current.assets.map((asset) => {
      const prev = asset.candles[asset.candles.length - 1].close;
      const nextCandle = generateNextCandle(
        prev,
        nextDay,
        asset.annualDrift,
        asset.annualVolatility,
        asset.beta,
        marketShockZ,
        rng,
        current.scenario
      );
      return {
        ...asset,
        candles: [...asset.candles, nextCandle],
      };
    });

    current = {
      ...current,
      day: nextDay,
      rngState: rng.getState(),
      assets: nextAssets,
      benchmarkCandles: [...current.benchmarkCandles, nextBenchCandle],
    };

    // Process pending limit orders against today's candle High/Low
    const stillPending: PendingLimitOrder[] = [];
    for (const order of current.pendingOrders) {
      const asset = current.assets.find((a) => a.symbol === order.symbol);
      if (!asset) continue;
      const todayCandle = asset.candles[asset.candles.length - 1];
      const triggered =
        (order.side === 'BUY' && todayCandle.low <= order.limitPrice) ||
        (order.side === 'SELL' && todayCandle.high >= order.limitPrice);

      if (triggered) {
        const fillPrice =
          order.side === 'BUY'
            ? Math.min(order.limitPrice, todayCandle.open)
            : Math.max(order.limitPrice, todayCandle.open);
        const exec = executeFill(current, order.side, order.symbol, order.quantity, fillPrice, 'LIMIT');
        if (exec.ok) {
          current = exec.state;
        }
      } else {
        stillPending.push(order);
      }
    }
    current = { ...current, pendingOrders: stillPending };

    // Simulated periodic dividends
    for (const asset of current.assets) {
      const pos = current.positions[asset.symbol];
      if (
        pos &&
        pos.quantity > 0 &&
        asset.annualDividendYieldPct > 0 &&
        nextDay % asset.dividendEveryDays === 0
      ) {
        const latestClose = asset.candles[asset.candles.length - 1].close;
        const quarterlyDivPerShare = (latestClose * (asset.annualDividendYieldPct / 100)) / 4;
        const payout = r2(pos.quantity * quarterlyDivPerShare);
        if (payout > 0) {
          const tx: MarketTransaction = {
            id: `div-${nextDay}-${asset.symbol}`,
            day: nextDay,
            type: 'DIVIDEND',
            symbol: asset.symbol,
            quantity: pos.quantity,
            price: r2(quarterlyDivPerShare),
            commission: 0,
            realizedPnL: payout,
            note: `Dividendo/cupón simulado (${asset.annualDividendYieldPct}% anual)`,
          };
          current = {
            ...current,
            cash: r2(current.cash + payout),
            realizedPnL: r2(current.realizedPnL + payout),
            totalDividendsReceived: r2(current.totalDividendsReceived + payout),
            transactions: [tx, ...current.transactions],
          };
        }
      }
    }

    // Record equity point vs benchmark normalized to initialCapital
    const startBenchDay = current.equityHistory[0]?.day ?? 0;
    const baseBenchCandle =
      current.benchmarkCandles.find((c) => c.day === startBenchDay) ?? current.benchmarkCandles[0];
    const currBenchClose = current.benchmarkCandles[current.benchmarkCandles.length - 1].close;
    const benchmarkValue = r2(current.initialCapital * (currBenchClose / baseBenchCandle.close));
    const portfolioValue = computeTotalPortfolioValue(current);

    current = {
      ...current,
      equityHistory: [
        ...current.equityHistory,
        {
          day: nextDay,
          portfolioValue,
          benchmarkValue,
          cash: current.cash,
        },
      ],
    };
  }

  return current;
}

function updateLatestEquityPoint(state: StockMarketState): StockMarketState {
  if (state.equityHistory.length === 0) return state;
  const hist = [...state.equityHistory];
  const last = hist[hist.length - 1];
  hist[hist.length - 1] = {
    ...last,
    portfolioValue: computeTotalPortfolioValue(state),
    cash: state.cash,
  };
  return { ...state, equityHistory: hist };
}

export function computeTotalPortfolioValue(state: StockMarketState): number {
  let invested = 0;
  for (const pos of Object.values(state.positions)) {
    invested += pos.quantity * getLatestPrice(state, pos.symbol);
  }
  return r2(state.cash + invested);
}

export function computePortfolioMetrics(state: StockMarketState): PortfolioMetrics {
  let investedValue = 0;
  let unrealizedPnL = 0;
  const byClass: Record<string, number> = { Efectivo: state.cash };
  const bySector: Record<string, number> = { Liquidez: state.cash };

  for (const pos of Object.values(state.positions)) {
    const asset = state.assets.find((a) => a.symbol === pos.symbol);
    if (!asset) continue;
    const price = getLatestPrice(state, pos.symbol);
    const val = pos.quantity * price;
    investedValue += val;
    unrealizedPnL += (price - pos.avgCost) * pos.quantity;
    byClass[asset.assetClass] = (byClass[asset.assetClass] ?? 0) + val;
    bySector[asset.sector] = (bySector[asset.sector] ?? 0) + val;
  }

  const totalEquity = state.cash + investedValue;
  const totalReturnPct =
    state.initialCapital > 0 ? ((totalEquity - state.initialCapital) / state.initialCapital) * 100 : 0;

  const latestEq = state.equityHistory[state.equityHistory.length - 1];
  const benchmarkReturnPct =
    latestEq && state.initialCapital > 0
      ? ((latestEq.benchmarkValue - state.initialCapital) / state.initialCapital) * 100
      : 0;

  // Max drawdown & annualized daily volatility from equityHistory
  let peak = state.initialCapital;
  let maxDd = 0;
  const dailyReturns: number[] = [];

  for (let i = 0; i < state.equityHistory.length; i++) {
    const val = state.equityHistory[i].portfolioValue;
    if (val > peak) peak = val;
    if (peak > 0) {
      const dd = ((peak - val) / peak) * 100;
      if (dd > maxDd) maxDd = dd;
    }
    if (i > 0 && state.equityHistory[i - 1].portfolioValue > 0) {
      dailyReturns.push(
        (val - state.equityHistory[i - 1].portfolioValue) / state.equityHistory[i - 1].portfolioValue
      );
    }
  }

  let annualizedVolatilityPct = 0;
  if (dailyReturns.length >= 2) {
    const mean = dailyReturns.reduce((a, b) => a + b, 0) / dailyReturns.length;
    const variance =
      dailyReturns.reduce((acc, r) => acc + Math.pow(r - mean, 2), 0) / (dailyReturns.length - 1);
    annualizedVolatilityPct = Math.sqrt(variance) * Math.sqrt(252) * 100;
  }

  const toList = (map: Record<string, number>) =>
    Object.entries(map)
      .filter(([, v]) => v > 0.01)
      .map(([label, value]) => ({
        label,
        value: r2(value),
        pct: totalEquity > 0 ? r2((value / totalEquity) * 100) : 0,
      }))
      .sort((a, b) => b.value - a.value);

  return {
    totalEquity: r2(totalEquity),
    investedValue: r2(investedValue),
    cash: r2(state.cash),
    unrealizedPnL: r2(unrealizedPnL),
    realizedPnL: r2(state.realizedPnL),
    totalReturnPct: r2(totalReturnPct),
    benchmarkReturnPct: r2(benchmarkReturnPct),
    alphaPct: r2(totalReturnPct - benchmarkReturnPct),
    maxDrawdownPct: r2(maxDd),
    annualizedVolatilityPct: r2(annualizedVolatilityPct),
    diversificationByClass: toList(byClass),
    diversificationBySector: toList(bySector),
  };
}

function r2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}
