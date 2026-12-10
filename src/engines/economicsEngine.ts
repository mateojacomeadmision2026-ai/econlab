/**
 * Economics Lab Engine — Simplified analytical models for Microeconomics,
 * Macroeconomics, Policy Transmission, and Dollarization pedagogy.
 * Explicitly separates didactic equilibrium models from real-world forecasting.
 */

export interface MarketEquilibriumInput {
  demandIntercept: number; // a in Qd = a - b*P (e.g. 120)
  demandSlope: number; // b > 0 (e.g. 1.2)
  supplyIntercept: number; // c in Qs = c + d*P (e.g. 10)
  supplySlope: number; // d > 0 (e.g. 1.0)
  perUnitTax: number; // >= 0
  priceControl: number | null; // optional price ceiling or floor
  controlType: 'none' | 'ceiling' | 'floor';
  worldPrice: number | null; // for tariff analysis
  tariffPerUnit: number;
}

export interface MarketEquilibriumResult {
  freePrice: number;
  freeQuantity: number;
  buyerPrice: number;
  sellerPrice: number;
  tradedQuantity: number;
  consumerSurplus: number;
  producerSurplus: number;
  governmentRevenue: number;
  deadweightLoss: number;
  demandElasticityAtEq: number;
  supplyElasticityAtEq: number;
  buyerTaxBurdenPct: number;
  sellerTaxBurdenPct: number;
  shortageOrSurplus: number; // positive = excess supply, negative = shortage
  importsQuantity: number;
}

