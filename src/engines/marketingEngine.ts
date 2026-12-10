/**
 * Marketing Lab Engine — Funnel economics, unit metrics (CTR, CPC, CPM, CPA, CAC, ROAS, ROI, LTV),
 * budget allocation with diminishing returns, and statistical A/B test Z-test evaluator.
 */

export type MarketingChannelId = 'sem' | 'social' | 'content' | 'affiliates' | 'branding';
export type AudienceSegmentId = 'mass' | 'high_intent' | 'retargeting' | 'b2b';

export interface CampaignInput {
  channel: MarketingChannelId;
  segment: AudienceSegmentId;
  budget: number;
  cpm: number; // cost per 1000 impressions
  ctrPct: number; // click-through rate %
  leadConversionPct: number; // clicks -> leads %
  salesConversionPct: number; // leads -> paying customers %
  averageOrderValue: number;
  grossMarginPct: number; // % after COGS & shipping
  affiliateCommissionPct: number; // extra commission if affiliate channel
  monthlyRetentionPct: number; // % of customers retained monthly (e.g. 75%)
  ordersPerActiveMonth: number; // e.g. 0.5
}

export interface CampaignResult {
  impressions: number;
  clicks: number;
  leads: number;
  customers: number;
  ctrPct: number;
  cpc: number;
  cpm: number;
  cpa: number;
  cac: number;
  grossRevenue: number;
  grossProfitBeforeAds: number;
  affiliatePayout: number;
  totalMarketingCost: number;
  netProfitFirstOrder: number;
  roas: number;
  breakEvenRoas: number;
  roiPct: number;
  estimatedLifespanMonths: number;
  ltv: number;
  ltvToCac: number;
  paybackMonths: number;
  profitableOnFirstOrder: boolean;
  diagnosticMessage: string;
}

export const CHANNEL_PRESETS: Record<
  MarketingChannelId,
  {
    name: string;
    cpm: number;
    ctrPct: number;
    leadConversionPct: number;
    salesConversionPct: number;
    affiliateCommissionPct: number;
    saturationPoint: number;
  }
> = {
  sem: {
    name: 'Búsqueda Pagada (SEM)',
    cpm: 18,
    ctrPct: 3.6,
    leadConversionPct: 11,
    salesConversionPct: 24,
    affiliateCommissionPct: 0,
    saturationPoint: 6500,
  },
  social: {
    name: 'Redes Sociales Pagadas',
    cpm: 9.5,
    ctrPct: 1.65,
    leadConversionPct: 8.5,
    salesConversionPct: 16,
    affiliateCommissionPct: 0,
    saturationPoint: 9000,
  },
  content: {
    name: 'Contenido y SEO Orgánico',
    cpm: 6.0,
    ctrPct: 2.4,
    leadConversionPct: 9.5,
    salesConversionPct: 18,
    affiliateCommissionPct: 0,
    saturationPoint: 5000,
  },
  affiliates: {
    name: 'Marketing de Afiliados',
    cpm: 7.5,
    ctrPct: 2.1,
    leadConversionPct: 10.5,
    salesConversionPct: 22,
    affiliateCommissionPct: 12,
    saturationPoint: 5500,
  },
  branding: {
    name: 'Branding y Display',
    cpm: 5.2,
    ctrPct: 0.65,
    leadConversionPct: 5.0,
    salesConversionPct: 12,
    affiliateCommissionPct: 0,
    saturationPoint: 14000,
  },
};

export const SEGMENT_MODIFIERS: Record<
  AudienceSegmentId,
  { name: string; cpmMult: number; ctrMult: number; convMult: number }
> = {
  mass: { name: 'Audiencia Amplia (Fría)', cpmMult: 0.85, ctrMult: 0.8, convMult: 0.72 },
  high_intent: { name: 'Nicho Alta Intención', cpmMult: 1.25, ctrMult: 1.28, convMult: 1.3 },
  retargeting: { name: 'Retargeting (Tibia)', cpmMult: 1.35, ctrMult: 1.55, convMult: 1.55 },
  b2b: { name: 'Decisores B2B', cpmMult: 1.75, ctrMult: 0.95, convMult: 1.2 },
};

