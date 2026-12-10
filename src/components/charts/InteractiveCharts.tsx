import React, { useState } from 'react';
import type { Candle } from '../../engines/stockMarketEngine';
import type { MarketEquilibriumInput, MarketEquilibriumResult } from '../../engines/economicsEngine';

/**
 * Custom Offline-First Interactive SVG Chart Suite
 * Zero external CDNs, lightweight on modest hardware, Apple Stocks/Health visual fidelity.
 */

export const ActivityRing: React.FC<{
  percent: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  label?: string;
  sublabel?: string;
}> = ({ percent, size = 84, strokeWidth = 9, color = 'var(--accent)', label, sublabel }) => {
  const clamped = Math.max(0, Math.min(100, percent));
  const r = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (clamped / 100) * circ;

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        display: 'grid',
        placeItems: 'center',
        flexShrink: 0,
      }}
      role="img"
      aria-label={`${label ?? 'Progreso'}: ${Math.round(clamped)}%`}
    >
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--bg-surface-secondary)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 400ms ease' }}
        />
      </svg>
      <div style={{ position: 'absolute', textAlign: 'center', lineHeight: 1.1 }}>
        <div className="num" style={{ fontSize: size * 0.21, fontWeight: 700 }}>
          {label ?? `${Math.round(clamped)}%`}
        </div>
        {sublabel && (
          <div style={{ fontSize: size * 0.125, color: 'var(--text-tertiary)' }}>{sublabel}</div>
        )}
      </div>
    </div>
  );
};

export interface LineChartPoint {
  label: string;
  value: number;
  secondaryValue?: number;
  tertiaryValue?: number;
}