export function solveMarketEquilibrium(inp: MarketEquilibriumInput): MarketEquilibriumResult {
  const a = Math.max(20, inp.demandIntercept);
  const b = Math.max(0.15, inp.demandSlope);
  const c = inp.supplyIntercept;
  const d = Math.max(0.15, inp.supplySlope);
  const tax = Math.max(0, inp.perUnitTax);

  // Free-market equilibrium: a - b*P = c + d*P  => P* = (a - c)/(b + d)
  const freePrice = Math.max(0.5, (a - c) / (b + d));
  const freeQuantity = Math.max(0, a - b * freePrice);

  // Elasticity at free equilibrium: Ed = -b * (P/Q), Es = d * (P/Q)
  const demandElasticityAtEq = freeQuantity > 0 ? (-b * freePrice) / freeQuantity : 0;
  const supplyElasticityAtEq = freeQuantity > 0 ? (d * freePrice) / freeQuantity : 0;

  let buyerPrice = freePrice;
  let sellerPrice = freePrice;
  let tradedQuantity = freeQuantity;
  let govRevenue = 0;
  let shortageOrSurplus = 0;
  let importsQuantity = 0;

  if (inp.worldPrice !== null && inp.worldPrice > 0 && inp.worldPrice + inp.tariffPerUnit < freePrice) {
    // Open economy with import tariff
    const effectivePrice = inp.worldPrice + Math.max(0, inp.tariffPerUnit);
    buyerPrice = effectivePrice;
    sellerPrice = effectivePrice;
    const qDemand = Math.max(0, a - b * effectivePrice);
    const qDomesticSupply = Math.max(0, c + d * effectivePrice);
    tradedQuantity = qDemand;
    importsQuantity = Math.max(0, qDemand - qDomesticSupply);
    govRevenue = importsQuantity * Math.max(0, inp.tariffPerUnit);

    const chokeDemand = a / b;
    const cs = 0.5 * Math.max(0, chokeDemand - buyerPrice) * qDemand;
    const minSupplyPrice = Math.max(0, -c / d);
    const ps = 0.5 * Math.max(0, sellerPrice - minSupplyPrice) * qDomesticSupply;

    // DWL vs free trade at worldPrice
    const qDemandFreeTrade = Math.max(0, a - b * inp.worldPrice);
    const qSupplyFreeTrade = Math.max(0, c + d * inp.worldPrice);
    const dwlConsumption = 0.5 * Math.max(0, inp.tariffPerUnit) * Math.max(0, qDemandFreeTrade - qDemand);
    const dwlProduction = 0.5 * Math.max(0, inp.tariffPerUnit) * Math.max(0, qDomesticSupply - qSupplyFreeTrade);

    return {
      freePrice: r2(freePrice),
      freeQuantity: r2(freeQuantity),
      buyerPrice: r2(buyerPrice),
      sellerPrice: r2(sellerPrice),
      tradedQuantity: r2(tradedQuantity),
      consumerSurplus: r2(cs),
      producerSurplus: r2(ps),
      governmentRevenue: r2(govRevenue),
      deadweightLoss: r2(dwlConsumption + dwlProduction),
      demandElasticityAtEq: r2(demandElasticityAtEq),
      supplyElasticityAtEq: r2(supplyElasticityAtEq),
      buyerTaxBurdenPct: 100,
      sellerTaxBurdenPct: 0,
      shortageOrSurplus: 0,
      importsQuantity: r2(importsQuantity),
    };
  }

  // Per-unit tax: Pb - Ps = tax => a - b*Pb = c + d*(Pb - tax)
  if (tax > 0) {
    buyerPrice = (a - c + d * tax) / (b + d);
    sellerPrice = buyerPrice - tax;
    tradedQuantity = Math.max(0, a - b * buyerPrice);
    govRevenue = tax * tradedQuantity;
  }

  // Binding price control
  if (inp.controlType === 'ceiling' && inp.priceControl !== null && inp.priceControl < buyerPrice) {
    buyerPrice = inp.priceControl;
    sellerPrice = inp.priceControl;
    const qd = Math.max(0, a - b * buyerPrice);
    const qs = Math.max(0, c + d * sellerPrice);
    tradedQuantity = Math.min(qd, qs);
    shortageOrSurplus = qs - qd; // negative = shortage
    govRevenue = 0;
  } else if (inp.controlType === 'floor' && inp.priceControl !== null && inp.priceControl > sellerPrice) {
    buyerPrice = inp.priceControl;
    sellerPrice = inp.priceControl;
    const qd = Math.max(0, a - b * buyerPrice);
    const qs = Math.max(0, c + d * sellerPrice);
    tradedQuantity = Math.min(qd, qs);
    shortageOrSurplus = qs - qd; // positive = surplus
    govRevenue = 0;
  }

  const chokeDemand = a / b;
  const pDemandAtTraded = (a - tradedQuantity) / b;
  const pSupplyAtTraded = Math.max(0, (tradedQuantity - c) / d);
  const minSupplyPrice = Math.max(0, -c / d);

  const consumerSurplus =
    0.5 * Math.max(0, chokeDemand - pDemandAtTraded) * tradedQuantity +
    Math.max(0, pDemandAtTraded - buyerPrice) * tradedQuantity;
  const producerSurplus =
    0.5 * Math.max(0, pSupplyAtTraded - minSupplyPrice) * tradedQuantity +
    Math.max(0, sellerPrice - pSupplyAtTraded) * tradedQuantity;

  const deadweightLoss =
    0.5 * Math.max(0, freeQuantity - tradedQuantity) * Math.max(0, pDemandAtTraded - pSupplyAtTraded);

  const buyerTaxBurdenPct =
    tax > 0 ? Math.min(100, Math.max(0, ((buyerPrice - freePrice) / tax) * 100)) : 0;
  const sellerTaxBurdenPct = tax > 0 ? 100 - buyerTaxBurdenPct : 0;

  return {
    freePrice: r2(freePrice),
    freeQuantity: r2(freeQuantity),
    buyerPrice: r2(buyerPrice),
    sellerPrice: r2(sellerPrice),
    tradedQuantity: r2(tradedQuantity),
    consumerSurplus: r2(consumerSurplus),
    producerSurplus: r2(producerSurplus),
    governmentRevenue: r2(govRevenue),
    deadweightLoss: r2(deadweightLoss),
    demandElasticityAtEq: r2(demandElasticityAtEq),
    supplyElasticityAtEq: r2(supplyElasticityAtEq),
    buyerTaxBurdenPct: r2(buyerTaxBurdenPct),
    sellerTaxBurdenPct: r2(sellerTaxBurdenPct),
    shortageOrSurplus: r2(shortageOrSurplus),
    importsQuantity: 0,
  };
}

export interface MarketStructureComparison {
  perfectCompPrice: number;
  perfectCompQty: number;
  monopolyPrice: number;
  monopolyQty: number;
  monopolyProfit: number;
  monopolyDeadweightLoss: number;
  socialOptimalQty: number;
  pigouvianTaxRecommended: number;
}