export function simulateCampaign(inp: CampaignInput): CampaignResult {
  const budget = Math.max(0, inp.budget);
  const cpm = Math.max(0.5, inp.cpm);
  const ctr = Math.max(0, inp.ctrPct) / 100;
  const leadRate = Math.max(0, inp.leadConversionPct) / 100;
  const salesRate = Math.max(0, inp.salesConversionPct) / 100;
  const margin = Math.min(0.99, Math.max(0.01, inp.grossMarginPct / 100));

  const impressions = Math.round((budget / cpm) * 1000);
  const clicks = Math.round(impressions * ctr);
  const leads = Math.round(clicks * leadRate);
  const customers = Math.max(0, Math.round(leads * salesRate));

  const cpc = clicks > 0 ? budget / clicks : 0;
  const grossRevenue = customers * inp.averageOrderValue;
  const affiliatePayout = grossRevenue * (Math.max(0, inp.affiliateCommissionPct) / 100);
  const totalMarketingCost = budget + affiliatePayout;
  const cpa = customers > 0 ? totalMarketingCost / customers : 0;
  const cac = cpa;

  const grossProfitBeforeAds = grossRevenue * margin;
  const netProfitFirstOrder = grossProfitBeforeAds - totalMarketingCost;
  const roas = budget > 0 ? grossRevenue / budget : 0;
  const effectiveMarginAfterAffiliate = Math.max(0.01, margin - Math.max(0, inp.affiliateCommissionPct) / 100);
  const breakEvenRoas = 1 / effectiveMarginAfterAffiliate;
  const roiPct = totalMarketingCost > 0 ? (netProfitFirstOrder / totalMarketingCost) * 100 : 0;

  // LTV = Monthly Gross Margin per Customer * Expected Lifespan (1 / churn)
  const monthlyRetention = Math.min(0.98, Math.max(0.05, inp.monthlyRetentionPct / 100));
  const churn = Math.max(0.02, 1 - monthlyRetention);
  const estimatedLifespanMonths = 1 / churn;
  const monthlyGrossProfitPerCustomer = inp.averageOrderValue * inp.ordersPerActiveMonth * margin;
  const ltv = Math.max(inp.averageOrderValue * margin, monthlyGrossProfitPerCustomer * estimatedLifespanMonths);
  const ltvToCac = cac > 0 ? ltv / cac : 0;
  const paybackMonths = monthlyGrossProfitPerCustomer > 0 ? cac / monthlyGrossProfitPerCustomer : 99;

  const profitableOnFirstOrder = netProfitFirstOrder > 0;
  let diagnosticMessage = '';
  if (customers === 0) {
    diagnosticMessage =
      'Con este presupuesto y tasas de conversión no se generan clientes suficientes. Revisa el embudo o la segmentación.';
  } else if (roas >= 1 && !profitableOnFirstOrder) {
    diagnosticMessage = `Atención pedagógica: el ROAS (${r2(roas)}x) parece positivo, pero es inferior al ROAS de equilibrio (${r2(breakEvenRoas)}x) para un margen bruto de ${inp.grossMarginPct}%. Ingresos altos no equivalen a beneficio neto.`;
  } else if (profitableOnFirstOrder && ltvToCac >= 3) {
    diagnosticMessage =
      'Campaña rentable desde el primer pedido y relación LTV:CAC saludable (≥ 3x). Vigila la saturación al escalar el presupuesto.';
  } else if (profitableOnFirstOrder) {
    diagnosticMessage =
      'Rentable en la primera venta, aunque mejorar la retención aumentaría significativamente el valor de vida del cliente (LTV).';
  } else {
    diagnosticMessage =
      'La campaña genera pérdida neta en el primer pedido. Evalúa mejorar la tasa de conversión, el margen bruto o reducir el CPC.';
  }

  return {
    impressions,
    clicks,
    leads,
    customers,
    ctrPct: r2(inp.ctrPct),
    cpc: r2(cpc),
    cpm: r2(cpm),
    cpa: r2(cpa),
    cac: r2(cac),
    grossRevenue: r2(grossRevenue),
    grossProfitBeforeAds: r2(grossProfitBeforeAds),
    affiliatePayout: r2(affiliatePayout),
    totalMarketingCost: r2(totalMarketingCost),
    netProfitFirstOrder: r2(netProfitFirstOrder),
    roas: r2(roas),
    breakEvenRoas: r2(breakEvenRoas),
    roiPct: r2(roiPct),
    estimatedLifespanMonths: r2(estimatedLifespanMonths),
    ltv: r2(ltv),
    ltvToCac: r2(ltvToCac),
    paybackMonths: r2(paybackMonths),
    profitableOnFirstOrder,
    diagnosticMessage,
  };
}

export interface ABTestInput {
  visitorsA: number;
  conversionsA: number;
  visitorsB: number;
  conversionsB: number;
}

export interface ABTestResult {
  rateAPct: number;
  rateBPct: number;
  relativeLiftPct: number;
  zScore: number;
  pValue: number;
  confidencePct: number;
  statisticallySignificant: boolean;
  winner: 'Variante A' | 'Variante B' | 'Sin diferencia concluyente';
  interpretation: string;
}