export const MultiLineChart: React.FC<{
  points: LineChartPoint[];
  primaryLabel: string;
  secondaryLabel?: string;
  tertiaryLabel?: string;
  primaryColor?: string;
  secondaryColor?: string;
  tertiaryColor?: string;
  unit?: string;
  height?: number;
  ariaLabel?: string;
}> = ({
  points,
  primaryLabel,
  secondaryLabel,
  tertiaryLabel,
  primaryColor = 'var(--accent)',
  secondaryColor = 'var(--green)',
  tertiaryColor = 'var(--amber)',
  unit = '',
  height = 230,
  ariaLabel = 'Gráfico de evolución',
}) => {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  if (points.length === 0) return null;

  const w = 640;
  const h = height;
  const padL = 56;
  const padR = 16;
  const padT = 18;
  const padB = 30;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const allVals: number[] = [];
  for (const p of points) {
    allVals.push(p.value);
    if (p.secondaryValue !== undefined) allVals.push(p.secondaryValue);
    if (p.tertiaryValue !== undefined) allVals.push(p.tertiaryValue);
  }
  const minVal = Math.min(...allVals);
  const maxVal = Math.max(...allVals);
  const span = maxVal - minVal || Math.abs(maxVal) * 0.1 || 1;
  const yMin = minVal - span * 0.08;
  const yMax = maxVal + span * 0.08;

  const xAt = (i: number) =>
    points.length === 1 ? padL + plotW / 2 : padL + (i / (points.length - 1)) * plotW;
  const yAt = (v: number) => padT + ((yMax - v) / (yMax - yMin)) * plotH;

  const pathFor = (getter: (p: LineChartPoint) => number | undefined) => {
    const coords: string[] = [];
    points.forEach((p, i) => {
      const v = getter(p);
      if (v !== undefined) {
        coords.push(`${coords.length === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)},${yAt(v).toFixed(1)}`);
      }
    });
    return coords.join(' ');
  };

  const primaryPath = pathFor((p) => p.value);
  const areaPath =
    points.length > 1
      ? `${primaryPath} L${xAt(points.length - 1).toFixed(1)},${(padT + plotH).toFixed(1)} L${xAt(0).toFixed(1)},${(padT + plotH).toFixed(1)} Z`
      : '';

  const activePoint = hoverIdx !== null ? points[hoverIdx] : points[points.length - 1];
  const activeIdx = hoverIdx !== null ? hoverIdx : points.length - 1;

  const formatVal = (v: number) => {
    const formatted =
      Math.abs(v) >= 1000
        ? v.toLocaleString('es-ES', { maximumFractionDigits: 1 })
        : v.toLocaleString('es-ES', { maximumFractionDigits: 2 });
    return unit === '$' || unit === 'USD' ? `$${formatted}` : `${formatted}${unit ? ` ${unit}` : ''}`;
  };

  return (
    <div className="stack-sm">
      <div className="row-between small">
        <div className="row" style={{ gap: 14 }}>
          <span className="row" style={{ gap: 6 }}>
            <span style={{ width: 10, height: 10, borderRadius: 3, background: primaryColor }} />
            <span className="muted">{primaryLabel}:</span>
            <strong className="num">{formatVal(activePoint.value)}</strong>
          </span>
          {secondaryLabel && activePoint.secondaryValue !== undefined && (
            <span className="row" style={{ gap: 6 }}>
              <span style={{ width: 10, height: 10, borderRadius: 3, background: secondaryColor }} />
              <span className="muted">{secondaryLabel}:</span>
              <strong className="num">{formatVal(activePoint.secondaryValue)}</strong>
            </span>
          )}
          {tertiaryLabel && activePoint.tertiaryValue !== undefined && (
            <span className="row" style={{ gap: 6 }}>
              <span style={{ width: 10, height: 10, borderRadius: 3, background: tertiaryColor }} />
              <span className="muted">{tertiaryLabel}:</span>
              <strong className="num">{formatVal(activePoint.tertiaryValue)}</strong>
            </span>
          )}
        </div>
        <span className="xs muted">{activePoint.label}</span>
      </div>

      <svg
        viewBox={`0 0 ${w} ${h}`}
        style={{ width: '100%', height: 'auto', display: 'block', touchAction: 'pan-y' }}
        role="img"
        aria-label={ariaLabel}
        onMouseLeave={() => setHoverIdx(null)}
      >
        {[0, 0.25, 0.5, 0.75, 1].map((t) => {
          const y = padT + t * plotH;
          const v = yMax - t * (yMax - yMin);
          return (
            <g key={t}>
              <line
                x1={padL}
                y1={y}
                x2={w - padR}
                y2={y}
                stroke="var(--border-subtle)"
                strokeDasharray="3 4"
              />
              <text
                x={padL - 8}
                y={y + 4}
                textAnchor="end"
                fontSize="10.5"
                fill="var(--text-tertiary)"
              >
                {Math.abs(v) >= 1000 ? `${(v / 1000).toFixed(1)}k` : v.toFixed(1)}
              </text>
            </g>
          );
        })}

        {areaPath && <path d={areaPath} fill={primaryColor} opacity={0.1} />}
        <path d={primaryPath} fill="none" stroke={primaryColor} strokeWidth="2.5" strokeLinejoin="round" />

        {secondaryLabel && (
          <path
            d={pathFor((p) => p.secondaryValue)}
            fill="none"
            stroke={secondaryColor}
            strokeWidth="2.2"
            strokeDasharray="5 3"
            strokeLinejoin="round"
          />
        )}
        {tertiaryLabel && (
          <path
            d={pathFor((p) => p.tertiaryValue)}
            fill="none"
            stroke={tertiaryColor}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        )}

        {/* Active vertical guide */}
        <line
          x1={xAt(activeIdx)}
          y1={padT}
          x2={xAt(activeIdx)}
          y2={padT + plotH}
          stroke="var(--border-strong)"
          strokeDasharray="2 3"
        />
        <circle cx={xAt(activeIdx)} cy={yAt(activePoint.value)} r="4.5" fill={primaryColor} />
        {activePoint.secondaryValue !== undefined && (
          <circle
            cx={xAt(activeIdx)}
            cy={yAt(activePoint.secondaryValue)}
            r="4"
            fill={secondaryColor}
          />
        )}

        {/* X axis ticks */}
        {points.map((p, i) => {
          const step = Math.max(1, Math.ceil(points.length / 6));
          if (i % step !== 0 && i !== points.length - 1) return null;
          return (
            <text
              key={`${p.label}-${i}`}
              x={xAt(i)}
              y={h - 8}
              textAnchor="middle"
              fontSize="10.5"
              fill="var(--text-tertiary)"
            >
              {p.label}
            </text>
          );
        })}

        {/* Invisible hover columns */}
        {points.map((_, i) => {
          const colW = plotW / Math.max(1, points.length);
          return (
            <rect
              key={i}
              x={xAt(i) - colW / 2}
              y={padT}
              width={colW}
              height={plotH}
              fill="transparent"
              onMouseEnter={() => setHoverIdx(i)}
              onClick={() => setHoverIdx(i)}
            />
          );
        })}
      </svg>
    </div>
  );
};