/** Linear inverse demand P = A - B*Q, constant marginal cost MC, optional external cost per unit E */
export function compareMarketStructures(params: {
  maxWillingnessToPay: number; // A
  demandSlopeInv: number; // B
  marginalCost: number; // MC
  externalCostPerUnit: number; // E >= 0 (negative externality)
}): MarketStructureComparison {
  const A = Math.max(20, params.maxWillingnessToPay);
  const B = Math.max(0.2, params.demandSlopeInv);
  const MC = Math.max(1, params.marginalCost);
  const E = Math.max(0, params.externalCostPerUnit);

  // Perfect competition: P = MC => Qpc = (A - MC)/B
  const perfectCompQty = Math.max(0, (A - MC) / B);
  const perfectCompPrice = MC;

  // Monopoly: MR = A - 2*B*Q = MC => Qm = (A - MC)/(2*B)
  const monopolyQty = Math.max(0, (A - MC) / (2 * B));
  const monopolyPrice = A - B * monopolyQty;
  const monopolyProfit = (monopolyPrice - MC) * monopolyQty;
  const monopolyDeadweightLoss = 0.5 * (monopolyPrice - MC) * (perfectCompQty - monopolyQty);

  // Social optimum with negative externality: P = MC + E
  const socialOptimalQty = Math.max(0, (A - (MC + E)) / B);

  return {
    perfectCompPrice: r2(perfectCompPrice),
    perfectCompQty: r2(perfectCompQty),
    monopolyPrice: r2(monopolyPrice),
    monopolyQty: r2(monopolyQty),
    monopolyProfit: r2(monopolyProfit),
    monopolyDeadweightLoss: r2(monopolyDeadweightLoss),
    socialOptimalQty: r2(socialOptimalQty),
    pigouvianTaxRecommended: r2(E),
  };
}

export interface MacroPolicyInput {
  baseGdpGrowthPct: number; // potential growth e.g. 2.5%
  policyInterestRatePct: number; // central bank rate e.g. 5%
  neutralRatePct: number; // e.g. 3.5%
  fiscalSpendingChangePctGdp: number; // -3 to +4
  taxChangePctGdp: number; // -3 to +3
  marginalPropensityConsume: number; // 0.5 to 0.85
  naturalUnemploymentPct: number; // e.g. 4.5%
  expectedInflationPct: number; // e.g. 2.5%
  supplyShockPct: number; // -2 to +4 (oil/commodity shock)
}

export interface MacroPolicyResult {
  fiscalMultiplier: number;
  taxMultiplier: number;
  outputGapPct: number;
  projectedGdpGrowthPct: number;
  projectedInflationPct: number;
  projectedUnemploymentPct: number;
  realInterestRatePct: number;
  regime: 'Expansión equilibrada' | 'Recalentamiento inflacionario' | 'Estanflación' | 'Desaceleración / Riesgo deflacionario';
}

/** Simplified textbook IS-MP + Phillips + Okun didactic macro simulator */
export function simulateMacroPolicy(inp: MacroPolicyInput): MacroPolicyResult {
  const mpc = Math.min(0.88, Math.max(0.3, inp.marginalPropensityConsume));
  const fiscalMultiplier = 1 / (1 - mpc);
  const taxMultiplier = -mpc / (1 - mpc);

  // Fiscal impulse tempered by crowding-out factor (0.55)
  const fiscalImpulse =
    (inp.fiscalSpendingChangePctGdp * fiscalMultiplier + inp.taxChangePctGdp * taxMultiplier) * 0.45;
  // Monetary gap effect: tighter policy rate reduces aggregate demand
  const realRateApprox = inp.policyInterestRatePct - inp.expectedInflationPct;
  const neutralReal = inp.neutralRatePct - 2.0;
  const monetaryEffect = -0.65 * (realRateApprox - neutralReal);

  const outputGapPct = fiscalImpulse + monetaryEffect - 0.35 * inp.supplyShockPct;
  const projectedGdpGrowthPct = inp.baseGdpGrowthPct + outputGapPct * 0.85;
  // Expectations-augmented Phillips curve
  const projectedInflationPct =
    inp.expectedInflationPct + 0.55 * outputGapPct + 0.85 * inp.supplyShockPct;
  // Okun's Law approximation (Δu ≈ -0.45 * outputGap)
  const projectedUnemploymentPct = Math.max(
    1.8,
    inp.naturalUnemploymentPct - 0.45 * outputGapPct
  );
  const realInterestRatePct = inp.policyInterestRatePct - projectedInflationPct;

  let regime: MacroPolicyResult['regime'] = 'Expansión equilibrada';
  if (projectedInflationPct < 0.5 || projectedGdpGrowthPct < 0) {
    regime =
      projectedInflationPct >= 4.0
        ? 'Estanflación'
        : 'Desaceleración / Riesgo deflacionario';
  } else if (projectedInflationPct >= 5.0 && projectedGdpGrowthPct < 1.5) {
    regime = 'Estanflación';
  } else if (projectedInflationPct >= 4.5) {
    regime = 'Recalentamiento inflacionario';
  }

  return {
    fiscalMultiplier: r2(fiscalMultiplier),
    taxMultiplier: r2(taxMultiplier),
    outputGapPct: r2(outputGapPct),
    projectedGdpGrowthPct: r2(projectedGdpGrowthPct),
    projectedInflationPct: r2(projectedInflationPct),
    projectedUnemploymentPct: r2(projectedUnemploymentPct),
    realInterestRatePct: r2(realInterestRatePct),
    regime,
  };
}

