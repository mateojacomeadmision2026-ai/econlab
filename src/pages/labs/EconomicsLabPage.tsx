import React, { useMemo, useState } from 'react';
import { Info } from 'lucide-react';
import {
  compareMarketStructures,
  simulateDollarization,
  simulateMacroPolicy,
  solveMarketEquilibrium,
} from '../../engines/economicsEngine';
import { BarChart, SupplyDemandSvgChart } from '../../components/charts/InteractiveCharts';

export const EconomicsLabPage: React.FC = () => {
  const [tab, setTab] = useState<'micro' | 'structures' | 'macro' | 'dollarization'>('micro');

  // Micro: Supply & Demand
  const [demandIntercept, setDemandIntercept] = useState(120);
  const [demandSlope, setDemandSlope] = useState(1.2);
  const [supplyIntercept, setSupplyIntercept] = useState(10);
  const [supplySlope, setSupplySlope] = useState(1.0);
  const [perUnitTax, setPerUnitTax] = useState(0);
  const [controlType, setControlType] = useState<'none' | 'ceiling' | 'floor'>('none');
  const [priceControl, setPriceControl] = useState(40);
  const [openTrade, setOpenTrade] = useState(false);
  const [worldPrice, setWorldPrice] = useState(30);
  const [tariffPerUnit, setTariffPerUnit] = useState(6);

  const microInput = useMemo(
    () => ({
      demandIntercept,
      demandSlope,
      supplyIntercept,
      supplySlope,
      perUnitTax: openTrade ? 0 : perUnitTax,
      controlType: openTrade ? ('none' as const) : controlType,
      priceControl: controlType === 'none' ? null : priceControl,
      worldPrice: openTrade ? worldPrice : null,
      tariffPerUnit: openTrade ? tariffPerUnit : 0,
    }),
    [
      demandIntercept,
      demandSlope,
      supplyIntercept,
      supplySlope,
      perUnitTax,
      controlType,
      priceControl,
      openTrade,
      worldPrice,
      tariffPerUnit,
    ]
  );

  const microRes = useMemo(() => solveMarketEquilibrium(microInput), [microInput]);

  // Structures: Perfect Competition vs Monopoly & Externalities
  const [maxWtp, setMaxWtp] = useState(120);
  const [invSlope, setInvSlope] = useState(1.0);
  const [mc, setMc] = useState(25);
  const [extCost, setExtCost] = useState(15);
  const structRes = useMemo(
    () =>
      compareMarketStructures({
        maxWillingnessToPay: maxWtp,
        demandSlopeInv: invSlope,
        marginalCost: mc,
        externalCostPerUnit: extCost,
      }),
    [maxWtp, invSlope, mc, extCost]
  );

  // Macro Policy
  const [policyRate, setPolicyRate] = useState(5.0);
  const [fiscalSpend, setFiscalSpend] = useState(0.5);
  const [taxChange, setTaxChange] = useState(0);
  const [mpc, setMpc] = useState(0.68);
  const [expInflation, setExpInflation] = useState(2.5);
  const [supplyShock, setSupplyShock] = useState(0);

  const macroRes = useMemo(
    () =>
      simulateMacroPolicy({
        baseGdpGrowthPct: 2.5,
        policyInterestRatePct: policyRate,
        neutralRatePct: 3.5,
        fiscalSpendingChangePctGdp: fiscalSpend,
        taxChangePctGdp: taxChange,
        marginalPropensityConsume: mpc,
        naturalUnemploymentPct: 4.5,
        expectedInflationPct: expInflation,
        supplyShockPct: supplyShock,
      }),
    [policyRate, fiscalSpend, taxChange, mpc, expInflation, supplyShock]
  );

  // Dollarization (Ecuador focus)
  const [fedRate, setFedRate] = useState(4.5);
  const [countryRisk, setCountryRisk] = useState(950);
  const [exportsIdx, setExportsIdx] = useState(105);
  const [remittances, setRemittances] = useState(4.5);
  const [fiscalDeficit, setFiscalDeficit] = useState(2.8);
  const [usInf, setUsInf] = useState(2.6);

  const dolRes = useMemo(
    () =>
      simulateDollarization({
        usFedRatePct: fedRate,
        countryRiskBps: countryRisk,
        oilAndExportsIndex: exportsIdx,
        remittancesGrowthPct: remittances,
        fiscalDeficitPctGdp: fiscalDeficit,
        usInflationPct: usInf,
      }),
    [fedRate, countryRisk, exportsIdx, remittances, fiscalDeficit, usInf]
  );

  return (
    <div className="stack-lg">
      <div className="notice notice-info">
        <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} />
        <span className="small">
          <strong>Modelos económicos didácticos simplificados:</strong> Las gráficas y ecuaciones ilustran mecanismos teóricos estándar (ceteris paribus) para comprender relaciones causa-efecto; no constituyen predicciones econométricas reales.
        </span>
      </div>

      <div className="card row-between">
        <div>
          <h2 className="h2" style={{ marginBottom: 2 }}>
            Economics Lab · Microeconomía, Macroeconomía y Dolarización
          </h2>
          <p className="xs muted" style={{ margin: 0 }}>
            Modifica controles en tiempo real y observa cómo cambian precios, excedentes, PIB, inflación y liquidez.
          </p>
        </div>
        <div className="segmented">
          <button className={`segmented-btn ${tab === 'micro' ? 'active' : ''}`} onClick={() => setTab('micro')}>
            Oferta y Demanda
          </button>
          <button className={`segmented-btn ${tab === 'structures' ? 'active' : ''}`} onClick={() => setTab('structures')}>
            Monopolio y Externalidades
          </button>
          <button className={`segmented-btn ${tab === 'macro' ? 'active' : ''}`} onClick={() => setTab('macro')}>
            Macro y Políticas
          </button>
          <button className={`segmented-btn ${tab === 'dollarization' ? 'active' : ''}`} onClick={() => setTab('dollarization')}>
            Dolarización
          </button>
        </div>
      </div>

      {/* TAB 1: MICRO */}
      {tab === 'micro' && (
        <div className="grid-sidebar">
          <div className="card stack-md">
            <SupplyDemandSvgChart input={microInput} result={microRes} />
            <div className="grid-4">
              <div className="card-subtle">
                <div className="xs muted">Precio Comprador / Vendedor</div>
                <div className="h3 num">
                  ${microRes.buyerPrice} / ${microRes.sellerPrice}
                </div>
              </div>
              <div className="card-subtle">
                <div className="xs muted">Cantidad Transada</div>
                <div className="h3 num">{microRes.tradedQuantity} u.</div>
              </div>
              <div className="card-subtle">
                <div className="xs muted">Elasticidad Demanda (Ed)</div>
                <div className="h3 num">{microRes.demandElasticityAtEq}</div>
              </div>
              <div className="card-subtle">
                <div className="xs muted">Pérdida Irrecuperable (DWL)</div>
                <div className={`h3 num ${microRes.deadweightLoss > 0 ? 'text-red' : 'text-green'}`}>
                  ${microRes.deadweightLoss}
                </div>
              </div>
            </div>

            <div className="grid-3 xs">
              <div className="card-subtle">
                Excedente Consumidor: <strong className="num">${microRes.consumerSurplus}</strong>
              </div>
              <div className="card-subtle">
                Excedente Productor: <strong className="num">${microRes.producerSurplus}</strong>
              </div>
              <div className="card-subtle">
                Recaudación Fiscal/Arancel: <strong className="num">${microRes.governmentRevenue}</strong>
              </div>
            </div>

            {microRes.shortageOrSurplus !== 0 && (
              <div className="notice notice-warn small">
                {microRes.shortageOrSurplus < 0
                  ? `El precio máximo genera una escasez de ${Math.abs(microRes.shortageOrSurplus)} unidades.`
                  : `El precio mínimo genera un excedente sin vender de ${microRes.shortageOrSurplus} unidades.`}
              </div>
            )}
            {openTrade && (
              <div className="notice notice-info small">
                Importaciones estimadas bajo precio mundial + arancel: <strong className="num">{microRes.importsQuantity} unidades</strong>.
              </div>
            )}
            {!openTrade && perUnitTax > 0 && (
              <div className="notice notice-info small">
                Incidencia fiscal según elasticidades: <strong>{microRes.buyerTaxBurdenPct}%</strong> recae en compradores y <strong>{microRes.sellerTaxBurdenPct}%</strong> en vendedores.
              </div>
            )}
          </div>

          <div className="card stack-md">
            <h3 className="h3">Controles de mercado</h3>
            <div className="field">
              <label>
                Desplazamiento Demanda (a) <strong className="num">{demandIntercept}</strong>
              </label>
              <input type="range" min={70} max={180} value={demandIntercept} onChange={(e) => setDemandIntercept(Number(e.target.value))} />
            </div>
            <div className="field">
              <label>
                Sensibilidad Demanda (pendiente b) <strong className="num">{demandSlope.toFixed(1)}</strong>
              </label>
              <input type="range" min={0.4} max={2.5} step={0.1} value={demandSlope} onChange={(e) => setDemandSlope(Number(e.target.value))} />
            </div>
            <div className="field">
              <label>
                Desplazamiento Oferta (c) <strong className="num">{supplyIntercept}</strong>
              </label>
              <input type="range" min={-20} max={50} value={supplyIntercept} onChange={(e) => setSupplyIntercept(Number(e.target.value))} />
            </div>
            <div className="field">
              <label>
                Sensibilidad Oferta (pendiente d) <strong className="num">{supplySlope.toFixed(1)}</strong>
              </label>
              <input type="range" min={0.4} max={2.5} step={0.1} value={supplySlope} onChange={(e) => setSupplySlope(Number(e.target.value))} />
            </div>

            <label className="row small" style={{ cursor: 'pointer' }}>
              <input type="checkbox" checked={openTrade} onChange={(e) => setOpenTrade(e.target.checked)} />
              Activar economía abierta y aranceles a importación
            </label>

            {openTrade ? (
              <>
                <div className="field">
                  <label>
                    Precio internacional ($) <strong className="num">${worldPrice}</strong>
                  </label>
                  <input type="range" min={10} max={60} value={worldPrice} onChange={(e) => setWorldPrice(Number(e.target.value))} />
                </div>
                <div className="field">
                  <label>
                    Arancel por unidad ($) <strong className="num">${tariffPerUnit}</strong>
                  </label>
                  <input type="range" min={0} max={30} value={tariffPerUnit} onChange={(e) => setTariffPerUnit(Number(e.target.value))} />
                </div>
              </>
            ) : (
              <>
                <div className="field">
                  <label>
                    Impuesto unitario ($) <strong className="num">${perUnitTax}</strong>
                  </label>
                  <input type="range" min={0} max={35} value={perUnitTax} onChange={(e) => setPerUnitTax(Number(e.target.value))} />
                </div>
                <div className="field">
                  <label>Control de precios</label>
                  <select
                    className="select"
                    value={controlType}
                    onChange={(e) => setControlType(e.target.value as 'none' | 'ceiling' | 'floor')}
                  >
                    <option value="none">Sin control estatal de precio</option>
                    <option value="ceiling">Precio máximo (techo)</option>
                    <option value="floor">Precio mínimo (piso)</option>
                  </select>
                </div>
                {controlType !== 'none' && (
                  <div className="field">
                    <label>
                      Nivel de precio fijado ($) <strong className="num">${priceControl}</strong>
                    </label>
                    <input type="range" min={10} max={90} value={priceControl} onChange={(e) => setPriceControl(Number(e.target.value))} />
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: STRUCTURES & EXTERNALITIES */}
      {tab === 'structures' && (
        <div className="grid-sidebar">
          <div className="card stack-md">
            <h3 className="h2">Competencia Perfecta vs Monopolio vs Óptimo Social</h3>
            <BarChart
              items={[
                { label: 'Q Comp. Perfecta', value: structRes.perfectCompQty, color: 'var(--green)' },
                { label: 'Q Monopolio', value: structRes.monopolyQty, color: 'var(--red)' },
                { label: 'Q Óptimo Social', value: structRes.socialOptimalQty, color: 'var(--accent)' },
                { label: 'P Comp. Perf ($)', value: structRes.perfectCompPrice, color: 'var(--teal)' },
                { label: 'P Monopolio ($)', value: structRes.monopolyPrice, color: 'var(--amber)' },
              ]}
              ariaLabel="Comparación de precios y cantidades entre competencia perfecta, monopolio y óptimo social"
            />
            <div className="grid-3">
              <div className="card-subtle">
                <div className="xs muted">Beneficio Monopólico</div>
                <div className="h3 num">${structRes.monopolyProfit}</div>
              </div>
              <div className="card-subtle">
                <div className="xs muted">Pérdida eficiencia monopolio</div>
                <div className="h3 num text-red">${structRes.monopolyDeadweightLoss}</div>
              </div>
              <div className="card-subtle">
                <div className="xs muted">Impuesto Pigouviano óptimo</div>
                <div className="h3 num text-accent">${structRes.pigouvianTaxRecommended}/u</div>
              </div>
            </div>
          </div>
          <div className="card stack-md">
            <h3 className="h3">Parámetros del mercado</h3>
            <div className="field">
              <label>Disposición máxima a pagar (A): ${maxWtp}</label>
              <input type="range" min={60} max={200} value={maxWtp} onChange={(e) => setMaxWtp(Number(e.target.value))} />
            </div>
            <div className="field">
              <label>Pendiente demanda inversa (B): {invSlope.toFixed(1)}</label>
              <input type="range" min={0.4} max={2.5} step={0.1} value={invSlope} onChange={(e) => setInvSlope(Number(e.target.value))} />
            </div>
            <div className="field">
              <label>Costo marginal privado (CMg): ${mc}</label>
              <input type="range" min={5} max={80} value={mc} onChange={(e) => setMc(Number(e.target.value))} />
            </div>
            <div className="field">
              <label>Externalidad negativa por unidad (ej. contaminación): ${extCost}</label>
              <input type="range" min={0} max={50} value={extCost} onChange={(e) => setExtCost(Number(e.target.value))} />
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: MACRO & POLICY */}
      {tab === 'macro' && (
        <div className="grid-sidebar">
          <div className="card stack-md">
            <div className="row-between">
              <h3 className="h2" style={{ margin: 0 }}>
                Simulador Macro (Política Monetaria, Fiscal y Ciclos)
              </h3>
              <span className="badge badge-blue">{macroRes.regime}</span>
            </div>

            <div className="grid-4">
              <div className="card-subtle">
                <div className="xs muted">Crecimiento PIB Est.</div>
                <div className={`kpi-value num ${macroRes.projectedGdpGrowthPct >= 0 ? 'text-green' : 'text-red'}`}>
                  {macroRes.projectedGdpGrowthPct}%
                </div>
              </div>
              <div className="card-subtle">
                <div className="xs muted">Inflación / Deflación</div>
                <div className={`kpi-value num ${macroRes.projectedInflationPct > 4.5 || macroRes.projectedInflationPct < 0 ? 'text-red' : ''}`}>
                  {macroRes.projectedInflationPct}%
                </div>
              </div>
              <div className="card-subtle">
                <div className="xs muted">Desempleo (Okun)</div>
                <div className="kpi-value num">{macroRes.projectedUnemploymentPct}%</div>
              </div>
              <div className="card-subtle">
                <div className="xs muted">Tasa Real Ex-post</div>
                <div className="kpi-value num">{macroRes.realInterestRatePct}%</div>
              </div>
            </div>

            <div className="card-subtle small">
              Multiplicador del gasto fiscal teórico: <strong className="num">{macroRes.fiscalMultiplier}x</strong> · Multiplicador impositivo: <strong className="num">{macroRes.taxMultiplier}x</strong> · Brecha de producto estimada: <strong className="num">{macroRes.outputGapPct}%</strong>.
            </div>
          </div>

          <div className="card stack-md">
            <h3 className="h3">Palancas de política económica</h3>
            <div className="field">
              <label>Tasa de interés banco central: {policyRate.toFixed(1)}%</label>
              <input type="range" min={0} max={14} step={0.25} value={policyRate} onChange={(e) => setPolicyRate(Number(e.target.value))} />
            </div>
            <div className="field">
              <label>Impulso gasto público (% PIB): {fiscalSpend >= 0 ? '+' : ''}{fiscalSpend}%</label>
              <input type="range" min={-3} max={4} step={0.25} value={fiscalSpend} onChange={(e) => setFiscalSpend(Number(e.target.value))} />
            </div>
            <div className="field">
              <label>Cambio en impuestos (% PIB): {taxChange >= 0 ? '+' : ''}{taxChange}%</label>
              <input type="range" min={-3} max={3} step={0.25} value={taxChange} onChange={(e) => setTaxChange(Number(e.target.value))} />
            </div>
            <div className="field">
              <label>Propensión marginal a consumir (PMC): {mpc.toFixed(2)}</label>
              <input type="range" min={0.4} max={0.85} step={0.02} value={mpc} onChange={(e) => setMpc(Number(e.target.value))} />
            </div>
            <div className="field">
              <label>Expectativas de inflación: {expInflation.toFixed(1)}%</label>
              <input type="range" min={-1} max={10} step={0.25} value={expInflation} onChange={(e) => setExpInflation(Number(e.target.value))} />
            </div>
            <div className="field">
              <label>Choque de oferta (energía/insumos): {supplyShock >= 0 ? '+' : ''}{supplyShock}%</label>
              <input type="range" min={-2} max={5} step={0.25} value={supplyShock} onChange={(e) => setSupplyShock(Number(e.target.value))} />
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: DOLLARIZATION */}
      {tab === 'dollarization' && (
        <div className="grid-sidebar">
          <div className="card stack-md">
            <div className="row-between">
              <h3 className="h2" style={{ margin: 0 }}>
                Transmisión Monetaria bajo Dolarización Plena (Caso Educativo Ecuador)
              </h3>
              <span
                className={`badge ${
                  dolRes.fiscalSustainabilityAlert === 'Estable'
                    ? 'badge-green'
                    : dolRes.fiscalSustainabilityAlert === 'Tensión moderada'
                      ? 'badge-amber'
                      : 'badge-red'
                }`}
              >
                {dolRes.fiscalSustainabilityAlert}
              </span>
            </div>

            <div className="grid-4">
              <div className="card-subtle">
                <div className="xs muted">Costo Deuda Externa Est.</div>
                <div className="kpi-value num">{dolRes.externalFinancingRatePct}%</div>
              </div>
              <div className="card-subtle">
                <div className="xs muted">Tasa Activa Local Est.</div>
                <div className="kpi-value num">{dolRes.localActiveRateApproxPct}%</div>
              </div>
              <div className="card-subtle">
                <div className="xs muted">Índice Liquidez Interna</div>
                <div className="kpi-value num">{dolRes.liquidityPressureIndex}/100</div>
              </div>
              <div className="card-subtle">
                <div className="xs muted">Inflación Local Anclada</div>
                <div className="kpi-value num">{dolRes.localInflationApproxPct}%</div>
              </div>
            </div>

            <div className="notice notice-info small">{dolRes.mechanismSummary}</div>
            <p className="xs muted" style={{ margin: 0 }}>
              Contexto histórico: Ecuador adoptó oficialmente el dólar estadounidense en enero del año 2000 tras la crisis bancaria e inflacionaria de 1999. Al no emitir moneda propia, la oferta monetaria depende de exportaciones, inversión extranjera, remesas y financiamiento externo.
            </p>
          </div>

          <div className="card stack-md">
            <h3 className="h3">Variables externas y fiscales</h3>
            <div className="field">
              <label>Tasa Reserva Federal EE. UU.: {fedRate.toFixed(2)}%</label>
              <input type="range" min={0.5} max={7.5} step={0.25} value={fedRate} onChange={(e) => setFedRate(Number(e.target.value))} />
            </div>
            <div className="field">
              <label>Riesgo País (EMBI puntos básicos): {countryRisk} bps</label>
              <input type="range" min={200} max={2200} step={50} value={countryRisk} onChange={(e) => setCountryRisk(Number(e.target.value))} />
            </div>
            <div className="field">
              <label>Índice Exportaciones y Petróleo (100=base): {exportsIdx}</label>
              <input type="range" min={55} max={150} value={exportsIdx} onChange={(e) => setExportsIdx(Number(e.target.value))} />
            </div>
            <div className="field">
              <label>Variación Remesas Familiares: {remittances >= 0 ? '+' : ''}{remittances}%</label>
              <input type="range" min={-10} max={15} step={0.5} value={remittances} onChange={(e) => setRemittances(Number(e.target.value))} />
            </div>
            <div className="field">
              <label>Déficit Fiscal (% PIB): {fiscalDeficit.toFixed(1)}%</label>
              <input type="range" min={-2} max={7.5} step={0.2} value={fiscalDeficit} onChange={(e) => setFiscalDeficit(Number(e.target.value))} />
            </div>
            <div className="field">
              <label>Inflación en EE. UU.: {usInf.toFixed(1)}%</label>
              <input type="range" min={0} max={8} step={0.2} value={usInf} onChange={(e) => setUsInf(Number(e.target.value))} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