export const BarChart: React.FC<{
  items: Array<{ label: string; value: number; secondaryValue?: number; color?: string }>;
  unit?: string;
  height?: number;
  ariaLabel?: string;
}> = ({ items, unit = '', height = 210, ariaLabel = 'Gráfico de barras' }) => {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  if (items.length === 0) return null;

  const w = 640;
  const h = height;
  const padL = 52;
  const padR = 14;
  const padT = 18;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const vals = items.flatMap((i) => (i.secondaryValue !== undefined ? [i.value, i.secondaryValue] : [i.value]));
  const maxVal = Math.max(1, ...vals);
  const minVal = Math.min(0, ...vals);
  const range = maxVal - minVal || 1;
  const yAt = (v: number) => padT + ((maxVal - v) / range) * plotH;
  const zeroY = yAt(0);
  const groupW = plotW / items.length;

  return (
    <div className="stack-sm">
      {hoverIdx !== null && items[hoverIdx] && (
        <div className="xs muted">
          <strong>{items[hoverIdx].label}:</strong>{' '}
          <span className="num">
            {items[hoverIdx].value.toLocaleString('es-ES', { maximumFractionDigits: 2 })} {unit}
          </span>
          {items[hoverIdx].secondaryValue !== undefined && (
            <>
              {' '}
              · Comparación:{' '}
              <span className="num">
                {items[hoverIdx].secondaryValue!.toLocaleString('es-ES', { maximumFractionDigits: 2 })}{' '}
                {unit}
              </span>
            </>
          )}
        </div>
      )}
      <svg
        viewBox={`0 0 ${w} ${h}`}
        style={{ width: '100%', height: 'auto', display: 'block' }}
        role="img"
        aria-label={ariaLabel}
        onMouseLeave={() => setHoverIdx(null)}
      >
        <line x1={padL} y1={zeroY} x2={w - padR} y2={zeroY} stroke="var(--border-strong)" />
        {items.map((it, i) => {
          const hasSec = it.secondaryValue !== undefined;
          const bw = Math.min(42, hasSec ? groupW * 0.34 : groupW * 0.54);
          const cx = padL + i * groupW + groupW / 2;
          const x1 = hasSec ? cx - bw - 2 : cx - bw / 2;
          const y1 = Math.min(yAt(it.value), zeroY);
          const h1 = Math.max(2, Math.abs(zeroY - yAt(it.value)));
          const barColor =
            it.color ?? (it.value < 0 ? 'var(--red)' : 'var(--accent)');

          return (
            <g
              key={`${it.label}-${i}`}
              onMouseEnter={() => setHoverIdx(i)}
              onClick={() => setHoverIdx(i)}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x={x1}
                y={y1}
                width={bw}
                height={h1}
                rx="5"
                fill={barColor}
                opacity={hoverIdx === null || hoverIdx === i ? 0.9 : 0.45}
              />
              {hasSec && it.secondaryValue !== undefined && (
                <rect
                  x={cx + 2}
                  y={Math.min(yAt(it.secondaryValue), zeroY)}
                  width={bw}
                  height={Math.max(2, Math.abs(zeroY - yAt(it.secondaryValue)))}
                  rx="5"
                  fill="var(--green)"
                  opacity={hoverIdx === null || hoverIdx === i ? 0.85 : 0.4}
                />
              )}
              <text
                x={cx}
                y={h - 10}
                textAnchor="middle"
                fontSize="10.5"
                fill="var(--text-secondary)"
              >
                {it.label.length > 11 ? `${it.label.slice(0, 10)}…` : it.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export const CandlestickChart: React.FC<{
  candles: Candle[];
  symbol: string;
  showSma?: boolean;
  height?: number;
}> = ({ candles, symbol, showSma = true, height = 290 }) => {
  const visible = candles.slice(-60);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  if (visible.length === 0) return null;

  const w = 680;
  const h = height;
  const padL = 54;
  const padR = 14;
  const padT = 16;
  const priceH = h - 76;
  const volTop = padT + priceH + 10;
  const volH = 34;

  const minP = Math.min(...visible.map((c) => c.low));
  const maxP = Math.max(...visible.map((c) => c.high));
  const span = maxP - minP || 1;
  const pMin = minP - span * 0.08;
  const pMax = maxP + span * 0.08;
  const maxVol = Math.max(1, ...visible.map((c) => c.volume));

  const slotW = (w - padL - padR) / visible.length;
  const bodyW = Math.max(3, Math.min(11, slotW * 0.64));
  const yP = (p: number) => padT + ((pMax - p) / (pMax - pMin)) * priceH;

  // 10-day SMA
  const smaPath = visible
    .map((_, i) => {
      if (i < 9) return null;
      let sum = 0;
      for (let k = i - 9; k <= i; k++) sum += visible[k].close;
      const avg = sum / 10;
      const x = padL + i * slotW + slotW / 2;
      return `${i === 9 ? 'M' : 'L'}${x.toFixed(1)},${yP(avg).toFixed(1)}`;
    })
    .filter(Boolean)
    .join(' ');

  const active = hoverIdx !== null ? visible[hoverIdx] : visible[visible.length - 1];
  const isUp = active.close >= active.open;

  return (
    <div className="stack-sm">
      <div className="row-between small" style={{ flexWrap: 'wrap' }}>
        <div className="row" style={{ gap: 12 }}>
          <strong>{symbol}</strong>
          <span className="xs muted">Día {active.day}</span>
          <span className="xs num">A: ${active.open.toFixed(2)}</span>
          <span className="xs num">Máx: ${active.high.toFixed(2)}</span>
          <span className="xs num">Mín: ${active.low.toFixed(2)}</span>
          <span className={`xs num ${isUp ? 'text-green' : 'text-red'}`}>
            <strong>C: ${active.close.toFixed(2)}</strong>
          </span>
        </div>
        <span className="xs muted num">Vol: {active.volume.toLocaleString('es-ES')}</span>
      </div>

      <svg
        viewBox={`0 0 ${w} ${h}`}
        style={{ width: '100%', height: 'auto', display: 'block' }}
        role="img"
        aria-label={`Gráfico de velas japonesas sintéticas de ${symbol}`}
        onMouseLeave={() => setHoverIdx(null)}
      >
        {[0, 0.25, 0.5, 0.75, 1].map((t) => {
          const y = padT + t * priceH;
          const v = pMax - t * (pMax - pMin);
          return (
            <g key={t}>
              <line
                x1={padL}
                y1={y}
                x2={w - padR}
                y2={y}
                stroke="var(--border-subtle)"
                strokeDasharray="3 4"
              />
              <text x={padL - 8} y={y + 4} textAnchor="end" fontSize="10" fill="var(--text-tertiary)">
                ${v.toFixed(1)}
              </text>
            </g>
          );
        })}

        {visible.map((c, i) => {
          const cx = padL + i * slotW + slotW / 2;
          const up = c.close >= c.open;
          const col = up ? 'var(--green)' : 'var(--red)';
          const yHigh = yP(c.high);
          const yLow = yP(c.low);
          const yOpen = yP(c.open);
          const yClose = yP(c.close);
          const rectY = Math.min(yOpen, yClose);
          const rectH = Math.max(1.8, Math.abs(yClose - yOpen));
          const vh = (c.volume / maxVol) * volH;

          return (
            <g
              key={c.day}
              onMouseEnter={() => setHoverIdx(i)}
              onClick={() => setHoverIdx(i)}
              style={{ cursor: 'crosshair' }}
            >
              {hoverIdx === i && (
                <rect
                  x={cx - slotW / 2}
                  y={padT}
                  width={slotW}
                  height={priceH + volH + 12}
                  fill="var(--accent)"
                  opacity={0.08}
                />
              )}
              <line x1={cx} y1={yHigh} x2={cx} y2={yLow} stroke={col} strokeWidth="1.4" />
              <rect x={cx - bodyW / 2} y={rectY} width={bodyW} height={rectH} rx="1.5" fill={col} />
              <rect
                x={cx - bodyW / 2}
                y={volTop + (volH - vh)}
                width={bodyW}
                height={vh}
                fill={col}
                opacity={0.35}
              />
            </g>
          );
        })}

        {showSma && smaPath && (
          <path d={smaPath} fill="none" stroke="var(--accent)" strokeWidth="1.8" opacity={0.9} />
        )}
      </svg>
    </div>
  );
};

export const SupplyDemandSvgChart: React.FC<{
  input: MarketEquilibriumInput;
  result: MarketEquilibriumResult;
}> = ({ input, result }) => {
  const w = 560;
  const h = 300;
  const padL = 52;
  const padR = 24;
  const padT = 22;
  const padB = 38;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const maxQ = Math.max(120, input.demandIntercept * 1.12);
  const maxP = Math.max(100, (input.demandIntercept / Math.max(0.2, input.demandSlope)) * 1.08);

  const xQ = (q: number) => padL + (Math.max(0, Math.min(maxQ, q)) / maxQ) * plotW;
  const yP = (p: number) => padT + ((maxP - Math.max(0, Math.min(maxP, p))) / maxP) * plotH;

  // Demand line: P = (a - Q)/b
  const dP0 = input.demandIntercept / input.demandSlope;
  const dQ0 = input.demandIntercept;

  // Supply line: P = (Q - c)/d
  const sP0 = Math.max(0, -input.supplyIntercept / input.supplySlope);
  const sQstart = Math.max(0, input.supplyIntercept);
  const sQend = Math.min(maxQ, input.supplyIntercept + input.supplySlope * maxP);
  const sPend = (sQend - input.supplyIntercept) / input.supplySlope;

  // Tax-shifted supply line
  const hasTax = input.perUnitTax > 0 && input.worldPrice === null;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      style={{ width: '100%', height: 'auto', display: 'block' }}
      role="img"
      aria-label="Diagrama interactivo de oferta, demanda y equilibrio de mercado"
    >
      {/* Axes */}
      <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* Consumer Surplus shading */}
      <polygon
        points={`${xQ(0)},${yP(dP0)} ${xQ(result.tradedQuantity)},${yP(result.buyerPrice)} ${xQ(0)},${yP(result.buyerPrice)}`}
        fill="var(--accent)"
        opacity={0.14}
      />
      {/* Producer Surplus shading */}
      <polygon
        points={`${xQ(0)},${yP(sP0)} ${xQ(result.tradedQuantity)},${yP(result.sellerPrice)} ${xQ(0)},${yP(result.sellerPrice)}`}
        fill="var(--green)"
        opacity={0.14}
      />
      {/* Deadweight Loss triangle */}
      {result.deadweightLoss > 0 && result.tradedQuantity < result.freeQuantity && (
        <polygon
          points={`${xQ(result.tradedQuantity)},${yP(result.buyerPrice)} ${xQ(result.tradedQuantity)},${yP(result.sellerPrice)} ${xQ(result.freeQuantity)},${yP(result.freePrice)}`}
          fill="var(--red)"
          opacity={0.28}
        />
      )}

      {/* Demand Curve */}
      <line
        x1={xQ(0)}
        y1={yP(dP0)}
        x2={xQ(dQ0)}
        y2={yP(0)}
        stroke="var(--accent)"
        strokeWidth="2.8"
      />
      <text x={xQ(dQ0 * 0.85)} y={yP(dP0 * 0.12) - 6} fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Demanda (D)
      </text>

      {/* Supply Curve */}
      <line
        x1={xQ(sQstart)}
        y1={yP(sP0)}
        x2={xQ(sQend)}
        y2={yP(sPend)}
        stroke="var(--green)"
        strokeWidth="2.8"
      />
      <text x={xQ(sQend * 0.85)} y={yP(sPend * 0.85) - 6} fontSize="11.5" fontWeight="700" fill="var(--green)">
        Oferta (O)
      </text>

      {/* Tax-shifted Supply */}
      {hasTax && (
        <line
          x1={xQ(sQstart)}
          y1={yP(sP0 + input.perUnitTax)}
          x2={xQ(sQend)}
          y2={yP(Math.min(maxP, sPend + input.perUnitTax))}
          stroke="var(--amber)"
          strokeWidth="2.2"
          strokeDasharray="6 4"
        />
      )}

      {/* Price control or World price line */}
      {input.controlType !== 'none' && input.priceControl !== null && (
        <g>
          <line
            x1={padL}
            y1={yP(input.priceControl)}
            x2={w - padR}
            y2={yP(input.priceControl)}
            stroke="var(--purple)"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <text
            x={w - padR - 4}
            y={yP(input.priceControl) - 5}
            textAnchor="end"
            fontSize="10.5"
            fontWeight="600"
            fill="var(--purple)"
          >
            {input.controlType === 'ceiling' ? 'Precio máximo' : 'Precio mínimo'} (${input.priceControl})
          </text>
        </g>
      )}

      {input.worldPrice !== null && (
        <g>
          <line
            x1={padL}
            y1={yP(input.worldPrice + input.tariffPerUnit)}
            x2={w - padR}
            y2={yP(input.worldPrice + input.tariffPerUnit)}
            stroke="var(--amber)"
            strokeWidth="2.2"
            strokeDasharray="5 4"
          />
          <text
            x={w - padR - 4}
            y={yP(input.worldPrice + input.tariffPerUnit) - 5}
            textAnchor="end"
            fontSize="10.5"
            fontWeight="600"
            fill="var(--amber)"
          >
            Precio mundial + arancel (${(input.worldPrice + input.tariffPerUnit).toFixed(1)})
          </text>
        </g>
      )}

      {/* Free equilibrium point */}
      <circle cx={xQ(result.freeQuantity)} cy={yP(result.freePrice)} r="5" fill="var(--text-primary)" />
      <text
        x={xQ(result.freeQuantity) + 8}
        y={yP(result.freePrice) - 6}
        fontSize="10.5"
        fontWeight="600"
        fill="var(--text-primary)"
      >
        E* (Q={result.freeQuantity}, P=${result.freePrice})
      </text>

      {/* Axis labels */}
      <text x={padL - 8} y={padT + 8} textAnchor="end" fontSize="11" fontWeight="600" fill="var(--text-secondary)">
        Precio ($)
      </text>
      <text x={w - padR} y={h - 10} textAnchor="end" fontSize="11" fontWeight="600" fill="var(--text-secondary)">
        Cantidad (Q)
      </text>
    </svg>
  );
};

export const DonutChart: React.FC<{
  slices: Array<{ label: string; value: number; pct: number }>;
  size?: number;
}> = ({ slices, size = 148 }) => {
  const palette = [
    'var(--accent)',
    'var(--green)',
    'var(--purple)',
    'var(--amber)',
    'var(--teal)',
    'var(--red)',
  ];
  const r = 52;
  const circ = 2 * Math.PI * r;
  let offsetAcc = 0;

  return (
    <div className="row" style={{ gap: 18, alignItems: 'center' }}>
      <svg width={size} height={size} viewBox="0 0 140 140" role="img" aria-label="Gráfico de diversificación">
        <g transform="rotate(-90 70 70)">
          {slices.map((s, idx) => {
            const dash = (s.pct / 100) * circ;
            const el = (
              <circle
                key={s.label}
                cx="70"
                cy="70"
                r={r}
                fill="none"
                stroke={palette[idx % palette.length]}
                strokeWidth="18"
                strokeDasharray={`${dash} ${circ - dash}`}
                strokeDashoffset={-offsetAcc}
              />
            );
            offsetAcc += dash;
            return el;
          })}
        </g>
      </svg>
      <div className="stack-sm" style={{ flex: 1, minWidth: 160 }}>
        {slices.map((s, idx) => (
          <div key={s.label} className="row-between small">
            <span className="row" style={{ gap: 7 }}>
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 3,
                  background: palette[idx % palette.length],
                }}
              />
              <span>{s.label}</span>
            </span>
            <strong className="num">{s.pct.toFixed(1)}%</strong>
          </div>
        ))}
      </div>
    </div>
  );
};

export const FunnelChart: React.FC<{
  stages: Array<{ label: string; count: number; rateNote: string }>;
}> = ({ stages }) => {
  const maxVal = Math.max(1, stages[0]?.count ?? 1);
  return (
    <div className="stack-sm" role="img" aria-label="Embudo de conversión de marketing">
      {stages.map((st, idx) => {
        const widthPct = Math.max(14, (st.count / maxVal) * 100);
        const colors = ['var(--accent)', 'var(--teal)', 'var(--purple)', 'var(--green)'];
        return (
          <div key={st.label} className="stack-sm" style={{ gap: 4 }}>
            <div className="row-between xs">
              <strong>{st.label}</strong>
              <span className="muted num">
                {st.count.toLocaleString('es-ES')} · {st.rateNote}
              </span>
            </div>
            <div
              style={{
                width: `${widthPct}%`,
                height: 28,
                borderRadius: 8,
                background: colors[idx % colors.length],
                opacity: 0.88,
                display: 'flex',
                alignItems: 'center',
                paddingLeft: 10,
                color: '#fff',
                fontSize: '0.78rem',
                fontWeight: 600,
                transition: 'width 280ms ease',
              }}
            >
              {st.count.toLocaleString('es-ES')}
            </div>
          </div>
        );
      })}
    </div>
  );
};
