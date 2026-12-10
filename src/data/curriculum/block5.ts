import type { CurriculumModule } from '../../types';

export const block5Modules: CurriculumModule[] = [
  // ============================================================================
  // MÓDULO 27: ECONOMÍA INTERNACIONAL
  // ============================================================================
  {
    id: 'mod-27',
    number: 27,
    title: 'Economía internacional',
    shortTitle: 'Economía internacional',
    level: 'Intermedio',
    track: 'Economía Global, Riesgos y Ética',
    estimatedMinutes: 35,
    prerequisites: ['mod-03', 'mod-05'],
    relatedLab: 'economics',
    objectives: [
      'Distinguir con rigor entre ventaja absoluta y ventaja comparativa para explicar por qué el comercio internacional genera ganancias agregadas y, al mismo tiempo, efectos distributivos internos.',
      'Interpretar la estructura contable de la balanza de pagos (cuenta corriente, cuenta de capital y cuenta financiera) y su vínculo macroeconómico con el ahorro y la inversión.',
      'Calcular y analizar el tipo de cambio real (TCR) para evaluar la competitividad relativa de precios frente a socios comerciales.',
      'Comprender las restricciones del trilema de la economía abierta (Mundell-Fleming) y el funcionamiento de los principales instrumentos de política comercial.',
    ],
    sections: [
      {
        heading: 'Comercio internacional: de la ventaja absoluta a la ventaja comparativa',
        paragraphs: [
          'Cuando comenzamos a estudiar economía desde cero, suele surgir una duda intuitiva: si un país grande y tecnológicamente avanzado puede producir casi todo con menos horas de trabajo que un país más pequeño, ¿por qué querría comerciar con él? Adam Smith (1776) explicó inicialmente el comercio mediante la ventaja absoluta: cada país exporta aquello que produce con menos recursos. Sin embargo, David Ricardo (1817) demostró un principio mucho más profundo conocido como ventaja comparativa: incluso si un país es más eficiente en todos los bienes, ambas economías pueden ampliar su consumo total si cada una se especializa en los bienes cuyo costo de oportunidad interno es relativamente menor.',
          'El costo de oportunidad mide cuánto de un bien debe sacrificarse para producir una unidad adicional de otro. Si una economía renuncia a menos unidades de textiles para producir software que su socio comercial, tiene ventaja comparativa en software, mientras el socio la tiene en textiles. Al intercambiar a un precio relativo situado entre los costos de oportunidad de ambos países, las dos naciones acceden a combinaciones de consumo que estarían fuera de su frontera de posibilidades de producción en autarquía.',
          'No obstante, los modelos contemporáneos de comercio (como Heckscher-Ohlin y las nuevas teorías con economías de escala desarrolladas por Paul Krugman) muestran que, aunque el comercio tiende a aumentar el ingreso agregado, no beneficia automáticamente a todos los grupos por igual. Los sectores expuestos a competencia importada pueden sufrir caídas salariales o desplazamientos laborales en el corto y mediano plazo. Por ello, la teoría moderna subraya la importancia de políticas internas de reconversión laboral, educación y redes de protección social junto con la apertura comercial.',
        ],
        keyTakeaway:
          'La ventaja comparativa se basa en menores costos de oportunidad relativos, no en ser el más eficiente en términos absolutos; el comercio eleva el bienestar agregado, pero genera ganadores y perdedores internos que requieren políticas de transición.',
      },
      {
        heading: 'Balanza de pagos y tipos de cambio nominal y real',
        paragraphs: [
          'La balanza de pagos es el registro contable sistemático de todas las transacciones económicas entre los residentes de un país y el resto del mundo durante un periodo determinado (generalmente un trimestre o un año), estandarizado por el Manual de Balanza de Pagos (MBP6) del Fondo Monetario Internacional. Se organiza en dos grandes bloques principales: la cuenta corriente —que agrupa exportaciones e importaciones de bienes y servicios, renta primaria (intereses, dividendos y salarios transfronterizos) y transferencias corrientes como las remesas— y la cuenta financiera y de capital, que registra inversión extranjera directa, inversión de cartera, préstamos y variaciones de reservas internacionales.',
          'Desde el punto de vista macroeconómico, el saldo de la cuenta corriente equivale exactamente a la diferencia entre el ahorro nacional y la inversión interna (CC = S − I). Un déficit en cuenta corriente no es automáticamente "bueno" ni "malo": significa que el país invierte más de lo que ahorra y financia la diferencia recibiendo ahorro externo. Si ese financiamiento se destina a proyectos productivos capaces de generar divisas futuras, puede ser sostenible; si financia consumo improductivo con deuda de corto plazo, aumenta la vulnerabilidad ante frenazos súbitos de capital.',
          'Para analizar la competitividad de precios en el comercio exterior no basta observar el tipo de cambio nominal (E), que es simplemente el precio de una moneda en términos de otra. Lo determinante es el tipo de cambio real (TCR), que ajusta el tipo de cambio nominal por la relación entre los niveles de precios externos e internos. Si una moneda se deprecia nominalmente 5%, pero la inflación local supera a la extranjera en 8 puntos porcentuales, el tipo de cambio real se aprecia: los productos nacionales se vuelven relativamente más caros frente a los importados.',
        ],
        keyTakeaway:
          'La balanza de pagos refleja la brecha entre ahorro e inversión nacional, y es el tipo de cambio real —no solo el nominal— el que mide la competitividad relativa de precios entre países.',
      },
      {
        heading: 'Política comercial y el trilema de la economía abierta',
        paragraphs: [
          'Los gobiernos intervienen en el comercio exterior mediante aranceles (impuestos a las importaciones), cuotas (límites cuantitativos), subsidios a la exportación y barreras no arancelarias (normas técnicas, fitosanitarias o licencias). En un mercado competitivo de un país pequeño, un arancel eleva el precio interno, aumenta la producción local y genera recaudación fiscal, pero reduce el excedente del consumidor en una magnitud mayor que la suma de esos beneficios, produciendo una pérdida irrecuperable de eficiencia. Aun así, los aranceles persisten por razones fiscales, estratégicas, de seguridad nacional o por presión de grupos sectoriales concentrados.',
          'En el plano monetario internacional, toda economía abierta enfrenta el denominado trilema macroeconómico (derivado del marco Mundell-Fleming): ningún país puede mantener simultáneamente y de forma estable las tres siguientes condiciones: (1) tipo de cambio fijo, (2) libre movilidad internacional de capitales y (3) política monetaria autónoma para fijar sus propias tasas de interés. Siempre debe elegirse como máximo dos vértices del triángulo.',
          'Así, países con tipo de cambio flotante y movilidad de capitales (como Estados Unidos, la zona euro en conjunto o Chile) conservan autonomía monetaria para controlar su inflación, aceptando fluctuaciones cambiarias. En cambio, economías con paridades fijas estrictas o dolarización oficial y apertura financiera renuncian a la política monetaria independiente para anclar la estabilidad de precios. Otras economías optan por controles parciales de capital para ganar margen monetario, aunque con costos en profundidad financiera.',
        ],
        keyTakeaway:
          'En una economía abierta el trilema de Mundell-Fleming impone una restricción estructural: no se pueden sostener al mismo tiempo tipo de cambio fijo, libre flujo de capitales y tasas de interés autónomas.',
      },
    ],
    definitions: [
      {
        term: 'Ventaja comparativa',
        definition:
          'Capacidad de un país o productor para fabricar un bien o servicio a un costo de oportunidad menor que otro socio comercial, incluso si posee mayor o menor productividad absoluta.',
        category: 'Comercio Internacional',
      },
      {
        term: 'Balanza de pagos',
        definition:
          'Estado contable que registra todas las transacciones económicas (comerciales, de rentas, transferencias y financieras) entre residentes de un país y el resto del mundo en un periodo.',
        category: 'Macroeconomía Abierta',
      },
      {
        term: 'Tipo de cambio real (TCR)',
        definition:
          'Precio relativo de los bienes extranjeros expresados en términos de bienes nacionales, calculado al ajustar el tipo de cambio nominal por la razón entre los índices de precios externo e interno.',
        category: 'Finanzas Internacionales',
      },
      {
        term: 'Trilema macroeconómico',
        definition:
          'Imposibilidad teórica y práctica de sostener de forma simultánea un tipo de cambio fijo, libre movilidad de capitales y una política monetaria doméstica independiente.',
        category: 'Política Monetaria',
      },
    ],
    formulas: [
      {
        name: 'Tipo de cambio real bilateral (TCR)',
        expression: 'TCR = (E × P*) / P',
        variables: [
          'E = tipo de cambio nominal (unidades de moneda local por 1 unidad de moneda extranjera)',
          'P* = índice de precios del país extranjero',
          'P = índice de precios del país local',
        ],
        interpretation:
          'Un aumento del TCR indica depreciación real (bienes locales relativamente más baratos y mayor competitividad-precio para exportar); una caída indica apreciación real.',
        limitations:
          'Depende de la canasta elegida para los índices de precios (IPC vs. costos laborales unitarios) y no captura calidad, marca, productividad ni aranceles en los bienes transables.',
      },
      {
        name: 'Identidad de la Cuenta Corriente (CC)',
        expression: 'CC = (X − M) + Y_p + TR = S − I',
        variables: [
          'X − M = balanza comercial de bienes y servicios (exportaciones menos importaciones)',
          'Y_p = saldo neto de renta primaria (intereses, utilidades y remuneraciones)',
          'TR = transferencias corrientes netas (incluyendo remesas)',
          'S − I = ahorro nacional total menos inversión doméstica total',
        ],
        interpretation:
          'Vincula directamente el comercio y las transferencias externas con el equilibrio macroeconómico entre ahorro e inversión interna.',
        limitations:
          'Es una identidad contable ex post; por sí sola no establece causalidad (un déficit puede originarse por auge de inversión productiva o por déficit fiscal financiado externamente).',
      },
    ],
    numericalExample: {
      title: 'Depreciación nominal con apreciación real en una economía inflacionaria',
      scenario:
        'Ejemplo ilustrativo ficticio: En el año base (t = 0), el tipo de cambio nominal de un país es E₀ = 20 pesos por dólar, el índice de precios de EE. UU. es P*₀ = 100 y el índice local es P₀ = 100. Al año siguiente (t = 1), el tipo de cambio nominal sube 5% a E₁ = 21 pesos por dólar, la inflación externa es 2% (P*₁ = 102) y la inflación local alcanza 10% (P₁ = 110).',
      steps: [
        'Paso 1: Calcular el TCR inicial: TCR₀ = (20 × 100) / 100 = 20.00.',
        'Paso 2: Calcular el TCR en el año 1: TCR₁ = (21 × 102) / 110 = 2,142 / 110 = 19.4727 ≈ 19.47.',
        'Paso 3: Calcular la variación porcentual del TCR: [(19.4727 − 20) / 20] × 100 = (−0.5273 / 20) × 100 = −2.64%.',
      ],
      result: 'TCR₁ = 19.47 (apreciación real de 2.64%, pese a la depreciación nominal de 5%).',
      insight:
        'Mirar solo la cotización nominal del dólar engaña: cuando la inflación interna excede ampliamente la suma de depreciación nominal e inflación externa, la economía pierde competitividad de precios.',
    },
    chartConfig: {
      title: 'Tipo de cambio nominal vs. Tipo de cambio real (Índice base 100)',
      subtitle: 'Efecto acumulado de una inflación local superior a la depreciación nominal',
      kind: 'comparison',
      primaryLabel: 'Tipo de cambio nominal (índice)',
      secondaryLabel: 'Tipo de cambio real (índice)',
      unit: 'índice',
      dataNote:
        'Serie ilustrativa sintética generada con la fórmula exacta TCR = (E × P*)/P, asumiendo depreciación nominal anual constante de 5%, inflación externa de 2% e inflación local de 10%.',
      points: [
        { label: 'Año 0', value: 100, secondaryValue: 100 },
        { label: 'Año 1', value: 105, secondaryValue: 97.36 },
        { label: 'Año 2', value: 110.25, secondaryValue: 94.8 },
        { label: 'Año 3', value: 115.76, secondaryValue: 92.3 },
        { label: 'Año 4', value: 121.55, secondaryValue: 89.86 },
        { label: 'Año 5', value: 127.63, secondaryValue: 87.5 },
      ],
    },
    analogy:
      'Imagina a una abogada sobresaliente que además escribe a máquina más rápido que su asistente. Aunque ella tenga "ventaja absoluta" en ambas tareas, si dedica una hora a digitar documentos renuncia a facturar una hora de asesoría jurídica muy bien remunerada. Le conviene especializarse en litigios y delegar la digitación: así operan la ventaja comparativa y el costo de oportunidad entre países.',
    caseStudy: {
      title: 'El sistema de Bretton Woods (1944) y la suspensión de la convertibilidad al oro (1971)',
      classification: 'Caso histórico documentado',
      periodOrContext: 'Julio de 1944 – Agosto de 1971 (economía monetaria internacional)',
      narrative:
        'En julio de 1944, representantes de 44 naciones aliadas establecieron en Bretton Woods (New Hampshire, EE. UU.) un sistema de tipos de cambio fijos pero ajustables: las monedas se vinculaban al dólar estadounidense y Estados Unidos garantizaba la convertibilidad oficial del dólar en oro a razón de 35 dólares por onza troy, creándose además el FMI y el Banco Mundial. Durante las décadas de 1950 y 1960 el comercio global creció aceleradamente, pero surgió el dilema de Triffin: para suministrar liquidez global en dólares, EE. UU. acumulaba pasivos externos que superaban con creces sus reservas físicas de oro. Presionado por déficits fiscales, inflación creciente y retiros de oro de bancos centrales europeos, el presidente Richard Nixon suspendió oficialmente la convertibilidad directa del dólar en oro el 15 de agosto de 1971. Hacia 1973, las principales economías avanzadas pasaron a un régimen de tipos de cambio flotantes.',
      lessons: [
        'Los regímenes cambiarios fijos exigen coherencia estricta entre la política fiscal/monetaria del país ancla y la confianza de los tenedores externos.',
        'Al crecer los flujos internacionales de capital en los años sesenta, el trilema macroeconómico volvió insostenible mantener simultáneamente paridades fijas y políticas internas expansivas.',
        'La transición a tipos de cambio flotantes otorgó autonomía monetaria a los grandes bancos centrales, pero introdujo mayor volatilidad cambiaria que empresas e inversores deben gestionar.',
      ],
    },
    commonMistakes: [
      'Creer que el comercio internacional es un juego de suma cero donde exportar siempre es "ganar" e importar siempre es "perder", ignorando que las importaciones proveen insumos productivos y bienes más asequibles para consumidores y exportadores.',
      'Confundir un déficit comercial de bienes con el saldo total de la cuenta corriente, omitiendo el comercio de servicios, las rentas financieras y las remesas.',
      'Asumir que una depreciación nominal de la moneda mejora indefinidamente las exportaciones sin considerar su traslado a la inflación interna (efecto pass-through) ni el costo de insumos importados.',
    ],
    summary: [
      'La ventaja comparativa demuestra que las ganancias del comercio provienen de diferencias en costos de oportunidad relativos, no de superioridad absoluta.',
      'La cuenta corriente de la balanza de pagos refleja la diferencia entre ahorro e inversión nacional (CC = S − I) y se equilibra contablemente con la cuenta financiera y reservas.',
      'El tipo de cambio real mide la competitividad de precios ajustada por inflación; una inflación doméstica alta erosiona rápidamente el efecto de una depreciación nominal.',
      'El trilema de la economía abierta impide mantener al mismo tiempo tipo de cambio fijo, libre movilidad de capitales y política monetaria autónoma.',
    ],
    practicalExercise: {
      prompt:
        'En un país ficticio, las exportaciones anuales de bienes y servicios ascienden a $48,500 millones y las importaciones a $54,200 millones. La renta primaria neta es de -$2,300 millones (intereses y dividendos enviados al exterior mayores que los recibidos), mientras que las transferencias corrientes netas (principalmente remesas) son de +$5,400 millones. Calcula el saldo de la cuenta corriente en millones de USD (incluye signo negativo si es déficit).',
      inputLabel: 'Saldo de la cuenta corriente',
      unit: 'millones USD',
      expectedValue: -2600,
      tolerance: 1,
      hint: 'Usa CC = (Exportaciones − Importaciones) + Renta Primaria Neta + Transferencias Corrientes Netas.',
      solutionSteps: [
        'Paso 1: Calcular la balanza comercial de bienes y servicios: 48,500 − 54,200 = −5,700 millones USD.',
        'Paso 2: Sumar la renta primaria neta: −5,700 + (−2,300) = −8,000 millones USD.',
        'Paso 3: Sumar las transferencias corrientes netas: −8,000 + 5,400 = −2,600 millones USD (déficit en cuenta corriente).',
      ],
    },
    quiz: [
      {
        id: 'q-27-1',
        question:
          'Si el País A es más productivo que el País B fabricando tanto automóviles como trigo, ¿qué predice la teoría de la ventaja comparativa de David Ricardo?',
        options: [
          'El País A no tiene incentivos para comerciar porque es superior en ambos bienes.',
          'Ambos países pueden beneficiarse si cada uno se especializa en el bien con menor costo de oportunidad relativo.',
          'Solo el País B se beneficia del comercio mientras el País A pierde bienestar agregado.',
          'El comercio únicamente es posible si ambos países adoptan exactamente la misma moneda.',
        ],
        correctIndex: 1,
        explanation:
          'La ventaja comparativa depende del costo de oportunidad relativo, no de la productividad absoluta. Incluso siendo más eficiente en ambos bienes, el País A tiene una ventaja proporcionalmente mayor en uno de ellos.',
        conceptTag: 'Ventaja comparativa',
      },
      {
        id: 'q-27-2',
        question:
          'Según la identidad macroeconómica de la balanza de pagos (CC = S − I), un país con déficit sostenido en cuenta corriente necesariamente:',
        options: [
          'Tiene una inversión doméstica superior a su ahorro nacional y se financia con ahorro externo.',
          'Posee superávit fiscal garantizado durante todo el ciclo económico.',
          'Exporta más bienes y servicios de los que importa cada trimestre.',
          'Tiene prohibida la entrada de inversión extranjera directa.',
        ],
        correctIndex: 0,
        explanation:
          'Cuando CC < 0, entonces S − I < 0, es decir, I > S: la economía absorbe más recursos de los que ahorra internamente y cubre esa brecha mediante entrada neta de capitales o uso de reservas.',
        conceptTag: 'Balanza de pagos',
      },
      {
        id: 'q-27-3',
        question:
          'Si el tipo de cambio nominal permanece completamente fijo, pero la inflación interna es 8% anual y la inflación del socio comercial es 2% anual, ¿qué sucede con el tipo de cambio real (TCR)?',
        options: [
          'Se deprecia aproximadamente 6%, haciendo más baratas las exportaciones locales.',
          'Permanece invariable porque el tipo de cambio nominal no cambió.',
          'Se aprecia (disminuye el TCR), encareciendo relativamente los bienes locales frente a los externos.',
          'Aumenta automáticamente el superávit comercial en la misma proporción.',
        ],
        correctIndex: 2,
        explanation:
          'En TCR = (E × P*) / P, si E es constante y P crece más rápido que P*, el denominador aumenta más que el numerador y el TCR cae (apreciación real), restando competitividad de precios.',
        conceptTag: 'Tipo de cambio real',
      },
      {
        id: 'q-27-4',
        question:
          'De acuerdo con el trilema de la economía abierta, si un país decide mantener tipo de cambio fijo y libre movilidad internacional de capitales, ¿a qué debe renunciar?',
        options: [
          'Al comercio exterior de servicios financieros.',
          'A la recaudación de impuestos internos sobre la renta.',
          'A la propiedad privada en el sistema bancario.',
          'A una política monetaria doméstica independiente para fijar tasas de interés.',
        ],
        correctIndex: 3,
        explanation:
          'Con paridad fija y capitales libres, cualquier intento de fijar una tasa de interés distinta a la del país ancla provoca entradas o salidas masivas de capital que obligan al banco central a intervenir para defender el tipo de cambio.',
        conceptTag: 'Trilema macroeconómico',
      },
    ],
    flashcards: [
      {
        id: 'fc-27-1',
        front: '¿En qué se diferencia la ventaja absoluta de la ventaja comparativa?',
        back: 'La ventaja absoluta compara cuántos recursos totales se usan para producir un bien; la ventaja comparativa compara el costo de oportunidad relativo (cuánto de otro bien se sacrifica).',
        tag: 'Comercio',
      },
      {
        id: 'fc-27-2',
        front: '¿Qué tres grandes componentes integran la Cuenta Corriente de la balanza de pagos?',
        back: '(1) Balanza comercial de bienes y servicios (X − M), (2) Renta primaria neta (intereses, dividendos, salarios) y (3) Transferencias corrientes netas (como remesas).',
        tag: 'Balanza de pagos',
      },
      {
        id: 'fc-27-3',
        front: '¿Cuáles son los tres vértices del trilema de Mundell-Fleming?',
        back: 'Tipo de cambio fijo, libre movilidad de capitales y política monetaria autónoma. Una economía abierta solo puede sostener de forma estable dos de los tres.',
        tag: 'Política monetaria',
      },
      {
        id: 'fc-27-4',
        front: '¿Qué significa una apreciación real de la moneda local?',
        back: 'Que los bienes y servicios locales se han encarecido relativamente frente a los extranjeros (cae el TCR = E × P* / P), lo que tiende a abaratar importaciones y dificultar exportaciones.',
        tag: 'Tipo de cambio',
      },
    ],
    references: [
      {
        author: 'Krugman, P. R., Obstfeld, M., & Melitz, M. J.',
        year: '2018',
        title: 'International Economics: Theory and Policy (11.ª ed.)',
        publisherOrSource: 'Pearson',
        note: 'Texto universitario estándar sobre comercio internacional, balanza de pagos y macroeconomía abierta.',
      },
      {
        author: 'Fondo Monetario Internacional (FMI)',
        year: '2009',
        title: 'Manual de Balanza de Pagos y Posición de Inversión Internacional (MBP6)',
        publisherOrSource: 'Washington, D.C.: FMI',
        note: 'Marco metodológico oficial para el registro de cuentas externas.',
      },
      {
        author: 'Mankiw, N. G.',
        year: '2021',
        title: 'Principios de economía (8.ª ed.)',
        publisherOrSource: 'Cengage Learning',
        note: 'Capítulos sobre interdependencia, ganancias del comercio y macroeconomía de la economía abierta.',
      },
    ],
    academicNote:
      'Contenido estrictamente educativo basado en teoría económica internacional estándar. Los tipos de cambio, aranceles, regímenes cambiarios y normativas fiscales transfronterizas cambian con frecuencia y conllevan riesgos elevados; este módulo no constituye asesoría cambiaria, comercial ni de inversión.',
  },

  // ============================================================================
  // MÓDULO 28: GEOPOLÍTICA ECONÓMICA
  // ============================================================================
  {
    id: 'mod-28',
    number: 28,
    title: 'Geopolítica económica',
    shortTitle: 'Geopolítica económica',
    level: 'Avanzado',
    track: 'Economía Global, Riesgos y Ética',
    estimatedMinutes: 35,
    prerequisites: ['mod-27'],
    relatedLab: 'economics',
    objectives: [
      'Analizar cómo las rivalidades estratégicas entre Estados transforman las cadenas globales de valor mediante dinámicas de reshoring, nearshoring y friend-shoring.',
      'Evaluar el uso económico de instrumentos geopolíticos como sanciones financieras, controles tecnológicos, aranceles estratégicos e infraestructura de pagos globales.',
      'Cuantificar el grado de concentración de proveedores o mercados críticos mediante el Índice de Herfindahl-Hirschman (IHH) y modelos de costo esperado ante disrupciones.',
      'Identificar los costos macroeconómicos de la fragmentación geoeconómica sobre la inflación, la productividad y los flujos de inversión extranjera.',
    ],
    sections: [
      {
        heading: 'De la eficiencia pura a la resiliencia estratégica en las cadenas de valor',
        paragraphs: [
          'Durante las décadas de 1990 y 2000 predominó un paradigma de globalización centrado en la eficiencia de costos: las corporaciones fragmentaron la producción en múltiples países buscando salarios competitivos, economías de escala e inventarios "justo a tiempo" (just-in-time). Este sistema abarató manufacturas y elevó la integración comercial, pero también concentró eslabones críticos —como la fabricación avanzada de semiconductores, principios activos farmacéuticos o refinación de minerales críticos— en pocos polos geográficos.',
          'A partir de choques recientes como disputas arancelarias, interrupciones logísticas globales y conflictos bélicos, gobiernos y empresas comenzaron a revaluar el equilibrio entre eficiencia (menor costo unitario en tiempos normales) y resiliencia (capacidad de seguir operando bajo choques externos). De allí surgen conceptos como reshoring (repatriar producción al país de origen), nearshoring (relocalizar hacia países geográficamente cercanos) y friend-shoring (reubicar suministros en países geopolíticamente alineados).',
          'Desde la teoría económica, diversificar proveedores actúa como una póliza de seguro: eleva el costo operativo base en escenarios tranquilos, pero reduce la pérdida catastrófica si un cuello de botella geopolítico o climático paraliza el suministro. El reto empresarial y estatal consiste en determinar qué bienes son verdaderamente críticos para la seguridad económica y cuáles siguen beneficiándose de mercados abiertos diversificados.',
        ],
        keyTakeaway:
          'La geoeconomía contemporánea reequilibra la ecuación entre mínimo costo y seguridad de suministro; diversificar cadenas críticas cuesta más en el corto plazo, pero reduce riesgos de paralización sistémica.',
      },
      {
        heading: 'Interdependencia como instrumento de poder y fragmentación financiera',
        paragraphs: [
          'Los politólogos y economistas Henry Farrell y Abraham Newman (2019) acuñaron el concepto de "interdependencia armada" (weaponized interdependence) para describir cómo las redes globales —sistemas de pagos internacionales, mensajería interbancaria como SWIFT, cables submarinos, propiedad intelectual de chips y monedas de reserva— no son planas, sino que presentan nodos centrales altamente concentrados. Los Estados que controlan jurisdiccionalmente esos nodos adquieren capacidad de coerción económica mediante sanciones, congelamiento de reservas o restricciones de exportación.',
          'Sin embargo, el uso frecuente de sanciones e instrumentos restrictivos genera incentivos de adaptación en el resto del mundo. Diversos bancos centrales y bloques económicos exploran acuerdos comerciales en monedas locales, sistemas alternativos de liquidación o mayor diversificación de reservas (incluyendo oro físico). Aun así, sustituir la profundidad, liquidez y respaldo institucional de mercados financieros consolidados como el del dólar estadounidense es un proceso lento y costoso.',
          'Estudios analíticos del Fondo Monetario Internacional (World Economic Outlook, abril de 2023) y de la Organización Mundial del Comercio advierten que una fragmentación geoeconómica severa en bloques rivales podría reducir de manera permanente el PIB mundial a largo plazo, encarecer la transición energética y penalizar de forma desproporcionada a las economías emergentes y en desarrollo, que dependen más de la transferencia tecnológica y de los flujos de inversión extranjera directa.',
        ],
        keyTakeaway:
          'Los nodos centrales del comercio, la tecnología y las finanzas confieren poder geoeconómico, pero la fragmentación en bloques impone pérdidas de eficiencia, menor transferencia tecnológica y mayores costos globales.',
      },
      {
        heading: 'Energía, materias primas críticas y evaluación cuantitativa del riesgo país-proveedor',
        paragraphs: [
          'La seguridad energética y el acceso a minerales críticos (cobre, litio, níquel, cobalto, tierras raras) constituyen pilares clásicos y renovados de la geopolítica económica. Mientras el siglo XX estuvo dominado por las rutas marítimas y oleoductos de combustibles fósiles —como el estrecho de Ormuz o el canal de Suez—, la electrificación y la economía digital añaden nuevas dependencias en minería, procesamiento químico y capacidad de generación eléctrica.',
          'Para pasar del análisis cualitativo a decisiones rigurosas, analistas de riesgo e instituciones emplean métricas objetivas de concentración. Una de las más utilizadas es el Índice de Herfindahl-Hirschman (IHH), originado en la economía industrial para medir concentración de mercado, pero perfectamente adaptable a la concentración geográfica de proveedores o destinos de exportación. Cuanto mayor es el IHH, mayor es la vulnerabilidad ante un cierre fronterizo, arancel súbito o crisis política en un solo socio.',
          'Complementariamente, la gestión financiera corporativa incorpora el enfoque de costo esperado ajustado por disrupción: comparar un proveedor más barato pero con mayor probabilidad de interrupción frente a una cartera diversificada de suministros. Este cálculo transforma discusiones geopolíticas abstractas en decisiones presupuestarias cuantificables y auditables.',
        ],
        keyTakeaway:
          'Medir cuantitativamente la concentración de proveedores (IHH) y el riesgo esperado de disrupción permite traducir amenazas geopolíticas en decisiones racionales de inversión y abastecimiento.',
      },
    ],
    definitions: [
      {
        term: 'Fragmentación geoeconómica',
        definition:
          'Proceso por el cual motivaciones geopolíticas y de seguridad nacional reducen la integración del comercio, los flujos de capital, la tecnología y la cooperación multilateral entre bloques de países.',
        category: 'Geoeconomía',
      },
      {
        term: 'Nearshoring',
        definition:
          'Estrategia empresarial de reubicar procesos productivos o proveedores hacia países cercanos geográficamente para reducir tiempos logísticos, riesgos de disrupción y exposición a tensiones distantes.',
        category: 'Cadenas de Valor',
      },
      {
        term: 'Índice de Herfindahl-Hirschman (IHH)',
        definition:
          'Indicador de concentración calculado como la suma de los cuadrados de las cuotas porcentuales de cada participante (rango 0 a 10,000); valores superiores a 2,500 reflejan alta concentración.',
        category: 'Gestión de Riesgos',
      },
      {
        term: 'Interdependencia asimétrica',
        definition:
          'Estructura de redes globales donde ciertos nodos financieros, tecnológicos o logísticos se concentran bajo pocas jurisdicciones, generando vulnerabilidades desiguales entre Estados.',
        category: 'Economía Política',
      },
    ],
    formulas: [
      {
        name: 'Índice de Herfindahl-Hirschman (IHH) de concentración comercial',
        expression: 'IHH = Σ (sᵢ)²',
        variables: [
          'sᵢ = participación porcentual (de 0 a 100) del país proveedor o mercado de destino i',
          'Σ = sumatoria sobre todos los socios comerciales considerados',
        ],
        interpretation:
          'En escala de 0 a 10,000: menor a 1,500 sugiere abastecimiento diversificado; entre 1,500 y 2,500 concentración moderada; superior a 2,500 concentración elevada (riesgo geopolítico alto).',
        limitations:
          'Mide concentración numérica pero no incorpora la correlación política entre socios: tener cuatro proveedores en países que pertenecen al mismo foco de conflicto puede implicar un riesgo conjunto mayor que el IHH simple.',
      },
      {
        name: 'Costo total esperado ajustado por disrupción geopolítica',
        expression: 'Costo Esperado = Costo Base + (p × Impacto de Disrupción)',
        variables: [
          'Costo Base = costo anual de adquisición y logística en condiciones normales',
          'p = probabilidad estimada (entre 0 y 1) de sufrir una interrupción severa en el periodo',
          'Impacto de Disrupción = pérdida financiera estimada por parálisis, multas o compras de emergencia',
        ],
        interpretation:
          'Permite comparar objetivamente un proveedor más económico pero vulnerable frente a alternativas diversificadas ligeramente más costosas.',
        limitations:
          'Las probabilidades geopolíticas (p) rara vez siguen distribuciones estadísticas estables; deben complementarse con pruebas de estrés y análisis de escenarios extremos.',
      },
    ],
    numericalExample: {
      title: 'Reducción de concentración geopolítica mediante diversificación de proveedores',
      scenario:
        'Ejemplo ilustrativo ficticio: Una empresa manufacturera importa componentes electrónicos críticos con la siguiente distribución inicial: País X provee el 80%, País Y el 15% y País Z el 5%. Tras un plan de diversificación (nearshoring parcial), redistribuye sus compras a: País X 40%, País Y 30%, País Z 20% y País W 10%.',
      steps: [
        'Paso 1: Calcular el IHH inicial: 80² + 15² + 5² = 6,400 + 225 + 25 = 6,650 puntos.',
        'Paso 2: Calcular el IHH tras diversificar: 40² + 30² + 20² + 10² = 1,600 + 900 + 400 + 100 = 3,000 puntos.',
        'Paso 3: Calcular la reducción absoluta y porcentual: 6,650 − 3,000 = 3,650 puntos; (3,650 / 6,650) × 100 = 54.89% de reducción en el índice de concentración.',
      ],
      result: 'El IHH cae de 6,650 a 3,000 puntos (−54.89%), mitigando sustancialmente la dependencia unilateral.',
      insight:
        'Debido a que las cuotas se elevan al cuadrado, reducir la dependencia de un proveedor dominante (de 80% a 40%) reduce el riesgo de concentración de forma no lineal mucho más fuerte que pequeños ajustes marginales.',
    },
    chartConfig: {
      title: 'Concentración de abastecimiento (IHH) según diversificación',
      subtitle: 'Efecto no lineal de repartir compras entre más socios comerciales',
      kind: 'bar',
      primaryLabel: 'Índice IHH (escala 0–10,000)',
      unit: 'puntos IHH',
      dataNote:
        'Modelo ilustrativo sintético calculado de forma exacta mediante IHH = Σ(sᵢ)² para cinco estructuras hipotéticas de participación de proveedores.',
      points: [
        { label: '1 socio (100%)', value: 10000 },
        { label: '80% / 20%', value: 6800 },
        { label: '60 / 30 / 10%', value: 4600 },
        { label: '40/30/20/10%', value: 3000 },
        { label: '5 socios (20%)', value: 2000 },
      ],
    },
    analogy:
      'Una cadena global de suministro con un solo proveedor dominante se parece a una ciudad abastecida por un único puente: en días despejados es la ruta más barata y rápida, pero si una tormenta o un bloqueo cierra ese puente, toda la actividad se detiene. Construir puentes secundarios cuesta dinero en mantenimiento, pero evita el colapso operativo.',
    caseStudy: {
      title: 'El embargo petrolero de 1973–1974 y el choque estanflacionario global',
      classification: 'Caso histórico documentado',
      periodOrContext: 'Octubre de 1973 – Marzo de 1974 (crisis energética internacional)',
      narrative:
        'En octubre de 1973, en el contexto de la guerra de Yom Kipur, los miembros árabes de la OPEP (OAPEC) anunciaron recortes de producción y un embargo petrolero dirigido a varios países occidentales, incluido Estados Unidos y los Países Bajos. Debido a la alta concentración de la oferta mundial de crudo y la baja elasticidad-precio de la demanda energética en el corto plazo, el precio nominal internacional del barril se cuadruplicó aproximadamente entre 1973 y 1974. Este choque de oferta geopolítico desencadenó un episodio severo de estanflación (inflación alta combinada con estancamiento económico y desempleo) en las economías importadoras, deterioró drásticamente sus balanzas comerciales e impulsó reformas estructurales de largo plazo: creación de la Agencia Internacional de la Energía (1974), reservas estratégicas de petróleo, mayor eficiencia vehicular y diversificación de fuentes energéticas.',
      lessons: [
        'Cuando la demanda de un insumo crítico es inelástica en el corto plazo, un choque geopolítico limitado en volumen provoca saltos desproporcionados de precios.',
        'Los choques externos de oferta plantean un dilema agudo a los bancos centrales entre contener la inflación y evitar profundizar la recesión.',
        'Las crisis geopolíticas suelen acelerar innovaciones de sustitución, eficiencia y creación de reservas estratégicas que modifican la estructura de los mercados durante décadas.',
      ],
    },
    commonMistakes: [
      'Suponer que la geopolítica implica el fin absoluto de la globalización; en la práctica, el comercio suele reconfigurarse a través de países conectores y rutas más largas en lugar de desaparecer por completo.',
      'Ignorar el costo fiscal y de precios al consumidor de la sustitución forzosa de importaciones cuando se promueve autosuficiencia total sin escala productiva.',
      'Evaluar el riesgo geopolítico solo con titulares mediáticos de corto plazo en lugar de analizar concentraciones estructurales (IHH), dependencias energéticas y exposiciones cambiarias.',
    ],
    summary: [
      'La geopolítica económica estudia cómo los intereses de seguridad nacional y poder estatal moldean el comercio, las finanzas, la energía y la tecnología.',
      'Las estrategias de reshoring, nearshoring y friend-shoring buscan reducir vulnerabilidades en cadenas críticas, asumiendo mayores costos operativos iniciales.',
      'El Índice de Herfindahl-Hirschman (IHH) permite cuantificar objetivamente la concentración geográfica de suministros o mercados de exportación.',
      'La fragmentación geoeconómica severa conlleva riesgos de menor crecimiento global, mayor inflación estructural y pérdida de economías de escala.',
    ],
    practicalExercise: {
      prompt:
        'Una economía ficticia importa un insumo energético estratégico desde únicamente tres países socios: el País A suministra el 60% del volumen, el País B el 30% y el País C el 10%. Calcula el Índice de Herfindahl-Hirschman (IHH) en escala de 0 a 10,000.',
      inputLabel: 'Índice IHH de concentración',
      unit: 'puntos IHH',
      expectedValue: 4600,
      tolerance: 1,
      hint: 'Eleva al cuadrado cada porcentaje (60, 30 y 10) y suma los tres resultados.',
      solutionSteps: [
        'Paso 1: Elevar al cuadrado la participación de cada socio: 60² = 3,600; 30² = 900; 10² = 100.',
        'Paso 2: Sumar los cuadrados: IHH = 3,600 + 900 + 100 = 4,600 puntos.',
        'Paso 3: Interpretar: Al superar con amplitud el umbral de 2,500, refleja una concentración muy alta y elevada exposición a choques en el socio A.',
      ],
    },
    quiz: [
      {
        id: 'q-28-1',
        question: '¿Qué diferencia principalmente al nearshoring del reshoring?',
        options: [
          'El nearshoring traslada operaciones a países cercanos geográficamente, mientras el reshoring las devuelve al propio país de origen.',
          'El nearshoring solo aplica a servicios digitales y el reshoring únicamente a materias primas agrícolas.',
          'El reshoring elimina todos los aranceles internacionales y el nearshoring los duplica.',
          'Ambos términos son sinónimos exactos de autarquía comercial total.',
        ],
        correctIndex: 0,
        explanation:
          'El reshoring repatría la producción al territorio nacional; el nearshoring la reubica en países vecinos o regionalmente próximos para balancear costos y cercanía logística.',
        conceptTag: 'Cadenas de valor',
      },
      {
        id: 'q-28-2',
        question:
          'Según el análisis de Farrell y Newman (2019), ¿qué permite que ciertos Estados utilicen redes económicas globales como instrumento de coerción?',
        options: [
          'La distribución perfectamente simétrica de todos los pagos internacionales.',
          'La concentración asimétrica de nodos críticos (como infraestructura financiera o tecnología clave) bajo pocas jurisdicciones.',
          'La desaparición completa de los tipos de cambio y bancos centrales.',
          'El abandono voluntario del comercio marítimo internacional.',
        ],
        correctIndex: 1,
        explanation:
          'La interdependencia asimétrica surge cuando los flujos globales pasan por nodos centrales altamente concentrados (hubs) sujetos a la regulación de unos pocos Estados.',
        conceptTag: 'Interdependencia asimétrica',
      },
      {
        id: 'q-28-3',
        question:
          'Si un país reduce la cuota de su principal proveedor de insumos críticos de 100% a dos proveedores iguales de 50% cada uno, ¿cómo cambia su IHH (escala 0–10,000)?',
        options: [
          'Se mantiene exactamente igual en 10,000 puntos.',
          'Baja de 10,000 a 7,500 puntos.',
          'Baja a la mitad: de 10,000 a 5,000 puntos.',
          'Baja a 2,500 puntos.',
        ],
        correctIndex: 2,
        explanation:
          'Con un proveedor (100%): 100² = 10,000. Con dos proveedores (50% y 50%): 50² + 50² = 2,500 + 2,500 = 5,000 puntos.',
        conceptTag: 'Índice IHH',
      },
      {
        id: 'q-28-4',
        question:
          'De acuerdo con evaluaciones del FMI (2023), ¿cuál es uno de los principales riesgos macroeconómicos de una fragmentación geoeconómica profunda?',
        options: [
          'Reducción permanente de la eficiencia y del producto global, con impacto severo sobre economías emergentes dependientes de tecnología e inversión.',
          'Eliminación definitiva de la volatilidad en los precios de materias primas.',
          'Aumento automático y gratuito de la productividad laboral en todos los países.',
          'Desaparición del riesgo cambiario en el comercio internacional.',
        ],
        correctIndex: 0,
        explanation:
          'La fragmentación en bloques restringe la asignación eficiente de capital, encarece insumos, frena la difusión tecnológica y tiende a perjudicar especialmente a países en desarrollo.',
        conceptTag: 'Fragmentación geoeconómica',
      },
    ],
    flashcards: [
      {
        id: 'fc-28-1',
        front: '¿Qué umbral del Índice de Herfindahl-Hirschman (IHH) suele señalar alta concentración?',
        back: 'Valores superiores a 2,500 puntos (en escala de 0 a 10,000) indican alta concentración y elevada exposición a un número reducido de actores o países.',
        tag: 'Métricas de riesgo',
      },
      {
        id: 'fc-28-2',
        front: '¿Qué es el friend-shoring?',
        back: 'Estrategia de reubicar cadenas de suministro y alianzas comerciales hacia países considerados políticamente alineados o confiables para reducir riesgos de sanciones o bloqueos.',
        tag: 'Geoeconomía',
      },
      {
        id: 'fc-28-3',
        front: '¿Qué lección central dejó el embargo petrolero de 1973–1974 en economía internacional?',
        back: 'Que la concentración geográfica de un insumo de demanda inelástica puede disparar choques de oferta globales, provocando estanflación y acelerando políticas de diversificación energética.',
        tag: 'Historia económica',
      },
      {
        id: 'fc-28-4',
        front: '¿Cuál es la tensión fundamental entre eficiencia y resiliencia en cadenas globales de valor?',
        back: 'La eficiencia minimiza costos en tiempos estables (pocos proveedores, inventarios mínimos), mientras la resiliencia acepta mayores costos base a cambio de continuidad operativa ante crisis.',
        tag: 'Estrategia',
      },
    ],
    references: [
      {
        author: 'Fondo Monetario Internacional (FMI)',
        year: '2023',
        title: 'World Economic Outlook, April 2023: Chapter 4 — Geoeconomic Fragmentation and Foreign Direct Investment',
        publisherOrSource: 'Washington, D.C.: FMI',
        note: 'Análisis empírico de costos económicos de la fragmentación de inversión y comercio.',
      },
      {
        author: 'Farrell, H., & Newman, A. L.',
        year: '2019',
        title: 'Weaponized Interdependence: How Global Economic Networks Shape State Coercion',
        publisherOrSource: 'International Security, 44(1), 42–79',
        note: 'Marco teórico sobre asimetría en redes globales financieras e informacionales.',
      },
      {
        author: 'Organización Mundial del Comercio (OMC)',
        year: '2023',
        title: 'World Trade Report 2023: Re-globalization for a secure, inclusive and sustainable future',
        publisherOrSource: 'Ginebra: OMC',
        note: 'Evaluación institucional de los riesgos de fragmentación frente a la diversificación abierta.',
      },
    ],
    academicNote:
      'Análisis académico e imparcial orientado a la comprensión de riesgos macroeconómicos y estratégicos. Los marcos sancionatorios, arancelarios y regulatorios cambian con rapidez; no constituye recomendación geopolítica, jurídica ni de inversión en activos o regiones específicas.',
  },

  // ============================================================================
  // MÓDULO 29: CRIPTOMONEDAS Y BLOCKCHAIN
  // ============================================================================
  {
    id: 'mod-29',
    number: 29,
    title: 'Criptomonedas y blockchain',
    shortTitle: 'Cripto y blockchain',
    level: 'Intermedio',
    track: 'Economía Global, Riesgos y Ética',
    estimatedMinutes: 35,
    prerequisites: ['mod-05', 'mod-06'],
    relatedLab: 'stock-market',
    objectives: [
      'Explicar desde cero la arquitectura técnica de una cadena de bloques (hash criptográfico, clave pública/privada, registro distribuido y prevención del doble gasto).',
      'Diferenciar los principales mecanismos de consenso (Prueba de Trabajo y Prueba de Participación), contratos inteligentes y tipos de stablecoins.',
      'Evaluar críticamente la economía de tokens (tokenomics) y la ausencia de flujos de caja tradicionales en la mayoría de los criptoactivos.',
      'Identificar los riesgos severos de volatilidad extrema, custodia, vulnerabilidades técnicas, liquidez y cambios regulatorios/fiscales.',
    ],
    sections: [
      {
        heading: 'Fundamentos técnicos: registro distribuido, criptografía y problema del doble gasto',
        paragraphs: [
          'En el dinero físico, si entregas un billete de $20 a otra persona, dejas de tenerlo; en el mundo digital, un archivo cualquiera puede copiarse infinitamente. Durante décadas, evitar el "problema del doble gasto" (gastar el mismo dinero digital dos veces) requirió intermediarios centralizados como bancos o cámaras de compensación que mantienen el libro contable oficial. En octubre de 2008, bajo el seudónimo Satoshi Nakamoto, se publicó el documento técnico de Bitcoin, proponiendo una red entre pares capaz de validar transferencias sin una autoridad central única.',
          'Una cadena de bloques (blockchain) es una base de datos distribuida mantenida por miles de nodos independientes. Las transacciones se agrupan en bloques, y cada bloque incluye un resumen matemático único —llamado función hash criptográfica— de su contenido junto con el hash del bloque anterior. Si alguien intentara alterar una transacción antigua, cambiaría el hash de ese bloque y rompería el enlace con todos los bloques posteriores, haciendo la manipulación inmediatamente detectable por la red.',
          'La propiedad sobre los fondos no se guarda como un nombre de usuario tradicional, sino mediante criptografía asimétrica: una clave pública (similar a un número de cuenta para recibir fondos) y una clave privada (una contraseña matemática secreta que autoriza firmas digitales). Esta arquitectura otorga resistencia a la censura, pero impone una responsabilidad radical: quien pierde su clave privada pierde el acceso permanente a sus activos sin ningún banco al cual reclamar.',
        ],
        keyTakeaway:
          'Una blockchain combina criptografía de clave pública/privada, enlaces mediante hash y replicación en red para evitar el doble gasto sin un libro contable central único.',
      },
      {
        heading: 'Consenso, contratos inteligentes, stablecoins y el trilema de la blockchain',
        paragraphs: [
          'Para que miles de nodos desconocidos acuerden qué bloque es válido sin un árbitro central, las redes utilizan mecanismos de consenso. La Prueba de Trabajo (Proof of Work, PoW), empleada por Bitcoin, exige que participantes llamados mineros resuelvan acertijos computacionales que consumen electricidad y hardware especializado; así, atacar la red resulta económicamente costoso. En contraste, la Prueba de Participación (Proof of Stake, PoS), adoptada por redes como Ethereum tras su transición de septiembre de 2022, sustituye el gasto energético por capital bloqueado (staking) como garantía económica sujeta a penalizaciones (slashing) en caso de comportamiento malicioso.',
          'Más allá de simples transferencias, plataformas programables permiten contratos inteligentes (smart contracts): programas autoejecutables almacenados en la cadena que transfieren activos automáticamente cuando se cumplen reglas predefinidas. Sin embargo, "inteligente" no significa infalible ni legalmente blindado: errores de código o vulnerabilidades en puentes entre cadenas (bridges) han ocasionado pérdidas multimillonarias irreversibles. Además, en el ecosistema coexisten stablecoins (monedas estables) diseñadas para seguir el valor de una divisa como el dólar: unas se respaldan con reservas líquidas externas (bonos del Tesoro y efectivo, sujetas a auditoría y riesgo de emisor) y otras —llamadas algorítmicas— intentan sostener la paridad solo mediante incentivos internos, habiendo demostrado una fragilidad estructural extrema.',
          'El diseño de redes distribuidas enfrenta el llamado trilema de la blockchain: resulta muy difícil maximizar simultáneamente descentralización, seguridad y escalabilidad (velocidad y bajo costo por transacción). Por ello han surgido soluciones de segunda capa (Layer 2) que procesan transacciones fuera de la cadena principal y liquidan resúmenes periódicos en ella.',
        ],
        keyTakeaway:
          'Los mecanismos de consenso, contratos inteligentes y stablecoins amplían las capacidades técnicas de la blockchain, pero introducen compensaciones reales en escalabilidad, seguridad del código y respaldo económico.',
      },
      {
        heading: 'Riesgos extremos: volatilidad, custodia, valoración y marco regulatorio',
        paragraphs: [
          'A diferencia de las acciones (respaldadas por utilidades y flujos de caja empresariales) o los bonos (respaldados por cupones contractuales), la gran mayoría de los criptoactivos no generan flujos de caja intrínsecos. Su precio depende casi por completo de expectativas de adopción futura, condiciones globales de liquidez, diseño de emisión (tokenomics) y sentimiento especulativo. Como consecuencia, exhiben una volatilidad histórica muy superior a la de activos tradicionales: caídas de 50% a 80% —o incluso la pérdida total del 100% en proyectos sin viabilidad— han ocurrido repetidamente.',
          'El riesgo de custodia es igualmente crítico. Quien deja criptoactivos en plataformas centralizadas (exchanges) queda expuesto al riesgo de contraparte, fraude interno, congelamiento de retiros o quiebra, ya que generalmente carecen del seguro estatal de depósitos propio de la banca regulada. Quien opta por autocustodia (billeteras físicas o digitales propias) elimina el riesgo de plataforma, pero asume íntegramente el riesgo de robo informático (phishing, malware), extravío de la frase semilla o errores irreversibles al enviar fondos a direcciones equivocadas.',
          'Finalmente, el panorama regulatorio y tributario sigue en rápida evolución a escala mundial. Dependiendo de la jurisdicción, los criptoactivos pueden clasificarse como propiedad, commodities o valores (securities), estar sujetos a impuestos por cada permuta o venta, o enfrentar restricciones bancarias y de negociación. Nunca debe asignarse a activos altamente especulativos capital necesario para gastos esenciales, fondo de emergencia o metas de corto plazo.',
        ],
        keyTakeaway:
          'ADVERTENCIA CRÍTICA: Los criptoactivos presentan volatilidad extrema, riesgo real de pérdida total, peligros de custodia y ciberseguridad, ausencia de seguro bancario tradicional y marcos regulatorios/fiscales cambiantes.',
      },
    ],
    definitions: [
      {
        term: 'Función hash criptográfica',
        definition:
          'Algoritmo matemático determinista que transforma cualquier dato de entrada en una huella digital de longitud fija; es unidireccional e hipersensible a cualquier modificación mínima.',
        category: 'Tecnología Blockchain',
      },
      {
        term: 'Mecanismo de consenso',
        definition:
          'Protocolo mediante el cual nodos independientes de una red distribuida acuerdan el estado válido del libro contable sin depender de una autoridad central única (ej., PoW o PoS).',
        category: 'Tecnología Blockchain',
      },
      {
        term: 'Stablecoin',
        definition:
          'Criptoactivo diseñado para mantener un valor estable respecto a un activo de referencia como el dólar estadounidense; su solidez depende críticamente de la calidad y transparencia de su respaldo.',
        category: 'Criptoactivos',
      },
      {
        term: 'Riesgo de custodia',
        definition:
          'Probabilidad de perder acceso o propiedad de activos digitales debido a insolvencia, fraude o hackeo de una plataforma intermediaria, o por pérdida/compromiso de claves privadas en autocustodia.',
        category: 'Gestión de Riesgos',
      },
    ],
    formulas: [
      {
        name: 'Ganancia requerida para recuperar una caída (asimetría de drawdown)',
        expression: 'Recuperación (%) = [d / (1 − d)] × 100',
        variables: [
          'd = caída porcentual expresada en proporción decimal (por ejemplo, 75% = 0.75)',
        ],
        interpretation:
          'Muestra cuánto debe subir porcentualmente un activo desde el piso únicamente para regresar al precio inicial de compra, evidenciando el carácter asimétrico de las pérdidas severas.',
        limitations:
          'Solo describe la relación aritmética de precios; no implica en absoluto que un activo caído vaya a recuperarse en el futuro (muchos proyectos pierden valor de forma permanente).',
      },
      {
        name: 'Tasa de inflación de oferta de un token',
        expression: 'Inflación de oferta (%) = (Nuevos tokens emitidos / Oferta circulante inicial) × 100',
        variables: [
          'Nuevos tokens emitidos = unidades liberadas por minería, recompensas de staking o desbloqueos (vesting) en el periodo',
          'Oferta circulante inicial = tokens disponibles en el mercado al inicio del periodo',
        ],
        interpretation:
          'Mide la dilución potencial que enfrentan los tenedores existentes si la demanda del activo no crece al menos al mismo ritmo que la nueva oferta.',
        limitations:
          'Debe analizarse junto con la valoración totalmente diluida (FDV), calendarios de desbloqueo de fundadores y mecanismos de quema de tokens.',
      },
    ],
    numericalExample: {
      title: 'Asimetría matemática de pérdidas en activos de altísima volatilidad',
      scenario:
        'Ejemplo ilustrativo ficticio: Un inversor asigna $2,000 a un criptoactivo ficticio a un precio de $100 por unidad (20 unidades). Durante una corrección de mercado, el precio cae 75% hasta $25 por unidad.',
      steps: [
        'Paso 1: Calcular el valor del portafolio tras la caída: 20 unidades × $25 = $500 (pérdida de $1,500).',
        'Paso 2: Aplicar la fórmula de recuperación requerida con d = 0.75: [0.75 / (1 − 0.75)] × 100 = (0.75 / 0.25) × 100 = 300%.',
        'Paso 3: Verificar el resultado: $500 × (1 + 3.00) = $500 × 4 = $2,000 ($25 × 4 = $100 por unidad).',
      ],
      result: 'Tras caer 75%, el activo necesita subir 300% solo para volver al punto de partida (sin ganancia real ni ajuste por inflación).',
      insight:
        'La volatilidad extrema castiga desproporcionadamente el capital compuesto; controlar el tamaño de posición y evitar apalancamiento son defensas matemáticas indispensables.',
    },
    chartConfig: {
      title: 'Asimetría de pérdidas: caída sufrida vs. subida necesaria para empatar',
      subtitle: 'Relación aritmética exacta aplicable a cualquier activo volátil',
      kind: 'bar',
      primaryLabel: 'Rendimiento necesario para recuperar capital (%)',
      unit: '%',
      dataNote:
        'Curva matemática exacta derivada de R = [d / (1 − d)] × 100. Es una propiedad aritmética universal y no una proyección de precios de ningún criptoactivo.',
      points: [
        { label: 'Caída 10%', value: 11.11 },
        { label: 'Caída 25%', value: 33.33 },
        { label: 'Caída 50%', value: 100 },
        { label: 'Caída 70%', value: 233.33 },
        { label: 'Caída 80%', value: 400 },
        { label: 'Caída 90%', value: 900 },
      ],
    },
    analogy:
      'Una blockchain pública funciona como una vitrina de cristal en la plaza central donde miles de notarios tienen copia idéntica del mismo cuaderno foliado: cada página nueva lleva sellado el resumen de la página anterior. Nadie puede arrancar una hoja en secreto sin que todos noten la discrepancia; sin embargo, si guardas la llave de tu caja fuerte en un papel y la pierdes, ningún notario puede abrirla por ti.',
    caseStudy: {
      title: 'Colapso de Terra/LUNA (mayo 2022) y quiebra de FTX (noviembre 2022)',
      classification: 'Caso histórico documentado',
      periodOrContext: 'Mayo – Noviembre de 2022 (mercado global de criptoactivos)',
      narrative:
        'El año 2022 dejó dos lecciones documentadas clave sobre diseño económico y custodia en el sector cripto. En mayo de 2022, la stablecoin algorítmica TerraUSD (UST) —que buscaba mantener una paridad de 1 dólar sin reservas plenas en moneda fiduciaria, apoyándose en mecanismos de arbitraje con su token hermano LUNA y rendimientos promocionales elevados— sufrió una corrida de retiros que desató una espiral hiperinflacionaria en LUNA y destruyó decenas de miles de millones de dólares en capitalización en cuestión de días. Meses después, en noviembre de 2022, el exchange centralizado FTX solicitó protección por bancarrota bajo el Capítulo 11 en Estados Unidos tras una corrida de clientes que expuso graves fallas de gobierno corporativo, ausencia de controles contables y uso indebido de depósitos de clientes a través de su firma afiliada Alameda Research.',
      lessons: [
        'Las stablecoins algorítmicas sin colateral externo líquido de alta calidad son vulnerables a espirales de desconfianza súbitas.',
        'La descentralización técnica de una blockchain no protege a los usuarios que depositan sus fondos en plataformas centralizadas opacas y sin auditoría independiente.',
        'Rendimientos prometidos inusualmente altos y constantes en cualquier ecosistema cripto suelen esconder riesgos estructurales extremos o modelos insostenibles.',
      ],
    },
    commonMistakes: [
      'Confundir la utilidad tecnológica de las bases de datos distribuidas (blockchain) con una garantía de que cualquier token o criptomoneda específica aumentará de valor.',
      'Mantener fondos relevantes en exchanges no regulados o en protocolos de finanzas descentralizadas (DeFi) sin comprender los riesgos de quiebra, hackeo o pérdida impermanente.',
      'Evaluar una criptomoneda únicamente por su precio unitario ("vale centavos, así que es barata") ignorando su oferta circulante, oferta total diluida y tasa de emisión.',
    ],
    summary: [
      'La blockchain resuelve el problema del doble gasto sin intermediario central único mediante criptografía asimétrica, hashes encadenados y protocolos de consenso.',
      'PoW y PoS representan dos formas distintas de asegurar la red, con compensaciones entre consumo energético, descentralización y requisitos de capital.',
      'La mayoría de los criptoactivos carecen de flujos de caja intrínsecos y exhiben volatilidad extrema, donde caídas del 70% al 90% exigen recuperaciones matemáticas de cientos por ciento.',
      'Los riesgos de custodia, ciberseguridad, estafas y cambios regulatorios/tributarios exigen prudencia estricta y nunca comprometer capital vital.',
    ],
    practicalExercise: {
      prompt:
        'En un ejercicio ilustrativo sobre volatilidad extrema, un criptoactivo cae 80% desde su precio de compra (pasa de $50 a $10). ¿Qué porcentaje de subida desde $10 necesita únicamente para regresar al precio original de $50?',
      inputLabel: 'Subida porcentual requerida',
      unit: '%',
      expectedValue: 400,
      tolerance: 0.5,
      hint: 'Aplica la fórmula Recuperación (%) = [d / (1 − d)] × 100 con d = 0.80, o calcula [(50 − 10) / 10] × 100.',
      solutionSteps: [
        'Paso 1: Identificar la caída en proporción decimal: d = 0.80.',
        'Paso 2: Calcular Recuperación = [0.80 / (1 − 0.80)] × 100 = (0.80 / 0.20) × 100 = 400%.',
        'Paso 3: Comprobar con precios: $10 × (1 + 4.00) = $10 × 5 = $50.',
      ],
    },
    quiz: [
      {
        id: 'q-29-1',
        question: '¿Qué problema fundamental del dinero digital buscó resolver el documento técnico de Bitcoin (Nakamoto, 2008)?',
        options: [
          'Garantizar por ley un rendimiento anual fijo superior a la inflación.',
          'Prevenir el doble gasto en transferencias digitales sin depender de un intermediario central único.',
          'Eliminar cualquier tipo de volatilidad de precios en mercados financieros.',
          'Sustituir los contratos jurídicos tradicionales ante tribunales civiles.',
        ],
        correctIndex: 1,
        explanation:
          'La innovación central fue combinar criptografía y consenso distribuido (Proof of Work) para ordenar transacciones en un registro compartido que impide gastar las mismas unidades dos veces sin un banco central.',
        conceptTag: 'Doble gasto y blockchain',
      },
      {
        id: 'q-29-2',
        question: '¿Cuál es una diferencia clave entre Proof of Work (PoW) y Proof of Stake (PoS)?',
        options: [
          'PoW exige trabajo computacional y gasto energético para proponer bloques, mientras PoS selecciona validadores en función del capital bloqueado (staking).',
          'PoS elimina por completo la necesidad de criptografía y hashes.',
          'PoW solo funciona en bases de datos privadas controladas por un solo banco.',
          'PoS garantiza legalmente la devolución de fondos en caso de pérdida de clave privada.',
        ],
        correctIndex: 0,
        explanation:
          'Ambos buscan encarecer los ataques a la red: PoW lo hace mediante costo computacional/energético externo y PoS mediante capital depositado como garantía sujeto a penalización.',
        conceptTag: 'Mecanismos de consenso',
      },
      {
        id: 'q-29-3',
        question: '¿Por qué representa un riesgo crítico dejar criptoactivos depositados en un exchange centralizado?',
        options: [
          'Porque los exchanges están obligados por el protocolo blockchain a eliminar los saldos cada año.',
          'Porque el usuario asume riesgo de contraparte (insolvencia, fraude o bloqueo de retiros), generalmente sin seguro bancario estatal de depósitos.',
          'Porque impide conocer el precio de mercado del activo.',
          'Porque los hashes de la blockchain dejan de funcionar si hay intermediarios.',
        ],
        correctIndex: 1,
        explanation:
          'Como evidenció la quiebra de FTX en 2022, cuando un tercero custodia las claves privadas, el cliente pasa a ser un acreedor expuesto a la solvencia y gobernanza de dicha plataforma.',
        conceptTag: 'Riesgo de custodia',
      },
      {
        id: 'q-29-4',
        question: 'Si un token tiene una caída de 50% en su precio de mercado, ¿cuánto debe subir desde ese nivel mínimo para recuperar su valor inicial?',
        options: ['50%', '75%', '100%', '200%'],
        correctIndex: 2,
        explanation:
          'Con d = 0.50: 0.50 / (1 − 0.50) = 1.00 = 100%. Por ejemplo, pasar de $100 a $50 es −50%, pero volver de $50 a $100 requiere duplicar (+100%).',
        conceptTag: 'Asimetría de volatilidad',
      },
    ],
    flashcards: [
      {
        id: 'fc-29-1',
        front: '¿Qué ocurre si una persona pierde su clave privada y su frase semilla en autocustodia?',
        back: 'Pierde de manera irreversible el acceso a los criptoactivos asociados a esa dirección, pues no existe entidad central capaz de restablecer la clave.',
        tag: 'Custodia',
      },
      {
        id: 'fc-29-2',
        front: '¿Cuáles son los tres elementos del llamado trilema de la blockchain?',
        back: 'Descentralización, seguridad y escalabilidad; optimizar simultáneamente los tres en una sola capa base implica fuertes compromisos técnicos.',
        tag: 'Arquitectura',
      },
      {
        id: 'fc-29-3',
        front: '¿Por qué resultan especialmente frágiles las stablecoins puramente algorítmicas?',
        back: 'Porque carecen de respaldo líquido externo pleno y dependen de la confianza continua del mercado; ante retiros masivos pueden entrar en espirales de pérdida de paridad (como Terra/UST en mayo de 2022).',
        tag: 'Stablecoins',
      },
      {
        id: 'fc-29-4',
        front: '¿Qué debe revisarse además del precio unitario al analizar la economía de un token?',
        back: 'Oferta circulante, oferta máxima o valoración totalmente diluida (FDV), tasa de emisión/inflación, calendario de desbloqueos y utilidad económica real.',
        tag: 'Tokenomics',
      },
    ],
    references: [
      {
        author: 'Nakamoto, S.',
        year: '2008',
        title: 'Bitcoin: A Peer-to-Peer Electronic Cash System',
        publisherOrSource: 'Whitepaper técnico original (bitcoin.org)',
        note: 'Documento fundacional que introduce la arquitectura blockchain con Prueba de Trabajo.',
      },
      {
        author: 'Bank for International Settlements (BIS)',
        year: '2022',
        title: 'Annual Economic Report 2022: Chapter III — The Future Monetary System',
        publisherOrSource: 'Basilea: BIS',
        note: 'Evaluación técnica e institucional de limitaciones estructurales de criptoactivos y stablecoins.',
      },
      {
        author: 'U.S. Securities and Exchange Commission (SEC) — Investor.gov',
        year: '2023',
        title: 'Investor Alert: Exercise Caution with Crypto Asset Securities',
        publisherOrSource: 'Washington, D.C.: SEC',
        note: 'Advertencias oficiales sobre volatilidad extrema, falta de protecciones tradicionales y fraudes.',
      },
    ],
    academicNote:
      'ADVERTENCIA IMPORTANTE: Este módulo tiene fines exclusivamente académicos. Los criptoactivos son instrumentos altamente especulativos con riesgo real de pérdida total del capital, riesgos tecnológicos, de custodia y de liquidez, y se encuentran sujetos a normativas legales y fiscales cambiantes según cada país. No constituye asesoría financiera ni recomendación de compra o venta.',
  },

  // ============================================================================
  // MÓDULO 30: ECONOMÍA CONDUCTUAL
  // ============================================================================
  {
    id: 'mod-30',
    number: 30,
    title: 'Economía conductual',
    shortTitle: 'Economía conductual',
    level: 'Intermedio',
    track: 'Economía Global, Riesgos y Ética',
    estimatedMinutes: 35,
    prerequisites: ['mod-01', 'mod-06'],
    relatedLab: 'wealth',
    objectives: [
      'Contrastar los supuestos de racionalidad perfecta del modelo económico clásico con la racionalidad limitada y los sistemas de pensamiento rápido y lento (Kahneman).',
      'Aplicar la Teoría de las Perspectivas (Prospect Theory) y el concepto de aversión a las pérdidas para explicar decisiones reales de consumo, ahorro e inversión.',
      'Reconocer los principales sesgos cognitivos y emocionales en finanzas personales y mercados (exceso de confianza, efecto disposición, contabilidad mental, sesgo del presente y efecto manada).',
      'Diseñar mecanismos prácticos de arquitectura de decisiones y precompromiso (nudges, automatización y reglas escritas) para proteger la salud financiera.',
    ],
    sections: [
      {
        heading: 'De la racionalidad perfecta a la mente real: Sistema 1 y Sistema 2',
        paragraphs: [
          'Durante gran parte del siglo XX, muchos modelos económicos partieron de una simplificación útil llamada Homo economicus: un agente perfectamente racional, con autocontrol impecable, capaz de calcular probabilidades complejas sin sesgos y maximizar su bienestar a lo largo de toda su vida. Aunque este modelo permite derivar puntos de referencia claros, Herbert Simon (Premio Nobel de Economía 1978) señaló que las personas reales operan bajo "racionalidad limitada": disponemos de tiempo, atención y capacidad de cómputo finitos, por lo que recurrimos a atajos mentales llamados heurísticas.',
          'Posteriormente, los psicólogos Daniel Kahneman (Premio Nobel de Economía 2002) y Amos Tversky sistematizaron cómo operan estos atajos y cuándo producen errores sistemáticos y predecibles llamados sesgos cognitivos. En su obra Pensar rápido, pensar despacio (2011), Kahneman popularizó la distinción metafórica entre el Sistema 1 (rápido, automático, intuitivo y emocional) y el Sistema 2 (lento, deliberativo, analítico y costoso en esfuerzo mental).',
          'En decisiones financieras cotidianas —como comprar impulsivamente a crédito, reaccionar con pánico a una noticia bursátil o posponer el ahorro para el retiro— suele tomar el mando el Sistema 1. La economía conductual no sostiene que los seres humanos sean "irracionales" sin remedio, sino que nuestros errores siguen patrones estructurados que pueden diagnosticarse y mitigarse con procesos adecuados.',
        ],
        keyTakeaway:
          'Las heurísticas ahorran energía mental, pero en entornos financieros complejos el pensamiento rápido (Sistema 1) induce sesgos sistemáticos que el análisis deliberado (Sistema 2) debe auditar.',
      },
      {
        heading: 'Teoría de las Perspectivas, aversión a las pérdidas y contabilidad mental',
        paragraphs: [
          'En 1979, Kahneman y Tversky publicaron la Teoría de las Perspectivas (Prospect Theory), uno de los pilares de la economía conductual. Su hallazgo empírico central es que las personas no evalúan resultados según su riqueza final absoluta, sino como ganancias o pérdidas relativas a un punto de referencia (por ejemplo, el precio al que compraron una acción o su salario anterior). Además, la función de valor es asimétrica: la curva es mucho más empinada en el terreno de las pérdidas que en el de las ganancias.',
          'Esta asimetría se conoce como aversión a las pérdidas: psicológicamente, perder $100 duele aproximadamente entre dos y dos veces y media más que el placer que produce ganar $100 (Tversky y Kahneman estimaron un parámetro típico λ ≈ 2.25 en experimentos de laboratorio de 1992). Combinada con la sensibilidad decreciente, la teoría explica un comportamiento paradójico muy frecuente: las personas suelen ser aversas al riesgo cuando enfrentan ganancias seguras, pero se vuelven buscadoras de riesgo extremo cuando intentan evitar materializar una pérdida.',
          'Por su parte, Richard Thaler (Premio Nobel de Economía 2017) documentó la contabilidad mental (mental accounting): aunque el dinero es fungible —un dólar vale igual sin importar su origen—, las personas lo clasifican en "etiquetas" emocionales distintas. Así, alguien puede mantener una deuda costosa de tarjeta de crédito al 24% anual mientras guarda ahorros intocables en una cuenta que rinde 2%, o gastar imprudentemente un bono inesperado ("dinero fácil") que nunca gastaría de su sueldo mensual.',
        ],
        keyTakeaway:
          'Evaluamos el dinero en función de puntos de referencia y sufrimos pérdidas con mucha mayor intensidad que ganancias equivalentes; reconocer la aversión a las pérdidas y la contabilidad mental evita errores costosos.',
      },
      {
        heading: 'Sesgos críticos en inversiones y arquitectura de decisiones (Nudges)',
        paragraphs: [
          'En las finanzas personales y los mercados financieros destacan cinco sesgos especialmente dañinos: (1) el efecto disposición, que impulsa a vender demasiado pronto inversiones ganadoras para "asegurar la alegría" mientras se mantienen indefinidamente activos deteriorados para evitar aceptar el error; (2) el exceso de confianza, que lleva a operar con demasiada frecuencia, pagar más comisiones y subestimar el riesgo; (3) el sesgo de confirmación, consistente en buscar solo opiniones que respalden nuestra postura previa; (4) el efecto manada, que alimenta euforias en burbujas y pánicos en desplomes; y (5) el sesgo del presente (descuento hiperbólico), que hace valorar de forma exagerada la gratificación inmediata frente a metas futuras como el retiro.',
          '¿Cómo defendernos si saber que existe un sesgo no basta para eliminarlo bajo estrés emocional? Richard Thaler y Cass Sunstein (2008) propusieron la arquitectura de decisiones y los "pequeños empujones" (nudges): diseñar el entorno de modo que la opción prudente sea la más sencilla por defecto, sin eliminar la libertad de elección.',
          'En la práctica personal, esto se traduce en herramientas concretas: transferencias automáticas de ahorro el mismo día en que ingresa el salario ("págate a ti primero"), reglas escritas de asignación de activos y rebalanceo periódico antes de que lleguen las turbulencias, periodos de enfriamiento de 48 horas antes de compras o decisiones financieras importantes, y limitar la frecuencia con la que se revisan cotizaciones de corto plazo.',
        ],
        keyTakeaway:
          'La fuerza de voluntad es limitada; la mejor defensa frente a los sesgos conductuales consiste en automatizar el ahorro, establecer reglas previas por escrito y diseñar entornos que reduzcan las decisiones impulsivas.',
      },
    ],
    definitions: [
      {
        term: 'Aversión a las pérdidas',
        definition:
          'Tendencia psicológica documentada por Kahneman y Tversky según la cual el impacto emocional negativo de una pérdida supera sustancialmente el placer de una ganancia monetaria equivalente.',
        category: 'Economía Conductual',
      },
      {
        term: 'Contabilidad mental',
        definition:
          'Hábito cognitivo de categorizar y tratar el dinero de forma diferente según su origen o destino percibido, violando el principio económico de fungibilidad del dinero.',
        category: 'Finanzas Conductuales',
      },
      {
        term: 'Efecto disposición',
        definition:
          'Propensión de muchos inversores a vender prematuramente activos que registran ganancias y retener excesivamente aquellos que acumulan pérdidas por resistencia a realizar la pérdida.',
        category: 'Finanzas Conductuales',
      },
      {
        term: 'Sesgo del presente (descuento hiperbólico)',
        definition:
          'Preferencia desproporcionada por recompensas inmediatas sobre beneficios mayores en el futuro, que genera inconsistencia temporal entre los planes de ahorro y las acciones diarias.',
        category: 'Toma de Decisiones',
      },
    ],
    formulas: [
      {
        name: 'Función de valor de la Teoría de las Perspectivas (Kahneman & Tversky)',
        expression: 'v(x) = x^α  (si x ≥ 0)   |   v(x) = −λ · (−x)^β  (si x < 0)',
        variables: [
          'x = ganancia (x > 0) o pérdida (x < 0) relativa al punto de referencia',
          'λ = coeficiente de aversión a las pérdidas (típicamente λ > 1; estimación clásica ≈ 2.25)',
          'α, β = exponentes de sensibilidad decreciente (entre 0 y 1; estimación clásica ≈ 0.88)',
        ],
        interpretation:
          'Formaliza dos hechos empíricos: la curva es cóncava en ganancias y convexa en pérdidas (sensibilidad decreciente) y mucho más empinada bajo cero (aversión a las pérdidas).',
        limitations:
          'Los parámetros varían ampliamente entre individuos, culturas, contextos emocionales y montos monetarios en juego; describe tendencias promedio, no leyes físicas rígidas.',
      },
      {
        name: 'Descuento cuasi-hiperbólico (modelo β–δ de Laibson)',
        expression: 'VP = u₀ + β · (δ·u₁ + δ²·u₂ + δ³·u₃ + ...)',
        variables: [
          'uₜ = utilidad percibida en el periodo t',
          'δ = factor de descuento exponencial de largo plazo (0 < δ ≤ 1)',
          'β = parámetro de sesgo del presente (0 < β < 1; si β = 1 se recupera el modelo estándar)',
        ],
        interpretation:
          'Un valor de β menor que 1 penaliza de golpe todo lo que ocurre después de "hoy", explicando por qué prometemos empezar a ahorrar o invertir "el próximo mes", pero al llegar ese mes volvemos a postergarlo.',
        limitations:
          'Es una estilización matemática; el autocontrol real también depende de liquidez, estrés financiero, hábitos y contexto social.',
      },
    ],
    numericalExample: {
      title: 'Por qué la aversión a las pérdidas lleva a rechazar apuestas con valor esperado positivo',
      scenario:
        'Ejemplo ilustrativo ficticio (modelo linealizado con α = β = 1 y parámetro de aversión a las pérdidas λ = 2.25): Se ofrece una oportunidad con 50% de probabilidad de ganar $200 y 50% de probabilidad de perder $100.',
      steps: [
        'Paso 1: Calcular el valor monetario esperado objetivo: E[X] = 0.50 × (+$200) + 0.50 × (−$100) = $100 − $50 = +$50.',
        'Paso 2: Evaluar la utilidad psicológica de cada resultado con λ = 2.25: v(+200) = +200; v(−100) = −2.25 × 100 = −225.',
        'Paso 3: Calcular el valor subjetivo esperado: V_subjetivo = 0.50 × (+200) + 0.50 × (−225) = +100 − 112.5 = −12.5.',
      ],
      result: 'Valor monetario esperado = +$50, pero valor subjetivo percibido = −12.5 (rechazo de la oportunidad).',
      insight:
        'Cuando se mira con miopía cada oscilación diaria del mercado, la aversión a las pérdidas puede empujar a evitar portafolios diversificados de largo plazo o a abandonar un plan financiero en el peor momento.',
    },
    chartConfig: {
      title: 'Curva de valor subjetivo (Teoría de las Perspectivas)',
      subtitle: 'Asimetría entre placer de ganancias y dolor de pérdidas (α = β = 0.88, λ = 2.25)',
      kind: 'line',
      primaryLabel: 'Valor psicológico v(x)',
      unit: 'unidades de valor',
      dataNote:
        'Serie ilustrativa teórica calculada exactamente con la parametrización de Tversky y Kahneman (1992): α = β = 0.88 y λ = 2.25 para cambios de riqueza x entre −100 y +100.',
      points: [
        { label: '-$100', value: -129.47 },
        { label: '-$50', value: -70.35 },
        { label: '-$20', value: -31.41 },
        { label: '$0', value: 0 },
        { label: '+$20', value: 13.96 },
        { label: '+$50', value: 31.27 },
        { label: '+$100', value: 57.54 },
      ],
    },
    analogy:
      'El sesgo del presente funciona como poner la alarma del despertador la noche anterior: tu "yo planificador" de las 10 p. m. decide con total lucidez levantarse a las 6 a. m. para hacer ejercicio, pero a las 6 a. m. toma el control tu "yo impaciente" que presiona posponer. Automatizar tus ahorros equivale a colocar el despertador lejos de la cama para que tu plan original prevalezca.',
    caseStudy: {
      title: 'El programa Save More Tomorrow (SMarT) de Thaler y Benartzi',
      classification: 'Caso histórico documentado',
      periodOrContext: 'Implementaciones empresariales desde 1998; publicado en 2004 (Journal of Political Economy)',
      narrative:
        'Muchos trabajadores reconocen que deberían ahorrar más para su jubilación, pero posponen la decisión porque reducir hoy su ingreso disponible se percibe psicológicamente como una pérdida inmediata. Richard Thaler y Shlomo Benartzi diseñaron el programa Save More Tomorrow (SMarT) atacando directamente tres sesgos conductuales: el sesgo del presente (comprometiendo al trabajador con ahorros futuros, no hoy), la aversión a las pérdidas (vinculando los incrementos de ahorro exclusivamente a futuros aumentos salariales, de modo que el sueldo neto nunca bajara) y la inercia del statu quo (manteniendo el aumento automático salvo que el empleado optara por salir). En la primera implementación documentada en una empresa manufacturera estadounidense entre 1998 y 2002, los participantes que adoptaron el plan elevaron sus tasas promedio de contribución para el retiro desde aproximadamente 3.5% hasta más de 13% en cuatro aumentos salariales sucesivos.',
      lessons: [
        'Alinear el diseño de productos financieros con la psicología real suele ser mucho más efectivo que depender únicamente de campañas informativas o fuerza de voluntad.',
        'Comprometer por adelantado una parte de los aumentos futuros de ingresos neutraliza el dolor inmediato de ahorrar.',
        'La inercia puede convertirse en una aliada poderosa cuando la opción predeterminada y automática favorece la salud financiera.',
      ],
    },
    commonMistakes: [
      'Creer que estudiar economía conductual nos vuelve inmunes a los sesgos; incluso los expertos cometen sesgos si deciden sin listas de verificación ni reglas previas.',
      'Mantener inversiones de mala calidad o proyectos fracasados únicamente por el "costo hundido" ya desembolsado, en lugar de evaluar las perspectivas futuras reales.',
      'Revisar el saldo de inversiones de largo plazo todos los días o cada hora, amplificando la llamada "aversión miope a las pérdidas" ante el ruido normal del mercado.',
    ],
    summary: [
      'Las decisiones económicas reales están condicionadas por racionalidad limitada, heurísticas y la interacción entre el pensamiento rápido (Sistema 1) y el deliberado (Sistema 2).',
      'La Teoría de las Perspectivas demuestra que evaluamos ganancias y pérdidas frente a puntos de referencia y que las pérdidas pesan psicológicamente mucho más que las ganancias equivalentes.',
      'Sesgos como la contabilidad mental, el efecto disposición, el exceso de confianza y el sesgo del presente explican errores recurrentes en ahorro, endeudamiento e inversión.',
      'La arquitectura de decisiones (automatización del ahorro, reglas escritas de rebalanceo y precompromisos) transforma el conocimiento conductual en mejores resultados prácticos.',
    ],
    practicalExercise: {
      prompt:
        'Usando un modelo pedagógico lineal de aversión a las pérdidas donde cada dólar perdido duele 2.25 veces más que un dólar ganado (λ = 2.25), si un inversor enfrenta 50% de probabilidad de perder $400 y 50% de probabilidad de ganar un monto G, ¿cuál es la ganancia mínima G (en USD) que hace que el valor subjetivo esperado sea exactamente igual a 0?',
      inputLabel: 'Ganancia mínima G para indiferencia',
      unit: 'USD',
      expectedValue: 900,
      tolerance: 1,
      hint: 'Plantea 0.50 × G + 0.50 × (−2.25 × 400) = 0 y despeja G.',
      solutionSteps: [
        'Paso 1: Calcular la desutilidad de perder $400 con λ = 2.25: v(−400) = −2.25 × 400 = −900.',
        'Paso 2: Igualar el valor subjetivo esperado a cero: 0.50 × G + 0.50 × (−900) = 0.',
        'Paso 3: Despejar G: 0.50 × G = 450 ⇒ G = 900 USD.',
      ],
    },
    quiz: [
      {
        id: 'q-30-1',
        question: '¿Qué ilustra el caso de alguien que conserva ahorros ganando 2% anual mientras mantiene una deuda rotativa de tarjeta de crédito al 22% anual sin usar esos ahorros para liquidarla?',
        options: [
          'Arbitraje financiero óptimo libre de riesgo.',
          'Contabilidad mental (tratar distintas "etiquetas" de dinero como si no fueran fungibles).',
          'Aplicación estricta de la teoría de la ventaja comparativa.',
          'Maximización de la ecuación de Fisher.',
        ],
        correctIndex: 1,
        explanation:
          'Aunque financieramente el dinero es fungible y pagar la deuda al 22% genera un ahorro neto enorme (dejando intacto solo un fondo de emergencia razonable), la contabilidad mental separa emocionalmente "mi ahorro" de "mi deuda".',
        conceptTag: 'Contabilidad mental',
      },
      {
        id: 'q-30-2',
        question: 'En finanzas conductuales, ¿en qué consiste el efecto disposición?',
        options: [
          'Invertir únicamente en bonos gubernamentales de corto plazo.',
          'Vender con rapidez las inversiones que suben de precio y retener demasiado tiempo las que acumulan pérdidas.',
          'Diversificar equitativamente entre todos los sectores de la economía.',
          'Automatizar aportes mensuales independientemente del nivel del mercado.',
        ],
        correctIndex: 1,
        explanation:
          'Impulsado por la aversión a realizar pérdidas y el deseo de asegurar ganancias pequeñas, el efecto disposición suele empeorar rendimientos y eficiencia fiscal.',
        conceptTag: 'Efecto disposición',
      },
      {
        id: 'q-30-3',
        question: '¿Por qué el programa Save More Tomorrow (Thaler y Benartzi) vinculó el incremento del ahorro a futuros aumentos de salario?',
        options: [
          'Para evitar que el trabajador experimentara una caída en su salario neto actual (aversión a las pérdidas) y sortear el sesgo del presente.',
          'Porque la ley prohibía ahorrar antes de recibir un ascenso laboral.',
          'Para incrementar el costo de comisiones bancarias de los empleados.',
          'Porque los aumentos salariales no están sujetos a impuestos.',
        ],
        correctIndex: 0,
        explanation:
          'Al comprometer una fracción del incremento salarial futuro, el trabajador nunca ve reducirse su cheque mensual actual y toma la decisión desde su "yo planificador".',
        conceptTag: 'Arquitectura de decisiones',
      },
      {
        id: 'q-30-4',
        question: 'Según la Teoría de las Perspectivas, cuando las personas evalúan resultados financieros tienden principalmente a:',
        options: [
          'Calcular la utilidad total sobre toda su riqueza vitalicia sin importar el precio de compra.',
          'Ignorar por completo las pérdidas menores al 50% del patrimonio.',
          'Reaccionar a ganancias y pérdidas relativas a un punto de referencia, con mayor sensibilidad ante pérdidas.',
          'Preferir siempre una apuesta incierta frente a una ganancia segura de igual valor esperado.',
        ],
        correctIndex: 2,
        explanation:
          'La dependencia del punto de referencia y la aversión a las pérdidas son dos pilares empíricos centrales de Kahneman y Tversky (1979).',
        conceptTag: 'Teoría de las Perspectivas',
      },
    ],
    flashcards: [
      {
        id: 'fc-30-1',
        front: '¿Qué diferencia al Sistema 1 del Sistema 2 según Daniel Kahneman?',
        back: 'El Sistema 1 es rápido, automático, intuitivo y propenso a sesgos; el Sistema 2 es lento, analítico, requiere esfuerzo deliberado y supervisa decisiones complejas.',
        tag: 'Psicología cognitiva',
      },
      {
        id: 'fc-30-2',
        front: '¿Qué es la falacia del costo hundido (sunk cost fallacy)?',
        back: 'Continuar invirtiendo tiempo o dinero en una opción mala solo por lo ya gastado en el pasado, en lugar de decidir según los costos y beneficios marginales futuros.',
        tag: 'Sesgos',
      },
      {
        id: 'fc-30-3',
        front: '¿Qué es un nudge (pequeño empujón) en economía conductual?',
        back: 'Un ajuste en la arquitectura de decisiones (como opciones por defecto o automatización) que facilita comportamientos prudentes de forma predecible sin prohibir alternativas.',
        tag: 'Nudges',
      },
      {
        id: 'fc-30-4',
        front: '¿Qué significa la "aversión miope a las pérdidas" en inversión?',
        back: 'Combinar aversión a las pérdidas con evaluaciones demasiado frecuentes del portafolio, haciendo que el ruido diario genere pánico y decisiones dañinas para el largo plazo.',
        tag: 'Inversión',
      },
    ],
    references: [
      {
        author: 'Kahneman, D., & Tversky, A.',
        year: '1979',
        title: 'Prospect Theory: An Analysis of Decision under Risk',
        publisherOrSource: 'Econometrica, 47(2), 263–291',
        note: 'Artículo fundacional de la economía y finanzas conductuales modernas.',
      },
      {
        author: 'Kahneman, D.',
        year: '2011',
        title: 'Thinking, Fast and Slow (Pensar rápido, pensar despacio)',
        publisherOrSource: 'Farrar, Straus and Giroux / Debate',
        note: 'Síntesis integral sobre heurísticas, sesgos cognitivos y sistemas de pensamiento.',
      },
      {
        author: 'Thaler, R. H., & Sunstein, C. R.',
        year: '2008',
        title: 'Nudge: Improving Decisions About Health, Wealth, and Happiness',
        publisherOrSource: 'Yale University Press',
        note: 'Marco aplicado sobre arquitectura de decisiones, ahorro previsional y política pública.',
      },
    ],
    academicNote:
      'Módulo educativo basado en investigación publicada en economía y psicología conductual. Reconocer sesgos mejora la disciplina de decisión, pero no elimina los riesgos inherentes de los mercados ni garantiza resultados financieros futuros.',
  },

  // ============================================================================
  // MÓDULO 31: HISTORIA DE LAS CRISIS FINANCIERAS
  // ============================================================================
  {
    id: 'mod-31',
    number: 31,
    title: 'Historia de las crisis financieras',
    shortTitle: 'Crisis financieras',
    level: 'Avanzado',
    track: 'Economía Global, Riesgos y Ética',
    estimatedMinutes: 40,
    prerequisites: ['mod-05', 'mod-27'],
    relatedLab: 'stock-market',
    objectives: [
      'Comprender la anatomía recurrente de las crisis financieras a través del modelo Kindleberger-Minsky (expansión crediticia, euforia, sobreapalancamiento, detonante y pánico).',
      'Analizar causas y mecanismos de transmisión en tres hitos históricos documentados: el crac de 1929 y la Gran Depresión, la crisis asiática de 1997–1998 y la crisis financiera global de 2008.',
      'Cuantificar cómo el apalancamiento financiero amplifica pequeñas caídas en el valor de los activos hasta provocar insolvencia bancaria.',
      'Evaluar el papel de las instituciones estabilizadoras (prestamista de última instancia, regulación prudencial y seguro de depósitos) junto con el dilema del riesgo moral.',
    ],
    sections: [
      {
        heading: 'Anatomía de una crisis: el ciclo Kindleberger-Minsky y el mito de "esta vez es diferente"',
        paragraphs: [
          'En su investigación histórica de ocho siglos de crisis bancarias, soberanas y cambiarias, Carmen Reinhart y Kenneth Rogoff (2009) resumieron el error intelectual más repetido en finanzas en una frase célebre: "Esta vez es diferente" (This Time Is Different). Cada auge crediticio suele justificarse con la creencia de que una nueva tecnología, una reforma financiera o un periodo prolongado de estabilidad han vuelto obsoletos los límites tradicionales de deuda y valoración.',
          'El historiador económico Charles Kindleberger, apoyándose en la hipótesis de inestabilidad financiera de Hyman Minsky, describió un patrón recurrente en cinco fases: primero ocurre un "desplazamiento" (una innovación, apertura comercial o tasas de interés bajas que generan nuevas oportunidades); le sigue una expansión rápida del crédito que infla los precios de activos como acciones o inmuebles; luego aparece la euforia especulativa, donde los participantes compran activos no por sus flujos futuros sino esperando revenderlos más caros; posteriormente llega una señal de alerta o detonante que frena el financiamiento; y finalmente estalla el pánico, con ventas forzadas (fire sales) y contracción abrupta del crédito.',
          'El amplificador común a casi todas las crisis sistémicas no es simplemente que los precios de los activos caigan, sino la combinación de alto apalancamiento (mucha deuda frente a poco capital propio) y descalce de plazos o monedas (financiarse a muy corto plazo o en moneda extranjera para mantener activos ilíquidos o de largo plazo).',
        ],
        keyTakeaway:
          'Las crisis cambian de vestimenta tecnológica o financiera, pero repiten una estructura reconocible: expansión excesiva del crédito, apalancamiento elevado, descalces de liquidez y reversión súbita de la confianza.',
      },
      {
        heading: 'Tres hitos históricos documentados: 1929, 1997 y 2008',
        paragraphs: [
          '1) El crac de octubre de 1929 y la Gran Depresión (1929–1933): Tras una década de auge económico y especulación bursátil financiada con compras a margen (préstamos con bajo respaldo propio), la Bolsa de Nueva York se desplomó en octubre de 1929. Sin embargo, el desplome bursátil se transformó en una catástrofe económica global por una cadena de fallos institucionales y de política: oleadas de corridas y quiebras bancarias en Estados Unidos sin seguro federal de depósitos (hasta la creación de la FDIC en 1933), contracción severa de la oferta monetaria documentada por Milton Friedman y Anna Schwartz (1963), rigidez del patrón oro internacional y medidas proteccionistas como la Ley Arancelaria Smoot-Hawley de 1930, que agravaron el desplome del comercio mundial.',
          '2) La crisis financiera asiática (1997–1998): Economías dinámicas del Sudeste Asiático (como Tailandia, Indonesia y Corea del Sur) habían atraído fuertes flujos de capital externo de corto plazo denominados en dólares bajo regímenes de tipo de cambio fijo o cuasifijo. Cuando se acumularon déficits en cuenta corriente y burbujas inmobiliarias, el ataque especulativo obligó a Tailandia a dejar flotar el baht el 2 de julio de 1997. La brusca depreciación multiplicó en moneda local el valor de las deudas externas en dólares de bancos y empresas cuyos ingresos eran locales (descalce cambiario), desencadenando contagio regional, contracciones económicas severas y programas de ajuste del FMI.',
          '3) La crisis financiera global de 2008: Se gestó en el mercado hipotecario estadounidense de alto riesgo (subprime), alimentado por estándares crediticios relajados, titulización compleja de hipotecas en productos estructurados (MBS y CDO) con calificaciones crediticias excesivamente optimistas y entidades altamente apalancadas financiadas en mercados mayoristas de corto plazo. Al caer los precios de la vivienda desde 2006–2007 y subir la morosidad, la opacidad sobre quién cargaba las pérdidas paralizó el crédito interbancario y culminó en la quiebra de Lehman Brothers el 15 de septiembre de 2008, provocando la recesión global más severa desde los años treinta.',
        ],
        keyTakeaway:
          '1929 mostró el peligro de la contracción monetaria y corridas bancarias sin red de seguridad; 1997 evidenció el riesgo letal del descalce cambiario bajo paridades fijas; 2008 expuso cómo el apalancamiento extremo y la opacidad crediticia generan contagio global.',
      },
      {
        heading: 'Defensas institucionales, regulación prudencial y riesgo moral',
        paragraphs: [
          'Cada gran crisis dejó reformas institucionales diseñadas para contener la siguiente. La experiencia de los años treinta impulsó el seguro de depósitos, la separación y supervisión de mercados de valores (como la creación de la SEC en 1934) y la consolidación del rol de los bancos centrales como prestamistas de última instancia —siguiendo la regla clásica de Walter Bagehot (1873): prestar con amplitud a instituciones solventes pero ilíquidas contra garantías adecuadas y a una tasa penalizadora.',
          'Tras la crisis de 2008 se aprobaron reformas regulatorias internacionales como los Acuerdos de Basilea III, que elevaron los requisitos mínimos de capital de alta calidad (CET1), introdujeron colchones contracíclicos, límites directos al apalancamiento y ratios obligatorios de liquidez (LCR y NSFR), junto con pruebas periódicas de estrés bancario (stress tests) y legislación como la Ley Dodd-Frank (2010) en Estados Unidos.',
          'Aun así, persiste una tensión estructural conocida como riesgo moral (moral hazard): si las grandes instituciones perciben que serán rescatadas por ser "demasiado grandes para quebrar" (too big to fail), pueden asumir riesgos excesivos en tiempos de bonanza sabiendo que las ganancias son privadas y parte de las pérdidas podrían socializarse. Por ello, la estabilidad financiera requiere supervisión constante también sobre la intermediación no bancaria (banca en la sombra).',
        ],
        keyTakeaway:
          'Los colchones de capital, los límites de apalancamiento y el prestamista de última instancia amortiguan los pánicos, pero deben equilibrarse siempre para evitar incentivos perversos de riesgo moral.',
      },
    ],
    definitions: [
      {
        term: 'Apalancamiento financiero bancario',
        definition:
          'Razón entre los activos totales de una institución y su patrimonio neto (capital propio); cuanto mayor es, más pequeña es la caída de activos necesaria para provocar insolvencia.',
        category: 'Estabilidad Financiera',
      },
      {
        term: 'Descalce cambiario y de plazos',
        definition:
          'Vulnerabilidad que surge cuando una entidad se financia a corto plazo o en moneda extranjera para respaldar activos ilíquidos de largo plazo o ingresos en moneda local.',
        category: 'Riesgo Sistémico',
      },
      {
        term: 'Prestamista de última instancia',
        definition:
          'Función del banco central consistente en proveer liquidez de emergencia al sistema financiero durante pánicos para evitar que problemas temporales de liquidez destruyan entidades solventes.',
        category: 'Banca Central',
      },
      {
        term: 'Riesgo moral (moral hazard)',
        definition:
          'Incentivo de un agente o institución a asumir riesgos excesivos porque espera que los costos de un desenlace adverso sean absorbidos total o parcialmente por un tercero (como el Estado).',
        category: 'Regulación Financiera',
      },
    ],
    formulas: [
      {
        name: 'Razón de apalancamiento financiero',
        expression: 'Apalancamiento = Activos Totales / Patrimonio Neto',
        variables: [
          'Activos Totales = valor contable o de mercado del conjunto de préstamos, valores y efectivo',
          'Patrimonio Neto = capital propio que actúa como colchón absorbente de pérdidas (Activos − Pasivos)',
        ],
        interpretation:
          'Un apalancamiento de 20x significa que por cada $1 de capital propio existen $20 de activos (financiados con $19 de deuda), dejando un colchón de capital de solo 5%.',
        limitations:
          'No distingue entre activos líquidos de bajo riesgo (como bonos del Tesoro a corto plazo) y activos ilíquidos riesgosos; por eso Basilea III combina esta razón simple con activos ponderados por riesgo.',
      },
      {
        name: 'Impacto porcentual del apalancamiento sobre el patrimonio',
        expression: '%ΔPatrimonio = (%ΔActivos) × Apalancamiento',
        variables: [
          '%ΔActivos = variación porcentual en el valor de los activos totales',
          'Apalancamiento = Activos Totales / Patrimonio Neto inicial',
        ],
        interpretation:
          'Cuantifica la amplificación de ganancias y pérdidas: si %ΔActivos = −(1 / Apalancamiento), el patrimonio queda reducido a cero.',
        limitations:
          'Asume que el valor nominal de los pasivos permanece fijo y no refleja pérdidas adicionales por ventas forzadas, llamadas de margen ni costos de quiebra.',
      },
    ],
    numericalExample: {
      title: 'Cómo un apalancamiento de 30x convierte una caída del 4% en insolvencia',
      scenario:
        'Ejemplo ilustrativo ficticio (estructura similar a bancos de inversión previos a 2008): Una entidad financiera posee $30,000 millones en activos, financiados con $29,000 millones en deuda y $1,000 millones en patrimonio neto. Una caída inmobiliaria reduce el valor de sus activos en apenas 4%.',
      steps: [
        'Paso 1: Calcular el apalancamiento inicial: 30,000 / 1,000 = 30x (ratio de capital = 1,000 / 30,000 = 3.33%).',
        'Paso 2: Calcular la pérdida monetaria de activos: 4% × $30,000 millones = $1,200 millones.',
        'Paso 3: Calcular el nuevo patrimonio neto: $1,000 millones − $1,200 millones = −$200 millones (o usando la fórmula: −4% × 30 = −120% del patrimonio).',
      ],
      result: 'Patrimonio neto cae a −$200 millones: la entidad se vuelve técnicamente insolvente ante una caída de solo 4% en sus activos.',
      insight:
        'Con apalancamiento de 30x, basta un deterioro de 3.33% en los activos para borrar por completo el capital propio; esto explica por qué crisis en un segmento específico pueden derribar grandes instituciones en días.',
    },
    chartConfig: {
      title: 'Colchón de absorción de pérdidas según nivel de apalancamiento',
      subtitle: 'Caída porcentual de activos que agota el 100% del patrimonio neto',
      kind: 'bar',
      primaryLabel: 'Caída máxima de activos soportable (%)',
      unit: '%',
      dataNote:
        'Relación matemática exacta de balance derivada de Colchón (%) = 100 / Apalancamiento. Es un modelo contable ilustrativo (no corresponde a una entidad real específica).',
      points: [
        { label: '5x', value: 20 },
        { label: '10x', value: 10 },
        { label: '15x', value: 6.67 },
        { label: '20x', value: 5 },
        { label: '30x', value: 3.33 },
      ],
    },
    analogy:
      'El apalancamiento extremo es como caminar por una cornisa estrecha cargando una mochila pesada: mientras no haya viento, avanzas más rápido que quien camina por la acera; pero la más mínima ráfaga de aire que apenas despeinaría a los demás te hace perder el equilibrio de manera irreversible.',
    caseStudy: {
      title: 'La quiebra de Lehman Brothers y el congelamiento del crédito global (2008)',
      classification: 'Caso histórico documentado',
      periodOrContext: 'Septiembre de 2008 (Crisis Financiera Global)',
      narrative:
        'Tras años de expansión del mercado inmobiliario estadounidense y titularización masiva de hipotecas subprime, los precios de vivienda comenzaron a descender y la morosidad aumentó con fuerza desde 2007. Lehman Brothers, un banco de inversión con más de 150 años de historia, acumulaba fuerte exposición a activos inmobiliarios ilíquidos respaldada por un apalancamiento muy elevado y financiamiento de corto plazo en el mercado repo que debía renovarse día a día. Al perder la confianza de sus contrapartes y no concretarse un rescate público ni una adquisición privada, Lehman se declaró en bancarrota el 15 de septiembre de 2008 —la mayor quiebra corporativa documentada en la historia de EE. UU.—. El suceso desencadenó pérdidas en fondos del mercado monetario, parálisis del crédito interbancario mundial y una profunda contracción económica, obligando a intervenciones extraordinarias de la Reserva Federal, otros bancos centrales y tesoros nacionales, así como a la reforma global Basilea III.',
      lessons: [
        'Financiar activos ilíquidos de largo plazo con deuda mayorista renovable a un día crea un riesgo extremo de corrida financiera.',
        'La complejidad y opacidad de instrumentos estructurados amplifican el pánico porque ninguna entidad sabe qué contraparte es solvente.',
        'El fortalecimiento de capital propio, reservas de liquidez y transparencia contable en tiempos de calma es la única prevención real contra contagios sistémicos.',
      ],
    },
    commonMistakes: [
      'Creer que las crisis financieras son accidentes imprevisibles puramente aleatorios, ignorando señales cuantificables previas como crecimiento acelerado del crédito privado, deterioro de estándares de préstamo y apalancamiento extremo.',
      'Confundir una corrección bursátil normal con una crisis bancaria sistémica: las caídas de mercado más destructivas para la economía real ocurren cuando se paraliza el sistema de crédito y pagos.',
      'Asumir que porque una innovación financiera ha funcionado bien durante cinco años de bonanza, "esta vez es diferente" y el riesgo de ciclo ha desaparecido.',
    ],
    summary: [
      'El patrón histórico de crisis (Kindleberger-Minsky) combina crédito abundante, euforia de precios, sobreapalancamiento y reversión brusca de liquidez.',
      'Los episodios de 1929, 1997 y 2008 evidencian respectivamente los riesgos de contracción monetaria/corridas, descalce cambiario y opacidad financiera apalancada.',
      'Matemáticamente, un apalancamiento de N veces implica que una pérdida de activos de 1/N borra la totalidad del patrimonio neto.',
      'La estabilidad financiera depende de regulación prudencial contracíclica (como Basilea III), supervisión del sistema no bancario y contención del riesgo moral.',
    ],
    practicalExercise: {
      prompt:
        'Una entidad financiera ficticia posee activos totales por $20,000 millones y un patrimonio neto de $800 millones (financiando los $19,200 millones restantes con deuda). ¿Qué caída porcentual mínima en el valor total de sus activos (en %, expresada como número positivo) basta para extinguir completamente su patrimonio neto?',
      inputLabel: 'Caída porcentual mínima de activos',
      unit: '%',
      expectedValue: 4,
      tolerance: 0.05,
      hint: 'Calcula el ratio de capital (Patrimonio / Activos) × 100, o bien 100 / Apalancamiento.',
      solutionSteps: [
        'Paso 1: Calcular el apalancamiento: 20,000 / 800 = 25x.',
        'Paso 2: Calcular el colchón de capital sobre activos: (800 / 20,000) × 100 = 4% (equivalente a 100 / 25 = 4%).',
        'Paso 3: Verificación: una caída de 4% en $20,000 millones equivale a $800 millones de pérdida, dejando el patrimonio neto en $0.',
      ],
    },
    quiz: [
      {
        id: 'q-31-1',
        question: '¿Cuál fue un mecanismo central que agravó la crisis financiera asiática de 1997–1998 tras el abandono de los tipos de cambio fijos?',
        options: [
          'El descalce cambiario: bancos y empresas endeudados en dólares con ingresos en monedas locales sufrieron un salto abrupto en el peso real de sus deudas.',
          'La abolición mundial del comercio marítimo internacional.',
          'Una hiperinflación previa del dólar estadounidense superior al 500%.',
          'La inexistencia de deuda privada en los países del Sudeste Asiático.',
        ],
        correctIndex: 0,
        explanation:
          'Cuando el baht tailandés y otras monedas asiáticas se depreciaron bruscamente en 1997, el valor en moneda local de las deudas externas en dólares se disparó, llevando a insolvencia a empresas y bancos.',
        conceptTag: 'Crisis asiática 1997',
      },
      {
        id: 'q-31-2',
        question: '¿Qué combinación estructural explica por qué la crisis subprime estadounidense de 2007–2008 se convirtió en una crisis financiera global?',
        options: [
          'Prohibición total del crédito hipotecario desde el año 2000.',
          'Ausencia absoluta de bancos centrales en Europa y Estados Unidos.',
          'Apalancamiento muy alto, financiamiento mayorista de corto plazo y titulización opaca distribuida globalmente.',
          'Una caída simultánea de los aranceles industriales al 0%.',
        ],
        correctIndex: 2,
        explanation:
          'Los activos respaldados por hipotecas subprime fueron empaquetados y distribuidos en balances globales altamente apalancados; la incertidumbre sobre las pérdidas congeló el mercado interbancario mundial.',
        conceptTag: 'Crisis global 2008',
      },
      {
        id: 'q-31-3',
        question: 'Si una institución bancaria opera con un apalancamiento de 20x, ¿qué pérdida porcentual en sus activos equivale a perder el 100% de su patrimonio neto?',
        options: ['20%', '10%', '5%', '2%'],
        correctIndex: 2,
        explanation:
          'Con apalancamiento de 20x, el patrimonio neto representa 1/20 = 5% de los activos totales; una caída de 5% en los activos absorbe todo el patrimonio.',
        conceptTag: 'Apalancamiento bancario',
      },
      {
        id: 'q-31-4',
        question: '¿Qué establece en esencia la regla clásica de Bagehot (1873) para un prestamista de última instancia durante un pánico financiero?',
        options: [
          'Dejar quebrar a todo el sistema de pagos para purgar la liquidez.',
          'Prestar con amplitud a entidades solventes pero ilíquidas, exigiendo buenas garantías y cobrando una tasa penalizadora.',
          'Regalar capital sin condiciones ni garantías a entidades insolventes.',
          'Fijar por decreto los precios de todas las acciones bursátiles.',
        ],
        correctIndex: 1,
        explanation:
          'La regla de Bagehot busca detener corridas por iliquidez sin premiar la irresponsabilidad ni subsidiar indefinidamente entidades insolventes.',
        conceptTag: 'Prestamista de última instancia',
      },
    ],
    flashcards: [
      {
        id: 'fc-31-1',
        front: '¿Qué resume la expresión "Esta vez es diferente" en la obra de Reinhart y Rogoff (2009)?',
        back: 'La ilusión recurrente durante auges crediticios de que nuevos factores tecnológicos o financieros han superado los límites históricos de endeudamiento y valoración.',
        tag: 'Historia financiera',
      },
      {
        id: 'fc-31-2',
        front: '¿Por qué la caída bursátil de 1929 derivó en la Gran Depresión de 1929–1933?',
        back: 'Por oleadas de quiebras bancarias sin seguro de depósitos, contracción severa de la oferta monetaria, rigidez del patrón oro y guerras arancelarias proteccionistas.',
        tag: 'Crisis 1929',
      },
      {
        id: 'fc-31-3',
        front: '¿Qué reformas clave introdujeron los Acuerdos de Basilea III tras la crisis de 2008?',
        back: 'Mayores exigencias de capital de alta calidad, colchones contracíclicos, un límite explícito al apalancamiento y estándares mínimos de liquidez (LCR y NSFR).',
        tag: 'Regulación',
      },
      {
        id: 'fc-31-4',
        front: '¿Qué significa el dilema "demasiado grande para quebrar" (too big to fail)?',
        back: 'El riesgo moral que surge cuando instituciones sistémicas esperan ser rescatadas por el Estado ante una crisis, lo que puede incentivarlas a asumir riesgos excesivos.',
        tag: 'Riesgo moral',
      },
    ],
    references: [
      {
        author: 'Reinhart, C. M., & Rogoff, K. S.',
        year: '2009',
        title: 'This Time Is Different: Eight Centuries of Financial Folly',
        publisherOrSource: 'Princeton University Press',
        note: 'Estudio empírico histórico sobre crisis bancarias, cambiarias, inflacionarias y soberanas.',
      },
      {
        author: 'Kindleberger, C. P., & Aliber, R. Z.',
        year: '2011',
        title: 'Manias, Panics, and Crashes: A History of Financial Crises (6.ª ed.)',
        publisherOrSource: 'Palgrave Macmillan',
        note: 'Análisis clásico de la anatomía recurrente de burbujas y pánicos financieros.',
      },
      {
        author: 'Financial Crisis Inquiry Commission (FCIC)',
        year: '2011',
        title: 'The Financial Crisis Inquiry Report',
        publisherOrSource: 'Washington, D.C.: U.S. Government Printing Office',
        note: 'Investigación oficial documentada de las causas de la crisis financiera de 2008.',
      },
    ],
    academicNote:
      'Síntesis histórica y analítica basada en hechos fechados y literatura económica verificada. El estudio de crisis pasadas mejora la comprensión del riesgo sistémico, pero no permite predecir con certeza fechas de futuras caídas ni constituye asesoría de inversión.',
  },

  // ============================================================================
  // MÓDULO 32: ECONOMÍA ECUATORIANA Y DOLARIZACIÓN
  // ============================================================================
  {
    id: 'mod-32',
    number: 32,
    title: 'Economía ecuatoriana y dolarización',
    shortTitle: 'Ecuador y dolarización',
    level: 'Intermedio',
    track: 'Economía Global, Riesgos y Ética',
    estimatedMinutes: 35,
    prerequisites: ['mod-05', 'mod-27'],
    relatedLab: 'economics',
    objectives: [
      'Explicar el contexto histórico documentado que condujo a la adopción oficial del dólar estadounidense en Ecuador en enero de 2000.',
      'Analizar cómo operan los mecanismos monetarios, bancarios y fiscales cuando un país carece de moneda propia y de capacidad de emisión monetaria.',
      'Evaluar el papel de las exportaciones, las remesas, la inversión extranjera y el endeudamiento como fuentes reales de liquidez en una economía dolarizada.',
      'Interpretar el indicador de riesgo país (EMBI) en puntos básicos y calcular su impacto directo en el costo de financiamiento soberano y corporativo.',
    ],
    sections: [
      {
        heading: 'Origen histórico: la crisis de 1998–1999 y la adopción del dólar en enero de 2000',
        paragraphs: [
          'A finales de la década de 1990, la economía ecuatoriana enfrentó una convergencia de choques externos y fragilidades internas: los graves daños productivos del fenómeno de El Niño (1997–1998), la fuerte caída internacional del precio del petróleo en 1998, déficits fiscales persistentes y debilidades en la supervisión bancaria. La pérdida de confianza desencadenó salidas de capital y corridas de depósitos que desembocaron en el feriado bancario decretado en marzo de 1999 y el congelamiento temporal de fondos, acompañados de una depreciación acelerada del sucre y una inflación anual muy elevada.',
          'Ante el riesgo de hiperinflación y el deterioro acelerado de la demanda de sucres, el gobierno anunció el 9 de enero de 2000 la adopción oficial del dólar estadounidense como moneda de curso legal. En marzo de 2000 se aprobó la Ley para la Transformación Económica del Ecuador, estableciendo el tipo de cambio de conversión definitiva en 25,000 sucres por 1 dólar estadounidense. Con esta reforma, Ecuador se convirtió en una de las economías más grandes del mundo en operar bajo dolarización oficial plena.',
          'Con el paso de los años, el esquema logró un resultado ampliamente reconocido en la literatura económica: ancló las expectativas inflacionarias de largo plazo hacia niveles convergentes con la inflación internacional, eliminó el riesgo cambiario frente al dólar y otorgó estabilidad nominal a salarios, ahorros y contratos financieros. Al mismo tiempo, la literatura técnica (como estudios del Banco Central del Ecuador y del FMI) subraya que la dolarización no resuelve por sí sola problemas estructurales de productividad, diversificación exportadora o sostenibilidad fiscal.',
        ],
        keyTakeaway:
          'La dolarización oficial adoptada en enero de 2000 (a 25,000 sucres por dólar) estabilizó el marco nominal y contuvo la inflación tras la crisis de 1999, pero trasladó el peso del ajuste macroeconómico a la disciplina fiscal y la competitividad real.',
      },
      {
        heading: 'Mecanismos monetarios y fiscales bajo dolarización oficial',
        paragraphs: [
          'En una economía con moneda propia, el banco central puede emitir dinero para financiar liquidez de emergencia, fijar tasas de interés de política monetaria o dejar depreciar la moneda ante una caída de exportaciones. Bajo dolarización oficial plena, el país renuncia a la emisión de papel moneda (solo acuña moneda fraccionaria respaldada) y cede el señoreaje (el beneficio de emitir billetes) al país emisor —Estados Unidos—. Como resultado, las condiciones monetarias globales fijadas por la Reserva Federal influyen directamente en las tasas internacionales de referencia.',
          'En este marco, el Banco Central del Ecuador (BCE) no puede imprimir dólares de la nada para actuar como prestamista ilimitado de última instancia. La solidez del sistema financiero depende, por tanto, de reservas internacionales líquidas que respalden adecuadamente los pasivos del BCE (incluyendo encajes bancarios), de fondos de liquidez y seguro de depósitos bien fondeados (como la COSEDE y el Fondo de Liquidez) y de una supervisión bancaria prudencial rigurosa.',
          'Por el lado fiscal, el Estado tampoco puede cubrir déficits presupuestarios mediante emisión monetaria inflacionaria. Todo déficit fiscal debe financiarse con recursos genuinos: recaudación tributaria, ingresos petroleros o de empresas públicas, emisión de deuda interna o externa, préstamos de organismos multilaterales o venta de activos. Cuando el gasto rígido supera los ingresos permanentes durante caídas de precios de materias primas, la falta de ahorro contracíclico presiona el endeudamiento y la liquidez interna.',
        ],
        keyTakeaway:
          'Sin emisión monetaria propia ni posibilidad de devaluar, la sostenibilidad de la dolarización exige cuentas fiscales ordenadas, reservas internacionales sólidas y mejoras reales de productividad.',
      },
      {
        heading: 'Fuentes de liquidez externa y lectura técnica del riesgo país (EMBI)',
        paragraphs: [
          'Dado que el dólar no se emite localmente, la cantidad de circulante y la expansión del crédito en una economía dolarizada dependen de la entrada neta de divisas a través de la balanza de pagos. Las fuentes principales para Ecuador incluyen las exportaciones petroleras y no petroleras (destacando históricamente productos como camarón, banano, cacao y elaborados, flores naturales, atún y minería), las remesas enviadas por migrantes ecuatorianos en el exterior, la inversión extranjera directa (IED), el turismo receptivo y el financiamiento neto externo (multilateral o de mercado). Cuando salen más dólares por importaciones, servicio de deuda y fuga de capitales de los que ingresan, la liquidez interna se contrae.',
          'Para medir cómo perciben los mercados internacionales la probabilidad de cumplimiento de la deuda soberana en dólares, se emplea habitualmente el indicador EMBI (Emerging Markets Bond Index, calculado por J.P. Morgan), conocido popularmente como "riesgo país". El EMBI se expresa en puntos básicos (pb), donde 100 puntos básicos equivalen exactamente a 1 punto porcentual (1%). Mide el diferencial (spread) de rendimiento que exigen los inversionistas por bonos soberanos ecuatorianos en dólares frente a bonos del Tesoro de Estados Unidos de plazo comparable.',
          'El riesgo país no es un dato abstracto reservado a Wall Street: un EMBI elevado encarece o cierra el acceso del Estado y de empresas locales a crédito internacional, reduce la inversión extranjera de largo plazo y eleva el costo del financiamiento doméstico. Por el contrario, una gestión fiscal predecible, estabilidad jurídica y diversificación exportadora tienden a comprimir el diferencial y ampliar el margen de crecimiento.',
        ],
        keyTakeaway:
          'En una economía dolarizada la liquidez proviene de exportaciones, remesas, inversión y crédito externo; el riesgo país (EMBI) refleja directamente cuánto más caro resulta financiarse en dólares respecto al Tesoro estadounidense.',
      },
    ],
    definitions: [
      {
        term: 'Dolarización oficial',
        definition:
          'Régimen monetario mediante el cual un país sustituye legalmente su moneda nacional por el dólar estadounidense como moneda de curso legal, renunciando a emitir billetes propios.',
        category: 'Economía Monetaria',
      },
      {
        term: 'Señoreaje',
        definition:
          'Ingreso real que obtiene un Estado o banco central por la diferencia entre el valor nominal del dinero que emite y su costo físico de producción; en dolarización plena se transfiere al país emisor.',
        category: 'Banca Central',
      },
      {
        term: 'Riesgo país (EMBI)',
        definition:
          'Diferencial de rendimiento, expresado en puntos básicos (100 pb = 1%), entre los bonos soberanos de un país emergente en dólares y los bonos del Tesoro de Estados Unidos de vencimiento similar.',
        category: 'Finanzas Soberanas',
      },
      {
        term: 'Reservas Internacionales (RI)',
        definition:
          'Activos externos líquidos en moneda extranjera, oro y derechos especiales de giro administrados por el banco central para respaldar obligaciones de liquidez, encajes bancarios y pagos externos.',
        category: 'Macroeconomía Abierta',
      },
    ],
    formulas: [
      {
        name: 'Tasa aproximada de financiamiento soberano en dólares (con EMBI)',
        expression: 'r_soberano = r_Tesoro_EEUU + (EMBI / 10,000)',
        variables: [
          'r_soberano = rendimiento anual aproximado exigido a bonos soberanos en dólares (en decimal)',
          'r_Tesoro_EEUU = rendimiento anual del bono del Tesoro de EE. UU. de plazo comparable (en decimal)',
          'EMBI = riesgo país expresado en puntos básicos (por ejemplo, 1,000 pb = 0.10 = 10%)',
        ],
        interpretation:
          'Cada 100 puntos básicos adicionales de riesgo país elevan en 1 punto porcentual el costo teórico anual de emitir nueva deuda soberana en mercados internacionales.',
        limitations:
          'Refleja rendimientos del mercado secundario y puede variar significativamente según el plazo del bono, garantías específicas, liquidez global o acceso a créditos multilaterales con tasas concesionales.',
      },
      {
        name: 'Variación simplificada de liquidez externa neta',
        expression: 'ΔLiquidez Externa ≈ Saldo Cuenta Corriente + Saldo Cuenta Financiera',
        variables: [
          'Saldo Cuenta Corriente = balanza comercial (petrolera y no petrolera) + renta primaria neta + transferencias netas (incluyendo remesas)',
          'Saldo Cuenta Financiera = inversión extranjera directa neta + préstamos netos + flujos de cartera y depósitos externos',
        ],
        interpretation:
          'Muestra por qué una economía dolarizada necesita que el saldo combinado de comercio, remesas y flujos de capital sea positivo o equilibrado para sostener la liquidez bancaria.',
        limitations:
          'Omite errores y omisiones estadísticas y cambios en el atesoramiento doméstico de efectivo físico fuera del sistema bancario.',
      },
    ],
    numericalExample: {
      title: 'Impacto del riesgo país (EMBI) en el costo anual de la deuda soberana',
      scenario:
        'Escenario ilustrativo sintético: Supongamos que el rendimiento del bono del Tesoro de Estados Unidos a 10 años es de 4.20% anual. Comparemos el costo teórico anual de emitir $1,000 millones de deuda soberana en dólares bajo dos niveles hipotéticos de riesgo país: Escenario A (EMBI = 600 puntos básicos) y Escenario B (EMBI = 1,400 puntos básicos).',
      steps: [
        'Paso 1 (Escenario A): Convertir 600 pb a porcentaje: 600 / 100 = 6.00%. Sumar a la tasa del Tesoro: 4.20% + 6.00% = 10.20% anual. Interés anual por $1,000 millones = $102 millones.',
        'Paso 2 (Escenario B): Convertir 1,400 pb a porcentaje: 1,400 / 100 = 14.00%. Sumar a la tasa del Tesoro: 4.20% + 14.00% = 18.20% anual. Interés anual por $1,000 millones = $182 millones.',
        'Paso 3 (Diferencia): $182 millones − $102 millones = $80 millones adicionales cada año solo en intereses por cada $1,000 millones emitidos.',
      ],
      result: 'Subir el riesgo país de 600 a 1,400 pb eleva el costo teórico de 10.20% a 18.20% (+$80 millones anuales por cada $1,000 millones).',
      insight:
        'En niveles muy elevados de riesgo país, el financiamiento voluntario de mercado se vuelve prohibitivo y obliga a depender de crédito multilateral, deuda interna o ajuste fiscal abrupto.',
    },
    chartConfig: {
      title: 'Costo teórico de financiamiento soberano en USD según riesgo país (EMBI)',
      subtitle: 'Escenario ilustrativo asumiendo bono del Tesoro de EE. UU. a 10 años en 4.0%',
      kind: 'line',
      primaryLabel: 'Tasa anual exigida por el mercado (%)',
      unit: '%',
      dataNote:
        'Serie ilustrativa sintética construida con r = 4.0% + (EMBI / 100)%. No corresponde a una fecha ni cotización oficial puntual del Ecuador; los valores reales del EMBI y del Tesoro fluctúan diariamente.',
      points: [
        { label: '300 pb', value: 7 },
        { label: '600 pb', value: 10 },
        { label: '900 pb', value: 13 },
        { label: '1,200 pb', value: 16 },
        { label: '1,500 pb', value: 19 },
        { label: '1,800 pb', value: 22 },
      ],
    },
    analogy:
      'Adoptar la dolarización oficial es como sustituir el generador eléctrico propio —que antes fallaba con frecuencia y quemaba los electrodomésticos— por conectarse directamente a la red eléctrica de un vecino mucho más grande. Ganas estabilidad inmediata de voltaje (baja inflación), pero ya no controlas el interruptor central: si quieres crecer, debes cuidar tus finanzas internas para pagar siempre la factura eléctrica con exportaciones y ahorro real.',
    caseStudy: {
      title: 'La transición monetaria del sucre al dólar en Ecuador (1999–2000)',
      classification: 'Caso histórico documentado',
      periodOrContext: 'Marzo de 1999 – Marzo de 2000 (República del Ecuador)',
      narrative:
        'Tras acumular desequilibrios fiscales, pérdidas agrícolas por el fenómeno de El Niño (1997–1998), una caída aguda del crudo en 1998 y graves debilidades en la regulación y solvencia de varias instituciones financieras, el Ecuador vivió en marzo de 1999 un feriado bancario y congelamiento parcial de depósitos. La emisión monetaria destinada a asistir liquidez bancaria aceleró la depreciación del sucre y llevó la inflación anual a niveles de dos dígitos muy altos durante 1999 y 2000. El 9 de enero de 2000 el Estado anunció la dolarización oficial, formalizada en marzo de 2000 con una paridad de 25,000 sucres por dólar. Luego del ajuste inicial de precios relativos durante el año 2000, la inflación descendió progresivamente en los años siguientes hasta converger con estándares internacionales, y la dolarización se consolidó con amplio respaldo ciudadano, dejando a la vez la lección permanente de que sin productividad, exportaciones diversificadas y responsabilidad fiscal, el ajuste ante choques externos recae sobre el empleo y la actividad real.',
      lessons: [
        'La dolarización puede frenar espirales inflacionarias y restaurar la confianza monetaria cuando la moneda local ha perdido credibilidad.',
        'La estabilidad monetaria no reemplaza la necesidad de reformas fiscales, ahorro en ciclos petroleros favorables y competitividad exportadora.',
        'La supervisión prudencial del sistema financiero y la preservación de reservas internacionales líquidas son pilares irremplazables en un país sin emisión propia.',
      ],
    },
    commonMistakes: [
      'Creer que el Banco Central del Ecuador puede imprimir dólares libremente para financiar déficits públicos o rescatar bancos en dificultades.',
      'Suponer que la dolarización garantiza automáticamente bajo riesgo país o crecimiento económico sostenido sin considerar la sostenibilidad fiscal, la seguridad jurídica y la productividad.',
      'Olvidar que si los precios y costos internos crecen más rápido que en países competidores que sí pueden depreciar sus monedas, se produce una apreciación real que presiona a los sectores exportadores ecuatorianos.',
    ],
    summary: [
      'Ecuador adoptó oficialmente el dólar estadounidense en enero de 2000 (paridad de 25,000 sucres por dólar) tras la severa crisis financiera y cambiaria de 1998–1999.',
      'Bajo dolarización plena no existe emisión monetaria propia ni política cambiaria independiente; la disciplina fiscal y las reservas líquidas sostienen el sistema.',
      'La entrada neta de dólares a través de exportaciones petroleras y no petroleras, remesas e inversión extranjera es el motor principal de la liquidez doméstica.',
      'El riesgo país (EMBI) traduce la percepción internacional de riesgo soberano en puntos básicos adicionales sobre la tasa del Tesoro estadounidense, condicionando el costo del crédito.',
    ],
    practicalExercise: {
      prompt:
        'En un escenario ilustrativo de financiamiento para una economía dolarizada, el rendimiento del bono del Tesoro de EE. UU. a 10 años es de 4.5% anual y el riesgo país (EMBI) se ubica en 1,150 puntos básicos. ¿Cuál es la tasa anual aproximada (en %) que exigiría el mercado internacional para nueva deuda soberana en dólares?',
      inputLabel: 'Tasa anual aproximada de financiamiento',
      unit: '%',
      expectedValue: 16,
      tolerance: 0.1,
      hint: 'Recuerda que 100 puntos básicos equivalen a 1%. Divide 1,150 entre 100 y suma el resultado a 4.5%.',
      solutionSteps: [
        'Paso 1: Convertir el EMBI de puntos básicos a porcentaje: 1,150 / 100 = 11.50%.',
        'Paso 2: Sumar la prima de riesgo país a la tasa del bono del Tesoro estadounidense: 4.5% + 11.5% = 16.0%.',
      ],
    },
    quiz: [
      {
        id: 'q-32-1',
        question: '¿A qué paridad oficial de conversión se formalizó el canje de sucres por dólares estadounidenses en Ecuador en el año 2000?',
        options: [
          '1,000 sucres por dólar.',
          '10,000 sucres por dólar.',
          '25,000 sucres por dólar.',
          '100,000 sucres por dólar.',
        ],
        correctIndex: 2,
        explanation:
          'La dolarización anunciada el 9 de enero de 2000 y formalizada en la Ley para la Transformación Económica del Ecuador (marzo de 2000) fijó el tipo de cambio de conversión en 25,000 sucres por dólar.',
        conceptTag: 'Historia de la dolarización',
      },
      {
        id: 'q-32-2',
        question: 'En una economía oficialmente dolarizada como la ecuatoriana, ¿qué herramienta macroeconómica deja de estar disponible para el país?',
        options: [
          'La política fiscal (impuestos y gasto público).',
          'La regulación prudencial del sistema financiero.',
          'La emisión monetaria propia y la devaluación cambiaria frente al dólar.',
          'La firma de acuerdos comerciales internacionales.',
        ],
        correctIndex: 2,
        explanation:
          'Al adoptar el dólar como moneda oficial, el país renuncia a emitir moneda fiduciaria propia y a devaluar nominalmente su tipo de cambio, por lo que los ajustes deben realizarse vía productividad, precios relativos y política fiscal.',
        conceptTag: 'Mecanismos de dolarización',
      },
      {
        id: 'q-32-3',
        question: 'Si el indicador de riesgo país (EMBI) aumenta en 300 puntos básicos, ¿cuánto sube aproximadamente el diferencial anual exigido sobre los bonos del Tesoro estadounidense?',
        options: ['0.30 puntos porcentuales.', '3.00 puntos porcentuales.', '30.0 puntos porcentuales.', '300 puntos porcentuales.'],
        correctIndex: 1,
        explanation:
          'Por definición financiera estándar, 1 punto básico equivale a 0.01%, de modo que 100 puntos básicos = 1% y 300 puntos básicos = 3.00 puntos porcentuales.',
        conceptTag: 'Riesgo país (EMBI)',
      },
      {
        id: 'q-32-4',
        question: '¿Por qué las exportaciones no petroleras, las remesas y la inversión extranjera directa son cruciales para la liquidez en Ecuador?',
        options: [
          'Porque al no poder imprimir dólares, la economía necesita flujos netos genuinos de divisas desde el exterior para sostener el circulante y el crédito.',
          'Porque permiten que el Banco Central del Ecuador fije la tasa de interés de la Reserva Federal.',
          'Porque eliminan por completo las importaciones de materias primas.',
          'Porque reemplazan legalmente la recaudación del impuesto al valor agregado.',
        ],
        correctIndex: 0,
        explanation:
          'En un esquema dolarizado la oferta monetaria es endógena a la balanza de pagos: el crecimiento sostenible de la liquidez requiere ingresos externos genuinos de divisas.',
        conceptTag: 'Liquidez externa',
      },
    ],
    flashcards: [
      {
        id: 'fc-32-1',
        front: '¿Cuándo se anunció la dolarización oficial en Ecuador y cuál fue el tipo de cambio de conversión?',
        back: 'Se anunció el 9 de enero de 2000 (formalizada en marzo de 2000) a una tasa de conversión oficial de 25,000 sucres por 1 dólar estadounidense.',
        tag: 'Ecuador',
      },
      {
        id: 'fc-32-2',
        front: '¿A cuántos puntos porcentuales equivalen 100 puntos básicos en el indicador EMBI?',
        back: 'Exactamente a 1.00 punto porcentual (1%). Por ejemplo, 850 puntos básicos equivalen a un diferencial de 8.50% sobre bonos del Tesoro de EE. UU.',
        tag: 'EMBI',
      },
      {
        id: 'fc-32-3',
        front: '¿Por qué es crítica la disciplina fiscal en un país dolarizado?',
        back: 'Porque el Estado no puede monetizar déficits imprimiendo moneda; todo déficit debe financiarse con deuda o activos, y si se vuelve insostenible dispara el riesgo país y restringe la liquidez.',
        tag: 'Política fiscal',
      },
      {
        id: 'fc-32-4',
        front: '¿Cómo puede mejorar la competitividad externa una economía dolarizada si no puede devaluar?',
        back: 'Mediante incrementos de productividad, reducción de costos logísticos y regulatorios, innovación, apertura comercial, educación técnica y estabilidad jurídica que atraiga inversión.',
        tag: 'Competitividad',
      },
    ],
    references: [
      {
        author: 'Banco Central del Ecuador (BCE)',
        year: '2010',
        title: 'La economía ecuatoriana luego de 10 años de dolarización',
        publisherOrSource: 'Quito: Dirección General de Estudios, BCE',
        note: 'Evaluación institucional documentada del desempeño monetario, financiero y fiscal tras la adopción del dólar.',
      },
      {
        author: 'Berg, A., & Borensztein, E. (FMI)',
        year: '2000',
        title: 'Full Dollarization: The Pros and Cons (Economic Issues No. 24)',
        publisherOrSource: 'Washington, D.C.: Fondo Monetario Internacional',
        note: 'Marco económico riguroso y neutral sobre beneficios y costos estructurales de la dolarización oficial.',
      },
      {
        author: 'Beckerman, P., & Solimano, A. (Eds.)',
        year: '2002',
        title: 'Crisis and Dollarization in Ecuador: Stability, Growth, and Social Equity',
        publisherOrSource: 'Washington, D.C.: The World Bank',
        note: 'Análisis detallado de la crisis de 1998–1999 y la transición hacia el régimen dolarizado.',
      },
    ],
    academicNote:
      'Análisis económico neutral con rigor técnico basado en fuentes institucionales verificadas. Los indicadores macroeconómicos, tributarios, fiscales y de riesgo país (EMBI) cambian continuamente; consulte siempre publicaciones oficiales vigentes del Banco Central del Ecuador, Ministerio de Economía y Finanzas y organismos multilaterales antes de tomar decisiones financieras o empresariales.',
  },

  // ============================================================================
  // MÓDULO 33: ESTADÍSTICA Y PROBABILIDAD APLICADAS A LAS FINANZAS
  // ============================================================================
  {
    id: 'mod-33',
    number: 33,
    title: 'Estadística y probabilidad aplicadas a las finanzas',
    shortTitle: 'Estadística financiera',
    level: 'Avanzado',
    track: 'Valoración y Finanzas Corporativas',
    estimatedMinutes: 40,
    prerequisites: ['mod-06', 'mod-16'],
    relatedLab: 'wall-street',
    objectives: [
      'Calcular rendimiento esperado, varianza y desviación estándar (volatilidad) a partir de distribuciones discretas de escenarios y comprender su significado financiero.',
      'Aplicar la covarianza y el coeficiente de correlación (ρ) en el modelo de portafolio de Harry Markowitz (1952) para cuantificar los beneficios matemáticos de la diversificación.',
      'Diferenciar la media aritmética de la media geométrica (tasa compuesta) y explicar por qué la volatilidad erosiona la tasa de crecimiento compuesta.',
      'Evaluar el alcance y las limitaciones de la distribución normal y del Valor en Riesgo (VaR) frente a eventos de colas pesadas (fat tails) en los mercados reales.',
    ],
    sections: [
      {
        heading: 'Esperanza matemática, varianza, volatilidad y media geométrica',
        paragraphs: [
          'En finanzas cuantitativas, el futuro nunca es determinista: cada inversión enfrenta múltiples escenarios posibles con distintas probabilidades. El primer paso riguroso consiste en calcular el rendimiento esperado E(R), que es el promedio ponderado por probabilidad de los retornos posibles. Sin embargo, dos inversiones pueden tener exactamente el mismo rendimiento esperado de 8% anual y comportarse de modo radicalmente distinto: una podría oscilar entre 6% y 10%, mientras la otra podría saltar entre −30% y +46%.',
          'Para medir esa dispersión se emplean la varianza (σ²) —promedio ponderado de las desviaciones al cuadrado respecto a la media— y su raíz cuadrada, la desviación estándar (σ), conocida en finanzas como volatilidad. Al estar expresada en las mismas unidades porcentuales que el rendimiento, la desviación estándar permite comparar el grado de incertidumbre entre activos y construir razones de rendimiento ajustado por riesgo, como el ratio de Sharpe.',
          'Una distinción indispensable para cualquier estudiante de finanzas es la diferencia entre rendimiento promedio aritmético y rendimiento compuesto geométrico (CAGR). Si un activo sube +50% el primer año (de $100 a $150) y cae −50% el segundo año (de $150 a $75), su media aritmética es 0%, pero el inversor perdió 25% de su capital (media geométrica aproximada de −13.4% anual). Por la desigualdad matemática entre medias, cuanto mayor es la varianza de un activo, mayor es el "arrastre de volatilidad" (volatility drag) que reduce el crecimiento compuesto efectivo (aproximadamente CAGR ≈ μ − σ²/2).',
        ],
        keyTakeaway:
          'El rendimiento esperado describe el centro de la distribución, pero la desviación estándar mide su dispersión y penaliza directamente el rendimiento compuesto a largo plazo.',
      },
      {
        heading: 'Covarianza, correlación y diversificación de Markowitz',
        paragraphs: [
          'En 1952, Harry Markowitz (Premio Nobel de Economía 1990) revolucionó la teoría financiera al demostrar que el riesgo de un portafolio NO es simplemente el promedio ponderado del riesgo de sus activos individuales. Lo que determina el riesgo conjunto es cómo se mueven los activos entre sí, medido por la covarianza y su versión estandarizada: el coeficiente de correlación (ρ), que siempre toma valores entre −1 y +1.',
          'Si ρ = +1, dos activos se mueven en perfecta sincronía proporcional y combinarlos no aporta reducción de riesgo alguna. Si ρ = −1, se mueven en direcciones exactamente opuestas y en teoría podrían cancelar totalmente la volatilidad. En el mundo real, la mayoría de los activos financieros presentan correlaciones intermedias (por ejemplo, entre −0.2 y +0.7). Bastará con que ρ sea estrictamente menor que +1 para que la desviación estándar del portafolio resulte menor que el promedio ponderado de las volatilidades individuales.',
          'Este resultado matemático sustenta el concepto de frontera eficiente: el conjunto de carteras que maximizan el rendimiento esperado para cada nivel dado de riesgo (o minimizan el riesgo para cada nivel de rendimiento esperado). La diversificación genuina combina clases de activos con motores económicos distintos (acciones globales, bonos de alta calidad, liquidez), no simplemente diez empresas del mismo sector con correlaciones cercanas a 0.90.',
        ],
        keyTakeaway:
          'Mientras la correlación entre activos sea inferior a +1, combinarlos reduce la volatilidad total del portafolio por debajo del promedio de sus riesgos individuales.',
      },
      {
        heading: 'Distribución normal, Valor en Riesgo (VaR) y el peligro de las colas pesadas',
        paragraphs: [
          'Muchos modelos introductorios suponen que los rendimientos financieros siguen una distribución normal (campana de Gauss), donde aproximadamente el 68% de las observaciones cae dentro de ±1 desviación estándar de la media y el 95% dentro de ±1.96 desviaciones estándar. Bajo ese supuesto nació el Valor en Riesgo (VaR): una métrica que estima la pérdida máxima esperada en un horizonte dado (por ejemplo, un día o un mes) con un nivel de confianza específico (como 95% o 99%), en condiciones normales de mercado.',
          'No obstante, la evidencia empírica de décadas de datos bursátiles, cambiarios y crediticios demuestra que los mercados financieros NO son estrictamente gaussianos: exhiben asimetría negativa (las caídas son más abruptas que las subidas) y exceso de curtosis o "colas pesadas" (fat tails). Eventos extremos de cuatro, cinco o más desviaciones estándar —que bajo una campana normal ocurrirían una vez en miles de años— suceden en los mercados cada década.',
          'Además, en episodios de pánico sistémico las correlaciones entre activos riesgosos suelen dispararse repentinamente hacia +1 ("en una crisis, la única correlación que sube a 1 es la correlación entre activos riesgosos"), debilitando modelos que asumían parámetros históricos estables. Por ello, la gestión de riesgos moderna complementa el VaR con el Déficit Esperado (Expected Shortfall / CVaR, que mide el promedio de las pérdidas más allá del umbral VaR) y pruebas de estrés históricas e hipotéticas.',
        ],
        keyTakeaway:
          'Las estadísticas históricas y el VaR son herramientas esenciales, pero peligrosas si se usan a ciegas: los mercados reales tienen colas pesadas y correlaciones inestables durante crisis.',
      },
    ],
    definitions: [
      {
        term: 'Volatilidad (desviación estándar, σ)',
        definition:
          'Medida estadística de la dispersión de los rendimientos de un activo respecto a su promedio; cuantifica la intensidad típica de las fluctuaciones, aunque no distingue entre alzas y caídas.',
        category: 'Estadística Financiera',
      },
      {
        term: 'Coeficiente de correlación (ρ)',
        definition:
          'Medida estandarizada entre −1 y +1 que indica la fuerza y dirección de la relación lineal entre los rendimientos de dos activos; clave para el efecto diversificador.',
        category: 'Teoría de Portafolios',
      },
      {
        term: 'Colas pesadas (fat tails)',
        definition:
          'Propiedad de las distribuciones empíricas de rendimientos financieros en las que los eventos extremos (caídas o alzas muy severas) ocurren con mucha mayor frecuencia de lo que predice una distribución normal.',
        category: 'Gestión de Riesgos',
      },
      {
        term: 'Valor en Riesgo (VaR)',
        definition:
          'Estimación estadística de la pérdida máxima que un portafolio no superaría en un horizonte determinado con un nivel de confianza dado (ej., 95% o 99%), sin especificar cuán grave sería la pérdida si se supera ese umbral.',
        category: 'Gestión de Riesgos',
      },
    ],
    formulas: [
      {
        name: 'Rendimiento esperado y desviación estándar por escenarios',
        expression: 'E(R) = Σ pᵢ·Rᵢ   |   σ = √( Σ pᵢ · [Rᵢ − E(R)]² )',
        variables: [
          'pᵢ = probabilidad del escenario i (con Σ pᵢ = 1)',
          'Rᵢ = rendimiento esperado del activo en el escenario i',
          'E(R) = rendimiento esperado ponderado; σ = desviación estándar',
        ],
        interpretation:
          'Resume en dos parámetros cuantitativos el retorno central esperado y la dispersión probable del resultado en torno a ese promedio.',
        limitations:
          'Trata por igual desviaciones positivas y negativas, y es sumamente sensible a errores en la estimación de probabilidades futuras.',
      },
      {
        name: 'Varianza y desviación estándar de un portafolio de dos activos (Markowitz)',
        expression: 'σ²_p = w₁²·σ₁² + w₂²·σ₂² + 2·w₁·w₂·ρ₁₂·σ₁·σ₂',
        variables: [
          'w₁, w₂ = pesos porcentuales invertidos en el activo 1 y el activo 2 (w₁ + w₂ = 1)',
          'σ₁, σ₂ = desviaciones estándar individuales de cada activo',
          'ρ₁₂ = coeficiente de correlación entre los rendimientos de ambos activos (−1 ≤ ρ₁₂ ≤ +1)',
        ],
        interpretation:
          'Demuestra analíticamente que el riesgo del portafolio (σ_p = √σ²_p) disminuye a medida que baja la correlación ρ₁₂.',
        limitations:
          'Las volatilidades y correlaciones se estiman con datos pasados y no permanecen constantes en el tiempo; durante crisis financieras suelen elevarse simultáneamente.',
      },
    ],
    numericalExample: {
      title: 'Cálculo de rendimiento esperado, varianza y desviación estándar por escenarios',
      scenario:
        'Ejemplo ilustrativo ficticio: Un analista modela tres escenarios macroeconómicos para una acción ficticia durante el próximo año: Expansión (probabilidad 25%, retorno +20%), Escenario base (probabilidad 50%, retorno +8%) y Recesión (probabilidad 25%, retorno −12%).',
      steps: [
        'Paso 1 (Rendimiento esperado): E(R) = 0.25(20%) + 0.50(8%) + 0.25(−12%) = 5% + 4% − 3% = 6%.',
        'Paso 2 (Desviaciones al cuadrado respecto a 6%): Expansión: (20 − 6)² = 14² = 196; Base: (8 − 6)² = 2² = 4; Recesión: (−12 − 6)² = (−18)² = 324.',
        'Paso 3 (Varianza): σ² = 0.25(196) + 0.50(4) + 0.25(324) = 49 + 2 + 81 = 132 (%²).',
        'Paso 4 (Desviación estándar): σ = √132 = 11.489% ≈ 11.49%.',
      ],
      result: 'Rendimiento esperado = 6.00% | Varianza = 132 (%²) | Desviación estándar (volatilidad) = 11.49%.',
      insight:
        'Aunque el promedio esperado sea +6%, una volatilidad de 11.49% indica que desviaciones amplias (incluyendo pérdidas de dos dígitos) son perfectamente consistentes con la distribución del activo.',
    },
    chartConfig: {
      title: 'Efecto de la correlación (ρ) en la volatilidad de un portafolio 50/50',
      subtitle: 'Dos activos con volatilidad individual de 20% cada uno (fórmula de Markowitz)',
      kind: 'line',
      primaryLabel: 'Desviación estándar del portafolio (%)',
      unit: '%',
      dataNote:
        'Curva matemática exacta derivada de σ_p = √(0.5²·20² + 0.5²·20² + 2·0.5·0.5·ρ·20·20) = √(200 + 200·ρ). Modelo teórico ilustrativo.',
      points: [
        { label: 'ρ = -1.0', value: 0 },
        { label: 'ρ = -0.5', value: 10 },
        { label: 'ρ = 0.0', value: 14.14 },
        { label: 'ρ = +0.5', value: 17.32 },
        { label: 'ρ = +1.0', value: 20 },
      ],
    },
    analogy:
      'Diversificar con baja correlación es como administrar un puesto callejero que vende tanto paraguas como gafas de sol: si llueve, las ventas de paraguas suben mientras las gafas caen; si hace sol, ocurre lo contrario. El negocio combinado tiene ingresos mucho más estables que apostar todo a un solo producto dependiente del clima.',
    caseStudy: {
      title: 'El colapso de Long-Term Capital Management (LTCM, 1998)',
      classification: 'Caso histórico documentado',
      periodOrContext: 'Agosto – Septiembre de 1998 (mercados financieros globales)',
      narrative:
        'Fundado en 1994 por destacados operadores de Wall Street junto con los académicos Myron Scholes y Robert Merton (galardonados con el Nobel de Economía en 1997), el fondo de cobertura Long-Term Capital Management (LTCM) aplicaba sofisticados modelos estadísticos de arbitraje de convergencia en renta fija. Confiando en volatilidades y correlaciones históricas de los años previos, el fondo utilizó un apalancamiento extremo superior a 25 veces su capital para amplificar diferenciales pequeños de tasas. En agosto de 1998, la moratoria soberana de Rusia desencadenó una huida global hacia activos refugio (flight to quality): los diferenciales se ampliaron drásticamente en lugar de converger y las correlaciones entre posiciones supuestamente independientes saltaron hacia 1. En pocas semanas LTCM perdió la mayor parte de su patrimonio; ante el riesgo de liquidaciones forzadas en cascada, el Banco de la Reserva Federal de Nueva York coordinó en septiembre de 1998 una recapitalización privada de unos $3,600 millones por parte de grandes bancos acreedores.',
      lessons: [
        'Los modelos estadísticos basados en ventanas históricas tranquilas subestiman sistemáticamente los eventos de cola pesada.',
        'La correlación entre activos riesgosos no es una constante física: en crisis de liquidez suele dispararse justo cuando más se necesita diversificación.',
        'El apalancamiento extremo transforma un modelo probabilístico teóricamente brillante en una trampa de ruina ante un solo evento atípico.',
      ],
    },
    commonMistakes: [
      'Confundir media aritmética con tasa de crecimiento compuesta (geométrica), sobreestimando la acumulación real de capital en activos muy volátiles.',
      'Creer que el VaR al 95% indica "lo máximo que puedo perder"; en realidad indica el umbral que se supera en el 5% de los peores escenarios, sin acotar la gravedad de esas pérdidas extremas.',
      'Asumir que poseer muchos títulos del mismo sector o país equivale a estar bien diversificado, cuando en realidad sus correlaciones cercanas a +1 concentran el mismo riesgo sistemático.',
    ],
    summary: [
      'El rendimiento esperado cuantifica el retorno medio ponderado por probabilidad, mientras la varianza y la desviación estándar miden la dispersión del riesgo.',
      'Según la teoría de portafolios de Markowitz (1952), combinar activos con correlación ρ < +1 reduce la volatilidad del conjunto por debajo del promedio de las volatilidades individuales.',
      'La volatilidad penaliza la rentabilidad compuesta efectiva (media geométrica menor que la aritmética) debido a la asimetría de las pérdidas.',
      'Los rendimientos reales muestran colas pesadas y correlaciones inestables en crisis, por lo que las métricas estadísticas deben complementarse con límites de apalancamiento y pruebas de estrés.',
    ],
    practicalExercise: {
      prompt:
        'Un portafolio ficticio invierte exactamente 50% en el Activo A (desviación estándar σ₁ = 20%) y 50% en el Activo B (desviación estándar σ₂ = 20%). Si el coeficiente de correlación entre ambos activos es ρ = 0, ¿cuál es la desviación estándar del portafolio en porcentaje (%)? Redondea a dos decimales.',
      inputLabel: 'Desviación estándar del portafolio (σ_p)',
      unit: '%',
      expectedValue: 14.14,
      tolerance: 0.1,
      hint: 'Aplica σ²_p = w₁²·σ₁² + w₂²·σ₂² + 2·w₁·w₂·ρ·σ₁·σ₂ con w₁ = w₂ = 0.5, σ₁ = σ₂ = 20 y ρ = 0; luego calcula la raíz cuadrada.',
      solutionSteps: [
        'Paso 1: Sustituir los datos en la varianza del portafolio: σ²_p = (0.5)²(20)² + (0.5)²(20)² + 2(0.5)(0.5)(0)(20)(20).',
        'Paso 2: Operar cada término: σ²_p = 0.25(400) + 0.25(400) + 0 = 100 + 100 = 200 (%²).',
        'Paso 3: Extraer la raíz cuadrada: σ_p = √200 = 14.1421% ≈ 14.14%.',
      ],
    },
    quiz: [
      {
        id: 'q-33-1',
        question: 'Si una inversión gana +50% el primer año y pierde −50% el segundo año, ¿qué ocurre con el capital inicial?',
        options: [
          'Queda exactamente igual porque el promedio aritmético es 0%.',
          'Aumenta un 10% por efecto del interés compuesto.',
          'Se reduce en un 25% (de $100 pasa a $150 y luego a $75).',
          'Se duplica si la correlación histórica es positiva.',
        ],
        correctIndex: 2,
        explanation:
          '$100 × 1.50 = $150; $150 × 0.50 = $75 (−25% acumulado). Esto ilustra por qué la media geométrica es siempre menor que la media aritmética cuando existe volatilidad.',
        conceptTag: 'Media geométrica vs aritmética',
      },
      {
        id: 'q-33-2',
        question: 'En un portafolio de dos activos con pesos positivos, ¿cuándo NO se obtiene ninguna reducción de volatilidad por diversificación?',
        options: [
          'Cuando el coeficiente de correlación es ρ = +1.',
          'Cuando el coeficiente de correlación es ρ = 0.',
          'Cuando el coeficiente de correlación es ρ = −0.5.',
          'Cuando el coeficiente de correlación es ρ = −1.',
        ],
        correctIndex: 0,
        explanation:
          'Con ρ = +1, σ²_p = (w₁σ₁ + w₂σ₂)², de modo que σ_p = w₁σ₁ + w₂σ₂ (el promedio ponderado exacto, sin reducción por diversificación). Para cualquier ρ < +1, σ_p es estrictamente menor.',
        conceptTag: 'Correlación y Markowitz',
      },
      {
        id: 'q-33-3',
        question: '¿Cuál es una limitación crítica del Valor en Riesgo (VaR) tradicional al 95%?',
        options: [
          'No puede calcularse para portafolios que contengan acciones.',
          'Indica un umbral de pérdida para el 95% de los casos, pero no mide cuán catastróficas pueden ser las pérdidas en el 5% de escenarios extremos (colas pesadas).',
          'Garantiza legalmente que el portafolio nunca perderá más que el monto VaR.',
          'Exige que todos los activos tengan correlación igual a −1.',
        ],
        correctIndex: 1,
        explanation:
          'El VaR es un cuantil: dice dónde empieza la cola del 5% peor, pero ignora la magnitud media dentro de esa cola; por ello se complementa con Expected Shortfall (CVaR) y pruebas de estrés.',
        conceptTag: 'VaR y colas pesadas',
      },
      {
        id: 'q-33-4',
        question: '¿Qué enseñanza cuantitativa dejó el colapso de Long-Term Capital Management (LTCM) en 1998?',
        options: [
          'Que las matemáticas financieras no sirven para valorar bonos soberanos.',
          'Que los rendimientos de mercado siguen siempre una distribución normal perfecta.',
          'Que combinar supuestos de correlaciones históricas estables con apalancamiento extremo expone a ruina ante eventos de cola pesada.',
          'Que el riesgo de liquidez desaparece cuando un fondo tiene premios Nobel en su directorio.',
        ],
        correctIndex: 2,
        explanation:
          'La crisis rusa de agosto de 1998 provocó un evento extremo en el que las correlaciones convergieron hacia 1 y la liquidez desapareció, amplificando fatalmente el alto apalancamiento de LTCM.',
        conceptTag: 'Riesgo de modelo',
      },
    ],
    flashcards: [
      {
        id: 'fc-33-1',
        front: '¿En qué intervalo numérico se encuentra siempre el coeficiente de correlación (ρ)?',
        back: 'Entre −1 (movimiento lineal perfectamente opuesto) y +1 (movimiento lineal perfectamente sincronizado); ρ = 0 indica ausencia de correlación lineal.',
        tag: 'Estadística',
      },
      {
        id: 'fc-33-2',
        front: '¿Por qué la media geométrica (CAGR) es más adecuada que la media aritmética para medir riqueza acumulada?',
        back: 'Porque captura el efecto real de la capitalización compuesta y el arrastre de volatilidad; dos rendimientos simétricos (+50% y −50%) tienen media aritmética 0% pero producen pérdida neta de −25%.',
        tag: 'Rendimientos',
      },
      {
        id: 'fc-33-3',
        front: '¿Qué mide el Expected Shortfall (CVaR) que el VaR omite?',
        back: 'La pérdida promedio esperada en los peores escenarios que superan el umbral del VaR, capturando mejor la severidad de las colas pesadas.',
        tag: 'Riesgo de cola',
      },
      {
        id: 'fc-33-4',
        front: '¿Cuál es el aporte central del artículo de Harry Markowitz (1952)?',
        back: 'Formalizó la Teoría Moderna de Portafolios demostrando que el riesgo total depende de las covarianzas/correlaciones entre activos, no solo de sus riesgos aislados.',
        tag: 'Portafolios',
      },
    ],
    references: [
      {
        author: 'Markowitz, H.',
        year: '1952',
        title: 'Portfolio Selection',
        publisherOrSource: 'The Journal of Finance, 7(1), 77–91',
        note: 'Artículo fundacional sobre diversificación óptima media-varianza.',
      },
      {
        author: 'Bodie, Z., Kane, A., & Marcus, A. J.',
        year: '2021',
        title: 'Investments (12.ª ed.)',
        publisherOrSource: 'McGraw-Hill Education',
        note: 'Manual universitario de referencia en estadística aplicada a portafolios, riesgo y rendimiento.',
      },
      {
        author: 'Brealey, R. A., Myers, S. C., & Allen, F.',
        year: '2020',
        title: 'Principles of Corporate Finance (13.ª ed.)',
        publisherOrSource: 'McGraw-Hill Education',
        note: 'Desarrollo formal de varianza, covarianza, diversificación y costo de capital.',
      },
    ],
    academicNote:
      'Los modelos estadísticos y probabilísticos son herramientas analíticas basadas en supuestos simplificadores; los parámetros históricos (medias, volatilidades y correlaciones) no garantizan comportamientos futuros en los mercados financieros. Contenido estrictamente educativo.',
  },

  // ============================================================================
  // MÓDULO 34: ÉTICA EMPRESARIAL Y FINANCIERA
  // ============================================================================
  {
    id: 'mod-34',
    number: 34,
    title: 'Ética empresarial y financiera',
    shortTitle: 'Ética financiera',
    level: 'Principiante',
    track: 'Economía Global, Riesgos y Ética',
    estimatedMinutes: 30,
    prerequisites: [],
    relatedLab: 'business',
    objectives: [
      'Comprender por qué la ética y la confianza constituyen infraestructura económica esencial que reduce costos de transacción y permite el desarrollo de mercados.',
      'Identificar los problemas de agencia (agente-principal), la asimetría de información y los conflictos de interés más frecuentes en finanzas y administración.',
      'Reconocer prácticas ilícitas o contrarias a la integridad de mercado como el uso de información privilegiada (insider trading), la manipulación contable y comisiones ocultas.',
      'Aplicar principios de gobierno corporativo y estándares éticos reconocidos internacionalmente (como el Código de Ética del CFA Institute) en la toma de decisiones.',
    ],
    sections: [
      {
        heading: 'La confianza como activo económico: deber fiduciario y problema agente-principal',
        paragraphs: [
          'A primera vista, algunas personas creen que la ética empresarial es apenas un conjunto de buenas intenciones desconectado de los números. La ciencia económica demuestra exactamente lo contrario: sin un mínimo de confianza verificable en contratos, estados financieros y custodios, los mercados de capitales colapsan o exigen primas de riesgo altísimas que paralizan el crédito y el emprendimiento. La integridad funciona como infraestructura invisible que reduce los costos de supervisión y transacción.',
          'En el corazón de la ética financiera se encuentra el problema agente-principal, formalizado por Michael Jensen y William Meckling (1976). Surge cuando una persona o grupo (el "principal", como un ahorrador o los accionistas) delega decisiones en un tercero (el "agente", como un asesor financiero o el gerente de una empresa). Si los incentivos del agente no están alineados con los del principal y existe asimetría de información (el agente sabe más que el cliente), aparece la tentación de priorizar el beneficio propio sobre el interés del cliente.',
          'Para mitigar esta asimetría existe el concepto de deber fiduciario: la obligación legal y ética de actuar con lealtad, cuidado y prudencia poniendo el interés del cliente por encima del interés propio del asesor o administrador. Cuando un profesional se limita a un estándar más laxo de mera "idoneidad" comercial en lugar del estándar fiduciario, puede recomendar un producto aceptable pero mucho más caro solo porque le genera mayor comisión.',
        ],
        keyTakeaway:
          'La ética financiera no es accesoria: resuelve la asimetría de información y el problema agente-principal mediante el deber fiduciario, reduciendo costos de desconfianza para toda la economía.',
      },
      {
        heading: 'Conflictos de interés, información privilegiada y gobierno corporativo',
        paragraphs: [
          'Los conflictos de interés aparecen cuando un incentivo económico, personal o reputacional puede distorsionar el juicio objetivo de un profesional. Ejemplos cotidianos incluyen asesores que reciben comisiones ocultas (retrocesiones) por colocar fondos costosos, analistas que emiten recomendaciones optimistas sobre empresas a las que su banco presta servicios de banca de inversión, o compras corporativas adjudicadas a proveedores vinculados con directivos sin licitación transparente. La regla de oro ética consiste en evitar el conflicto cuando es posible y, si es inevitable, revelarlo por escrito de manera clara, oportuna y comprensible.',
          'Otras vulneraciones graves atacan directamente la equidad del sistema: el uso de información privilegiada (insider trading) consiste en comprar o vender valores aprovechando información material no pública (como un resultado trimestral o una adquisición inminente antes de su anuncio oficial), perjudicando a los inversores honestos que operan en desventaja. Igualmente destructiva es la manipulación contable (reconocer ingresos ficticios u ocultar pasivos fuera de balance), que engaña a acreedores, empleados y reguladores.',
          'El gobierno corporativo (estandarizado en los Principios de la OCDE y del G20) constituye el sistema de contrapesos que protege a las organizaciones: directorios con miembros independientes, comités de auditoría sin vínculos con la gerencia, auditoría externa rotativa, controles contra el lavado de activos y canales confidenciales de denuncia (whistleblowing) protegidos contra represalias.',
        ],
        keyTakeaway:
          'Revelar y gestionar conflictos de interés, prohibir el uso de información privilegiada y sostener controles independientes de gobierno corporativo protegen tanto a clientes como a la supervivencia empresarial.',
      },
      {
        heading: 'Estándares profesionales y sostenibilidad de largo plazo',
        paragraphs: [
          'En la industria financiera global, el Código de Ética y los Estándares de Conducta Profesional del CFA Institute representan una referencia ampliamente adoptada. Sus pilares exigen actuar con integridad y competencia, anteponer el interés de los clientes y la integridad de los mercados al beneficio personal, fundamentar toda recomendación en diligencia y base razonable (sin promesas engañosas de rentabilidad), tratar equitativamente a todos los clientes y preservar la confidencialidad.',
          'En el ámbito empresarial general, las decisiones éticas también obedecen a una lógica económica intertemporal. Un atajo deshonesto —como engañar en la calidad de un producto, evadir controles ambientales o maquillar balances— puede inflar utilidades en un trimestre, pero expone a la compañía a multas multimillonarias, litigios, fuga de talento, pérdida definitiva de clientes y destrucción de valor accionario.',
          'Para cualquier profesional o emprendedor desde el inicio de su carrera, una prueba práctica sencilla resulta muy eficaz antes de aprobar una decisión: "¿Estaría dispuesto a que los detalles completos de esta operación, incluidas mis comisiones e incentivos, se publicaran mañana en la portada de un periódico nacional?" Si la respuesta honesta es negativa, existe casi con certeza un problema ético o legal que debe corregirse.',
        ],
        keyTakeaway:
          'Los estándares profesionales como los del CFA Institute alinean reputación, cumplimiento y valor de largo plazo: el oportunismo cortoplacista destruye capital reputacional difícil de reconstruir.',
      },
    ],
    definitions: [
      {
        term: 'Deber fiduciario',
        definition:
          'Obligación ética y legal de un administrador o asesor de actuar con máxima diligencia, transparencia y lealtad, anteponiendo siempre el interés del cliente o beneficiario al propio.',
        category: 'Ética Financiera',
      },
      {
        term: 'Problema agente-principal',
        definition:
          'Conflicto de incentivos que surge cuando un agente contratado para actuar en nombre de un principal (dueño o inversor) posee más información y puede priorizar sus propios objetivos.',
        category: 'Gobierno Corporativo',
      },
      {
        term: 'Información privilegiada (insider trading)',
        definition:
          'Negociación ilegal de valores financieros aprovechando datos materiales aún no divulgados al público general, quebrantando la equidad e integridad de los mercados.',
        category: 'Integridad de Mercados',
      },
      {
        term: 'Gobierno corporativo',
        definition:
          'Conjunto de reglas, controles internos, órganos de supervisión y mecanismos de rendición de cuentas que rigen las relaciones entre directivos, directorio, accionistas y demás grupos de interés.',
        category: 'Gobierno Corporativo',
      },
    ],
    formulas: [
      {
        name: 'Erosión compuesta de riqueza por comisiones derivadas de conflicto de interés',
        expression: 'VF_neto = VP × (1 + r − c)^t',
        variables: [
          'VP = capital inicial invertido',
          'r = rendimiento bruto anual del portafolio (en decimal)',
          'c = comisión anual total cobrada por el intermediario o producto (en decimal)',
          't = horizonte de inversión en años',
        ],
        interpretation:
          'Evidencia cómo una diferencia aparentemente pequeña en comisiones anuales (por ejemplo, 2% adicional) se compone año tras año y sustrae una fracción enorme del patrimonio final del cliente.',
        limitations:
          'Modelo simplificado de tasa constante que no incluye impuestos sobre ganancias de capital, comisiones de entrada/salida ni fluctuaciones anuales de mercado.',
      },
      {
        name: 'Costo esperado de incumplimiento ético y regulatorio',
        expression: 'Costo Esperado = p_detección × (Multas + Litigios + Pérdida Reputacional)',
        variables: [
          'p_detección = probabilidad de detección mediante auditorías, reguladores, prensa o denunciantes internos',
          'Multas + Litigios + Pérdida Reputacional = impacto económico total directo e indirecto del escándalo',
        ],
        interpretation:
          'Muestra desde el análisis económico corporativo por qué las prácticas deshonestas suelen tener valor esperado altamente negativo incluso cuando prometen ganancias rápidas.',
        limitations:
          'La pérdida reputacional y la quiebra por pérdida de confianza son difíciles de cuantificar antes del evento y frecuentemente superan en múltiplos a las sanciones monetarias formales.',
      },
    ],
    numericalExample: {
      title: 'El costo real de un conflicto de interés en asesoría financiera a 20 años',
      scenario:
        'Ejemplo ilustrativo ficticio: Una inversionista aporta $10,000 a un horizonte de 20 años en un fondo con rendimiento bruto anual constante de 8.0%. Un asesor fiduciario transparente recomienda un fondo índice de bajo costo con comisión de 0.2% anual (retorno neto 7.8%). Otro vendedor, incentivado por comisiones ocultas, coloca un producto similar con comisión de 2.5% anual (retorno neto 5.5%).',
      steps: [
        'Paso 1 (Fondo transparente al 7.8% neto): VF₁ = $10,000 × (1.078)²⁰ = $10,000 × 4.491333 = $44,913.33.',
        'Paso 2 (Fondo con comisión elevada al 5.5% neto): VF₂ = $10,000 × (1.055)²⁰ = $10,000 × 2.917757 = $29,177.57.',
        'Paso 3 (Pérdida patrimonial por conflicto de interés): $44,913.33 − $29,177.57 = $15,735.76 (equivale a perder el 35.04% del capital final posible).',
      ],
      result: 'La diferencia de 2.3% anual en comisiones reduce la riqueza final en $15,735.76 (−35.04%).',
      insight:
        'Un conflicto de interés aparentemente sutil en comisiones tiene un impacto financiero devastador en el largo plazo; preguntar siempre "¿cómo le pagan a usted?" es una práctica indispensable.',
    },
    chartConfig: {
      title: 'Impacto acumulado de comisiones en $10,000 a 20 años',
      subtitle: 'Comparación ilustrativa: 7.8% neto (comisión 0.2%) vs. 5.5% neto (comisión 2.5%)',
      kind: 'comparison',
      primaryLabel: 'Fondo transparente (7.8% neto)',
      secondaryLabel: 'Fondo con comisión alta (5.5% neto)',
      unit: 'USD',
      dataNote:
        'Proyección matemática ilustrativa sintética con tasa constante VF = 10,000 × (1 + r_neto)^t para demostrar el efecto compuesto de los costos; no garantiza rendimientos futuros.',
      points: [
        { label: 'Año 0', value: 10000, secondaryValue: 10000 },
        { label: 'Año 5', value: 14558, secondaryValue: 13070 },
        { label: 'Año 10', value: 21193, secondaryValue: 17081 },
        { label: 'Año 15', value: 30852, secondaryValue: 22325 },
        { label: 'Año 20', value: 44913, secondaryValue: 29178 },
      ],
    },
    analogy:
      'La diferencia entre un asesor fiduciario y un vendedor con conflicto de interés es como la diferencia entre un médico independiente que te receta el tratamiento genérico más efectivo y un comisionista que te receta el medicamento más caro porque el laboratorio le paga un viaje por cada caja vendida.',
    caseStudy: {
      title: 'El escándalo contable de Enron (2001) y la Ley Sarbanes-Oxley (2002)',
      classification: 'Caso histórico documentado',
      periodOrContext: 'Octubre – Diciembre de 2001 (Estados Unidos)',
      narrative:
        'A finales de los años noventa, Enron Corporation era celebrada como una de las empresas energéticas más innovadoras de Estados Unidos. Sin embargo, para sostener el precio de sus acciones y las bonificaciones ejecutivas, su alta dirección utilizó una red compleja de entidades de propósito especial (SPE) fuera de balance para ocultar miles de millones de dólares en deudas y registrar ganancias contables agresivas que no correspondían a efectivo real. Al mismo tiempo, su firma auditora externa, Arthur Andersen, recibía cuantiosos honorarios adicionales por consultoría, generando un grave conflicto de interés. Cuando las irregularidades salieron a la luz a finales de 2001, Enron se declaró en bancarrota en diciembre de 2001, destruyendo decenas de miles de millones de dólares de inversores y fondos de retiro de sus propios empleados, mientras Arthur Andersen desapareció como firma global. En respuesta, el Congreso estadounidense aprobó en julio de 2002 la Ley Sarbanes-Oxley (SOX), que reforzó la independencia de auditores, exigió certificación penal de los balances por directivos y fortaleció la protección a denunciantes internos.',
      lessons: [
        'Cuando la firma auditora depende financieramente de contratos de consultoría con el cliente auditado, se compromete la independencia de la supervisión.',
        'Los incentivos ejecutivos atados únicamente al precio bursátil de corto plazo pueden estimular manipulaciones contables si fallan los contrapesos del directorio.',
        'La pérdida de credibilidad puede aniquilar en meses tanto a corporaciones gigantescas como a firmas profesionales centenarias.',
      ],
    },
    commonMistakes: [
      'Asumir que "si es legal en letra pequeña, entonces es ético": la ley establece el piso mínimo, mientras la confianza profesional y la reputación exigen estándares más altos de transparencia.',
      'Contratar asesores o productos financieros sin verificar si actúan bajo estándar fiduciario ni solicitar el desglose completo de comisiones directas e indirectas.',
      'Creer que los controles éticos y de gobierno corporativo son solo para grandes multinacionales, cuando en pequeñas y medianas empresas la separación de cajas, aprobaciones y auditoría previene fraudes internos fatales.',
    ],
    summary: [
      'La ética empresarial y financiera sostiene la confianza, reduce costos de transacción y permite que ahorradores e inversionistas asignen capital a la economía productiva.',
      'El problema agente-principal y los conflictos de interés se mitigan mediante el deber fiduciario, la revelación clara de incentivos y controles de gobierno corporativo.',
      'Prácticas como el insider trading, la manipulación contable o el ocultamiento de comisiones destruyen valor social y reputacional a largo plazo.',
      'Estándares como los del CFA Institute y los Principios de la OCDE ofrecen reglas prácticas y auditables para decidir con integridad bajo presión comercial.',
    ],
    practicalExercise: {
      prompt:
        'En un escenario ilustrativo sobre conflictos de interés en asesoría, inviertes $10,000 a 10 años en dos fondos con el mismo rendimiento bruto anual de 7.0%. El Fondo A cobra 0.5% anual (rendimiento neto 6.5%) y el Fondo B, promovido por comisiones no reveladas, cobra 2.5% anual (rendimiento neto 4.5%). ¿Cuántos dólares más acumula el Fondo A que el Fondo B al cabo de 10 años? (Redondea a dos decimales).',
      inputLabel: 'Diferencia de riqueza acumulada',
      unit: 'USD',
      expectedValue: 3241.68,
      tolerance: 5,
      hint: 'Calcula VF_A = 10,000 × (1.065)^10 y VF_B = 10,000 × (1.045)^10, y luego resta VF_A − VF_B.',
      solutionSteps: [
        'Paso 1 (Fondo A al 6.5% neto): VF_A = 10,000 × (1.065)¹⁰ = 10,000 × 1.877137 = $18,771.37.',
        'Paso 2 (Fondo B al 4.5% neto): VF_B = 10,000 × (1.045)¹⁰ = 10,000 × 1.552969 = $15,529.69.',
        'Paso 3 (Diferencia): $18,771.37 − $15,529.69 = $3,241.68.',
      ],
    },
    quiz: [
      {
        id: 'q-34-1',
        question: '¿Qué define fundamentalmente el deber fiduciario en los servicios financieros?',
        options: [
          'La obligación de ofrecer siempre la inversión con mayor volatilidad del mercado.',
          'La obligación ética y legal de anteponer el interés del cliente al interés propio, actuando con diligencia y transparencia.',
          'El derecho del asesor a cobrar cualquier comisión sin revelarla si el cliente obtiene ganancias.',
          'La garantía estatal de que el portafolio nunca sufrirá pérdidas.',
        ],
        correctIndex: 1,
        explanation:
          'El deber fiduciario exige lealtad, cuidado y divulgación plena de conflictos de interés para asegurar que las recomendaciones beneficien ante todo al cliente.',
        conceptTag: 'Deber fiduciario',
      },
      {
        id: 'q-34-2',
        question: '¿Cuál de los siguientes escenarios representa un caso claro de uso indebido de información privilegiada (insider trading)?',
        options: [
          'Comprar acciones tras leer el informe financiero anual ya publicado oficialmente por la empresa.',
          'Comprar acciones de una farmacéutica un día antes de que anuncie públicamente la aprobación de un medicamento, gracias a un dato confidencial filtrado por un directivo interno.',
          'Invertir periódicamente en un fondo indexado diversificado sin analizar noticias.',
          'Vender una acción después de una conferencia de prensa abierta a todos los inversores.',
        ],
        correctIndex: 1,
        explanation:
          'Operar con información material no pública obtenida en violación de un deber de confidencialidad constituye insider trading, delito grave en los mercados regulados.',
        conceptTag: 'Información privilegiada',
      },
      {
        id: 'q-34-3',
        question: 'En la teoría económica de Jensen y Meckling (1976), ¿qué origina el problema agente-principal?',
        options: [
          'La separación entre propiedad (principal) y control/gestión (agente) combinada con asimetría de información e incentivos desalineados.',
          'La existencia de impuestos indirectos al consumo minorista.',
          'La publicación abierta de estados financieros auditados.',
          'La diversificación de carteras en bonos soberanos.',
        ],
        correctIndex: 0,
        explanation:
          'Cuando el agente gestiona recursos ajenos con mayor información que el principal y sus incentivos difieren, surgen costos de agencia que requieren controles, transparencia y alineación de incentivos.',
        conceptTag: 'Problema agente-principal',
      },
      {
        id: 'q-34-4',
        question: '¿Qué conflicto de interés central agravó el escándalo contable de Enron en 2001?',
        options: [
          'Enron no tenía cotización pública en ninguna bolsa de valores.',
          'Su firma auditora externa también prestaba lucrativos servicios de consultoría a Enron, comprometiendo su independencia crítica.',
          'El gobierno estadounidense prohibía auditar empresas del sector energético.',
          'Los accionistas conocían y aprobaron explícitamente ocultar todas las deudas fuera de balance.',
        ],
        correctIndex: 1,
        explanation:
          'Los cuantiosos honorarios de consultoría que Arthur Andersen cobraba a Enron crearon incentivos perversos que erosionaron la independencia de la auditoría, lo cual motivó reformas en la Ley Sarbanes-Oxley (2002).',
        conceptTag: 'Gobierno corporativo',
      },
    ],
    flashcards: [
      {
        id: 'fc-34-1',
        front: '¿Cuál es la pregunta más directa para detectar conflictos de interés en un asesor financiero?',
        back: '"¿Actúa usted bajo estándar fiduciario por escrito y exactamente cómo recibe su compensación (honorarios directos del cliente vs. comisiones pagadas por terceros)?"',
        tag: 'Conflictos de interés',
      },
      {
        id: 'fc-34-2',
        front: '¿Qué reforma legal impulsó el colapso de Enron (2001) en Estados Unidos?',
        back: 'La Ley Sarbanes-Oxley (SOX, 2002), que fortaleció la independencia de los auditores externos, los controles internos, la responsabilidad penal de directivos y la protección a denunciantes.',
        tag: 'Regulación',
      },
      {
        id: 'fc-34-3',
        front: '¿Qué exige el estándar de "diligencia y base razonable" del CFA Institute?',
        back: 'Que toda recomendación o decisión de inversión esté respaldada por análisis riguroso, evidencia verificable y adecuada documentación, nunca por rumores o promesas infundadas.',
        tag: 'CFA Ethics',
      },
      {
        id: 'fc-34-4',
        front: '¿Por qué es importante el canal confidencial de denuncia (whistleblowing) en el gobierno corporativo?',
        back: 'Porque permite a empleados detectar y reportar fraudes contables, sobornos o abusos internos de manera temprana sin temor a represalias.',
        tag: 'Gobierno corporativo',
      },
    ],
    references: [
      {
        author: 'CFA Institute',
        year: '2024',
        title: 'Code of Ethics and Standards of Professional Conduct',
        publisherOrSource: 'Charlottesville, VA: CFA Institute',
        note: 'Estándar ético internacional de referencia para analistas y gestores de inversión.',
      },
      {
        author: 'Jensen, M. C., & Meckling, W. H.',
        year: '1976',
        title: 'Theory of the Firm: Managerial Behavior, Agency Costs and Ownership Structure',
        publisherOrSource: 'Journal of Financial Economics, 3(4), 305–360',
        note: 'Trabajo clásico sobre costos de agencia y gobierno corporativo.',
      },
      {
        author: 'OCDE',
        year: '2023',
        title: 'Principios de Gobierno Corporativo de la OCDE y del G20',
        publisherOrSource: 'París: Publicaciones de la OCDE',
        note: 'Marco normativo internacional de buenas prácticas de transparencia, auditoría y directorios.',
      },
    ],
    academicNote:
      'Módulo formativo orientado a principios de integridad profesional y gobierno corporativo. Las obligaciones fiduciarias, normas penales sobre insider trading y leyes societarias varían según la legislación de cada país y están sujetas a actualización; no constituye asesoría jurídica.',
  },

  // ============================================================================
  // MÓDULO 35: FRAUDES FINANCIEROS, BURBUJAS Y ESTAFAS DE INVERSIÓN
  // ============================================================================
  {
    id: 'mod-35',
    number: 35,
    title: 'Fraudes financieros, burbujas y estafas de inversión',
    shortTitle: 'Fraudes y burbujas',
    level: 'Principiante',
    track: 'Economía Global, Riesgos y Ética',
    estimatedMinutes: 35,
    prerequisites: [],
    relatedLab: 'wealth',
    objectives: [
      'Distinguir con claridad entre esquemas Ponzi, esquemas piramidales, manipulaciones de mercado (pump-and-dump) y burbujas especulativas.',
      'Demostrar matemáticamente mediante progresiones geométricas por qué todo esquema piramidal o Ponzi está condenado al colapso inevitable.',
      'Identificar las señales de alerta (red flags) documentadas por reguladores como la SEC para detectar promesas fraudulentas antes de entregar dinero.',
      'Aplicar una lista sistemática de verificación (diligencia debida básica) para proteger el ahorro personal y familiar frente a estafas tradicionales y digitales.',
    ],
    sections: [
      {
        heading: 'Esquemas Ponzi y pirámides: anatomía de un colapso matemáticamente inevitable',
        paragraphs: [
          'Un fraude financiero no es simplemente una mala inversión que salió mal por riesgo de mercado: es un engaño deliberado en el que los promotores ocultan el funcionamiento real del dinero para apropiarse del capital ajeno. Entre los fraudes más persistentes destacan dos estructuras emparentadas: el esquema Ponzi y el esquema piramidal.',
          'En un esquema Ponzi, un operador central capta fondos prometiendo rendimientos altos, rápidos o sospechosamente estables provenientes supuestamente de una estrategia secreta (trading automático, arbitraje, criptomonedas, bienes raíces o algoritmos "infalibles"). En realidad no existe actividad económica legítima suficiente: se paga a los primeros participantes utilizando directamente el dinero aportado por los nuevos inversionistas. Esto genera inicialmente una ilusión de credibilidad —los primeros reciben pagos puntuales y atraen familiares y amigos—, hasta que el flujo de retiros supera los nuevos aportes y el esquema colapsa.',
          'En un esquema piramidal (a veces disfrazado de clubes de inversión o falsas redes de mercadeo sin venta real a consumidores externos), los propios participantes son encargados explícitamente de reclutar nuevos miembros para recuperar su cuota y obtener comisiones. Su quiebra es una certeza matemática elemental: si cada persona debe reclutar a r nuevos participantes, el número requerido crece exponencialmente (r^k) y en apenas una docena de niveles supera la población entera del planeta, dejando inevitablemente a más del 80% de los participantes —los últimos en entrar— con la pérdida total de su dinero.',
        ],
        keyTakeaway:
          'Tanto los esquemas Ponzi como las pirámides carecen de generación real de riqueza y dependen de un flujo perpetuo de nuevas víctimas; su colapso no es un riesgo probable, sino una certeza matemática.',
      },
      {
        heading: 'Manipulaciones de mercado, fraudes de afinidad y diferencias frente a burbujas',
        paragraphs: [
          'En la era digital proliferan también manipulaciones rápidas de mercado. En un esquema pump-and-dump ("inflar y soltar"), un grupo coordinado acumula silenciosamente un activo pequeño y poco líquido (como acciones de centavos o tokens recién creados), lanza campañas agresivas en redes sociales, grupos privados o con supuestos "gurús" para provocar compras impulsivas ("pump") y, cuando el precio se dispara, vende masivamente sus posiciones ("dump"), desplomando la cotización y atrapando a los compradores tardíos. En el entorno cripto existe una variante aún más abrupta llamada rug pull, donde los creadores vacían de golpe la liquidez del contrato o desaparecen con los fondos recaudados.',
          'Otro mecanismo psicológico muy efectivo es el fraude de afinidad: los estafadores se infiltran en comunidades con altos niveles de confianza interna —grupos religiosos, profesionales, de migrantes, deportivos o círculos universitarios— aprovechando la validación social para que las víctimas bajen la guardia y omitan verificaciones básicas.',
          'Es útil distinguir un fraude deliberado de una burbuja especulativa. En una burbuja (como la fiebre de las acciones tecnológicas dot-com hacia 1999–2000), el activo subyacente suele ser real y legal, pero la euforia colectiva desacopla los precios muy por encima de cualquier valoración fundamental razonable porque la gente compra esperando vendérselo a un "mayor tonto" (teoría del mayor tonto). Aunque en una burbuja no siempre hay delito, las consecuencias patrimoniales para quien entra tarde y apalancado pueden ser igualmente devastadoras.',
        ],
        keyTakeaway:
          'Los estafadores explotan la urgencia, las redes sociales y la confianza comunitaria (fraude de afinidad); tanto los esquemas pump-and-dump como las burbujas especulativas castigan severamente a quienes compran impulsados por el miedo a quedarse fuera (FOMO).',
      },
      {
        heading: 'Señales de alerta (Red Flags) y protocolo práctico de autodefensa financiera',
        paragraphs: [
          'Organismos supervisores como la SEC (Investor.gov) y FINRA coinciden en un conjunto claro de señales de alerta que deben encender inmediatamente todas las alarmas: (1) promesas de rendimientos altos y "garantizados" o "sin riesgo" (en finanzas, rentabilidad alta y cero riesgo son mutuamente excluyentes); (2) rendimientos sospechosamente constantes mes tras mes independientemente de si los mercados suben o bajan; (3) estrategias secretas, complejas o "algoritmos propietarios" que nadie puede explicar con transparencia ni auditar externamente.',
          'Otras alertas críticas incluyen: (4) entidades o promotores no registrados ante la autoridad reguladora de valores o superintendencia bancaria del país; (5) presión emocional, cuentas regresivas o exclusividad artificial ("últimos cupos hoy"); (6) incentivos económicos grandes por reclutar amigos o familiares; y (7) trabas repentinas, excusas técnicas o cobros adicionales de "impuestos" o "comisiones de desbloqueo" cuando el usuario solicita retirar su capital.',
          'Antes de transferir un solo dólar a cualquier plataforma o intermediario, aplica cuatro verificaciones obligatorias: confirma el registro oficial de la entidad y del asesor directamente en el portal del regulador (no mediante enlaces enviados por el vendedor); verifica quién custodia el dinero en cuentas segregadas y qué firma independiente audita los estados financieros; entiende de dónde proviene exactamente el flujo económico del rendimiento; y desconfía de toda oportunidad que exija transferir dinero a cuentas personales o billeteras anónimas bajo presión de tiempo.',
        ],
        keyTakeaway:
          'Si una oferta promete ganancias altas con riesgo mínimo, rendimientos planos mes a mes o exige secreto y prisa para invertir, aléjate de inmediato y verifica siempre los registros oficiales del regulador.',
      },
    ],
    definitions: [
      {
        term: 'Esquema Ponzi',
        definition:
          'Fraude de inversión en el cual los supuestos rendimientos pagados a los primeros inversionistas provienen en realidad del dinero aportado por nuevos participantes, sin actividad económica legítima suficiente.',
        category: 'Fraudes Financieros',
      },
      {
        term: 'Esquema piramidal',
        definition:
          'Modelo fraudulento insostenible donde las ganancias dependen principalmente de reclutar a nuevos participantes que pagan una cuota de entrada, colapsando por agotamiento exponencial de reclutas.',
        category: 'Fraudes Financieros',
      },
      {
        term: 'Pump-and-dump',
        definition:
          'Manipulación ilegal de mercado que consiste en inflar artificialmente el precio de un activo poco líquido mediante publicidad engañosa o rumores coordinados para vender masivamente en la cima.',
        category: 'Manipulación de Mercados',
      },
      {
        term: 'Fraude de afinidad',
        definition:
          'Estafa dirigida específicamente a miembros de una comunidad identificable (religiosa, profesional, étnica o social), explotando la confianza y el prestigio grupal para evadir la diligencia debida.',
        category: 'Psicología del Fraude',
      },
    ],
    formulas: [
      {
        name: 'Crecimiento exponencial de participantes en una pirámide',
        expression: 'N_k = r^k   |   Total_k = (r^(k+1) − 1) / (r − 1)',
        variables: [
          'r = número de nuevas personas que cada participante debe reclutar (r ≥ 2)',
          'k = número de nivel o generación de la pirámide (nivel 0 = fundador)',
          'N_k = participantes requeridos únicamente en el nivel k; Total_k = participantes acumulados hasta el nivel k',
        ],
        interpretation:
          'Demuestra que en una pirámide con factor r, la fracción de participantes atrapados en el último nivel al colapsar tiende a (r − 1) / r (por ejemplo, 83.33% si r = 6), perdiendo irremediablemente su capital.',
        limitations:
          'En la realidad el colapso ocurre mucho antes de alcanzar la población mundial debido a límites geográficos, saturación social y denuncias tempranas.',
      },
      {
        name: 'Condición de quiebra de caja de un esquema Ponzi',
        expression: 'Flujo Neto_t = Aportes Nuevos_t − (Retiros Solicitados_t + Pagos Prometidos_t + Desvíos_t)',
        variables: [
          'Aportes Nuevos_t = efectivo captado de nuevas víctimas en el periodo t',
          'Retiros Solicitados_t + Pagos Prometidos_t = efectivo que debe entregarse para mantener la apariencia de solvencia',
          'Desvíos_t = gastos de lujo, comisiones de captadores y apropiación por los organizadores',
        ],
        interpretation:
          'Al no existir rentabilidad económica genuina, el esquema colapsa inmediatamente en cuanto los retiros y pagos superan los nuevos ingresos de efectivo.',
        limitations:
          'Los organizadores suelen retrasar temporalmente el colapso reinvirtiendo "en papel" ganancias ficticias para desalentar retiros físicos de efectivo.',
      },
    ],
    numericalExample: {
      title: 'Prueba matemática de la imposibilidad de una pirámide de 6 reclutas',
      scenario:
        'Ejemplo ilustrativo matemático: Un esquema piramidal exige que el organizador (nivel 0) reclute a 6 personas (nivel 1), y que cada nuevo participante reclute a 6 personas más (r = 6) para recuperar su aporte y obtener ganancia.',
      steps: [
        'Paso 1: Calcular los primeros niveles: Nivel 0 = 6⁰ = 1; Nivel 1 = 6¹ = 6; Nivel 2 = 6² = 36; Nivel 5 = 6⁵ = 7,776 personas.',
        'Paso 2: Avanzar al nivel 10: N₁₀ = 6¹⁰ = 60,466,176 personas (más de 60 millones en una sola capa).',
        'Paso 3: Avanzar al nivel 13: N₁₃ = 6¹³ = 13,060,694,016 personas (supera los ~8,000 millones de habitantes totales del planeta; el acumulado llega a 15,672,832,819).',
        'Paso 4: Calcular la proporción de perdedores en la base al colapsar: 13,060,694,016 / 15,672,832,819 = 83.33% (igual a 5/6).',
      ],
      result: 'En apenas 13 niveles se requieren 13,060 millones de personas y al menos 83.33% de los participantes pierde su dinero.',
      insight:
        'Una pirámide no fracasa "por mala administración" ni "porque faltó esfuerzo para reclutar": fracasa porque choca frontalmente contra la aritmética exponencial.',
    },
    chartConfig: {
      title: 'Explosión exponencial de participantes en una pirámide (r = 5)',
      subtitle: 'Personas nuevas requeridas exclusivamente en cada nivel (5^k)',
      kind: 'bar',
      primaryLabel: 'Personas requeridas en el nivel',
      unit: 'personas',
      dataNote:
        'Progresión geométrica exacta N_k = 5^k (modelo matemático educativo). En el nivel 14 (5¹⁴) se superarían 6,100 millones de personas en una sola capa.',
      points: [
        { label: 'Nivel 1', value: 5 },
        { label: 'Nivel 2', value: 25 },
        { label: 'Nivel 3', value: 125 },
        { label: 'Nivel 4', value: 625 },
        { label: 'Nivel 5', value: 3125 },
        { label: 'Nivel 6', value: 15625 },
      ],
    },
    analogy:
      'Un esquema Ponzi funciona exactamente como una cadena de pagarés sin negocio detrás: alguien te pide prestados $100 prometiéndote devolver $150 en un mes; cuando vence el plazo, le pide $150 a un segundo vecino para pagarte a ti, y luego $225 a un tercero para pagarle al segundo. No se produjo ni un solo pan ni un solo servicio: solo se trasladó dinero de unos bolsillos a otros hasta que nadie más presta.',
    caseStudy: {
      title: 'De Charles Ponzi (1920) a Bernard Madoff (2008): casi un siglo del mismo mecanismo',
      classification: 'Caso histórico documentado',
      periodOrContext: 'Boston (1920) y Nueva York (diciembre de 2008)',
      narrative:
        'En 1920, en Boston, Charles Ponzi captó millones de dólares de miles de ahorradores prometiendo ganancias de 50% en 45 días (o 100% en 90 días) mediante un supuesto arbitraje de cupones postales internacionales. Aunque la idea sonaba técnicamente sofisticada, el volumen real de cupones existentes era minúsculo comparado con el dinero recibido: Ponzi pagaba a los primeros clientes con aportes de los recién llegados hasta que investigaciones periodísticas y auditorías expusieron el fraude y colapsó en agosto de 1920. Ochenta y ocho años después, en diciembre de 2008, se reveló el mayor esquema Ponzi documentado de la historia: Bernard L. Madoff Investment Securities. A diferencia de Ponzi, Madoff no prometía duplicar el dinero en semanas, sino algo igualmente sospechoso para un ojo entrenado: rendimientos anuales moderados pero extraordinariamente estables (cercanos a 10%–12%) con casi nula volatilidad, incluso durante caídas bursátiles severas, respaldados por una firma auditora diminuta y estados de cuenta fabricados. Cuando la crisis financiera de 2008 detonó solicitudes masivas de retiro, el fraude quedó al descubierto, dejando pérdidas reales de capital estimadas en cerca de $17,500 millones–$20,000 millones (y saldos ficticios en papel de unos $65,000 millones).',
      lessons: [
        'Los esquemas Ponzi modernos no siempre prometen retornos extravagantes: rendimientos "moderados" pero anormalmente constantes y sin volatilidad también son una señal clásica de alarma.',
        'La reputación social del promotor (Madoff había sido presidente no ejecutivo de NASDAQ) nunca sustituye la verificación independiente del custodio y de la firma auditora.',
        'El detonante habitual de un Ponzi es una crisis de liquidez generalizada que obliga a varios clientes a retirar su efectivo simultáneamente.',
      ],
    },
    commonMistakes: [
      'Confiar en una plataforma fraudulenta solo porque "un amigo o familiar ya cobró las primeras ganancias": los primeros pagos son el anzuelo estándar de todo esquema Ponzi para multiplicar el reclutamiento.',
      'Creer que si una empresa muestra una oficina elegante, influencers famosos, certificados descargables o una aplicación atractiva, entonces está regulada y auditada legalmente.',
      'Enviar dinero adicional ("impuestos", "comisiones de liberación" o "tasas de verificación") a una plataforma sospechosa que bloqueó un retiro: se trata de una estafa de recuperación secundaria para extraer aún más fondos.',
    ],
    summary: [
      'Los esquemas Ponzi simulan retornos con capital de nuevos inversores y las pirámides exigen reclutamiento exponencial; ambos están condenados matemáticamente al colapso.',
      'Las manipulaciones pump-and-dump, los rug pulls y los fraudes de afinidad explotan la urgencia, el FOMO y la confianza comunitaria para evadir controles básicos.',
      'Las señales de alerta más claras son promesas de rentabilidad alta garantizada, retornos sospechosamente constantes sin volatilidad, opacidad estratégica y falta de registro regulatorio.',
      'Verificar siempre el registro oficial directamente ante el regulador, el custodio independiente y el origen económico real de los flujos es la defensa más eficaz del patrimonio.',
    ],
    practicalExercise: {
      prompt:
        'En un esquema piramidal ilustrativo, el organizador (nivel 0) recluta a 5 personas (nivel 1), y cada nuevo participante debe reclutar exactamente a 5 personas más para recuperar su aporte. ¿Cuántas personas nuevas se necesitarían únicamente en el nivel 6 (sin sumar los niveles anteriores)?',
      inputLabel: 'Personas requeridas en el nivel 6',
      unit: 'personas',
      expectedValue: 15625,
      tolerance: 1,
      hint: 'Aplica la fórmula N_k = r^k con r = 5 y k = 6 (multiplica 5 por sí mismo 6 veces).',
      solutionSteps: [
        'Paso 1: Identificar la base de reclutamiento r = 5 y el nivel objetivo k = 6.',
        'Paso 2: Calcular progresivamente: 5¹ = 5; 5² = 25; 5³ = 125; 5⁴ = 625; 5⁵ = 3,125; 5⁶ = 15,625.',
        'Paso 3: Resultado final: se requieren exactamente 15,625 personas nuevas solo en el nivel 6.',
      ],
    },
    quiz: [
      {
        id: 'q-35-1',
        question: '¿Por qué el caso de Bernard Madoff (destapado en diciembre de 2008) demuestra que no todos los esquemas Ponzi prometen ganancias extravagantes de 100% al mes?',
        options: [
          'Porque Madoff operaba únicamente con bonos físicos del gobierno sin intermediarios.',
          'Porque reportaba rendimientos anuales moderados pero artificialmente estables y casi sin volatilidad, incluso cuando la bolsa caía con fuerza.',
          'Porque Madoff nunca aceptó clientes institucionales ni fondos privados.',
          'Porque el esquema de Madoff era un fondo indexado legítimo afectado por inflación.',
        ],
        correctIndex: 1,
        explanation:
          'Los retornos anormalmente lineales y sin altibajos en estrategias vinculadas a mercados variables constituyen una señal clásica de alerta estadística de fabricación de resultados.',
        conceptTag: 'Caso Madoff y señales de alerta',
      },
      {
        id: 'q-35-2',
        question: '¿Qué caracteriza específicamente a una manipulación bursátil o cripto conocida como pump-and-dump?',
        options: [
          'Invertir periódicamente durante 20 años en un índice diversificado de bajo costo.',
          'Inflar artificialmente el precio de un activo poco líquido mediante rumores o campañas coordinadas para que los promotores vendan masivamente en la cima.',
          'Auditar los estados financieros de una compañía antes de comprar bonos.',
          'Rebalancear una cartera entre acciones y bonos una vez al año.',
        ],
        correctIndex: 1,
        explanation:
          'En un pump-and-dump los organizadores compran antes de promocionar agresivamente el activo y descargan sus tenencias sobre los compradores tardíos, provocando un desplome abrupto.',
        conceptTag: 'Pump-and-dump',
      },
      {
        id: 'q-35-3',
        question: 'Si un familiar te muestra capturas de pantalla confirmando que ya recibió los dos primeros pagos mensuales de una plataforma que promete "15% mensual garantizado sin riesgo", ¿cuál es la conclusión financiera más prudente?',
        options: [
          'Es prueba definitiva de que la plataforma es solvente y segura.',
          'Conviene endeudarse rápido para entrar antes de que bajen las tasas.',
          'Los pagos iniciales son un rasgo típico de esquemas Ponzi para generar credibilidad y atraer más capital; la promesa de 15% mensual garantizado sin riesgo es una señal crítica de fraude.',
          'Significa que el banco central respalda la plataforma.',
        ],
        correctIndex: 2,
        explanation:
          'Pagar puntualmente a los primeros participantes con el dinero de los nuevos es precisamente el mecanismo que hace que un Ponzi parezca legítimo antes de colapsar; además, 15% mensual compuesto equivale a más de 435% anual, incompatible con "cero riesgo".',
        conceptTag: 'Señales de alerta Ponzi',
      },
      {
        id: 'q-35-4',
        question: '¿Cuál es el primer paso más confiable para verificar si un intermediario o fondo de inversión está debidamente autorizado?',
        options: [
          'Revisar la cantidad de seguidores que tiene su cuenta en redes sociales.',
          'Consultar directamente el registro público oficial del organismo regulador financiero o de valores del país correspondiente.',
          'Aceptar el certificado en PDF enviado por WhatsApp por el propio vendedor.',
          'Preguntar únicamente en el grupo privado de mensajería del promotor.',
        ],
        correctIndex: 1,
        explanation:
          'Los estafadores falsifican sitios web, reseñas y certificados PDF; la verificación válida siempre se realiza ingresando de forma independiente al portal oficial del regulador nacional o internacional.',
        conceptTag: 'Diligencia debida',
      },
    ],
    flashcards: [
      {
        id: 'fc-35-1',
        front: '¿Cuál es la diferencia operativa principal entre un esquema Ponzi y un esquema piramidal?',
        back: 'En un Ponzi el operador central capta dinero alegando una inversión secreta y paga a unos con aportes de otros; en una pirámide los propios participantes deben reclutar activamente nuevos miembros para ganar.',
        tag: 'Tipos de fraude',
      },
      {
        id: 'fc-35-2',
        front: '¿Qué es la "teoría del mayor tonto" (greater fool theory) en las burbujas especulativas?',
        back: 'Comprar un activo sobrevalorado sin importar su valor intrínseco con la única esperanza de poder revenderlo más caro a otro comprador aún más optimista.',
        tag: 'Burbujas',
      },
      {
        id: 'fc-35-3',
        front: 'Menciona cuatro señales clásicas de alerta (red flags) de una estafa de inversión según la SEC.',
        back: '(1) Retornos altos "garantizados" o sin riesgo, (2) rendimientos sospechosamente constantes sin volatilidad, (3) estrategias secretas o no auditadas y (4) falta de registro regulatorio junto con presión de urgencia.',
        tag: 'Prevención',
      },
      {
        id: 'fc-35-4',
        front: '¿Por qué es peligroso pagar "comisiones de liberación" o "impuestos previos" para desbloquear un retiro retenido en una plataforma dudosa?',
        back: 'Porque es una táctica clásica de estafa secundaria diseñada para extraer aún más dinero de la víctima antes de cortar todo contacto.',
        tag: 'Autodefensa',
      },
    ],
    references: [
      {
        author: 'U.S. Securities and Exchange Commission (SEC) — Investor.gov',
        year: '2023',
        title: 'Ponzi Schemes, Pyramid Schemes, and Investment Fraud Warning Signs',
        publisherOrSource: 'Washington, D.C.: SEC',
        note: 'Guías oficiales gratuitas de prevención de estafas y verificación de intermediarios.',
      },
      {
        author: 'Zuckoff, M.',
        year: '2005',
        title: "Ponzi's Scheme: The True Story of a Financial Legend",
        publisherOrSource: 'Random House',
        note: 'Investigación histórica documentada del caso Charles Ponzi de 1920.',
      },
      {
        author: 'Kindleberger, C. P., & Aliber, R. Z.',
        year: '2011',
        title: 'Manias, Panics, and Crashes: A History of Financial Crises (6.ª ed.)',
        publisherOrSource: 'Palgrave Macmillan',
        note: 'Análisis histórico comparativo entre burbujas especulativas, manías y fraudes financieros.',
      },
    ],
    academicNote:
      'Material de educación financiera preventiva. Nunca promete rentabilidades ni sustituye la verificación ante autoridades competentes (como superintendencias de compañías, bancos o comisiones de valores de cada jurisdicción). Si sospecha de un fraude financiero, detenga cualquier transferencia adicional y denuncie ante los organismos oficiales de su país.',
  },
];
