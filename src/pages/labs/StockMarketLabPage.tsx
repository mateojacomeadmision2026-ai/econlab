import React, { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, FastForward, Play, RefreshCw, Trash2 } from 'lucide-react';
import {
  advanceMarketDays,
  cancelLimitOrder,
  computePortfolioMetrics,
  createStockMarketSimulation,
  getLatestPrice,
  placeLimitOrder,
  placeMarketOrder,
  type MarketScenario,
  type StockMarketState,
} from '../../engines/stockMarketEngine';
import {
  CandlestickChart,
  DonutChart,
  MultiLineChart,
} from '../../components/charts/InteractiveCharts';
import { useApp } from '../../context/AppContext';

const SCENARIO_LABELS: Record<MarketScenario, string> = {
  alcista: 'Alcista (expansión)',
  bajista: 'Bajista (contracción)',
  lateral: 'Lateral (rango)',
  volatil: 'Alta volatilidad',
  crisis: 'Crisis simulada (shock)',
};

export const StockMarketLabPage: React.FC = () => {
  const { userData, saveSimulationState } = useApp();

  const [state, setState] = useState<StockMarketState>(() => {
    const saved = userData.savedSimulations.stockMarket as StockMarketState | undefined;
    if (saved && saved.assets && saved.equityHistory) return saved;
    return createStockMarketSimulation();
  });

  const [selectedSymbol, setSelectedSymbol] = useState<string>('SOLX');
  const [orderSide, setOrderSide] = useState<'BUY' | 'SELL'>('BUY');
  const [orderType, setOrderType] = useState<'MARKET' | 'LIMIT'>('MARKET');
  const [quantity, setQuantity] = useState<number>(20);
  const [limitPrice, setLimitPrice] = useState<number>(115);
  const [orderFeedback, setOrderFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [showSma, setShowSma] = useState(true);

  // Config modal/inline for new simulation
  const [cfgSeed, setCfgSeed] = useState(state.seed);
  const [cfgScenario, setCfgScenario] = useState<MarketScenario>(state.scenario);
  const [cfgCapital, setCfgCapital] = useState(state.initialCapital);
  const [cfgCommPct, setCfgCommPct] = useState(state.commissionPct);

  useEffect(() => {
    saveSimulationState('stockMarket', state);
  }, [state]);

  const selectedAsset = useMemo(
    () => state.assets.find((a) => a.symbol === selectedSymbol) ?? state.assets[0],
    [state.assets, selectedSymbol]
  );

  const latestPrice = getLatestPrice(state, selectedAsset.symbol);
  const metrics = useMemo(() => computePortfolioMetrics(state), [state]);

  const handleSelectAsset = (sym: string) => {
    setSelectedSymbol(sym);
    const px = getLatestPrice(state, sym);
    setLimitPrice(Math.round(px * 0.97 * 100) / 100);
    setOrderFeedback(null);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const res =
      orderType === 'MARKET'
        ? placeMarketOrder(state, orderSide, selectedAsset.symbol, quantity)
        : placeLimitOrder(state, orderSide, selectedAsset.symbol, quantity, limitPrice);

    if (res.ok) {
      setState(res.state);
      setOrderFeedback({
        ok: true,
        text:
          orderType === 'MARKET'
            ? `Orden ejecutada: ${orderSide === 'BUY' ? 'Compra' : 'Venta'} de ${quantity} ${selectedAsset.symbol} a $${latestPrice.toFixed(2)}.`
            : `Orden límite registrada (${orderSide === 'BUY' ? 'Compra' : 'Venta'} ${quantity} ${selectedAsset.symbol} @ $${limitPrice.toFixed(2)}).`,
      });
    } else {
      setOrderFeedback({ ok: false, text: res.error });
    }
  };

  const handleReset = () => {
    const fresh = createStockMarketSimulation({
      seed: cfgSeed,
      scenario: cfgScenario,
      initialCapital: cfgCapital,
      commissionPct: cfgCommPct,
    });
    setState(fresh);
    setOrderFeedback({ ok: true, text: `Simulación reiniciada con semilla "${fresh.seed}" (${SCENARIO_LABELS[fresh.scenario]}).` });
  };

  const equityChartPoints = state.equityHistory.map((pt) => ({
    label: `D${pt.day}`,
    value: pt.portfolioValue,
    secondaryValue: pt.benchmarkValue,
  }));

  return (
    <div className="stack-lg">
      {/* Synthetic Market Integrity Banner */}
      <div className="notice notice-warn">
        <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
        <div className="small">
          <strong>Mercado 100% sintético y educativo:</strong> Todos los activos, precios OHLC, dividendos e índice de referencia (<span className="mono">ECON-100</span>) son generados algorítmicamente mediante semilla reproducible (<span className="mono">{state.seed}</span>). No corresponden a cotizaciones reales ni constituyen asesoría de inversión.
        </div>
      </div>

      {/* KPI Strip */}
      <section className="grid-4">
        <div className="card">
          <div className="kpi-label">Patrimonio Total (Día {state.day})</div>
          <div className="kpi-value num">${metrics.totalEquity.toLocaleString('es-ES', { minimumFractionDigits: 2 })}</div>
          <div className={`kpi-sub num ${metrics.totalReturnPct >= 0 ? 'text-green' : 'text-red'}`}>
            {metrics.totalReturnPct >= 0 ? '+' : ''}
            {metrics.totalReturnPct.toFixed(2)}% vs Índice ({metrics.benchmarkReturnPct >= 0 ? '+' : ''}
            {metrics.benchmarkReturnPct.toFixed(2)}%)
          </div>
        </div>
        <div className="card">
          <div className="kpi-label">Efectivo disponible</div>
          <div className="kpi-value num">${metrics.cash.toLocaleString('es-ES', { minimumFractionDigits: 2 })}</div>
          <div className="kpi-sub num">Invertido: ${metrics.investedValue.toLocaleString('es-ES')}</div>
        </div>
        <div className="card">
          <div className="kpi-label">P&L No Realizado / Realizado</div>
          <div className={`kpi-value num ${metrics.unrealizedPnL >= 0 ? 'text-green' : 'text-red'}`}>
            {metrics.unrealizedPnL >= 0 ? '+' : ''}${metrics.unrealizedPnL.toFixed(2)}
          </div>
          <div className="kpi-sub num">
            Realizado: {metrics.realizedPnL >= 0 ? '+' : ''}${metrics.realizedPnL.toFixed(2)} · Div: ${state.totalDividendsReceived.toFixed(2)}
          </div>
        </div>
        <div className="card">
          <div className="kpi-label">Riesgo (Volatilidad / Max Drawdown)</div>
          <div className="kpi-value num">{metrics.annualizedVolatilityPct.toFixed(1)}%</div>
          <div className="kpi-sub num">
            Max Drawdown: <span className="text-red">-{metrics.maxDrawdownPct.toFixed(2)}%</span> · Comisiones: ${state.totalCommissionsPaid.toFixed(2)}
          </div>
        </div>
      </section>

      {/* Time Simulation Controls & Scenario Config */}
      <section className="card stack-md">
        <div className="row-between">
          <div className="row">
            <strong>Avanzar simulación:</strong>
            <button className="btn btn-primary btn-sm" onClick={() => setState((s) => advanceMarketDays(s, 1))}>
              <Play size={13} /> +1 Día
            </button>
            <button className="btn btn-sm" onClick={() => setState((s) => advanceMarketDays(s, 5))}>
              <FastForward size={13} /> +5 Días
            </button>
            <button className="btn btn-sm" onClick={() => setState((s) => advanceMarketDays(s, 21))}>
              <FastForward size={13} /> +1 Mes (21d)
            </button>
            <button className="btn btn-sm" onClick={() => setState((s) => advanceMarketDays(s, 63))}>
              +1 Trimestre (63d · Dividendos)
            </button>
          </div>
          <span className="badge badge-blue">Escenario: {SCENARIO_LABELS[state.scenario]}</span>
        </div>

        <div className="grid-4" style={{ alignItems: 'end' }}>
          <div className="field">
            <label htmlFor="sm-seed">Semilla reproducible</label>
            <input
              id="sm-seed"
              className="input mono"
              value={cfgSeed}
              onChange={(e) => setCfgSeed(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="sm-scenario">Escenario de mercado</label>
            <select
              id="sm-scenario"
              className="select"
              value={cfgScenario}
              onChange={(e) => setCfgScenario(e.target.value as MarketScenario)}
            >
              {Object.entries(SCENARIO_LABELS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="sm-cap">Capital inicial ($) / Comisión (%)</label>
            <div className="row" style={{ gap: 6, flexWrap: 'nowrap' }}>
              <input
                id="sm-cap"
                className="input num"
                style={{ flex: 1, minWidth: 0 }}
                type="number"
                min={1000}
                step={5000}
                value={cfgCapital}
                onChange={(e) => setCfgCapital(Number(e.target.value))}
              />
              <input
                className="input num"
                style={{ width: 76, flexShrink: 0 }}
                type="number"
                min={0}
                max={5}
                step={0.05}
                value={cfgCommPct}
                onChange={(e) => setCfgCommPct(Number(e.target.value))}
                aria-label="Comisión porcentual"
              />
            </div>
          </div>
          <button className="btn" onClick={handleReset}>
            <RefreshCw size={15} /> Reiniciar con configuración
          </button>
        </div>
      </section>

      {/* Main Chart + Order Entry */}
      <div className="grid-sidebar">
        <div className="card stack-md">
          <div className="row-between">
            <div>
              <h3 className="h2" style={{ marginBottom: 2 }}>
                {selectedAsset.symbol} — {selectedAsset.name}
              </h3>
              <span className="xs muted">
                {selectedAsset.assetClass} · {selectedAsset.sector} · Beta {selectedAsset.beta} · Dividendo anual simulado {selectedAsset.annualDividendYieldPct}%
              </span>
            </div>
            <label className="row xs" style={{ cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={showSma}
                onChange={(e) => setShowSma(e.target.checked)}
              />
              Media Móvil (10d)
            </label>
          </div>

          <CandlestickChart candles={selectedAsset.candles} symbol={selectedAsset.symbol} showSma={showSma} />

          {/* Asset Watchlist Strip */}
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Símbolo</th>
                  <th>Tipo</th>
                  <th>Sector</th>
                  <th className="right">Precio</th>
                  <th className="right">Var. Día</th>
                  <th className="right">Posición</th>
                </tr>
              </thead>
              <tbody>
                {state.assets.map((a) => {
                  const last = a.candles[a.candles.length - 1];
                  const prev = a.candles[a.candles.length - 2] ?? last;
                  const chg = prev.close > 0 ? ((last.close - prev.close) / prev.close) * 100 : 0;
                  const pos = state.positions[a.symbol];
                  const active = a.symbol === selectedAsset.symbol;
                  return (
                    <tr
                      key={a.symbol}
                      onClick={() => handleSelectAsset(a.symbol)}
                      style={{
                        cursor: 'pointer',
                        background: active ? 'var(--accent-soft)' : undefined,
                      }}
                    >
                      <td>
                        <strong>{a.symbol}</strong>
                      </td>
                      <td>
                        <span className="badge">{a.assetClass}</span>
                      </td>
                      <td className="xs muted">{a.sector}</td>
                      <td className="right">${last.close.toFixed(2)}</td>
                      <td className={`right ${chg >= 0 ? 'text-green' : 'text-red'}`}>
                        {chg >= 0 ? '+' : ''}
                        {chg.toFixed(2)}%
                      </td>
                      <td className="right">{pos ? `${pos.quantity} u.` : '—'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Order Ticket & Pending Orders */}
        <div className="stack-md">
          <form className="card stack-md" onSubmit={handlePlaceOrder}>
            <h3 className="h2" style={{ margin: 0 }}>
              Boleta de Orden · {selectedAsset.symbol}
            </h3>
            <div className="segmented" style={{ width: '100%' }}>
              <button
                type="button"
                className={`segmented-btn ${orderSide === 'BUY' ? 'active' : ''}`}
                style={{ flex: 1 }}
                onClick={() => setOrderSide('BUY')}
              >
                Comprar
              </button>
              <button
                type="button"
                className={`segmented-btn ${orderSide === 'SELL' ? 'active' : ''}`}
                style={{ flex: 1 }}
                onClick={() => setOrderSide('SELL')}
              >
                Vender
              </button>
            </div>

            <div className="segmented" style={{ width: '100%' }}>
              <button
                type="button"
                className={`segmented-btn ${orderType === 'MARKET' ? 'active' : ''}`}
                style={{ flex: 1 }}
                onClick={() => setOrderType('MARKET')}
              >
                Orden de Mercado
              </button>
              <button
                type="button"
                className={`segmented-btn ${orderType === 'LIMIT' ? 'active' : ''}`}
                style={{ flex: 1 }}
                onClick={() => setOrderType('LIMIT')}
              >
                Orden Límite
              </button>
            </div>

            <div className="field">
              <label htmlFor="ord-qty">
                Cantidad de títulos
                <span>En cartera: {state.positions[selectedAsset.symbol]?.quantity ?? 0}</span>
              </label>
              <input
                id="ord-qty"
                className="input num"
                type="number"
                min={1}
                step={1}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
              />
            </div>

            {orderType === 'LIMIT' && (
              <div className="field">
                <label htmlFor="ord-limit">
                  Precio límite ($)
                  <span>Actual: ${latestPrice.toFixed(2)}</span>
                </label>
                <input
                  id="ord-limit"
                  className="input num"
                  type="number"
                  min={0.5}
                  step={0.5}
                  value={limitPrice}
                  onChange={(e) => setLimitPrice(Number(e.target.value))}
                />
              </div>
            )}

            <div className="card-subtle stack-sm xs">
              <div className="row-between">
                <span className="muted">Precio estimado</span>
                <strong className="num">
                  ${(orderType === 'MARKET' ? latestPrice : limitPrice).toFixed(2)}
                </strong>
              </div>
              <div className="row-between">
                <span className="muted">Monto bruto</span>
                <strong className="num">
                  ${(quantity * (orderType === 'MARKET' ? latestPrice : limitPrice)).toFixed(2)}
                </strong>
              </div>
              <div className="row-between">
                <span className="muted">Comisión ({state.commissionPct}%, mín ${state.minCommission})</span>
                <strong className="num">
                  $
                  {Math.max(
                    state.minCommission,
                    quantity *
                      (orderType === 'MARKET' ? latestPrice : limitPrice) *
                      (state.commissionPct / 100)
                  ).toFixed(2)}
                </strong>
              </div>
            </div>

            <button
              type="submit"
              className={`btn ${orderSide === 'BUY' ? 'btn-success' : 'btn-danger'}`}
            >
              {orderSide === 'BUY' ? 'Ejecutar Compra' : 'Ejecutar Venta'} ({orderType === 'MARKET' ? 'Mercado' : 'Límite'})
            </button>

            {orderFeedback && (
              <div className={`notice ${orderFeedback.ok ? 'notice-success' : 'notice-danger'}`}>
                <span className="xs">{orderFeedback.text}</span>
              </div>
            )}
          </form>

          {/* Pending Limit Orders */}
          <div className="card stack-sm">
            <h3 className="h3">Órdenes límite pendientes ({state.pendingOrders.length})</h3>
            {state.pendingOrders.length === 0 ? (
              <p className="xs muted" style={{ margin: 0 }}>
                Sin órdenes pendientes. Las órdenes límite se ejecutan automáticamente cuando el rango diario (High/Low) alcanza tu precio objetivo.
              </p>
            ) : (
              state.pendingOrders.map((o) => (
                <div key={o.id} className="row-between card-subtle xs">
                  <span>
                    <strong className={o.side === 'BUY' ? 'text-green' : 'text-red'}>
                      {o.side === 'BUY' ? 'COMPRA' : 'VENTA'}
                    </strong>{' '}
                    {o.quantity} {o.symbol} @ <strong className="num">${o.limitPrice.toFixed(2)}</strong>
                  </span>
                  <button
                    className="btn btn-sm btn-ghost"
                    onClick={() => setState((s) => cancelLimitOrder(s, o.id))}
                    aria-label="Cancelar orden"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Portfolio Equity vs Benchmark & Diversification */}
      <div className="grid-2">
        <div className="card stack-md">
          <h3 className="h2" style={{ margin: 0 }}>
            Evolución del Portafolio vs Índice ECON-100
          </h3>
          <MultiLineChart
            points={equityChartPoints}
            primaryLabel="Tu Portafolio"
            secondaryLabel="Índice ECON-100"
            unit="USD"
            ariaLabel="Evolución de patrimonio comparado con el índice de referencia"
          />
        </div>
        <div className="card stack-md">
          <h3 className="h2" style={{ margin: 0 }}>
            Diversificación por clase de activo
          </h3>
          <DonutChart slices={metrics.diversificationByClass} />
        </div>
      </div>

      {/* Positions & Transaction Log */}
      <div className="grid-2">
        <div className="card stack-sm">
          <h3 className="h3">Posiciones abiertas</h3>
          {Object.keys(state.positions).length === 0 ? (
            <p className="small muted">Aún no tienes posiciones abiertas. Compra acciones, ETF o bonos para comenzar.</p>
          ) : (
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Activo</th>
                    <th className="right">Cant.</th>
                    <th className="right">Costo Prom.</th>
                    <th className="right">Actual</th>
                    <th className="right">P&L No Real.</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.values(state.positions).map((p) => {
                    const px = getLatestPrice(state, p.symbol);
                    const pnl = (px - p.avgCost) * p.quantity;
                    return (
                      <tr key={p.symbol}>
                        <td><strong>{p.symbol}</strong></td>
                        <td className="right">{p.quantity}</td>
                        <td className="right">${p.avgCost.toFixed(2)}</td>
                        <td className="right">${px.toFixed(2)}</td>
                        <td className={`right ${pnl >= 0 ? 'text-green' : 'text-red'}`}>
                          {pnl >= 0 ? '+' : ''}${pnl.toFixed(2)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="card stack-sm">
          <h3 className="h3">Historial de transacciones ({state.transactions.length})</h3>
          {state.transactions.length === 0 ? (
            <p className="small muted">Las compras, ventas y dividendos simulados aparecerán aquí.</p>
          ) : (
            <div className="table-wrap" style={{ maxHeight: 260, overflowY: 'auto' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Día</th>
                    <th>Tipo</th>
                    <th>Activo</th>
                    <th className="right">Precio</th>
                    <th className="right">P&L Real.</th>
                  </tr>
                </thead>
                <tbody>
                  {state.transactions.slice(0, 30).map((tx) => (
                    <tr key={tx.id}>
                      <td className="num">D{tx.day}</td>
                      <td>
                        <span
                          className={`badge ${
                            tx.type === 'BUY'
                              ? 'badge-blue'
                              : tx.type === 'SELL'
                                ? 'badge-amber'
                                : 'badge-green'
                          }`}
                        >
                          {tx.type === 'BUY' ? 'Compra' : tx.type === 'SELL' ? 'Venta' : 'Dividendo'}
                        </span>
                      </td>
                      <td>
                        {tx.quantity} {tx.symbol}
                      </td>
                      <td className="right">${tx.price.toFixed(2)}</td>
                      <td className={`right ${tx.realizedPnL >= 0 ? 'text-green' : 'text-red'}`}>
                        {tx.realizedPnL !== 0
                          ? `${tx.realizedPnL > 0 ? '+' : ''}$${tx.realizedPnL.toFixed(2)}`
                          : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