/** Two-proportion two-tailed Z-test for A/B testing */
export function evaluateABTest(inp: ABTestInput): ABTestResult {
  const nA = Math.max(1, Math.round(inp.visitorsA));
  const nB = Math.max(1, Math.round(inp.visitorsB));
  const cA = Math.min(nA, Math.max(0, Math.round(inp.conversionsA)));
  const cB = Math.min(nB, Math.max(0, Math.round(inp.conversionsB)));

  const pA = cA / nA;
  const pB = cB / nB;
  const pPool = (cA + cB) / (nA + nB);
  const se = Math.sqrt(Math.max(1e-12, pPool * (1 - pPool) * (1 / nA + 1 / nB)));
  const zScore = (pB - pA) / se;
  const pValue = 2 * (1 - normalCdf(Math.abs(zScore)));
  const confidencePct = (1 - pValue) * 100;
  const statisticallySignificant = pValue < 0.05 && nA >= 30 && nB >= 30;
  const relativeLiftPct = pA > 0 ? ((pB - pA) / pA) * 100 : 0;

  let winner: ABTestResult['winner'] = 'Sin diferencia concluyente';
  if (statisticallySignificant) {
    winner = pB > pA ? 'Variante B' : 'Variante A';
  }

  const interpretation =
    nA < 30 || nB < 30
      ? 'Muestra demasiado pequeña (< 30 por variante). Recolecta más tráfico antes de decidir.'
      : statisticallySignificant
        ? `${winner} supera estadísticamente a la alternativa (p = ${pValue.toFixed(4)} < 0.05).`
        : `La diferencia observada podría deberse al azar (p = ${pValue.toFixed(4)} ≥ 0.05). Evita concluir prematuramente.`;

  return {
    rateAPct: r2(pA * 100),
    rateBPct: r2(pB * 100),
    relativeLiftPct: r2(relativeLiftPct),
    zScore: r2(zScore),
    pValue: Math.round(pValue * 10000) / 10000,
    confidencePct: r2(confidencePct),
    statisticallySignificant,
    winner,
    interpretation,
  };
}

/** Diminishing-returns budget optimizer across channels */
export function optimizeBudgetAllocation(
  totalBudget: number,
  grossMarginPct: number,
  aov: number
): Array<{
  channel: MarketingChannelId;
  name: string;
  recommendedBudget: number;
  expectedRevenue: number;
  expectedNetProfit: number;
  effectiveRoas: number;
}> {
  const channels: MarketingChannelId[] = ['sem', 'social', 'content', 'affiliates', 'branding'];
  const step = Math.max(50, Math.round(totalBudget / 40));
  const alloc: Record<MarketingChannelId, number> = {
    sem: 0,
    social: 0,
    content: 0,
    affiliates: 0,
    branding: 0,
  };
  const margin = Math.max(0.05, grossMarginPct / 100);

  const channelProfit = (ch: MarketingChannelId, spend: number): { rev: number; profit: number } => {
    if (spend <= 0) return { rev: 0, profit: 0 };
    const p = CHANNEL_PRESETS[ch];
    // Diminishing marginal efficiency as spend approaches saturationPoint
    const eff = 1 / (1 + spend / p.saturationPoint);
    const impressions = (spend / p.cpm) * 1000;
    const customers =
      impressions * (p.ctrPct / 100) * (p.leadConversionPct / 100) * (p.salesConversionPct / 100) * eff;
    const rev = customers * aov;
    const aff = rev * (p.affiliateCommissionPct / 100);
    const profit = rev * margin - spend - aff;
    return { rev, profit };
  };

  let remaining = Math.max(0, totalBudget);
  while (remaining >= step) {
    let bestCh: MarketingChannelId = 'sem';
    let bestMarginal = -Infinity;
    for (const ch of channels) {
      const curr = channelProfit(ch, alloc[ch]).profit;
      const next = channelProfit(ch, alloc[ch] + step).profit;
      const marginal = next - curr;
      if (marginal > bestMarginal) {
        bestMarginal = marginal;
        bestCh = ch;
      }
    }
    alloc[bestCh] += step;
    remaining -= step;
  }
  if (remaining > 0) alloc.sem += remaining;

  return channels.map((ch) => {
    const { rev, profit } = channelProfit(ch, alloc[ch]);
    return {
      channel: ch,
      name: CHANNEL_PRESETS[ch].name,
      recommendedBudget: r2(alloc[ch]),
      expectedRevenue: r2(rev),
      expectedNetProfit: r2(profit),
      effectiveRoas: alloc[ch] > 0 ? r2(rev / alloc[ch]) : 0,
    };
  });
}

/** Standard normal CDF approximation (Abramowitz & Stegun 7.1.26) */
function normalCdf(x: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(x));
  const d = 0.3989422804014327 * Math.exp((-x * x) / 2);
  const prob =
    d *
    t *
    (0.31938153 +
      t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return x >= 0 ? 1 - prob : prob;
}

function r2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}
