import type { ModuleLevel } from '../types';

export interface DiagnosticQuestion {
  id: string;
  level: ModuleLevel;
  moduleId: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  // Principiante (5)
  {
    id: 'diag-01',
    level: 'Principiante',
    moduleId: 'mod-02',
    question: '¿Qué representa el "costo de oportunidad" al tomar una decisión económica?',
    options: [
      'El precio mínimo de un producto en oferta.',
      'El valor de la mejor alternativa a la que renuncias al elegir una opción.',
      'Los impuestos pagados en una compra.',
      'El costo fijo mensual de una empresa.',
    ],
    correctIndex: 1,
    explanation:
      'El costo de oportunidad mide el beneficio de la siguiente mejor alternativa sacrificada cuando eliges asignar dinero o tiempo a una opción.',
  },
  {
    id: 'diag-02',
    level: 'Principiante',
    moduleId: 'mod-05',
    question: 'Si la inflación anual es de 4% y tu dinero en efectivo no genera intereses, ¿qué sucede con tu poder adquisitivo en un año?',
    options: [
      'Aumenta un 4%.',
      'Permanece exactamente igual porque tienes los mismos billetes.',
      'Disminuye, porque los bienes y servicios cuestan más con el mismo saldo nominal.',
      'Se duplica en 10 años.',
    ],
    correctIndex: 2,
    explanation:
      'La inflación reduce la cantidad real de bienes y servicios que puede comprar cada unidad monetaria si el capital no rinde al menos al ritmo de los precios.',
  },
  {
    id: 'diag-03',
    level: 'Principiante',
    moduleId: 'mod-06',
    question: '¿Cuál es la diferencia fundamental entre interés simple e interés compuesto?',
    options: [
      'El interés simple solo se usa en préstamos bancarios.',
      'En el interés compuesto, los intereses generados se suman al capital y también producen intereses en periodos futuros.',
      'El interés simple siempre produce más dinero a largo plazo.',
      'No existe diferencia si la tasa es menor al 5%.',
    ],
    correctIndex: 1,
    explanation:
      'La capitalización de intereses en el interés compuesto genera crecimiento exponencial en horizontes largos.',
  },
  {
    id: 'diag-04',
    level: 'Principiante',
    moduleId: 'mod-07',
    question: '¿Cuál es la ecuación fundamental de la contabilidad en un Balance General?',
    options: [
      'Ingresos = Costos + Impuestos',
      'Activos = Pasivos + Patrimonio',
      'Efectivo = Ventas - Inventario',
      'Patrimonio = Activos + Pasivos',
    ],
    correctIndex: 1,
    explanation:
      'Todo activo que controla la empresa se financia mediante obligaciones con terceros (pasivos) o recursos de los propietarios (patrimonio).',
  },
  {
    id: 'diag-05',
    level: 'Principiante',
    moduleId: 'mod-35',
    question: 'Una plataforma en línea promete "25% de rentabilidad mensual fija y garantizada sin riesgo" y paga bonos por reclutar nuevos inversores. ¿Qué señal crítica muestra?',
    options: [
      'Una estrategia institucional conservadora de bonos.',
      'Un perfil clásico de posible esquema Ponzi o fraude piramidal.',
      'Una cuenta de ahorros asegurada estándar.',
      'Arbitraje bursátil libre de riesgo.',
    ],
    correctIndex: 1,
    explanation:
      'Rentabilidades extraordinarias "garantizadas" sin riesgo y pagos financiados por nuevos participantes son señales clásicas de fraude financiero.',
  },

