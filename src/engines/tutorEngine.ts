import type { CurriculumModule, ErrorRecord, ExamAttempt, ModuleLevel } from '../types';
import { SeededRNG } from './prng';

/**
 * Deterministic Offline Educational Tutor (Rule-Based + Local Full-Text Index).
 * Transparently NOT a generative AI / LLM: works 100% offline forever with zero API keys.
 */

export interface SearchHit {
  type: 'module' | 'glossary' | 'formula' | 'mistake';
  moduleId: string;
  moduleNumber: number;
  moduleTitle: string;
  title: string;
  snippet: string;
  score: number;
}

export interface WeakTopicDiagnosis {
  moduleId: string;
  moduleNumber: number;
  moduleTitle: string;
  reason: string;
  priority: 'Alta' | 'Media' | 'Baja';
  errorCount: number;
  bestScore: number | null;
  recommendedAction: string;
}

export interface GeneratedPracticeDrill {
  id: string;
  topic: string;
  moduleId: string;
  prompt: string;
  unit: string;
  expectedValue: number;
  tolerance: number;
  hint: string;
  explanation: string;
}

const STOPWORDS = new Set([
  'el', 'la', 'los', 'las', 'un', 'una', 'de', 'del', 'en', 'y', 'o', 'a', 'que',
  'es', 'se', 'por', 'para', 'con', 'su', 'sus', 'como', 'que', 'cual', 'sobre',
  'al', 'lo', 'mas', 'pero', 'son', 'fue', 'ser', 'tiene', 'entre',
]);