export interface DollarizationInput {
  usFedRatePct: number;
  countryRiskBps: number; // EMBI spread in basis points e.g. 900 bps = 9%
  oilAndExportsIndex: number; // 50 to 150 (100 = neutral)
  remittancesGrowthPct: number; // -10 to +15
  fiscalDeficitPctGdp: number; // -2 (surplus) to +8 (deficit)
  usInflationPct: number;
}

export interface DollarizationResult {
  externalFinancingRatePct: number;
  localActiveRateApproxPct: number;
  liquidityPressureIndex: number; // 0-100
  localInflationApproxPct: number;
  fiscalSustainabilityAlert: 'Estable' | 'Tensión moderada' | 'Presión crítica';
  mechanismSummary: string;
}

/**
 * Educational model of monetary transmission under full dollarization (e.g., Ecuador since 2000).
 * No sovereign currency issuance: domestic liquidity depends on external balance & credit flows.
 */
export function simulateDollarization(inp: DollarizationInput): DollarizationResult {
  const spreadPct = inp.countryRiskBps / 100;
  const externalFinancingRatePct = inp.usFedRatePct + spreadPct;
  const localActiveRateApproxPct = Math.min(24, Math.max(5.5, inp.usFedRatePct + 3.2 + spreadPct * 0.35));

  const externalInflowScore =
    50 +
    (inp.oilAndExportsIndex - 100) * 0.55 +
    inp.remittancesGrowthPct * 1.4 -
    inp.fiscalDeficitPctGdp * 4.5 -
    Math.max(0, inp.countryRiskBps - 600) * 0.015;
  const liquidityPressureIndex = Math.max(5, Math.min(98, externalInflowScore));

  // Inflation converges broadly near US inflation +/- domestic demand & fiscal/tariff frictions
  const localInflationApproxPct = Math.max(
    -1.5,
    inp.usInflationPct + (liquidityPressureIndex - 50) * 0.03 + inp.fiscalDeficitPctGdp * 0.12
  );

  let fiscalSustainabilityAlert: DollarizationResult['fiscalSustainabilityAlert'] = 'Estable';
  if (inp.fiscalDeficitPctGdp >= 4.5 || inp.countryRiskBps >= 1200) {
    fiscalSustainabilityAlert = 'Presión crítica';
  } else if (inp.fiscalDeficitPctGdp >= 2.5 || inp.countryRiskBps >= 750) {
    fiscalSustainabilityAlert = 'Tensión moderada';
  }

  const mechanismSummary =
    fiscalSustainabilityAlert === 'Presión crítica'
      ? 'Sin emisión monetaria propia, déficits elevados con riesgo país alto encarecen la deuda externa y contraen la liquidez interna.'
      : liquidityPressureIndex >= 60
        ? 'El ingreso de divisas (exportaciones/remesas) fortalece los depósitos bancarios y sostiene el crédito productivo con inflación anclada al USD.'
        : 'La disciplina fiscal y la productividad exportadora son esenciales para sostener la liquidez en una economía totalmente dolarizada.';

  return {
    externalFinancingRatePct: r2(externalFinancingRatePct),
    localActiveRateApproxPct: r2(localActiveRateApproxPct),
    liquidityPressureIndex: r2(liquidityPressureIndex),
    localInflationApproxPct: r2(localInflationApproxPct),
    fiscalSustainabilityAlert,
    mechanismSummary,
  };
}

function r2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}