  // Intermedio (5)
  {
    id: 'diag-06',
    level: 'Intermedio',
    moduleId: 'mod-14',
    question: 'Si las tasas de interés de mercado suben bruscamente, ¿qué ocurre normalmente con el precio de un bono a tasa fija ya emitido?',
    options: [
      'Sube automáticamente en la misma proporción.',
      'Baja, porque sus cupones fijos se vuelven menos atractivos frente a los nuevos bonos.',
      'Nunca cambia antes del vencimiento.',
      'Se convierte en una acción preferente.',
    ],
    correctIndex: 1,
    explanation:
      'Existe una relación inversa entre el precio de un bono de cupón fijo y las tasas de interés de mercado.',
  },
  {
    id: 'diag-07',
    level: 'Intermedio',
    moduleId: 'mod-13',
    question: '¿Por qué un ETF indexado de bajo costo suele ser una herramienta útil para diversificar?',
    options: [
      'Porque elimina el 100% del riesgo de mercado.',
      'Porque permite exponerse a decenas o cientos de activos en una sola operación con comisiones anuales reducidas.',
      'Porque garantiza retornos positivos cada mes.',
      'Porque nunca experimenta caídas (drawdowns).',
    ],
    correctIndex: 1,
    explanation:
      'Un ETF diversificado reduce el riesgo específico (idiosincrático) de una sola empresa, aunque mantiene el riesgo sistémico de mercado.',
  },
  {
    id: 'diag-08',
    level: 'Intermedio',
    moduleId: 'mod-21',
    question: 'Una campaña publicitaria logra un ROAS de 2.0x (gasta $1,000 e ingresa $2,000), pero el margen bruto del producto es del 40%. ¿La campaña generó ganancia o pérdida neta?',
    options: [
      'Ganancia neta de $1,000.',
      'Pérdida neta de $200, porque el margen bruto ($800) no cubre el gasto publicitario ($1,000).',
      'Punto de equilibrio exacto ($0).',
      'Ganancia neta de $800.',
    ],
    correctIndex: 1,
    explanation:
      'Con margen bruto de 40%, el ROAS mínimo de equilibrio es 1 / 0.40 = 2.5x. Ingresos brutos no son utilidad neta.',
  },
  {
    id: 'diag-09',
    level: 'Intermedio',
    moduleId: 'mod-32',
    question: 'En una economía plenamente dolarizada como Ecuador (desde el año 2000), ¿cuál es una limitación clave de la política monetaria local?',
    options: [
      'No es posible exportar materias primas.',
      'El Banco Central no puede emitir moneda propia para financiar déficits fiscales o devaluar el tipo de cambio.',
      'Las tasas de interés siempre son cero.',
      'La inflación es siempre idéntica al 0%.',
    ],
    correctIndex: 1,
    explanation:
      'La dolarización oficial ancla expectativas de inflación y elimina el riesgo cambiario frente al USD, pero suprime la emisión monetaria soberana y exige disciplina fiscal y competitividad externa.',
  },
  {
    id: 'diag-10',
    level: 'Intermedio',
    moduleId: 'mod-17',
    question: '¿Cuál es una afirmación académicamente rigurosa sobre el análisis técnico en mercados financieros?',
    options: [
      'Garantiza predecir el precio futuro con más de 90% de acierto.',
      'Ayuda a describir tendencias y gestionar puntos de entrada/riesgo, pero no es infalible y es vulnerable a falsas señales y sesgo de retrospectiva.',
      'Reemplaza completamente la lectura de estados financieros.',
      'Funciona mejor cuando se usa apalancamiento 50x.',
    ],
    correctIndex: 1,
    explanation:
      'El análisis técnico describe patrones de precio y volumen, pero la evidencia empírica muestra que no ofrece predicciones garantizadas.',
  },