export function normalizeSpanish(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function tokenizeSpanish(text: string): string[] {
  return normalizeSpanish(text)
    .split(' ')
    .filter((w) => w.length >= 2 && !STOPWORDS.has(w));
}

export function searchOfflineKnowledgeBase(
  query: string,
  modules: CurriculumModule[],
  limit = 12
): SearchHit[] {
  const normQuery = normalizeSpanish(query);
  if (!normQuery) return [];
  const tokens = tokenizeSpanish(query);
  if (tokens.length === 0) return [];

  const hits: SearchHit[] = [];

  for (const mod of modules) {
    // 1. Module title + sections
    const titleNorm = normalizeSpanish(mod.title);
    const bodyText = mod.sections.map((s) => `${s.heading} ${s.keyTakeaway} ${s.paragraphs.join(' ')}`).join(' ');
    const bodyNorm = normalizeSpanish(bodyText);

    let modScore = 0;
    if (titleNorm.includes(normQuery)) modScore += 30;
    for (const tok of tokens) {
      if (titleNorm.includes(tok)) modScore += 12;
      if (bodyNorm.includes(tok)) modScore += 3;
    }
    if (modScore > 0) {
      hits.push({
        type: 'module',
        moduleId: mod.id,
        moduleNumber: mod.number,
        moduleTitle: mod.title,
        title: `Módulo ${mod.number}: ${mod.title}`,
        snippet: mod.summary[0] ?? mod.objectives[0] ?? '',
        score: modScore,
      });
    }

    // 2. Glossary definitions
    for (const def of mod.definitions) {
      const termNorm = normalizeSpanish(def.term);
      const defNorm = normalizeSpanish(def.definition);
      let s = 0;
      if (termNorm === normQuery) s += 50;
      else if (termNorm.includes(normQuery)) s += 32;
      for (const tok of tokens) {
        if (termNorm.includes(tok)) s += 14;
        if (defNorm.includes(tok)) s += 4;
      }
      if (s > 0) {
        hits.push({
          type: 'glossary',
          moduleId: mod.id,
          moduleNumber: mod.number,
          moduleTitle: mod.title,
          title: `Definición: ${def.term}`,
          snippet: def.definition,
          score: s,
        });
      }
    }

    // 3. Formulas
    for (const f of mod.formulas) {
      const fNorm = normalizeSpanish(`${f.name} ${f.expression} ${f.interpretation}`);
      let s = 0;
      if (fNorm.includes(normQuery)) s += 26;
      for (const tok of tokens) {
        if (fNorm.includes(tok)) s += 9;
      }
      if (s > 0) {
        hits.push({
          type: 'formula',
          moduleId: mod.id,
          moduleNumber: mod.number,
          moduleTitle: mod.title,
          title: `Fórmula: ${f.name} (${f.expression})`,
          snippet: f.interpretation,
          score: s,
        });
      }
    }
  }

  return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}

/** Rule-based adaptive weak-topic detector */
export function diagnoseWeakTopics(
  modules: CurriculumModule[],
  completedModules: string[],
  examAttempts: ExamAttempt[],
  errorLog: ErrorRecord[]
): WeakTopicDiagnosis[] {
  const results: WeakTopicDiagnosis[] = [];

  for (const mod of modules) {
    const modErrors = errorLog.filter((e) => e.moduleId === mod.id && !e.resolved);
    const modAttempts = examAttempts.filter((a) => a.moduleId === mod.id);
    const bestScore =
      modAttempts.length > 0 ? Math.max(...modAttempts.map((a) => a.score)) : null;

    if (modErrors.length >= 2 || (bestScore !== null && bestScore < 70)) {
      results.push({
        moduleId: mod.id,
        moduleNumber: mod.number,
        moduleTitle: mod.title,
        reason:
          bestScore !== null && bestScore < 70
            ? `Puntaje máximo de ${bestScore}% en evaluación (meta recomendada ≥ 80%) y ${modErrors.length} error(es) activos.`
            : `${modErrors.length} respuestas incorrectas registradas pendientes de repaso.`,
        priority: 'Alta',
        errorCount: modErrors.length,
        bestScore,
        recommendedAction: `Repasa el ejemplo numérico y las fórmulas de "${mod.shortTitle}" y practica ejercicios similares.`,
      });
    } else if (modErrors.length === 1 || (bestScore !== null && bestScore < 85)) {
      results.push({
        moduleId: mod.id,
        moduleNumber: mod.number,
        moduleTitle: mod.title,
        reason: `Dominio parcial (${bestScore ?? 0}%). Conviene consolidar conceptos clave.`,
        priority: 'Media',
        errorCount: modErrors.length,
        bestScore,
        recommendedAction: `Completa las tarjetas de repetición espaciada del Módulo ${mod.number}.`,
      });
    }
  }

  // If no errors yet, recommend next uncompleted modules along prerequisites
  if (results.length === 0) {
    const completedSet = new Set(completedModules);
    const nextReady = modules
      .filter(
        (m) =>
          !completedSet.has(m.id) &&
          m.prerequisites.every((pre) => completedSet.has(pre))
      )
      .slice(0, 3);

    for (const m of nextReady) {
      results.push({
        moduleId: m.id,
        moduleNumber: m.number,
        moduleTitle: m.title,
        reason: 'Siguiente módulo desbloqueado según tu ruta progresiva.',
        priority: 'Baja',
        errorCount: 0,
        bestScore: null,
        recommendedAction: `Comienza la lección "${m.title}" (${m.estimatedMinutes} min).`,
      });
    }
  }

  const order = { Alta: 0, Media: 1, Baja: 2 };
  return results.sort((a, b) => order[a.priority] - order[b.priority] || b.errorCount - a.errorCount);
}

/** Rule-based adaptive guided path recommender */
export function buildAdaptiveLearningPath(
  modules: CurriculumModule[],
  completedModules: string[],
  guidedLevel: ModuleLevel,
  weakTopics: WeakTopicDiagnosis[]
): CurriculumModule[] {
  const completedSet = new Set(completedModules);
  const weakIds = new Set(weakTopics.filter((w) => w.priority === 'Alta').map((w) => w.moduleId));

  // Priority 1: high-priority remediation modules
  const remediation = modules.filter((m) => weakIds.has(m.id));
  // Priority 2: uncompleted modules matching user's guided level first, then others in order
  const levelOrder: Record<ModuleLevel, number> =
    guidedLevel === 'Principiante'
      ? { Principiante: 0, Intermedio: 1, Avanzado: 2 }
      : guidedLevel === 'Intermedio'
        ? { Intermedio: 0, Principiante: 1, Avanzado: 2 }
        : { Avanzado: 0, Intermedio: 1, Principiante: 2 };

  const upcoming = modules
    .filter((m) => !completedSet.has(m.id) && !weakIds.has(m.id))
    .sort((a, b) => levelOrder[a.level] - levelOrder[b.level] || a.number - b.number);

  return [...remediation, ...upcoming].slice(0, 6);
}

/** Deterministic parameterized drill generator for reinforcing weak topics */
export function generateSimilarExercise(seedNum: number, topicIndex?: number): GeneratedPracticeDrill {
  const rng = new SeededRNG(seedNum + 101);
  const idx = topicIndex !== undefined ? topicIndex % 6 : Math.floor(rng.next() * 6);

  if (idx === 0) {
    // Compound Interest
    const principal = Math.round(rng.range(10, 50)) * 100;
    const rate = Math.round(rng.range(5, 11));
    const years = Math.round(rng.range(3, 8));
    const ans = Math.round(principal * Math.pow(1 + rate / 100, years) * 100) / 100;
    return {
      id: `drill-ci-${seedNum}`,
      topic: 'Interés Compuesto',
      moduleId: 'mod-06',
      prompt: `Si inviertes $${principal} a una tasa compuesta anual de ${rate}% durante ${years} años (sin aportes adicionales ni impuestos), ¿cuál será el monto final?`,
      unit: 'USD',
      expectedValue: ans,
      tolerance: Math.max(1, ans * 0.01),
      hint: 'Usa la fórmula VF = VP × (1 + r)^t.',
      explanation: `VF = ${principal} × (1 + ${(rate / 100).toFixed(2)})^${years} = $${ans.toFixed(2)}.`,
    };
  }

  if (idx === 1) {
    // Break-even Point
    const fixed = Math.round(rng.range(20, 60)) * 100;
    const price = Math.round(rng.range(20, 60));
    const varCost = Math.round(price * rng.range(0.35, 0.6));
    const cm = price - varCost;
    const ans = Math.ceil(fixed / cm);
    return {
      id: `drill-be-${seedNum}`,
      topic: 'Punto de Equilibrio',
      moduleId: 'mod-25',
      prompt: `Una empresa tiene costos fijos mensuales de $${fixed}, vende cada unidad a $${price} y su costo variable unitario es $${varCost}. ¿Cuántas unidades enteras necesita vender al mes para alcanzar el punto de equilibrio?`,
      unit: 'unidades',
      expectedValue: ans,
      tolerance: 1,
      hint: 'Punto de equilibrio = Costos Fijos / (Precio - Costo Variable Unitario). Redondea hacia arriba.',
      explanation: `Margen de contribución = $${price} - $${varCost} = $${cm}. Unidades = ⌈${fixed} / ${cm}⌉ = ${ans}.`,
    };
  }

  if (idx === 2) {
    // Real Return (Fisher)
    const nom = Math.round(rng.range(6, 13));
    const inf = Math.round(rng.range(2, 6));
    const ans = Math.round((((1 + nom / 100) / (1 + inf / 100) - 1) * 100) * 100) / 100;
    return {
      id: `drill-real-${seedNum}`,
      topic: 'Rentabilidad Real (Ecuación de Fisher)',
      moduleId: 'mod-05',
      prompt: `Un instrumento rinde ${nom}% nominal anual y la inflación anual es de ${inf}%. ¿Cuál es la rentabilidad real anual exacta en porcentaje (%)?`,
      unit: '%',
      expectedValue: ans,
      tolerance: 0.15,
      hint: 'r_real = [(1 + r_nominal) / (1 + inflación)] - 1.',
      explanation: `((1 + ${(nom / 100).toFixed(2)}) / (1 + ${(inf / 100).toFixed(2)}) - 1) × 100 = ${ans.toFixed(2)}%.`,
    };
  }

  if (idx === 3) {
    // ROAS vs Net Profit
    const adSpend = Math.round(rng.range(5, 20)) * 100;
    const roas = Math.round(rng.range(20, 45)) / 10;
    const marginPct = Math.round(rng.range(25, 55));
    const revenue = adSpend * roas;
    const netProfit = Math.round((revenue * (marginPct / 100) - adSpend) * 100) / 100;
    return {
      id: `drill-roas-${seedNum}`,
      topic: 'ROAS vs Beneficio Neto',
      moduleId: 'mod-21',
      prompt: `Inviertes $${adSpend} en anuncios y logras un ROAS de ${roas}x (ingresos = $${revenue.toFixed(0)}). Si el margen bruto de tu producto es ${marginPct}%, ¿cuál es el beneficio neto de la campaña (puede ser negativo)?`,
      unit: 'USD',
      expectedValue: netProfit,
      tolerance: 2,
      hint: 'Beneficio neto = (Ingresos × Margen bruto %) - Gasto publicitario.',
      explanation: `Ingresos = $${revenue.toFixed(2)}. Margen bruto = $${(revenue * marginPct / 100).toFixed(2)}. Menos gasto $${adSpend} = $${netProfit.toFixed(2)}.`,
    };
  }

  if (idx === 4) {
    // ROE calculation
    const equity = Math.round(rng.range(10, 40)) * 50;
    const netIncome = Math.round(equity * rng.range(0.08, 0.24));
    const roe = Math.round((netIncome / equity) * 10000) / 100;
    return {
      id: `drill-roe-${seedNum}`,
      topic: 'Rentabilidad sobre Patrimonio (ROE)',
      moduleId: 'mod-16',
      prompt: `Una compañía ficticia reporta una utilidad neta anual de $${netIncome} millones y un patrimonio neto de $${equity} millones. ¿Cuál es su ROE en porcentaje (%)?`,
      unit: '%',
      expectedValue: roe,
      tolerance: 0.2,
      hint: 'ROE = (Utilidad Neta / Patrimonio Neto) × 100.',
      explanation: `ROE = (${netIncome} / ${equity}) × 100 = ${roe.toFixed(2)}%.`,
    };
  }

  // Price Elasticity of Demand
  const q1 = 100;
  const pctPrice = Math.round(rng.range(10, 25));
  const pctQty = -Math.round(rng.range(15, 40));
  const ed = Math.round((Math.abs(pctQty) / pctPrice) * 100) / 100;
  return {
    id: `drill-elast-${seedNum}`,
    topic: 'Elasticidad Precio de la Demanda',
    moduleId: 'mod-03',
    prompt: `Al subir el precio de un bien en ${pctPrice}%, la cantidad demandada cae en ${Math.abs(pctQty)}% (desde ${q1} unidades). ¿Cuál es el valor absoluto de la elasticidad precio de la demanda?`,
    unit: 'coeficiente',
    expectedValue: ed,
    tolerance: 0.08,
    hint: '|Ed| = |%ΔQ / %ΔP|.',
    explanation: `|Ed| = ${Math.abs(pctQty)}% / ${pctPrice}% = ${ed.toFixed(2)} (${ed > 1 ? 'demanda elástica' : 'demanda inelástica'}).`,
  };
}