  // Avanzado (5)
  {
    id: 'diag-11',
    level: 'Avanzado',
    moduleId: 'mod-19',
    question: 'En una valoración por Flujos de Caja Descontados (DCF), ¿qué sucede con el valor presente estimado si el WACC aumenta manteniendo constantes los flujos futuros?',
    options: [
      'El valor presente estimado aumenta.',
      'El valor presente estimado disminuye, porque los flujos futuros se descuentan a una tasa de exigencia mayor.',
      'No cambia el valor terminal.',
      'Se vuelve igual al valor en libros.',
    ],
    correctIndex: 1,
    explanation:
      'Un mayor costo promedio ponderado de capital (WACC) aumenta el denominador (1 + WACC)^t, reduciendo el valor presente de los flujos y del valor terminal.',
  },
  {
    id: 'diag-12',
    level: 'Avanzado',
    moduleId: 'mod-16',
    question: '¿Qué mide principalmente el ROIC (Retorno sobre el Capital Invertido) frente al ROE?',
    options: [
      'El retorno únicamente sobre el efectivo en caja.',
      'La eficiencia operativa con que la empresa remunera todo el capital invertido (deuda y patrimonio), reduciendo la distorsión del apalancamiento.',
      'El rendimiento por dividendos dividido por el precio.',
      'El crecimiento porcentual de las ventas.',
    ],
    correctIndex: 1,
    explanation:
      'El ROE puede inflarse artificialmente mediante endeudamiento elevado; el ROIC mide la rentabilidad operativa (NOPAT) sobre el capital operativo total.',
  },
  {
    id: 'diag-13',
    level: 'Avanzado',
    moduleId: 'mod-18',
    question: '¿Qué indica un "Max Drawdown" de -35% en un portafolio durante un periodo histórico o simulado?',
    options: [
      'Que el portafolio ganó 35% anualizado.',
      'La mayor caída porcentual acumulada desde un pico máximo hasta un mínimo posterior antes de recuperarse.',
      'La comisión promedio cobrada por el bróker.',
      'La correlación entre acciones y bonos.',
    ],
    correctIndex: 1,
    explanation:
      'El drawdown máximo mide la peor pérdida pico-a-valle y ayuda a evaluar si el inversor tolerará psicológica y financieramente la volatilidad.',
  },
  {
    id: 'diag-14',
    level: 'Avanzado',
    moduleId: 'mod-20',
    question: 'Al evaluar un proyecto de inversión con flujos convencionales, ¿cuándo crea valor económico según el criterio del VPN (Valor Presente Neto)?',
    options: [
      'Cuando el VPN es mayor que cero al descontar los flujos al costo de oportunidad del capital.',
      'Cuando los ingresos totales sin descontar superan el gasto inicial.',
      'Solo cuando la TIR es inferior al WACC.',
      'Cuando el proyecto se financia 100% con deuda de corto plazo.',
    ],
    correctIndex: 0,
    explanation:
      'Un VPN > 0 significa que el valor presente de los flujos de caja esperados excede la inversión inicial tras compensar el riesgo (tasa de descuento).',
  },
  {
    id: 'diag-15',
    level: 'Avanzado',
    moduleId: 'mod-33',
    question: 'Al combinar dos activos con correlación menor a +1 en un portafolio, ¿qué ocurre con el riesgo total (desviación estándar) respecto al promedio ponderado de sus volatilidades?',
    options: [
      'Siempre aumenta.',
      'Disminuye gracias al efecto diversificación, siempre que la correlación no sea perfectamente positiva (+1).',
      'Se reduce exactamente a cero en todos los casos.',
      'No depende de la covarianza entre activos.',
    ],
    correctIndex: 1,
    explanation:
      'En la teoría moderna de portafolios (Markowitz, 1952), correlaciones menores a +1 reducen la varianza del portafolio por debajo del promedio lineal de volatilidades individuales.',
  },
];

export function evaluateDiagnosticAnswers(answers: Record<string, number>): {
  scorePct: number;
  correctCount: number;
  total: number;
  breakdown: Record<ModuleLevel, number>;
  recommendedLevel: ModuleLevel;
} {
  const counts: Record<ModuleLevel, { correct: number; total: number }> = {
    Principiante: { correct: 0, total: 0 },
    Intermedio: { correct: 0, total: 0 },
    Avanzado: { correct: 0, total: 0 },
  };

  let correctCount = 0;
  for (const q of DIAGNOSTIC_QUESTIONS) {
    counts[q.level].total += 1;
    if (answers[q.id] === q.correctIndex) {
      correctCount += 1;
      counts[q.level].correct += 1;
    }
  }

  const breakdown: Record<ModuleLevel, number> = {
    Principiante: Math.round((counts.Principiante.correct / counts.Principiante.total) * 100),
    Intermedio: Math.round((counts.Intermedio.correct / counts.Intermedio.total) * 100),
    Avanzado: Math.round((counts.Avanzado.correct / counts.Avanzado.total) * 100),
  };

  const scorePct = Math.round((correctCount / DIAGNOSTIC_QUESTIONS.length) * 100);
  let recommendedLevel: ModuleLevel = 'Principiante';
  if (breakdown.Principiante >= 80 && breakdown.Intermedio >= 80 && breakdown.Avanzado >= 60) {
    recommendedLevel = 'Avanzado';
  } else if (breakdown.Principiante >= 80 && breakdown.Intermedio >= 60) {
    recommendedLevel = 'Intermedio';
  }

  return {
    scorePct,
    correctCount,
    total: DIAGNOSTIC_QUESTIONS.length,
    breakdown,
    recommendedLevel,
  };
}
