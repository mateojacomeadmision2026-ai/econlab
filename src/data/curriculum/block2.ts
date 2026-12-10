import type { CurriculumModule } from '../../types';

export const block2Modules: CurriculumModule[] = [
  // =========================================================================
  // MÓDULO 8: SISTEMA BANCARIO
  // =========================================================================
  {
    id: 'mod-08',
    number: 8,
    title: 'Sistema bancario',
    shortTitle: 'Sistema bancario',
    level: 'Principiante',
    track: 'Banca, Mercados e Inversión',
    estimatedMinutes: 30,
    prerequisites: ['mod-05', 'mod-06'],
    relatedLab: 'economics',
    objectives: [
      'Explicar la función económica de los bancos como intermediarios financieros que conectan el ahorro excedentario con proyectos productivos y necesidades de consumo.',
      'Analizar la estructura esencial del balance bancario, el margen de intermediación y el mecanismo de creación secundaria de dinero en un sistema de reservas fraccionarias.',
      'Distinguir los riesgos fundamentales de la actividad bancaria (liquidez, crédito, tasa de interés y corridas bancarias) frente al marco regulatorio prudencial moderno.',
      'Diferenciar el papel de los bancos comerciales, las cooperativas de ahorro y crédito y el banco central, tanto en economías con moneda propia como en regímenes dolarizados.',
    ],
    sections: [
      {
        heading: '1. Intermediación financiera y estructura del balance bancario',
        paragraphs: [
          'En una economía moderna conviven hogares y empresas con ahorro temporal excedentario (unidades superavitarias) junto a familias, emprendedores y gobiernos que requieren financiamiento para estudiar, adquirir vivienda o invertir en maquinaria (unidades deficitarias). Si cada ahorrista tuviera que buscar por su cuenta a un prestatario confiable, redactar contratos legales, verificar ingresos y cobrar cuotas mensuales, los costos de búsqueda, información y riesgo serían prohibitivos. Los bancos resuelven esa fricción actuando como intermediarios financieros especializados.',
          'Para entender un banco desde cero basta observar su balance general simplificado. En el lado de los pasivos se registran las fuentes de fondos que el banco adeuda, principalmente los depósitos a la vista (cuentas corrientes y de ahorro) y los depósitos a plazo fijo, además de préstamos interbancarios o bonos emitidos. En el lado de los activos figuran los usos de esos fondos: reservas líquidas (efectivo en bóveda y saldos en el banco central), cartera de préstamos (hipotecarios, comerciales y de consumo) e inversiones en valores como bonos gubernamentales. La diferencia entre activos y pasivos constituye el patrimonio o capital del banco, que actúa como colchón absorbente de pérdidas.',
          'Al intermediar, los bancos realizan tres transformaciones cruciales: transformación de montos (agrupan miles de pequeños depósitos para financiar grandes préstamos industriales), transformación de riesgos (diversifican su cartera entre múltiples sectores y analizan solvencia) y transformación de plazos (captan depósitos que el cliente puede retirar pronto y otorgan créditos a varios años). Su ganancia operativa principal nace del margen de intermediación: la diferencia entre la tasa activa que cobran por prestar y la tasa pasiva que pagan por captar depósitos, menos costos operativos y provisiones por morosidad.',
        ],
        keyTakeaway:
          'Un banco capta depósitos (pasivos) y los transforma en préstamos e inversiones (activos), generando ingresos por el margen entre tasas activas y pasivas mientras absorbe riesgos con su capital.',
      },
      {
        heading: '2. Reservas fraccionarias, creación secundaria de dinero y el banco central',
        paragraphs: [
          'La banca comercial opera bajo un sistema de reservas fraccionarias: los bancos no guardan el 100% de los depósitos inmóviles en bóveda, sino que mantienen una fracción obligatoria —el encaje bancario o reserva legal— más reservas voluntarias de liquidez, y prestan el excedente. En los manuales clásicos se ilustra este proceso en cadena: si un cliente deposita $10.000 y el encaje es del 10%, el banco guarda $1.000 y presta $9.000; cuando quien recibe el préstamo paga a un proveedor que deposita esos $9.000 en otro banco, este retiene $900 y presta $8.100, expandiendo los depósitos totales en la economía.',
          'Es importante precisar cómo funciona la banca moderna según investigaciones contemporáneas del Banco de Inglaterra (McLeay et al., 2014) y del Banco de Pagos Internacionales (BIS). En la práctica, cuando un banco comercial aprueba un crédito, crea simultáneamente un activo (el préstamo por cobrar) y un pasivo nuevo (el depósito acreditado en la cuenta del cliente). Sin embargo, esta creación secundaria de dinero no es ilimitada: está restringida por la demanda de crédito solvente, la rentabilidad del margen financiero, la competencia por liquidez cuando los fondos se transfieren a otros bancos y los estrictos requisitos regulatorios de capital y liquidez.',
          'Por encima de los bancos comerciales suele situarse el banco central, que gestiona el sistema de pagos interbancario, supervisa la estabilidad sistémica y, en economías con moneda soberana, emite dinero de alto poder y actúa como prestamista de última instancia ante crisis agudas de liquidez. En economías oficialmente dolarizadas —como Ecuador desde enero de 2000, Panamá o El Salvador—, el banco central no puede emitir dólares; por consiguiente, la liquidez del sistema financiero depende de la balanza externa (exportaciones, inversión extranjera, remesas y financiamiento exterior), del encaje bancario y de fondos prudenciales de liquidez.',
        ],
        keyTakeaway:
          'Los bancos comerciales expanden la oferta monetaria amplia al originar crédito bajo reservas fraccionarias, pero están limitados por la liquidez, el riesgo de crédito, el capital regulatorio y el régimen monetario del país.',
      },
      {
        heading: '3. Riesgos bancarios, corridas y red de seguridad prudencial',
        paragraphs: [
          'La transformación de plazos vuelve a los bancos intrínsecamente sensibles a la confianza. Conviene distinguir rigurosamente entre iliquidez e insolvencia: un banco ilíquido posee activos cuyo valor supera sus pasivos, pero no puede convertirlos en efectivo con la rapidez necesaria para atender retiros masivos inmediatos; un banco insolvente, en cambio, ha sufrido pérdidas tales que el valor real de sus activos cae por debajo de sus pasivos, agotando su patrimonio. Una corrida bancaria ocurre cuando miles de depositantes intentan retirar su dinero al mismo tiempo por temor a que otros lo hagan antes, convirtiendo incluso un problema temporal de liquidez en una quiebra acelerada por ventas forzosas de activos.',
          'Además del riesgo de liquidez, los bancos enfrentan riesgo de crédito (impago de prestatarios), riesgo de tasa de interés (cuando las tasas de mercado suben rápidamente, cae el valor de mercado de sus bonos y préstamos a tasa fija mientras los depositantes exigen tasas más altas), riesgo operativo (fraudes, fallos tecnológicos o ciberataques) y riesgo de concentración sectorial. La experiencia de las crisis bancarias históricas impulsó estándares internacionales conocidos como Basilea III, elaborados por el Comité de Supervisión Bancaria de Basilea (BIS), que exigen mayor capital de alta calidad (CET1), reservas anticíclicas y ratios obligatorios de liquidez como el Coeficiente de Cobertura de Liquidez (LCR).',
          'Para proteger a los pequeños ahorristas y prevenir el pánico contagioso, la mayoría de países cuenta con un seguro de depósitos (como la FDIC en Estados Unidos, creada en 1933, o la COSEDE en Ecuador), que cubre los saldos hasta un tope legal definido por entidad y depositante. No obstante, estas redes de seguridad requieren supervisión estricta porque pueden generar riesgo moral (moral hazard): si administradores o clientes confían en que el Estado rescatará cualquier pérdida, podrían asumir riesgos excesivos o descuidar la evaluación de la solvencia de la entidad.',
        ],
        keyTakeaway:
          'La estabilidad bancaria descansa en tres pilares complementarios: gestión rigurosa de liquidez y riesgo de tasas, capital regulatorio suficiente (Basilea III) y supervisión independiente junto a seguros de depósitos con límites claros.',
      },
    ],
    definitions: [
      {
        term: 'Intermediación financiera',
        definition:
          'Proceso mediante el cual una entidad financiera capta recursos de agentes con excedentes de ahorro y los canaliza hacia prestatarios que demandan crédito, transformando plazos, montos y perfiles de riesgo.',
        category: 'Banca',
      },
      {
        term: 'Encaje bancario (Reserva legal)',
        definition:
          'Porcentaje obligatorio de los depósitos captados que las entidades bancarias deben mantener inmovilizado en efectivo o en cuentas en el banco central como respaldo de liquidez y herramienta regulatoria.',
        category: 'Banca',
      },
      {
        term: 'Margen de intermediación (Spread bancario)',
        definition:
          'Diferencia entre la tasa de interés promedio que un banco cobra por sus colocaciones (tasa activa) y la tasa promedio que paga por captar depósitos y financiamiento (tasa pasiva).',
        category: 'Banca',
      },
      {
        term: 'Coeficiente de solvencia (Adecuación de capital)',
        definition:
          'Relación porcentual entre el capital regulatorio de un banco y sus activos ponderados por riesgo (APR), utilizada por los supervisores para verificar si la entidad puede absorber pérdidas inesperadas.',
        category: 'Regulación bancaria',
      },
    ],
    formulas: [
      {
        name: 'Multiplicador monetario simple (modelo de reservas fraccionarias)',
        expression: 'm = 1 / r   ;   ΔDepósitos_máx = Depósito_inicial × (1 / r)',
        variables: [
          'm: multiplicador monetario simple (veces)',
          'r: coeficiente de encaje legal expresado en decimal (por ejemplo, 0,10 para 10%)',
          'ΔDepósitos_máx: expansión máxima teórica de los depósitos en el sistema bancario',
        ],
        interpretation:
          'Indica el límite superior teórico de expansión de depósitos bancarios ante una inyección inicial de reservas si los bancos prestaran el 100% de sus reservas excedentes y el público no retuviera efectivo.',
        limitations:
          'Es una simplificación de libro de texto. En la economía real el multiplicador efectivo es considerablemente menor porque los hogares mantienen efectivo fuera de los bancos, las entidades guardan reservas voluntarias por prudencia y la expansión del crédito está condicionada por la solvencia de los clientes y los requisitos de capital de Basilea III.',
      },
      {
        name: 'Margen Neto de Interés (NIM, Net Interest Margin)',
        expression: 'NIM (%) = [(Ingresos por intereses - Gastos por intereses) / Activos productivos promedio] × 100',
        variables: [
          'Ingresos por intereses: intereses devengados por cartera de préstamos y portafolio de bonos',
          'Gastos por intereses: intereses pagados a depositantes y a acreedores financieros',
          'Activos productivos promedio: saldo promedio de préstamos e inversiones financieras generadoras de interés',
        ],
        interpretation:
          'Mide la rentabilidad bruta de intermediación financiera generada por cada 100 unidades monetarias colocadas en activos productivos durante un año.',
        limitations:
          'No deduce gastos administrativos, provisiones por cartera incobrable ni impuestos. Un NIM inusualmente alto puede deberse a préstamos de alto riesgo crediticio o baja competencia bancaria, y no necesariamente a mayor solidez institucional.',
      },
    ],
    numericalExample: {
      title: 'Expansión teórica de depósitos y cálculo del NIM en un banco comercial ficticio',
      scenario:
        'En un modelo didáctico de reservas fraccionarias con encaje legal del 10% (r = 0,10), sin fuga de efectivo ni reservas voluntarias, ingresa un depósito inicial de $10.000. Paralelamente, el Banco Horizonte (entidad ficticia) registra activos productivos promedio de $500 millones con un rendimiento medio del 8,5% anual y pasivos remunerados por $420 millones con un costo medio del 3,5% anual.',
      steps: [
        '1. Multiplicador monetario simple: m = 1 / 0,10 = 10.',
        '2. Expansión máxima teórica de depósitos: $10.000 × 10 = $100.000 totales ($10.000 en encaje acumulado y $90.000 en préstamos acumulados a lo largo de sucesivas rondas).',
        '3. Ingresos anuales por intereses de Banco Horizonte: $500 millones × 0,085 = $42,50 millones.',
        '4. Gastos anuales por intereses de Banco Horizonte: $420 millones × 0,035 = $14,70 millones.',
        '5. Margen financiero neto antes de provisiones: $42,50 millones - $14,70 millones = $27,80 millones.',
        '6. Margen Neto de Interés (NIM): ($27,80 millones / $500 millones) × 100 = 5,56%.',
      ],
      result: 'Depósitos máximos teóricos = $100.000 (m = 10); NIM de Banco Horizonte = 5,56%.',
      insight:
        'El NIM de 5,56% supera la simple resta de tasas (8,5% - 3,5% = 5,0%) porque parte de los activos productivos ($80 millones) está financiada con depósitos a la vista sin interés o con patrimonio propio, reduciendo el costo promedio de fondeo.',
    },
    chartConfig: {
      title: 'Expansión acumulada de depósitos y préstamos en 6 rondas (encaje 10%)',
      subtitle: 'Modelo didáctico partiendo de un depósito inicial de $10.000 sin fuga de efectivo',
      kind: 'comparison',
      primaryLabel: 'Depósitos acumulados ($)',
      secondaryLabel: 'Préstamos acumulados ($)',
      unit: 'USD',
      dataNote:
        'Serie ilustrativa sintética basada en el modelo teórico de reservas fraccionarias con encaje del 10% (r = 0,10), sin reservas voluntarias ni retención de efectivo. Cifras redondeadas al dólar entero; al continuar infinitas rondas converge a $100.000 en depósitos y $90.000 en préstamos.',
      points: [
        { label: 'Ronda 1', value: 10000, secondaryValue: 9000 },
        { label: 'Ronda 2', value: 19000, secondaryValue: 17100 },
        { label: 'Ronda 3', value: 27100, secondaryValue: 24390 },
        { label: 'Ronda 4', value: 34390, secondaryValue: 30951 },
        { label: 'Ronda 5', value: 40951, secondaryValue: 36856 },
        { label: 'Ronda 6', value: 46856, secondaryValue: 42170 },
      ],
    },
    analogy:
      'Un banco comercial funciona como el sistema de reservorios de agua potable de una ciudad: en condiciones normales, los vecinos no abren todos los grifos al mismo segundo, por lo que basta mantener una reserva de seguridad disponible y canalizar el resto del caudal hacia industrias y agricultura. Si un rumor provoca que todos abran todas las llaves a la vez (corrida bancaria), el tanque inmediato se vacía aunque la red entera siga siendo productiva.',
    caseStudy: {
      title: 'La quiebra de Silicon Valley Bank (SVB) y el descalce de plazos',
      classification: 'Caso histórico documentado',
      periodOrContext: 'Marzo de 2023, Estados Unidos (informe oficial de la Reserva Federal, abril de 2023)',
      narrative:
        'Entre 2020 y 2021, Silicon Valley Bank recibió un flujo extraordinario de depósitos procedentes de empresas tecnológicas y fondos de capital de riesgo; más del 85% de esos saldos superaba el límite asegurado por la FDIC ($250.000 por depositante). El banco invirtió gran parte de esos depósitos de corto plazo en bonos del Tesoro estadounidense y títulos hipotecarios de largo plazo a tasas fijas bajas, sin cubrir adecuadamente el riesgo de tasa de interés. Cuando la Reserva Federal elevó agresivamente las tasas entre 2022 y 2023 para frenar la inflación, el valor de mercado de esos bonos cayó con fuerza generando enormes pérdidas no realizadas. El 8 de marzo de 2023, al anunciar la venta de valores con una pérdida realizada de $1.800 millones y un intento fallido de ampliar capital, los clientes iniciaron retiros digitales masivos por más de $42.000 millones en un solo día (9 de marzo). El 10 de marzo de 2023, los reguladores cerraron la entidad y la pusieron bajo administración de la FDIC.',
      lessons: [
        'Incluso activos de muy alta calidad crediticia (bonos gubernamentales) pueden provocar insolvencia o corridas si existe un fuerte descalce de plazos sin cobertura frente a subidas de tasas de interés.',
        'La concentración de depósitos no asegurados en un solo sector económico multiplica la velocidad de una corrida bancaria en la era de la banca digital y las redes sociales.',
        'Las pérdidas no realizadas en carteras mantenidas hasta el vencimiento se vuelven pérdidas reales inmediatas en cuanto el banco se ve forzado a vender activos para atender retiros.',
      ],
    },
    commonMistakes: [
      'Creer que los bancos mantienen guardado en bóveda el 100% del dinero depositado en cuentas corrientes y de ahorro.',
      'Confundir iliquidez temporal con insolvencia definitiva, o asumir que tener un seguro de depósitos protege cualquier monto sin tope ni exclusiones.',
      'Suponer que el multiplicador monetario simple (1/r) predice con exactitud cuánto crecerá la oferta monetaria real, ignorando las restricciones de capital y la demanda de crédito.',
    ],
    summary: [
      'Los bancos conectan ahorro e inversión reduciendo costos de información y transformando plazos, montos y riesgos a cambio de un margen de intermediación.',
      'En el sistema de reservas fraccionarias, la concesión de créditos crea depósitos bancarios dentro de límites fijados por la liquidez, la regulación de capital y la solvencia de los prestatarios.',
      'Los principales riesgos bancarios son liquidez, crédito, tasa de interés y concentración; su contención exige capital regulatorio (Basilea III), supervisión prudencial y gestión de activos y pasivos.',
      'En economías dolarizadas, la ausencia de emisión monetaria propia hace aún más determinante la liquidez bancaria, la disciplina fiscal y el ingreso neto de divisas.',
    ],
    practicalExercise: {
      prompt:
        'Un banco comercial ficticio mantiene activos productivos promedio por $800 millones, genera ingresos anuales por intereses de $62 millones y paga $26 millones anuales en intereses a sus depositantes y acreedores. Calcula el Margen Neto de Interés (NIM) en porcentaje (%).',
      inputLabel: 'Margen Neto de Interés (NIM)',
      unit: '%',
      expectedValue: 4.5,
      tolerance: 0.05,
      hint: 'Resta los gastos por intereses de los ingresos por intereses, divide entre los activos productivos promedio y multiplica por 100.',
      solutionSteps: [
        'Paso 1: Calcular el ingreso neto por intereses = $62 millones - $26 millones = $36 millones.',
        'Paso 2: Dividir entre los activos productivos promedio = $36 millones / $800 millones = 0,045.',
        'Paso 3: Expresar en porcentaje = 0,045 × 100 = 4,5%.',
      ],
    },
    quiz: [
      {
        id: 'q-08-1',
        question: 'En el balance general de un banco comercial, ¿cómo se clasifican respectivamente un depósito a plazo de un cliente y un préstamo hipotecario otorgado por el banco?',
        options: [
          'El depósito es un activo y el préstamo hipotecario es un pasivo.',
          'El depósito es un pasivo y el préstamo hipotecario es un activo.',
          'Ambos son activos porque generan movimientos de efectivo.',
          'El depósito es patrimonio y el préstamo hipotecario es un gasto operativo.',
        ],
        correctIndex: 1,
        explanation:
          'El depósito representa una obligación que el banco debe devolver al cliente (pasivo), mientras que el préstamo hipotecario representa un derecho de cobro futuro a favor del banco (activo).',
        conceptTag: 'balance-bancario',
      },
      {
        id: 'q-08-2',
        question: 'Según el modelo didáctico simple de reservas fraccionarias sin fuga de efectivo ni reservas voluntarias, si el encaje legal es del 20% (r = 0,20), ¿cuál es el multiplicador monetario teórico?',
        options: ['5 veces', '2 veces', '10 veces', '20 veces'],
        correctIndex: 0,
        explanation:
          'El multiplicador simple es m = 1 / r = 1 / 0,20 = 5. En la realidad, retenciones de efectivo, reservas voluntarias y límites de capital hacen que la expansión efectiva sea menor.',
        conceptTag: 'multiplicador-monetario',
      },
      {
        id: 'q-08-3',
        question: '¿Qué diferencia fundamental existe entre un banco ilíquido y un banco insolvente?',
        options: [
          'El banco ilíquido tiene patrimonio negativo; el insolvente solo carece de cajeros automáticos.',
          'No existe diferencia práctica: toda falta de efectivo equivale a insolvencia contable.',
          'El banco ilíquido tiene activos superiores a sus pasivos pero no puede convertirlos rápido en efectivo; el insolvente tiene activos cuyo valor real es inferior a sus pasivos.',
          'El banco insolvente opera siempre con encaje cero, mientras el ilíquido incumple impuestos.',
        ],
        correctIndex: 2,
        explanation:
          'La liquidez se refiere a la disponibilidad inmediata de efectivo para atender retiros; la solvencia se refiere a que el valor económico de los activos supere las obligaciones totales (patrimonio positivo).',
        conceptTag: 'liquidez-vs-solvencia',
      },
      {
        id: 'q-08-4',
        question: 'En una economía oficialmente dolarizada (como Ecuador desde el año 2000), ¿qué limitación estructural tiene el banco central frente a una crisis bancaria?',
        options: [
          'No puede regular el encaje bancario ni administrar el sistema nacional de pagos.',
          'Los bancos comerciales tienen prohibido otorgar créditos hipotecarios a largo plazo.',
          'El seguro de depósitos desaparece automáticamente al adoptarse el dólar.',
          'No puede emitir dólares para actuar como prestamista ilimitado de última instancia.',
        ],
        correctIndex: 3,
        explanation:
          'Al adoptar una moneda extranjera de curso legal, el banco central renuncia a la emisión monetaria propia, por lo que no puede crear dólares ilimitadamente y depende de reservas líquidas previamente acumuladas y líneas externas.',
        conceptTag: 'banca-dolarizacion',
      },
    ],
    flashcards: [
      {
        id: 'fc-08-1',
        front: '¿Por qué un depósito bancario figura como pasivo en el balance del banco?',
        back: 'Porque es dinero que pertenece al depositante y constituye una obligación exigible que el banco debe restituir según las condiciones de la cuenta.',
        tag: 'Balance bancario',
      },
      {
        id: 'fc-08-2',
        front: '¿Qué mide el Margen Neto de Interés (NIM) y qué omite?',
        back: 'Mide [(Ingresos por intereses - Gastos por intereses) / Activos productivos promedio] × 100. Omite gastos operativos, provisiones por morosidad e impuestos.',
        tag: 'Rentabilidad bancaria',
      },
      {
        id: 'fc-08-3',
        front: '¿Qué es la transformación de plazos y qué riesgo principal genera?',
        back: 'Captar depósitos de corto plazo para financiar créditos o bonos de largo plazo. Genera vulnerabilidad ante corridas bancarias y subidas abruptas de tasas de interés.',
        tag: 'Riesgos bancarios',
      },
      {
        id: 'fc-08-4',
        front: '¿Cuál es el objetivo central de los estándares internacionales Basilea III?',
        back: 'Fortalecer la resiliencia del sistema bancario mediante mayores requisitos de capital de alta calidad (CET1), colchones anticíclicos y ratios mínimos de liquidez como el LCR.',
        tag: 'Regulación prudencial',
      },
    ],
    references: [
      {
        author: 'Mishkin, Frederic S.',
        year: '2019',
        title: 'The Economics of Money, Banking, and Financial Markets (12.ª ed.)',
        publisherOrSource: 'Pearson',
        note: 'Manual universitario de referencia sobre intermediación financiera, banca comercial y regulación.',
      },
      {
        author: 'McLeay, Michael; Radia, Amar; Thomas, Ryland',
        year: '2014',
        title: 'Money creation in the modern economy',
        publisherOrSource: 'Bank of England Quarterly Bulletin, Q1 2014',
        note: 'Explicación institucional moderna sobre cómo los bancos crean depósitos al otorgar crédito y sus límites.',
      },
      {
        author: 'Comité de Supervisión Bancaria de Basilea (BCBS / BIS)',
        year: '2017',
        title: 'Basilea III: Finalización de las reformas poscrisis',
        publisherOrSource: 'Banco de Pagos Internacionales (BIS)',
        note: 'Marco prudencial global vigente sobre capital y liquidez bancaria.',
      },
    ],
    academicNote:
      'Nota académica y regulatoria: ninguna entidad financiera está exenta de riesgo de liquidez, crédito o mercado. Las coberturas de los seguros de depósitos, los porcentajes de encaje legal y la tributación sobre intereses bancarios varían según la jurisdicción y están sujetos a reformas legales periódicas; verifique siempre la normativa vigente de la superintendencia financiera de su país.',
  },

  // =========================================================================
  // MÓDULO 9: POLÍTICA MONETARIA Y FISCAL
  // =========================================================================
  {
    id: 'mod-09',
    number: 9,
    title: 'Política monetaria y fiscal',
    shortTitle: 'Política monetaria y fiscal',
    level: 'Intermedio',
    track: 'Fundamentos y Economía',
    estimatedMinutes: 35,
    prerequisites: ['mod-05', 'mod-08'],
    relatedLab: 'economics',
    objectives: [
      'Diferenciar los mandatos, autoridades e instrumentos propios de la política monetaria y de la política fiscal.',
      'Explicar cómo los cambios en las tasas de interés de política monetaria se transmiten al crédito, la inversión, el tipo de cambio y la inflación.',
      'Analizar el multiplicador del gasto público, el déficit fiscal, la dinámica de la deuda pública y el efecto desplazamiento (crowding out).',
      'Evaluar la interacción entre política monetaria y fiscal, así como el margen de acción macroeconómica en economías dolarizadas.',
    ],
    sections: [
      {
        heading: '1. Política monetaria: mandatos, herramientas y canales de transmisión',
        paragraphs: [
          'La política monetaria consiste en las decisiones que adopta el banco central de un país con moneda propia para influir sobre las condiciones financieras, la liquidez y el costo del dinero con el fin de estabilizar la economía. Muchos bancos centrales operan bajo un esquema de metas de inflación (por ejemplo, una referencia cercana al 2% anual en economías avanzadas); el Banco Central Europeo prioriza la estabilidad de precios, mientras la Reserva Federal de Estados Unidos tiene un mandato dual de estabilidad de precios y máximo empleo sostenible.',
          'Su instrumento convencional principal es la tasa de interés de política monetaria (tasa de corto plazo de referencia), complementada por operaciones de mercado abierto (compra o venta de bonos gubernamentales para inyectar o drenar liquidez), ventanillas de liquidez y encaje legal. Cuando la economía atraviesa una recesión severa y las tasas se acercan a cero, algunos bancos centrales han recurrido a herramientas no convencionales como la expansión cuantitativa (compra masiva de bonos de largo plazo) y la orientación futura (comunicación explícita sobre el rumbo esperado de tasas).',
          'Las decisiones monetarias no actúan instantáneamente, sino a través de canales de transmisión con rezagos habituales de varios trimestres. Una política monetaria contractiva (alza de tasas) encarece hipotecas y créditos empresariales, incentiva el ahorro frente al consumo, reduce la valoración presente de activos financieros y tiende a apreciar la moneda local, moderando así la demanda agregada y las presiones inflacionarias. Una política expansiva (baja de tasas) busca el efecto contrario, pero si se sostiene en exceso con capacidad productiva limitada puede avivar la inflación.',
        ],
        keyTakeaway:
          'La política monetaria regula el costo del dinero y la liquidez para anclar la inflación y suavizar el ciclo económico, pero opera con rezagos variables y depende de la credibilidad del banco central.',
      },
      {
        heading: '2. Política fiscal: ingresos tributarios, gasto público, multiplicador y deuda',
        paragraphs: [
          'La política fiscal corresponde al poder ejecutivo y al legislativo, quienes definen el presupuesto del Estado: cuánto recaudar mediante impuestos (renta, consumo/IVA, aranceles) y cómo asignar el gasto público (educación, salud, infraestructura, transferencias sociales y servicio de la deuda). Si en un año el gasto total supera los ingresos públicos existe déficit fiscal; si los ingresos superan al gasto, superávit fiscal. La acumulación histórica de déficits financiados mediante préstamos o bonos conforma la deuda pública.',
          'La política fiscal actúa por dos vías. Primero, mediante estabilizadores automáticos: durante una desaceleración económica, la recaudación de impuestos progresivos cae automáticamente y aumentan prestaciones como el seguro de desempleo, amortiguando la caída del ingreso disponible sin requerir nuevas leyes. Segundo, mediante política fiscal discrecional, cuando el gobierno aprueba recortes de impuestos o planes extraordinarios de inversión pública para estimular la demanda (política expansiva) o ajusta gastos y sube tributos para contener déficits e inflación (política contractiva).',
          'En recesiones con capacidad productiva ociosa, un dólar de gasto público puede generar más de un dólar de actividad económica a través del multiplicador fiscal. Sin embargo, el efecto real rara vez alcanza los valores extremos de los modelos cerrados simples: parte del impulso se filtra hacia importaciones e impuestos, y si el Estado financia déficits persistentes en una economía cercana al pleno empleo puede elevar las tasas de interés o la prima de riesgo país, desplazando inversión privada (fenómeno conocido como crowding out) y comprometiendo la sostenibilidad de la deuda.',
        ],
        keyTakeaway:
          'La política fiscal influye directamente en la demanda agregada y en la provisión de bienes públicos, pero enfrenta restricciones intertemporales de financiamiento, riesgo de crowding out y límites de sostenibilidad de la deuda.',
      },
      {
        heading: '3. Coordinación macroeconómica, credibilidad y el marco de la dolarización',
        paragraphs: [
          'El desempeño macroeconómico depende críticamente de la coherencia entre la política monetaria y la fiscal. Cuando el banco central sube las tasas para enfriar la inflación mientras el gobierno mantiene déficits fiscales muy expansivos, ambas fuerzas tiran en direcciones opuestas: las tasas de interés deben permanecer más altas por más tiempo, encareciendo tanto el crédito privado como el costo futuro de refinanciar la deuda pública. Por esta razón, la evidencia empírica respalda la independencia operativa del banco central para impedir la monetización directa de déficits fiscales, causa clásica de episodios de inflación alta o hiperinflación.',
          'La credibilidad institucional es un activo macroeconómico tangible. Si empresas, sindicatos y consumidores confían en que la autoridad monetaria cumplirá su meta inflacionaria y que el fisco mantendrá una trayectoria creíble de deuda, las expectativas de inflación permanecen ancladas, reduciendo el costo en empleo necesario para estabilizar los precios tras un choque de oferta.',
          'En economías oficialmente dolarizadas —como Ecuador desde enero de 2000—, el país renuncia a la política monetaria y cambiaria autónoma, importando indirectamente las condiciones financieras globales de la Reserva Federal de Estados Unidos y logrando históricamente mayor estabilidad nominal de precios que bajo monedas débiles previas. No obstante, al no existir devaluación cambiaria ni emisión local para absorber choques externos (como una caída brusca del precio del petróleo), el peso de la estabilización recae sobre la disciplina fiscal contracíclica, la acumulación de fondos de ahorro en tiempos de bonanza, la flexibilidad productiva y el acceso sostenible a financiamiento internacional.',
        ],
        keyTakeaway:
          'Sin coordinación fiscal y monetaria, el control de la inflación resulta más costoso; en economías dolarizadas, la sostenibilidad fiscal y la competitividad real sustituyen a la emisión monetaria como anclas de estabilidad.',
      },
    ],
    definitions: [
      {
        term: 'Tasa de política monetaria',
        definition:
          'Tasa de interés de muy corto plazo fijada o guiada por el banco central para señalar su postura monetaria e influir sobre las tasas interbancarias, bancarias y de mercado.',
        category: 'Macroeconomía',
      },
      {
        term: 'Operaciones de mercado abierto (OMA)',
        definition:
          'Compra o venta de títulos valores (habitualmente deuda pública) por parte del banco central en el mercado secundario con el propósito de inyectar o absorber liquidez del sistema financiero.',
        category: 'Política monetaria',
      },
      {
        term: 'Multiplicador fiscal',
        definition:
          'Razón que mide cuánto varía el Producto Interno Bruto (PIB) ante un cambio de una unidad monetaria en el gasto público o en los impuestos; su magnitud real depende del ciclo económico, la apertura comercial y la política monetaria.',
        category: 'Política fiscal',
      },
      {
        term: 'Efecto desplazamiento (Crowding out)',
        definition:
          'Reducción de la inversión o del consumo privado que puede ocurrir cuando un mayor endeudamiento público eleva las tasas de interés o la prima de riesgo financiero, encareciendo el crédito para el sector privado.',
        category: 'Política fiscal',
      },
    ],
    formulas: [
      {
        name: 'Multiplicador keynesiano simple del gasto público',
        expression: 'k_G = 1 / (1 - PMC)   ;   ΔY = k_G × ΔG',
        variables: [
          'k_G: multiplicador teórico del gasto público',
          'PMC: propensión marginal a consumir (fracción de cada dólar adicional de ingreso que se gasta en consumo, 0 < PMC < 1)',
          'ΔG: variación autónoma del gasto público',
          'ΔY: variación teórica del ingreso agregado (PIB) en el modelo simple',
        ],
        interpretation:
          'Muestra cómo un aumento inicial del gasto público se multiplica a medida que se convierte en ingreso y consumo de rondas sucesivas de hogares y empresas.',
        limitations:
          'Modelo pedagógico de corto plazo con precios fijos, economía cerrada y sin impuestos inducidos ni respuesta monetaria. En economías abiertas con impuestos, importaciones, expectativas racionales y posibles alzas de tasas de interés, el multiplicador empírico suele ser sustancialmente menor (a menudo entre 0,5 y 1,5 según el ciclo y las condiciones financieras).',
      },
      {
        name: 'Regla de Taylor simplificada (referencia pedagógica)',
        expression: 'i = r* + π + 0,5 × (π - π*) + 0,5 × (y - y*)',
        variables: [
          'i: tasa nominal de política monetaria sugerida (%)',
          'r*: tasa de interés real neutral de largo plazo (%)',
          'π: tasa de inflación anual observada (%)',
          'π*: meta de inflación del banco central (%)',
          '(y - y*): brecha del producto en porcentaje respecto al PIB potencial',
        ],
        interpretation:
          'Formaliza el principio de Taylor: cuando la inflación sube 1 punto porcentual por encima de la meta, la tasa nominal debe subir más de 1 punto porcentual (1,5 puntos en la regla básica) para que la tasa real aumente y enfríe la demanda.',
        limitations:
          'No es una regla automática ni legalmente vinculante. Tanto la tasa real neutral (r*) como el producto potencial (y*) son variables no observables que se estiman con incertidumbre y se revisan con frecuencia, además de existir riesgos de estabilidad financiera no capturados por la ecuación.',
      },
    ],
    numericalExample: {
      title: 'Cálculo ilustrativo con la Regla de Taylor y el multiplicador fiscal simple',
      scenario:
        'En una economía ficticia con moneda propia, la tasa real neutral estimada es r* = 2%, la meta de inflación es π* = 2%, la inflación anual observada repunta a π = 5% y la brecha del producto es +2% (economía operando sobre su potencial). Por separado, en un modelo keynesiano simple de economía cerrada con PMC = 0,75, se evalúa un aumento del gasto público de $200 millones.',
      steps: [
        '1. Brecha inflacionaria: π - π* = 5% - 2% = +3%.',
        '2. Componente de reacción a la inflación: 0,5 × 3% = +1,5%.',
        '3. Componente de reacción a la brecha del producto: 0,5 × 2% = +1,0%.',
        '4. Tasa nominal sugerida por la Regla de Taylor: i = 2% + 5% + 1,5% + 1,0% = 9,5% (tasa real implícita aproximada = 9,5% - 5% = 4,5%, postura contractiva superior a r* = 2%).',
        '5. Multiplicador simple del gasto público: k_G = 1 / (1 - 0,75) = 1 / 0,25 = 4.',
        '6. Impacto teórico máximo en el modelo cerrado: ΔY = 4 × $200 millones = $800 millones.',
      ],
      result: 'Tasa nominal de referencia según Taylor = 9,5%; expansión teórica del modelo fiscal simple = $800 millones.',
      insight:
        'Si el gobierno expandiera el gasto público justo cuando la brecha del producto ya es positiva (+2%) y la inflación duplica la meta, obligaría al banco central a mantener tasas aún más altas para evitar desanclar la inflación.',
    },
    chartConfig: {
      title: 'Respuesta de la tasa nominal según la Regla de Taylor ante distintos niveles de inflación',
      subtitle: 'Modelo pedagógico con r* = 2%, meta π* = 2% y brecha de producto igual a 0%',
      kind: 'comparison',
      primaryLabel: 'Inflación observada (%)',
      secondaryLabel: 'Tasa nominal sugerida (%)',
      unit: '%',
      dataNote:
        'Serie ilustrativa sintética calculada mediante la ecuación pedagógica de John Taylor (1993) bajo los supuestos simplificados r* = 2%, π* = 2% y brecha de producto nula. No constituye pronóstico ni decisión oficial de ningún banco central.',
      points: [
        { label: 'Inf. 1%', value: 1.0, secondaryValue: 2.5 },
        { label: 'Inf. 2%', value: 2.0, secondaryValue: 4.0 },
        { label: 'Inf. 3%', value: 3.0, secondaryValue: 5.5 },
        { label: 'Inf. 4%', value: 4.0, secondaryValue: 7.0 },
        { label: 'Inf. 5%', value: 5.0, secondaryValue: 8.5 },
        { label: 'Inf. 6%', value: 6.0, secondaryValue: 10.0 },
      ],
    },
    analogy:
      'Conducir la macroeconomía se asemeja a pilotar un barco de gran tonelaje con dos timones y respuesta diferida: la política monetaria regula la velocidad del motor (tasas de interés) y la política fiscal administra el lastre y el combustible (impuestos y gasto). Si los capitanes maniobran con retraso o en sentidos contrarios, la embarcación oscila bruscamente antes de recuperar el rumbo.',
    caseStudy: {
      title: 'El ciclo global de endurecimiento monetario frente al repunte inflacionario de 2021–2023',
      classification: 'Caso histórico documentado',
      periodOrContext: '2021–2024, Estados Unidos y Eurozona (datos oficiales de BLS, Eurostat, Reserva Federal y BCE)',
      narrative:
        'Tras las fuertes medidas de estímulo fiscal y monetario desplegadas en 2020 frente a la pandemia de COVID-19, la reapertura económica coincidió con cuellos de botella en cadenas de suministro globales y, en 2022, con un choque severo en precios de energía y alimentos. La inflación interanual del IPC alcanzó el 9,1% en Estados Unidos en junio de 2022 (Bureau of Labor Statistics) y superó el 10% en la zona euro en octubre de 2022 (Eurostat). Para frenar la escalada de precios y evitar un desanclaje de expectativas, la Reserva Federal elevó el rango de los fondos federales desde 0,00%–0,25% en marzo de 2022 hasta 5,25%–5,50% en julio de 2023, mientras el Banco Central Europeo subió su tasa de facilidad de depósito desde -0,50% hasta 4,00% en septiembre de 2023. La inflación cedió gradualmente durante 2023 y 2024, pero el alza de tasas encareció de manera pronunciada las hipotecas, el financiamiento corporativo y el servicio de deuda de gobiernos emergentes y dolarizados.',
      lessons: [
        'Las alzas de tasas de política monetaria actúan con rezagos de varios trimestres sobre la inflación subyacente, exigiendo paciencia analítica y comunicación clara.',
        'Los ciclos monetarios de la Reserva Federal repercuten globalmente sobre el costo de financiamiento de países emergentes y economías dolarizadas, aun cuando estos no controlen la tasa estadounidense.',
        'La combinación de déficits fiscales elevados con tasas reales positivas incrementa rápidamente el gasto público destinado al pago de intereses de la deuda.',
      ],
    },
    commonMistakes: [
      'Atribuir decisiones de impuestos o gasto público al banco central, o suponer que el ministerio de finanzas fija directamente la tasa de política monetaria en países con banca central independiente.',
      'Creer que bajar las tasas de interés genera siempre crecimiento real sostenible sin efectos secundarios sobre la inflación o sobre el valor de la moneda.',
      'Aplicar el multiplicador keynesiano simple 1/(1 - PMC) directamente a una economía abierta y endeudada sin descontar importaciones, impuestos ni posibles efectos de desplazamiento.',
    ],
    summary: [
      'La política monetaria gestiona tasas de interés y liquidez desde el banco central; la política fiscal administra impuestos, gasto y endeudamiento desde el gobierno y el parlamento.',
      'El principio de Taylor subraya que combatir la inflación requiere elevar la tasa nominal más que el repunte inflacionario para aumentar la tasa de interés real.',
      'El estímulo fiscal puede amortiguar recesiones, pero déficits persistentes en contextos de alta demanda o alto endeudamiento elevan el riesgo de crowding out y vulnerabilidad soberana.',
      'En economías dolarizadas, la ausencia de emisión monetaria propia coloca a la disciplina fiscal, las reservas de liquidez y la productividad real en el centro de la estabilidad económica.',
    ],
    practicalExercise: {
      prompt:
        'En el modelo keynesiano simple de economía cerrada sin impuestos ni comercio exterior, si la propensión marginal a consumir (PMC) es 0,80 y el gobierno incrementa el gasto público en $150 millones, ¿cuál es el aumento teórico total del ingreso agregado (ΔY) en millones de dólares?',
      inputLabel: 'Aumento teórico del ingreso agregado (ΔY)',
      unit: 'millones USD',
      expectedValue: 750,
      tolerance: 1,
      hint: 'Primero calcula el multiplicador k_G = 1 / (1 - PMC) y luego multiplica por el cambio en el gasto público ($150 millones).',
      solutionSteps: [
        'Paso 1: Calcular el multiplicador simple: k_G = 1 / (1 - 0,80) = 1 / 0,20 = 5.',
        'Paso 2: Multiplicar por el incremento del gasto público: ΔY = 5 × $150 millones = $750 millones.',
        'Nota interpretativa: En economías reales abiertas con impuestos e importaciones, el multiplicador efectivo sería menor.',
      ],
    },
    quiz: [
      {
        id: 'q-09-1',
        question: '¿Cuál de las siguientes medidas corresponde específicamente a una política monetaria contractiva?',
        options: [
          'Aumentar el impuesto al valor agregado (IVA) aprobado por el parlamento.',
          'Recortar el presupuesto anual de obras públicas de infraestructura.',
          'Elevar la tasa de interés de referencia y vender bonos en operaciones de mercado abierto para drenar liquidez.',
          'Establecer subsidios temporales a los combustibles desde el ministerio de finanzas.',
        ],
        correctIndex: 2,
        explanation:
          'Elevar la tasa de referencia y vender valores en operaciones de mercado abierto son instrumentos propios del banco central para restringir liquidez y contener la inflación; las otras opciones son medidas fiscales.',
        conceptTag: 'instrumentos-monetarios-vs-fiscales',
      },
      {
        id: 'q-09-2',
        question: 'Según el principio de Taylor, si la inflación anual aumenta en 1 punto porcentual por encima de la meta, ¿cómo debería reaccionar la tasa nominal de interés para frenar la demanda?',
        options: [
          'Subir más de 1 punto porcentual para elevar la tasa de interés real.',
          'Subir exactamente 0,5 puntos porcentuales para no perjudicar al crédito.',
          'Mantenerse fija mientras no cambie el tipo de cambio.',
          'Reducirse en 1 punto porcentual para compensar la pérdida de poder adquisitivo.',
        ],
        correctIndex: 0,
        explanation:
          'Si la tasa nominal subiera menos que la inflación, la tasa real bajaría y estimularía aún más el gasto; para enfriar la demanda, el alza nominal debe superar el alza de inflación.',
        conceptTag: 'regla-de-taylor',
      },
      {
        id: 'q-09-3',
        question: '¿Cuál de los siguientes factores tiende a REDUCIR el valor real del multiplicador fiscal respecto al modelo simple 1/(1 - PMC)?',
        options: [
          'Una mayor propensión a consumir bienes producidos íntegramente dentro del país.',
          'Una elevada proporción del ingreso adicional destinada a importaciones y al pago de impuestos, junto con posibles alzas en las tasas de interés.',
          'La existencia de amplia capacidad productiva ociosa y tasas de interés fijas en cero.',
          'La eliminación total de aranceles a las exportaciones.',
        ],
        correctIndex: 1,
        explanation:
          'Las fugas hacia impuestos e importaciones y el encarecimiento del crédito (crowding out) disminuyen cuánto gasto permanece circulando dentro de la economía doméstica en cada ronda.',
        conceptTag: 'multiplicador-fiscal',
      },
      {
        id: 'q-09-4',
        question: '¿Por qué los estabilizadores automáticos (como el impuesto progresivo a la renta y el seguro de desempleo) son valiosos durante una desaceleración económica?',
        options: [
          'Porque garantizan que el déficit fiscal sea siempre igual a cero.',
          'Porque permiten al banco central eliminar completamente la inflación en un mes.',
          'Porque sustituyen la necesidad de cualquier presupuesto público.',
          'Porque amortiguan la caída del ingreso disponible de forma inmediata sin esperar a la aprobación legislativa de nuevos paquetes discrecionales.',
        ],
        correctIndex: 3,
        explanation:
          'Los estabilizadores automáticos responden sin rezagos legislativos al ciclo económico: reducen la carga tributaria efectiva y elevan transferencias cuando cae la actividad, y se revierten durante la expansión.',
        conceptTag: 'estabilizadores-automaticos',
      },
    ],
    flashcards: [
      {
        id: 'fc-09-1',
        front: '¿Qué diferencia existe entre déficit fiscal y deuda pública?',
        back: 'El déficit fiscal es una variable flujo (gastos menos ingresos en un periodo, como un año). La deuda pública es una variable stock (el saldo acumulado de obligaciones estatales pendientes de pago).',
        tag: 'Política fiscal',
      },
      {
        id: 'fc-09-2',
        front: '¿Cómo drena liquidez un banco central mediante Operaciones de Mercado Abierto (OMA)?',
        back: 'Vendiendo bonos al sistema financiero: los bancos pagan con sus reservas, lo que reduce la liquidez disponible y presiona al alza las tasas de interés de corto plazo.',
        tag: 'Política monetaria',
      },
      {
        id: 'fc-09-3',
        front: '¿Qué describe el efecto desplazamiento o crowding out?',
        back: 'La disminución de la inversión privada que puede producirse cuando mayores déficits y endeudamiento público elevan las tasas de interés o la prima de riesgo financiero.',
        tag: 'Política fiscal',
      },
      {
        id: 'fc-09-4',
        front: '¿Por qué es clave la independencia operativa del banco central?',
        back: 'Para evitar presiones políticas de corto plazo orientadas a financiar déficits con emisión monetaria, fortaleciendo la credibilidad y manteniendo ancladas las expectativas de inflación.',
        tag: 'Institucionalidad macroeconómica',
      },
    ],
    references: [
      {
        author: 'Mankiw, N. Gregory',
        year: '2021',
        title: 'Principios de Economía (8.ª ed.)',
        publisherOrSource: 'Cengage Learning',
        note: 'Capítulos sobre sistema monetario, inflación y política monetaria y fiscal.',
      },
      {
        author: 'Blanchard, Olivier',
        year: '2021',
        title: 'Macroeconomía (8.ª ed.)',
        publisherOrSource: 'Pearson',
        note: 'Tratamiento riguroso de interacción monetaria-fiscal, dinámica de deuda y expectativas.',
      },
      {
        author: 'Taylor, John B.',
        year: '1993',
        title: 'Discretion versus policy rules in practice',
        publisherOrSource: 'Carnegie-Rochester Conference Series on Public Policy, 39, 195–214',
        note: 'Artículo fundacional donde se formula la regla de referencia para tasas de interés.',
      },
    ],
    academicNote:
      'Nota académica y de riesgos: los modelos macroeconómicos simplificados (como el multiplicador cerrado o la regla de Taylor) son marcos conceptuales pedagógicos y no herramientas de predicción infalible. Las reformas tributarias, reglas fiscales y decisiones monetarias cambian según el entorno institucional y legal, y nunca garantizan resultados determinados en mercados financieros.',
  },

  // =========================================================================
  // MÓDULO 10: MERCADOS FINANCIEROS
  // =========================================================================
  {
    id: 'mod-10',
    number: 10,
    title: 'Mercados financieros',
    shortTitle: 'Mercados financieros',
    level: 'Principiante',
    track: 'Banca, Mercados e Inversión',
    estimatedMinutes: 30,
    prerequisites: ['mod-06', 'mod-08'],
    relatedLab: 'stock-market',
    objectives: [
      'Explicar las funciones económicas esenciales de los mercados financieros: asignación de capital, descubrimiento de precios, provisión de liquidez y transferencia de riesgos.',
      'Clasificar los mercados según su etapa de negociación (primario y secundario), su horizonte (dinero y capitales), el tipo de instrumento y su estructura (bursátil frente a OTC).',
      'Cuantificar la liquidez mediante el spread bid-ask relativo y calcular el rendimiento total en un periodo (HPR).',
      'Evaluar el significado y los límites de la eficiencia de mercado y el rol de los reguladores en la transparencia financiera.',
    ],
    sections: [
      {
        heading: '1. ¿Qué son los mercados financieros y qué funciones cumplen?',
        paragraphs: [
          'Un mercado financiero es el conjunto de mecanismos, reglas e infraestructuras —físicas o electrónicas— donde se emiten e intercambian instrumentos financieros como bonos, acciones, divisas o derivados. Mientras en la financiación indirecta un banco capta depósitos y decide a quién prestar, en los mercados financieros opera la financiación directa: empresas y gobiernos emiten títulos que son adquiridos directamente por ahorristas individuales o inversionistas institucionales (fondos de pensiones, aseguradoras y fondos de inversión).',
          'Cuando funcionan bajo reglas transparentes, los mercados financieros cumplen cuatro funciones clave para la economía real. Primero, asignan el capital escaso hacia los proyectos con mejor relación esperada entre retorno y riesgo. Segundo, descubren precios en tiempo real al agregar las expectativas y análisis de millones de participantes. Tercero, proporcionan liquidez, permitiendo convertir un título en efectivo antes de su vencimiento sin desarmar la inversión productiva subyacente. Cuarto, facilitan la transferencia de riesgos, por ejemplo cuando un exportador agrícola fija el tipo de cambio futuro mediante un contrato derivado.',
          'Ninguna de estas funciones es automática ni perfecta: los mercados financieros también pueden atravesar episodios de euforia, pánico, iliquidez súbita o valoración desacoplada de los fundamentos económicos. Comprender su arquitectura permite participar con disciplina en lugar de dejarse arrastrar por rumores o promesas de ganancias rápidas.',
        ],
        keyTakeaway:
          'Los mercados financieros conectan directamente a emisores e inversionistas para asignar capital, formar precios, proveer liquidez y transferir riesgos, aunque no están exentos de volatilidad ni excesos.',
      },
      {
        heading: '2. Taxonomía de los mercados: primario, secundario, de dinero, de capitales y OTC',
        paragraphs: [
          'La distinción más importante para quien inicia es la diferencia entre mercado primario y mercado secundario. En el mercado primario se crean y colocan títulos nuevos —por ejemplo, una Oferta Pública Inicial (OPI) de acciones o una subasta de bonos del Estado— y es allí donde el dinero de los inversionistas entra directamente al emisor para financiar sus operaciones. En el mercado secundario los inversionistas intercambian entre sí valores ya emitidos: aunque la empresa emisora no recibe efectivo adicional en cada compraventa diaria, el mercado secundario es indispensable porque la posibilidad de vender después convence a los compradores iniciales de participar en el mercado primario.',
          'Según el plazo de los instrumentos, se distingue entre mercado de dinero y mercado de capitales. El mercado de dinero negocia deuda de corto plazo (generalmente hasta un año) con alta liquidez y menor sensibilidad a tasas, como letras del Tesoro, papel comercial y acuerdos de recompra (repos), utilizados por bancos y tesorerías corporativas para gestionar excedentes temporales. El mercado de capitales negocia instrumentos de mediano y largo plazo, principalmente bonos a varios años y acciones sin vencimiento.',
          'Según su organización, existen mercados organizados o bursátiles —con contratos estandarizados, precios públicos y cámara de compensación que mitiga el riesgo de incumplimiento de la contraparte— frente a mercados extrabursátiles u OTC (Over-The-Counter), donde instituciones financieras negocian bilateralmente condiciones a medida. Gran parte del mercado global de divisas (Forex), bonos corporativos y derivados personalizados opera en redes OTC, lo que ofrece flexibilidad pero puede implicar menor transparencia de precios y mayor riesgo de contraparte.',
        ],
        keyTakeaway:
          'El mercado primario financia directamente al emisor y el secundario aporta liquidez; el mercado de dinero cubre el corto plazo, el de capitales el largo plazo, y las plataformas bursátiles estandarizan lo que el OTC negocia bilateralmente.',
      },
      {
        heading: '3. Liquidez, spread bid-ask, eficiencia de mercado y regulación',
        paragraphs: [
          'La liquidez mide la facilidad con la que un activo puede comprarse o venderse rápidamente a un precio cercano a su valor de mercado vigente sin generar distorsiones abruptas. Un indicador directo de liquidez es el spread bid-ask (horquilla compra-venta): el precio Bid es el máximo que un comprador está dispuesto a pagar hoy, y el precio Ask es el mínimo al que un vendedor acepta vender. Si compras al Ask y vendes de inmediato al Bid, la diferencia es un costo implícito inmediato. En valores masivamente negociados ese spread suele ser minúsculo, mientras que en títulos poco negociados puede absorber varios puntos porcentuales desde el primer segundo.',
          'En 1970, el economista Eugene Fama sistematizó la Hipótesis de los Mercados Eficientes (HME), distinguiendo tres niveles: forma débil (los precios actuales ya incorporan los precios y volúmenes históricos, cuestionando que simples patrones gráficos permitan ganar consistentemente), forma semifuerte (los precios reflejan rápidamente toda la información pública disponible, como estados financieros y noticias) y forma fuerte (incorporaría incluso información privada). La evidencia empírica y la economía conductual (Daniel Kahneman, Richard Thaler) muestran que los mercados son difíciles de batir sistemáticamente neto de costos, pero no perfectamente eficientes: existen fricciones de liquidez, límites al arbitraje y sesgos psicológicos colectivos.',
          'Para reducir la asimetría de información y proteger la confianza pública, los mercados cuentan con reguladores independientes —como la SEC en Estados Unidos, la CNMV en España o las superintendencias locales de mercado de valores— que exigen prospectos informativos, auditorías periódicas, separación patrimonial de cuentas de clientes y sanciones frente al abuso de información privilegiada (insider trading) o la manipulación de precios.',
        ],
        keyTakeaway:
          'El spread bid-ask revela el costo real de la liquidez, la eficiencia de mercado hace muy difícil superar consistentemente a los índices tras costos, y la regulación busca equidad informativa sin eliminar el riesgo de pérdida.',
      },
    ],
    definitions: [
      {
        term: 'Mercado primario',
        definition:
          'Segmento del mercado financiero donde emisores públicos o privados colocan títulos nuevos por primera vez y reciben directamente el capital aportado por los inversionistas.',
        category: 'Mercados financieros',
      },
      {
        term: 'Mercado secundario',
        definition:
          'Mercado donde se negocian entre inversionistas valores emitidos previamente, otorgando liquidez y formando precios continuos sin aportar capital directo nuevo al emisor.',
        category: 'Mercados financieros',
      },
      {
        term: 'Spread bid-ask (Horquilla compra-venta)',
        definition:
          'Diferencia entre el menor precio de venta disponible (Ask) y el mayor precio de compra disponible (Bid) para un activo financiero; constituye un costo implícito de transacción y un indicador de liquidez.',
        category: 'Microestructura de mercado',
      },
      {
        term: 'Mercado OTC (Over-The-Counter)',
        definition:
          'Mercado descentralizado fuera de una bolsa centralizada en el que participantes e intermediarios negocian instrumentos financieros de manera bilateral y, con frecuencia, personalizada.',
        category: 'Mercados financieros',
      },
    ],
    formulas: [
      {
        name: 'Spread bid-ask relativo (%)',
        expression: 'Spread (%) = [(Ask - Bid) / Precio_Medio] × 100   ;   Precio_Medio = (Ask + Bid) / 2',
        variables: [
          'Ask: menor precio al que los vendedores ofrecen el activo',
          'Bid: mayor precio al que los compradores demandan el activo',
          'Precio_Medio: punto medio entre Bid y Ask utilizado como referencia de precio',
        ],
        interpretation:
          'Expresa el costo porcentual inmediato de liquidez de entrar y salir de una posición pequeña. Cuanto menor es el spread relativo, más líquido suele ser el instrumento.',
        limitations:
          'Solo refleja la liquidez disponible en el primer nivel del libro de órdenes. Una orden de gran tamaño puede consumir varios niveles y sufrir impacto de mercado adicional (deslizamiento o slippage), y los spreads pueden ensancharse drásticamente en jornadas de crisis.',
      },
      {
        name: 'Rendimiento total del periodo (HPR, Holding Period Return)',
        expression: 'HPR (%) = [(P_1 - P_0 + Flujos_de_caja) / P_0] × 100',
        variables: [
          'P_0: precio inicial de compra del activo',
          'P_1: precio final de venta o valoración al cierre del periodo',
          'Flujos_de_caja: dividendos o intereses en efectivo percibidos durante el periodo',
        ],
        interpretation:
          'Mide el retorno porcentual total obtenido al mantener un activo durante un intervalo determinado, combinando variación de precio y rentas generadas.',
        limitations:
          'No anualiza periodos menores o mayores a un año, no ajusta por inflación, comisiones ni impuestos, y no indica el nivel de volatilidad ni la caída máxima asumida durante el periodo.',
      },
    ],
    numericalExample: {
      title: 'Comparación de spread bid-ask relativo y cálculo de HPR',
      scenario:
        'Un inversionista analiza dos títulos ficticios en el mercado secundario: el Activo A (muy líquido) cotiza con Bid = $99,95 y Ask = $100,05; el Activo B (poco líquido) cotiza con Bid = $48,50 y Ask = $51,50. Además, compra un instrumento a $100,00, recibe $3,50 en flujos durante un año y lo vende al finalizar el año a $108,50 (antes de comisiones e impuestos).',
      steps: [
        '1. Activo A — Precio Medio = ($100,05 + $99,95) / 2 = $100,00; Spread absoluto = $0,10.',
        '2. Activo A — Spread relativo = ($0,10 / $100,00) × 100 = 0,10%.',
        '3. Activo B — Precio Medio = ($51,50 + $48,50) / 2 = $50,00; Spread absoluto = $3,00.',
        '4. Activo B — Spread relativo = ($3,00 / $50,00) × 100 = 6,00%.',
        '5. Rendimiento total HPR = [($108,50 - $100,00 + $3,50) / $100,00] × 100 = ($12,00 / $100,00) × 100 = 12,00%.',
      ],
      result: 'Spread relativo Activo A = 0,10%; Spread relativo Activo B = 6,00%; HPR anual bruto = 12,00%.',
      insight:
        'En el Activo B, el inversionista parte perdiendo un 6% implícito solo por cruzar el spread bid-ask, lo que ilustra por qué la liquidez es un factor de costo tan determinante como las comisiones explícitas del corredor.',
    },
    chartConfig: {
      title: 'Orden de magnitud ilustrativo del spread bid-ask según segmento de mercado',
      subtitle: 'Comparación pedagógica del costo implícito de liquidez en cinco categorías de instrumentos',
      kind: 'bar',
      primaryLabel: 'Spread relativo ilustrativo (%)',
      unit: '%',
      dataNote:
        'Serie ilustrativa sintética con fines didácticos para reflejar la brecha típica de liquidez entre segmentos financieros. Los spreads efectivos cambian minuto a minuto según volatilidad, horario y profundidad del mercado.',
      points: [
        { label: 'Letras Tesoro', value: 0.02 },
        { label: 'Acciones gran cap.', value: 0.05 },
        { label: 'ETF índice amplio', value: 0.08 },
        { label: 'Bonos corp. medios', value: 0.6 },
        { label: 'Acciones ilíquidas', value: 2.4 },
      ],
    },
    analogy:
      'La diferencia entre un mercado bursátil líquido y un mercado OTC poco líquido se parece a cambiar moneda en una casa de cambio céntrica con gran volumen frente a vender una obra de arte única: la primera transacción ocurre en segundos con una brecha mínima entre compra y venta; la segunda exige tiempo, tasación bilateral y un margen de negociación mucho más amplio.',
    caseStudy: {
      title: 'Financiación directa frente a préstamo bancario en «Energía Solar Andina S.A.»',
      classification: 'Caso ilustrativo ficticio',
      periodOrContext: 'Caso corporativo ficticio diseñado con fines pedagógicos (horizonte de financiamiento a 7 años)',
      narrative:
        'La empresa ficticia Energía Solar Andina S.A. proyecta construir un parque fotovoltaico por $25 millones con retorno de inversión estimado a mediano plazo. Al evaluar cómo financiarse, descubre que un solo banco comercial local enfrenta límites regulatorios de concentración crediticia y solo ofrece crédito a 4 años con garantías inmobiliarias rígidas. Como alternativa, la compañía estructura con una casa de valores una emisión de bonos corporativos a 7 años en el mercado primario, cumpliendo con auditorías externas, calificación de riesgo y publicación trimestral de estados financieros. Decenas de fondos de pensiones, cooperativas y ahorristas adquieren fracciones de la emisión, sabiendo que podrán negociar los bonos posteriormente en el mercado secundario si necesitan liquidez anticipada.',
      lessons: [
        'El mercado de capitales permite diversificar fuentes de fondeo y adecuar el plazo de la deuda a la vida útil de proyectos productivos de largo plazo.',
        'Acceder a financiación directa impone costos iniciales de estructuración y mayores exigencias de transparencia e información periódica al público.',
        'La existencia de un mercado secundario funcional reduce la tasa que exigen los inversionistas en el mercado primario al disminuir la prima por iliquidez.',
      ],
    },
    commonMistakes: [
      'Pensar que comprar acciones de una empresa consolidada en la bolsa (mercado secundario) entrega dinero fresco directamente a la tesorería de esa compañía.',
      'Ignorar el spread bid-ask al operar en plataformas con «cero comisiones», creyendo erróneamente que la transacción no tiene costo implícito alguno.',
      'Asumir que porque un mercado está regulado las inversiones están protegidas contra pérdidas de precio o quiebras de emisores.',
    ],
    summary: [
      'Los mercados financieros canalizan ahorro hacia inversión directa, forman precios públicos, brindan liquidez y permiten gestionar riesgos.',
      'El mercado primario emite nuevos valores para financiar al emisor; el mercado secundario permite intercambiarlos posteriormente entre inversionistas.',
      'El spread bid-ask mide un costo real e inmediato de liquidez que conviene comparar junto con las comisiones explícitas.',
      'La eficiencia informativa dificulta superar de forma constante al mercado neto de costos, y la regulación promueve transparencia pero nunca elimina el riesgo financiero.',
    ],
    practicalExercise: {
      prompt:
        'Un título financiero ficticio presenta un mejor precio de compra (Bid) de $39,60 y un mejor precio de venta (Ask) de $40,40. Calcula el spread bid-ask relativo en porcentaje (%) respecto al precio medio.',
      inputLabel: 'Spread bid-ask relativo',
      unit: '%',
      expectedValue: 2,
      tolerance: 0.05,
      hint: 'Primero obtén el precio medio (Ask + Bid) / 2; luego divide (Ask - Bid) entre ese precio medio y multiplica por 100.',
      solutionSteps: [
        'Paso 1: Calcular el precio medio = ($40,40 + $39,60) / 2 = $40,00.',
        'Paso 2: Calcular el spread absoluto = $40,40 - $39,60 = $0,80.',
        'Paso 3: Calcular el spread relativo = ($0,80 / $40,00) × 100 = 2,0%.',
      ],
    },
    quiz: [
      {
        id: 'q-10-1',
        question: '¿En qué situación el capital pagado por los inversionistas ingresa directamente a la empresa emisora?',
        options: [
          'Cuando un inversionista compra acciones en la bolsa a otro inversionista particular.',
          'Cada vez que el precio de la acción sube un 10% en el mercado secundario.',
          'Cuando un fondo cotizado (ETF) rebalancea su cartera en bolsa.',
          'Cuando la empresa emite acciones nuevas en una Oferta Pública Inicial (OPI) en el mercado primario.',
        ],
        correctIndex: 3,
        explanation:
          'Solo en el mercado primario (como una OPI o una ampliación de capital) el emisor recibe directamente los fondos; las compraventas posteriores en el mercado secundario ocurren entre inversionistas.',
        conceptTag: 'mercado-primario-vs-secundario',
      },
      {
        id: 'q-10-2',
        question: '¿Cuál de los siguientes instrumentos pertenece típicamente al mercado de dinero y NO al mercado de capitales?',
        options: [
          'Acciones ordinarias de una compañía tecnológica.',
          'Bonos corporativos con vencimiento a 15 años.',
          'Letras del Tesoro con vencimiento a 90 días.',
          'Bonos soberanos con vencimiento a 30 años.',
        ],
        correctIndex: 2,
        explanation:
          'El mercado de dinero comprende instrumentos de deuda de corto plazo (generalmente hasta un año) y alta liquidez, como las letras del Tesoro a 90 días.',
        conceptTag: 'mercado-dinero-vs-capitales',
      },
      {
        id: 'q-10-3',
        question: '¿Qué implica un spread bid-ask amplio en un instrumento financiero?',
        options: [
          'Menor liquidez y mayor costo implícito inmediato al comprar y vender el activo.',
          'Mayor liquidez y menores costos implícitos de transacción.',
          'Garantía regulatoria de que el activo rendirá por encima de la inflación.',
          'Que el instrumento se negocia únicamente en el mercado primario.',
        ],
        correctIndex: 0,
        explanation:
          'Un spread amplio significa que existe una brecha grande entre el precio al que se puede comprar (Ask) y el precio al que se puede vender de inmediato (Bid), reflejando menor liquidez y mayor costo implícito.',
        conceptTag: 'liquidez-spread',
      },
      {
        id: 'q-10-4',
        question: 'Según la forma semifuerte de la Hipótesis de los Mercados Eficientes (Fama, 1970), ¿qué información se refleja rápidamente en los precios de mercado?',
        options: [
          'Únicamente los precios de cierre de los últimos cinco días.',
          'Toda la información pública disponible, incluidos estados financieros, anuncios económicos y noticias corporativas.',
          'Ninguna información fundamental, solo las emociones de corto plazo.',
          'Solo las recomendaciones privadas de bancos de inversión.',
        ],
        correctIndex: 1,
        explanation:
          'La forma semifuerte plantea que los precios incorporan con rapidez toda la información pública disponible, haciendo difícil obtener retornos extraordinarios consistentes únicamente reaccionando a noticias ya publicadas.',
        conceptTag: 'eficiencia-mercado',
      },
    ],
    flashcards: [
      {
        id: 'fc-10-1',
        front: '¿Por qué es esencial el mercado secundario si no entrega dinero directo al emisor?',
        back: 'Porque provee liquidez y precios de referencia continuos; sin la posibilidad de revender los títulos fácilmente, muchos inversionistas no participarían en el mercado primario o exigirían rendimientos mucho mayores.',
        tag: 'Estructura de mercados',
      },
      {
        id: 'fc-10-2',
        front: '¿Qué diferencia al precio Bid del precio Ask?',
        back: 'El Bid es el precio más alto al que los compradores están dispuestos a comprar; el Ask es el precio más bajo al que los vendedores están dispuestos a vender. Siempre se cumple Ask ≥ Bid en mercados ordenados.',
        tag: 'Microestructura',
      },
      {
        id: 'fc-10-3',
        front: '¿Cuál es la ventaja y el riesgo principal de un mercado OTC frente a una bolsa organizada?',
        back: 'Ventaja: flexibilidad para pactar contratos a medida. Riesgo: menor transparencia de precios y mayor exposición a iliquidez y riesgo de contraparte cuando no existe cámara de compensación central.',
        tag: 'Mercados OTC',
      },
      {
        id: 'fc-10-4',
        front: '¿Qué componentes integra el Rendimiento Total del Periodo (HPR)?',
        back: 'Combina la ganancia o pérdida de capital (P_1 - P_0) más los flujos de caja recibidos (dividendos o cupones), divididos entre el precio inicial de compra P_0.',
        tag: 'Medición de retorno',
      },
    ],
    references: [
      {
        author: 'Mishkin, Frederic S.; Eakins, Stanley G.',
        year: '2018',
        title: 'Financial Markets and Institutions (9.ª ed.)',
        publisherOrSource: 'Pearson',
        note: 'Obra clásica sobre estructura de mercados de dinero, capitales e intermediarios financieros.',
      },
      {
        author: 'Bodie, Zvi; Kane, Alex; Marcus, Alan J.',
        year: '2021',
        title: 'Investments (12.ª ed.)',
        publisherOrSource: 'McGraw-Hill',
        note: 'Referencia académica estándar en microestructura, liquidez, HPR y eficiencia de mercado.',
      },
      {
        author: 'Fama, Eugene F.',
        year: '1970',
        title: 'Efficient Capital Markets: A Review of Theory and Empirical Work',
        publisherOrSource: 'The Journal of Finance, 25(2), 383–417',
        note: 'Artículo seminal que clasifica las formas débil, semifuerte y fuerte de eficiencia informativa.',
      },
    ],
    academicNote:
      'Nota académica y de riesgos: participar en mercados financieros conlleva riesgo real de pérdida parcial o total del capital invertido. La liquidez puede deteriorarse bruscamente en episodios de estrés financiero, ninguna estrategia garantiza rentabilidades futuras y las normas de regulación, custodia e impuestos varían según el país y pueden modificarse en el tiempo.',
  },

  // =========================================================================
  // MÓDULO 11: BOLSA DE VALORES
  // =========================================================================
  {
    id: 'mod-11',
    number: 11,
    title: 'Bolsa de valores',
    shortTitle: 'Bolsa de valores',
    level: 'Principiante',
    track: 'Banca, Mercados e Inversión',
    estimatedMinutes: 30,
    prerequisites: ['mod-10'],
    relatedLab: 'stock-market',
    objectives: [
      'Comprender la arquitectura operativa de una bolsa de valores, el libro de órdenes y el rol de corredores, creadores de mercado y cámaras de compensación.',
      'Diferenciar los tipos principales de órdenes bursátiles (a mercado, limitada y stop) junto con sus compromisos entre certeza de precio y certeza de ejecución.',
      'Interpretar cómo se construye un índice bursátil ponderado por capitalización de mercado y por qué el precio unitario de una acción no indica si una empresa es «barata» o «cara».',
      'Distinguir entre inversión disciplinada basada en fundamentos y especulación de corto plazo, reconociendo costos de transacción y ciclos de mercado.',
    ],
    sections: [
      {
        heading: '1. Arquitectura bursátil, libro de órdenes y liquidación',
        paragraphs: [
          'Una bolsa de valores (como la Bolsa de Nueva York —NYSE—, el Nasdaq, la Bolsa de Madrid o las bolsas de Quito y Guayaquil) es un mercado organizado, regulado y transparente donde se negocian acciones, fondos cotizados (ETF) y otros valores listados. Un inversionista particular no envía órdenes directamente al motor de la bolsa, sino a través de un intermediario autorizado (corredor, bróker o casa de valores) sujeto a supervisión estatal y normas de custodia segregada de activos.',
          'El corazón operativo de una bolsa electrónica es el libro de órdenes (order book), una tabla dinámica que agrupa las órdenes pendientes de compra (ordenadas de mayor a menor precio) y las órdenes pendientes de venta (ordenadas de menor a mayor precio). Cuando un comprador acepta el precio del vendedor o viceversa, el motor empareja la transacción bajo la regla de prioridad precio-tiempo. Los creadores de mercado (market makers) aportan liquidez continua publicando simultáneamente precios de compra y venta a cambio de capturar el spread.',
          'Una vez pactada la operación, intervienen la cámara de compensación (clearing house) y el depósito centralizado de valores para ejecutar la liquidación bajo el principio de entrega contra pago: el comprador recibe la titularidad electrónica de los títulos y el vendedor recibe el efectivo, eliminando el riesgo bilateral de incumplimiento. En mercados como Estados Unidos, el ciclo estándar de liquidación se acortó a T+1 (un día hábil después de la operación) en mayo de 2024 para reducir el riesgo de contraparte.',
        ],
        keyTakeaway:
          'Una bolsa de valores empareja compradores y vendedores con transparencia en el libro de órdenes, respaldada por intermediarios regulados y cámaras de compensación que aseguran la entrega contra pago.',
      },
      {
        heading: '2. Tipos de órdenes bursátiles y fricciones reales de ejecución',
        paragraphs: [
          'Elegir correctamente el tipo de orden evita sorpresas costosas en momentos de volatilidad. Una orden a mercado (market order) instruye comprar o vender de inmediato al mejor precio disponible en el libro de órdenes: prioriza la certeza y rapidez de ejecución, pero no garantiza el precio exacto. Si un activo es poco líquido o el mercado abre con una noticia inesperada, una orden a mercado puede ejecutarse mucho peor de lo esperado (deslizamiento o slippage).',
          'Una orden limitada (limit order) especifica el precio máximo que el comprador está dispuesto a pagar o el precio mínimo que el vendedor acepta recibir. Ofrece control total sobre el precio de ejecución, pero no garantiza que la orden se ejecute si la cotización del mercado nunca alcanza el límite fijado. Por su parte, una orden stop (como un stop-loss) permanece inactiva hasta que el mercado toca un precio disparador; al activarse, suele convertirse en una orden a mercado, lo que significa que ante una brecha brusca de apertura (gap) podría ejecutarse por debajo del umbral programado.',
          'Todo participante debe contabilizar las fricciones reales de operar en bolsa: comisiones del bróker, spread bid-ask, tarifas de custodia o cambio de divisa y tributación sobre ganancias de capital y dividendos. Operar con excesiva frecuencia multiplica estos costos ciertos frente a ganancias de corto plazo altamente inciertas, reduciendo sistemáticamente la rentabilidad neta documentada en múltiples estudios empíricos sobre cuentas minoristas.',
        ],
        keyTakeaway:
          'La orden a mercado prioriza rapidez sin asegurar precio; la orden limitada asegura precio sin garantizar ejecución; y la orden stop no protege contra brechas abruptas de mercado.',
      },
      {
        heading: '3. Índices bursátiles, capitalización de mercado y ciclos de bolsa',
        paragraphs: [
          'Para resumir el desempeño de un mercado o sector se construyen índices bursátiles, que sirven como termómetro y punto de referencia (benchmark). La metodología más extendida es la ponderación por capitalización de mercado (como en el S&P 500 o el MSCI World), donde las empresas de mayor valor bursátil tienen mayor peso porcentual en el índice. También existen índices ponderados por precio (como el histórico Dow Jones Industrial Average, sensible al precio nominal por acción) e índices equiponderados (donde cada empresa recibe el mismo peso inicial).',
          'Un concepto fundamental es que el precio unitario de una acción por sí solo no dice nada sobre el tamaño ni sobre si la empresa está «barata» o «cara». Una empresa con 1.000 millones de acciones a $10 vale $10.000 millones en bolsa, el doble que una empresa con 25 millones de acciones a $200 ($5.000 millones). Lo relevante es la capitalización total comparada con las utilidades, flujos de caja y patrimonio del negocio.',
          'Históricamente, las bolsas atraviesan ciclos alternos de mercados alcistas (bull markets), correcciones (caídas típicas del 10% o más desde un máximo reciente) y mercados bajistas (bear markets, caídas del 20% o más desde máximos). Aunque la renta variable diversificada ha ofrecido históricamente una prima de retorno sobre el efectivo en horizontes largos, ese desempeño nunca es lineal ni garantizado: conviene desconfiar de quienes presentan gráficos pasados o señales de análisis técnico como métodos infalibles para anticipar giros del mercado.',
        ],
        keyTakeaway:
          'Los índices ponderados por capitalización reflejan el tamaño agregado de las empresas cotizadas; entender la capitalización y la naturaleza cíclica de la bolsa ayuda a evitar confusiones de precio y falsas promesas predictivas.',
      },
    ],
    definitions: [
      {
        term: 'Libro de órdenes (Order book)',
        definition:
          'Registro electrónico en tiempo real de una bolsa que muestra las órdenes limitadas de compra y venta vigentes, ordenadas por precio y momento de ingreso.',
        category: 'Bolsa de valores',
      },
      {
        term: 'Orden limitada (Limit order)',
        definition:
          'Instrucción bursátil que fija un precio máximo de compra o un precio mínimo de venta, asegurando control de precio a cambio de asumir el riesgo de que la operación no se ejecute.',
        category: 'Ejecución bursátil',
      },
      {
        term: 'Capitalización de mercado',
        definition:
          'Valor total de mercado del capital accionario de una empresa cotizada, calculado multiplicando el precio vigente de una acción por el número total de acciones en circulación.',
        category: 'Bolsa de valores',
      },
      {
        term: 'Índice bursátil',
        definition:
          'Indicador estadístico que mide la evolución agregada del precio o del retorno total de una canasta seleccionada de acciones bajo reglas transparentes de ponderación y revisión periódica.',
        category: 'Mercados financieros',
      },
    ],
    formulas: [
      {
        name: 'Capitalización de mercado (Market Cap)',
        expression: 'Capitalización = Precio por acción × Acciones en circulación',
        variables: [
          'Precio por acción: cotización vigente de cada título accionario',
          'Acciones en circulación: cantidad total de acciones emitidas en manos de inversionistas',
        ],
        interpretation:
          'Permite medir el tamaño bursátil de una empresa y clasificarla en pequeña, mediana o gran capitalización, evitando juzgar una compañía por el precio aislado de una sola acción.',
        limitations:
          'No refleja la deuda financiera ni descuenta el efectivo en caja de la compañía (para valorar el negocio completo se requiere el Valor de Empresa o Enterprise Value). Además, la capitalización fluctúa diariamente con la cotización bursátil.',
      },
      {
        name: 'Rendimiento de un índice ponderado por capitalización',
        expression: 'R_índice = Σ (w_i × R_i)   ;   w_i = Cap_i / Σ Cap_j',
        variables: [
          'w_i: peso porcentual inicial de la empresa i dentro del índice',
          'Cap_i: capitalización de mercado inicial de la empresa i',
          'R_i: rendimiento porcentual de la empresa i durante el periodo',
        ],
        interpretation:
          'Calcula el retorno agregado del índice como un promedio ponderado donde las empresas más grandes influyen proporcionalmente más en el resultado total.',
        limitations:
          'Cuando unas pocas empresas alcanzan una capitalización extraordinaria, el índice puede volverse altamente concentrado y menos diversificado de lo que sugiere su número nominal de componentes.',
      },
    ],
    numericalExample: {
      title: 'Cálculo del retorno de un índice ficticio ponderado por capitalización',
      scenario:
        'El índice ficticio «Índice Andino 3» incluye tres empresas al inicio del año: Alfa Corp (10 millones de acciones a $20), Beta Tech (5 millones de acciones a $60) y Gamma Energía (20 millones de acciones a $25). Durante el año, sus cotizaciones varían +10%, +20% y -5%, respectivamente (sin dividendos).',
      steps: [
        '1. Capitalizaciones iniciales: Alfa = 10M × $20 = $200M; Beta = 5M × $60 = $300M; Gamma = 20M × $25 = $500M.',
        '2. Capitalización agregada inicial = $200M + $300M + $500M = $1.000 millones.',
        '3. Pesos iniciales: w_Alfa = 200/1.000 = 20%; w_Beta = 300/1.000 = 30%; w_Gamma = 500/1.000 = 50%.',
        '4. Retorno ponderado del índice: R = (0,20 × 10%) + (0,30 × 20%) + (0,50 × -5%) = 2,0% + 6,0% - 2,5% = +5,5%.',
        '5. Verificación por valor final: Alfa = $220M, Beta = $360M, Gamma = $475M → Total = $1.055M → ($1.055M - $1.000M) / $1.000M = +5,5%.',
      ],
      result: 'Rendimiento anual del Índice Andino 3 = +5,5%.',
      insight:
        'Aunque Alfa y Beta subieron con fuerza (+10% y +20%), la caída moderada (-5%) de Gamma Energía frenó notablemente al índice porque Gamma representaba la mitad de la capitalización total.',
    },
    chartConfig: {
      title: 'Ciclo ilustrativo de un índice bursátil sintético con mercado bajista y recuperación',
      subtitle: 'Evolución pedagógica base 100 a lo largo de seis semestres',
      kind: 'line',
      primaryLabel: 'Nivel del índice (Base 100)',
      unit: 'puntos',
      dataNote:
        'Serie ilustrativa sintética (base 100) elaborada para ejemplificar una fase alcista, un mercado bajista (caída de 21,7% desde 120 hasta 94 puntos) y una recuperación posterior. No representa datos reales ni garantiza que todo mercado o acción individual recupere máximos previos.',
      points: [
        { label: 'Sem 1', value: 100 },
        { label: 'Sem 2', value: 112 },
        { label: 'Sem 3', value: 120 },
        { label: 'Sem 4', value: 94 },
        { label: 'Sem 5', value: 108 },
        { label: 'Sem 6', value: 126 },
      ],
    },
    analogy:
      'Una bolsa de valores se parece más a una plaza pública de subastas regulada que a un casino: el casino está diseñado matemáticamente para que los jugadores pierdan en promedio y no produce riqueza nueva, mientras la bolsa permite participar en empresas reales que generan bienes, empleo y beneficios, aunque sus precios diarios oscilen por noticias y estados de ánimo.',
    caseStudy: {
      title: 'La burbuja tecnológica del Nasdaq y la disciplina de valoración (1995–2002)',
      classification: 'Caso histórico documentado',
      periodOrContext: '1995–2015, Estados Unidos (datos históricos de Nasdaq / FRED)',
      narrative:
        'Durante la segunda mitad de la década de 1990, la expansión comercial de internet generó un entusiasmo extraordinario en los mercados bursátiles. El índice Nasdaq Composite escaló rápidamente hasta cerrar por encima de 5.048 puntos en marzo de 2000, impulsado por numerosas compañías jóvenes valoradas a múltiplos extremos pese a carecer de utilidades o flujos de caja positivos. Cuando el financiamiento se encareció y las expectativas irreales chocaron con la realidad contable, el Nasdaq Composite se desplomó aproximadamente un 78% entre marzo de 2000 y octubre de 2002 (cayendo cerca de 1.114 puntos). Decenas de empresas quebraron por completo, y el índice no volvió a superar su máximo nominal de cierre de marzo de 2000 hasta abril de 2015, quince años después.',
      lessons: [
        'Una transformación tecnológica genuina no impide que se formen burbujas bursátiles cuando los precios se desconectan de las utilidades y flujos de caja.',
        'La concentración en un solo sector de moda puede provocar caídas profundas y periodos de recuperación de más de una década.',
        'Distinguir entre la calidad de una narrativa empresarial y el precio pagado por las acciones es indispensable para gestionar el riesgo.',
      ],
    },
    commonMistakes: [
      'Creer que una acción que cotiza a $10 es más «barata» que otra que cotiza a $200 sin comparar la capitalización total ni las utilidades de cada empresa.',
      'Confiar en que una orden stop-loss garantiza vender exactamente al precio configurado, ignorando brechas (gaps) de apertura o desplomes sin liquidez.',
      'Considerar que patrones gráficos de corto plazo o señales de análisis técnico predicen con certeza el rumbo futuro de la bolsa.',
    ],
    summary: [
      'La bolsa de valores centraliza la negociación regulada mediante un libro de órdenes electrónico, intermediarios autorizados y liquidación segura en cámara de compensación.',
      'Conocer la diferencia entre órdenes a mercado, limitadas y stop permite controlar costos implícitos y riesgos de ejecución.',
      'Los índices ponderados por capitalización miden el desempeño agregado según el tamaño bursátil de las empresas, no según el precio aislado de cada acción.',
      'La disciplina en costos, diversificación y horizonte temporal reduce errores típicos frente a la especulación frecuente y los ciclos emocionales de mercado.',
    ],
    practicalExercise: {
      prompt:
        'Un índice ponderado por capitalización está formado por dos empresas: Empresa A tiene una capitalización inicial de $600 millones y rinde +12% en el año; Empresa B tiene una capitalización inicial de $400 millones y rinde -3% en el año. ¿Cuál es el rendimiento total del índice en porcentaje (%)?',
      inputLabel: 'Rendimiento anual del índice',
      unit: '%',
      expectedValue: 6,
      tolerance: 0.05,
      hint: 'Calcula el peso de cada empresa (600/1.000 y 400/1.000) y multiplica cada peso por su respectivo rendimiento antes de sumar.',
      solutionSteps: [
        'Paso 1: Capitalización total inicial = $600 millones + $400 millones = $1.000 millones.',
        'Paso 2: Pesos iniciales: w_A = 600 / 1.000 = 0,60 (60%); w_B = 400 / 1.000 = 0,40 (40%).',
        'Paso 3: Rendimiento ponderado = (0,60 × 12%) + (0,40 × -3%) = 7,2% - 1,2% = 6,0%.',
      ],
    },
    quiz: [
      {
        id: 'q-11-1',
        question: 'Si deseas comprar una acción pero NO aceptas pagar más de $45,00 por título bajo ninguna circunstancia, ¿qué tipo de orden debes utilizar?',
        options: [
          'Orden a mercado (market order).',
          'Orden limitada de compra (buy limit) a $45,00.',
          'Orden stop de venta a $45,00.',
          'Orden de liquidación forzosa.',
        ],
        correctIndex: 1,
        explanation:
          'Una orden limitada de compra fija el precio máximo aceptable ($45,00), asegurando que si se ejecuta será a $45,00 o menos, aunque puede quedar sin ejecutar si el precio nunca baja hasta ese nivel.',
        conceptTag: 'tipos-de-ordenes',
      },
      {
        id: 'q-11-2',
        question: 'La Empresa X cotiza a $15 con 200 millones de acciones en circulación y la Empresa Y cotiza a $150 con 10 millones de acciones. ¿Cuál tiene mayor capitalización de mercado?',
        options: [
          'Empresa Y, porque su precio por acción es diez veces mayor.',
          'Ambas tienen exactamente la misma capitalización.',
          'No se puede calcular sin conocer el dividendo anual.',
          'Empresa X ($3.000 millones frente a $1.500 millones de la Empresa Y).',
        ],
        correctIndex: 3,
        explanation:
          'Capitalización X = $15 × 200M = $3.000 millones; Capitalización Y = $150 × 10M = $1.500 millones. El precio unitario aislado no determina el tamaño de una empresa.',
        conceptTag: 'capitalizacion-de-mercado',
      },
      {
        id: 'q-11-3',
        question: '¿Qué riesgo específico presenta una orden stop-loss convencional si una empresa publica malos resultados fuera de horario bursátil?',
        options: [
          'La bolsa cancela siempre las órdenes stop cuando hay malas noticias.',
          'El bróker está obligado por ley a pagar exactamente el precio stop al cliente.',
          'La orden se convierte en una orden a mercado tras una brecha (gap) y puede ejecutarse a un precio significativamente inferior al precio stop fijado.',
          'La orden se transforma automáticamente en una compra adicional de acciones.',
        ],
        correctIndex: 2,
        explanation:
          'Una orden stop convencional solo dispara una orden a mercado una vez alcanzado o traspasado el umbral; si el mercado abre muy por debajo de ese precio, la ejecución ocurre al precio disponible tras la brecha.',
        conceptTag: 'riesgo-ejecucion-stop',
      },
      {
        id: 'q-11-4',
        question: 'En terminología bursátil internacional, ¿cómo suele definirse un mercado bajista (bear market) en un índice amplio?',
        options: [
          'Una caída igual o superior al 20% desde un máximo reciente.',
          'Una caída diaria superior al 1%.',
          'Dos semanas consecutivas sin máximos históricos.',
          'Cualquier trimestre con inflación positiva.',
        ],
        correctIndex: 0,
        explanation:
          'Por convención ampliamente utilizada en los mercados financieros, una caída desde máximos de 10% o más se denomina corrección, y una caída de 20% o más constituye un mercado bajista.',
        conceptTag: 'ciclos-bursatiles',
      },
    ],
    flashcards: [
      {
        id: 'fc-11-1',
        front: '¿Qué principio garantiza la cámara de compensación al liquidar operaciones bursátiles?',
        back: 'El principio de entrega contra pago (DVP): asegura que los títulos solo se transfieren si el pago se liquida, mitigando el riesgo de incumplimiento entre comprador y vendedor.',
        tag: 'Infraestructura bursátil',
      },
      {
        id: 'fc-11-2',
        front: '¿Cuál es el compromiso central entre una orden a mercado y una orden limitada?',
        back: 'La orden a mercado prioriza certeza de ejecución sacrificando certeza de precio; la orden limitada garantiza control del precio sacrificando certeza de ejecución.',
        tag: 'Órdenes bursátiles',
      },
      {
        id: 'fc-11-3',
        front: '¿Cómo se calcula la capitalización de mercado y qué NO incluye?',
        back: 'Precio por acción × Acciones en circulación. No incluye la deuda financiera ni descuenta la caja disponible de la compañía.',
        tag: 'Valoración básica',
      },
      {
        id: 'fc-11-4',
        front: '¿Qué diferencia a un índice ponderado por capitalización (ej. S&P 500) de uno ponderado por precio (ej. Dow Jones)?',
        back: 'En el primero cada empresa pesa según su tamaño bursátil total; en el segundo pesa según el precio nominal unitario de su acción, independientemente de cuántas acciones tenga emitidas.',
        tag: 'Índices bursátiles',
      },
    ],
    references: [
      {
        author: 'Bodie, Zvi; Kane, Alex; Marcus, Alan J.',
        year: '2021',
        title: 'Investments (12.ª ed.)',
        publisherOrSource: 'McGraw-Hill',
        note: 'Capítulos sobre negociación de valores, libros de órdenes e índices bursátiles.',
      },
      {
        author: 'U.S. Securities and Exchange Commission (SEC) — Investor.gov',
        year: '2024',
        title: 'How Stock Markets Work, Order Types and T+1 Settlement',
        publisherOrSource: 'U.S. Securities and Exchange Commission',
        note: 'Guía regulatoria oficial sobre tipos de órdenes, riesgos de ejecución y liquidación T+1.',
      },
      {
        author: 'Harris, Larry',
        year: '2003',
        title: 'Trading and Exchanges: Market Microstructure for Practitioners',
        publisherOrSource: 'Oxford University Press',
        note: 'Referencia académica especializada en libros de órdenes, liquidez y creadores de mercado.',
      },
    ],
    academicNote:
      'Nota académica y de riesgos: la inversión en bolsa conlleva alta volatilidad y riesgo de pérdida de capital. Los rendimientos históricos de índices bursátiles no garantizan desempeños futuros, ningún método gráfico o técnico es infalible y el tratamiento fiscal de ganancias de capital, comisiones y retenciones depende de la normativa tributaria vigente en cada jurisdicción.',
  },

  // =========================================================================
  // MÓDULO 12: ACCIONES Y DIVIDENDOS
  // =========================================================================
  {
    id: 'mod-12',
    number: 12,
    title: 'Acciones y dividendos',
    shortTitle: 'Acciones y dividendos',
    level: 'Intermedio',
    track: 'Banca, Mercados e Inversión',
    estimatedMinutes: 35,
    prerequisites: ['mod-10', 'mod-11'],
    relatedLab: 'stock-market',
    objectives: [
      'Explicar los derechos económicos y políticos de las acciones comunes frente a las acciones preferentes y su posición en la prelación de pagos.',
      'Analizar las decisiones de asignación de capital (reinversión, dividendos y recompras de acciones) y calcular el rendimiento por dividendo y el payout ratio.',
      'Comprender el calendario operativo de un dividendo —en especial la fecha ex-dividendo— y el ajuste teórico del precio de la acción.',
      'Evaluar la sostenibilidad financiera de un dividendo para evitar trampas de alto rendimiento (dividend yield traps) y valorar el retorno total compuesto.',
    ],
    sections: [
      {
        heading: '1. Propiedad empresarial, clases de acciones y prelación de pagos',
        paragraphs: [
          'Una acción común (u ordinaria) representa una fracción alícuota de la propiedad de una sociedad anónima. Al comprar una acción no se adquiere simplemente un código en pantalla, sino un derecho de propiedad residual sobre los flujos de caja futuros del negocio, acompañado normalmente del derecho a votar en la junta general de accionistas (por ejemplo, para elegir al directorio) y del derecho a participar en las utilidades que se decidan repartir. Su responsabilidad financiera es limitada: en el peor escenario de quiebra, el accionista puede perder hasta el 100% del capital invertido en esa acción, pero no responde con su patrimonio personal por las deudas de la sociedad.',
          'Ese carácter de «derecho residual» explica tanto el mayor potencial de rentabilidad como el mayor riesgo de la renta variable frente a la deuda. Si una empresa entra en liquidación, primero cobran los trabajadores, el fisco y los acreedores con garantías; luego los bonistas y demás acreedores comunes; después los accionistas preferentes; y únicamente si queda remanente, los accionistas comunes.',
          'Las acciones preferentes constituyen un instrumento híbrido entre deuda y capital: suelen pagar un dividendo fijo o prioritario antes que las acciones comunes y tienen preferencia en liquidación frente a estas, pero habitualmente no otorgan derecho a voto y su potencial de revalorización está limitado, además de seguir subordinadas a los tenedores de bonos.',
        ],
        keyTakeaway:
          'Ser accionista común significa ser copropietario residual de un negocio: se asume el último lugar en la fila en caso de quiebra, a cambio de participar sin techo en la creación de valor empresarial.',
      },
      {
        heading: '2. Política de dividendos, recompras de acciones y fecha ex-dividendo',
        paragraphs: [
          'Cuando una empresa genera beneficios y flujo de caja libre, su directorio decide cómo asignar ese capital entre tres destinos principales: reinvertirlo internamente en nuevos proyectos, innovación o expansión (estrategia típica de compañías en crecimiento con altas tasas de retorno sobre el capital); pagar dividendos en efectivo a los accionistas (frecuente en negocios maduros con flujos predecibles); o realizar recompras de acciones propias (share buybacks), reduciendo el número de títulos en circulación y aumentando la fracción de propiedad de los accionistas que permanecen.',
          'Para recibir un dividendo anunciado conviene conocer cuatro fechas clave. La fecha de declaración es cuando el directorio anuncia el monto y calendario del pago. La fecha ex-dividendo es el día decisivo en el mercado: quien compra la acción desde esa fecha en adelante ya no tiene derecho al dividendo próximo (el cual pertenece al vendedor). Le siguen la fecha de registro (cierre administrativo del listado de titulares) y la fecha de pago (cuando se acredita el efectivo en la cuenta).',
          'Un aspecto frecuentemente malentendido es que el dividendo no es «dinero gratuito adicional». El día de la fecha ex-dividendo, en ausencia de otras noticias de mercado, el precio teórico de apertura de la acción suele ajustarse a la baja aproximadamente por el monto del dividendo distribuido, porque ese efectivo ha salido de la caja de la empresa para pasar a la cuenta del accionista. Además, el cobro del dividendo suele constituir un hecho gravado sujeto a retenciones fiscales.',
        ],
        keyTakeaway:
          'Los dividendos representan una transferencia de caja desde la empresa hacia el accionista, por lo que el precio de la acción suele ajustarse a la baja en la fecha ex-dividendo y su conveniencia debe evaluarse junto a la reinversión y los impuestos.',
      },
      {
        heading: '3. Sostenibilidad del dividendo, trampas de rendimiento y retorno total',
        paragraphs: [
          'Uno de los errores más costosos entre inversionistas intermedios es seleccionar acciones ordenándolas simplemente por el mayor rendimiento por dividendo (dividend yield). Dado que el rendimiento por dividendo divide el dividendo anual entre el precio actual, una cifra excepcionalmente alta (por ejemplo, 10% o 14%) suele deberse a que el precio de la acción cayó drásticamente porque el mercado anticipa deterioro del negocio y un recorte inminente del dividendo. A este fenómeno se le denomina trampa de dividendo (dividend yield trap).',
          'Para analizar si un dividendo es sostenible se debe revisar la razón de pago (payout ratio) respecto a la utilidad por acción y, todavía mejor, respecto al flujo de caja libre (Free Cash Flow). Si una empresa reparte en dividendos más efectivo del que genera operativamente de manera recurrente (payout superior al 100% sostenido), está financiando el pago con deuda o vendiendo activos, situación insostenible a largo plazo. También resultan críticos el nivel de endeudamiento y la estabilidad de los ingresos durante recesiones.',
          'Finalmente, el objetivo racional del inversionista en acciones es el retorno total, compuesto por apreciación de capital más dividendos recibidos (y, si se opta por ello, reinvertidos para comprar más participaciones). A lo largo de décadas, la reinversión disciplinada de dividendos puede representar una proporción sustancial del crecimiento patrimonial acumulado, siempre recordando que ni la apreciación ni los dividendos están garantizados.',
        ],
        keyTakeaway:
          'Un dividendo saludable se respalda en flujo de caja libre sólido y un payout sostenible; perseguir rendimientos por dividendo artificialmente altos sin examinar la salud financiera expone a recortes y pérdidas de capital.',
      },
    ],
    definitions: [
      {
        term: 'Acción común (ordinaria)',
        definition:
          'Título de renta variable que acredita la propiedad proporcional residual de una sociedad anónima, otorgando normalmente derecho a voto y participación no garantizada en dividendos y creación de valor.',
        category: 'Renta variable',
      },
      {
        term: 'Rendimiento por dividendo (Dividend yield)',
        definition:
          'Relación porcentual entre el dividendo anual por acción y el precio actual de mercado de la acción; refleja el flujo bruto anual por dividendos respecto al precio vigente.',
        category: 'Renta variable',
      },
      {
        term: 'Razón de pago (Payout ratio)',
        definition:
          'Porcentaje de las utilidades netas (o del flujo de caja libre) que una compañía distribuye a sus accionistas en forma de dividendos en efectivo.',
        category: 'Finanzas corporativas',
      },
      {
        term: 'Fecha ex-dividendo',
        definition:
          'Primer día de negociación bursátil a partir del cual el comprador de una acción ya no adquiere el derecho a cobrar el próximo dividendo declarado.',
        category: 'Operativa bursátil',
      },
    ],
    formulas: [
      {
        name: 'Rendimiento por dividendo (Dividend Yield)',
        expression: 'Dividend Yield (%) = (Dividendo anual por acción / Precio actual por acción) × 100',
        variables: [
          'Dividendo anual por acción: suma de los dividendos distribuidos en un año por cada acción',
          'Precio actual por acción: cotización vigente de mercado de la acción',
        ],
        interpretation:
          'Indica cuánto efectivo bruto anual entregaría el dividendo en proporción al precio actual de compra, suponiendo que la empresa mantenga el mismo nivel de pago.',
        limitations:
          'Métrica instantánea que mira hacia atrás o hacia anuncios sujetos a revisión; no garantiza pagos futuros, puede dispararse engañosamente cuando el precio cae por crisis empresarial y omite impuestos y retenciones.',
      },
      {
        name: 'Razón de pago de dividendos (Payout Ratio)',
        expression: 'Payout Ratio (%) = (Dividendo por acción / Utilidad por acción, UPA) × 100',
        variables: [
          'Dividendo por acción (DPA): dividendo distribuido por cada acción en el periodo',
          'Utilidad por acción (UPA o EPS): utilidad neta atribuible a accionistas comunes dividida entre acciones en circulación promedio',
        ],
        interpretation:
          'Mide qué porcentaje de las ganancias contables se reparte en efectivo y qué porcentaje (100% - Payout) retiene la empresa para reinversión o reducción de deuda.',
        limitations:
          'La utilidad contable puede verse distorsionada por partidas extraordinarias o no monetarias; siempre debe complementarse comparando los dividendos totales con el flujo de caja libre real del negocio.',
      },
    ],
    numericalExample: {
      title: 'Cálculo de Dividend Yield, Payout Ratio y retorno total de una acción ficticia',
      scenario:
        'La empresa ficticia «Alimentos Pacífico S.A.» cotiza al inicio del año a $50,00 por acción. Durante el año reporta una Utilidad por Acción (UPA) de $4,00, paga cuatro dividendos trimestrales de $0,45 cada uno y cierra el año a $54,20 por acción.',
      steps: [
        '1. Dividendo anual por acción = 4 × $0,45 = $1,80.',
        '2. Rendimiento por dividendo al precio inicial = ($1,80 / $50,00) × 100 = 3,60%.',
        '3. Razón de pago (Payout Ratio) = ($1,80 / $4,00) × 100 = 45,0% (la empresa retiene el 55,0%, equivalente a $2,20 por acción, para reinvertir).',
        '4. Ganancia de capital = $54,20 - $50,00 = $4,20 por acción (+8,40%).',
        '5. Retorno total bruto del año = [($4,20 + $1,80) / $50,00] × 100 = ($6,00 / $50,00) × 100 = 12,00%.',
      ],
      result: 'Dividend Yield inicial = 3,60%; Payout Ratio = 45,0%; Retorno total anual bruto = 12,00%.',
      insight:
        'Un payout moderado del 45% sugiere margen prudencial para sostener el dividendo mientras se reinvierte más de la mitad de la utilidad en el crecimiento del negocio; sin embargo, un análisis completo requeriría verificar el flujo de caja libre y la deuda.',
    },
    chartConfig: {
      title: 'Efecto compuesto ilustrativo de reinvertir dividendos a lo largo de 25 años',
      subtitle: 'Capital inicial de $10.000: solo apreciación (5% anual) frente a retorno total (5% precio + 3% dividendo reinvertido)',
      kind: 'comparison',
      primaryLabel: 'Solo precio (5% anual)',
      secondaryLabel: 'Con dividendos reinvertidos (8% anual)',
      unit: 'USD',
      dataNote:
        'Serie ilustrativa sintética con tasas compuestas constantes hipotéticas (5% anual sin dividendos frente a 8% anual bruto con reinversión automática, antes de impuestos y comisiones). Los retornos reales de acciones fluctúan significativamente año a año y los dividendos pueden reducirse o suspenderse.',
      points: [
        { label: 'Año 0', value: 10000, secondaryValue: 10000 },
        { label: 'Año 5', value: 12763, secondaryValue: 14693 },
        { label: 'Año 10', value: 16289, secondaryValue: 21589 },
        { label: 'Año 15', value: 20789, secondaryValue: 31722 },
        { label: 'Año 20', value: 26533, secondaryValue: 46610 },
        { label: 'Año 25', value: 33864, secondaryValue: 68485 },
      ],
    },
    analogy:
      'Poseer una acción es similar a ser copropietario de una finca agrícola productiva: el valor del terreno puede subir o bajar según la demanda (apreciación o pérdida de capital) y cada cosecha puede repartirse parcialmente en efectivo (dividendos) o destinarse a ampliar los cultivos y modernizar el riego (utilidades retenidas) para producir cosechas mayores en el futuro.',
    caseStudy: {
      title: 'Suspensión de dividendos en aerolíneas y bancos europeos durante la pandemia (2020)',
      classification: 'Caso histórico documentado',
      periodOrContext: 'Marzo–diciembre de 2020, Estados Unidos y Eurozona (comunicados corporativos y recomendación BCE/2020/19)',
      narrative:
        'En marzo de 2020, las restricciones sanitarias globales paralizaron el tráfico aéreo y elevaron drásticamente la incertidumbre crediticia. Grandes aerolíneas y fabricantes aeroespaciales cotizados —como Delta Air Lines y Boeing— suspendieron sus dividendos y programas de recompra para preservar caja, además de ajustarse a las condiciones de la ley estadounidense CARES para receptores de apoyo financiero. En paralelo, el 27 de marzo de 2020 el Banco Central Europeo emitió la recomendación BCE/2020/19 instando a las entidades bancarias significativas de la zona euro a abstenerse de distribuir dividendos para proteger su capital y capacidad de crédito durante la emergencia (medida extendida y levantada gradualmente recién en 2021). Inversionistas que dependían de dividendos históricos de esos sectores experimentaron simultáneamente caídas abruptas de precio y la interrupción temporal de los pagos.',
      lessons: [
        'Los dividendos son discrecionales y nunca constituyen una obligación legal fija como los cupones de un bono.',
        'Los choques sectoriales y las disposiciones regulatorias pueden suspender dividendos incluso en compañías con largas trayectorias previas de pago.',
        'La diversificación sectorial y el análisis del balance y de la liquidez son indispensables en cualquier estrategia centrada en rentas.',
      ],
    },
    commonMistakes: [
      'Comprar una acción el día anterior a la fecha ex-dividendo pensando que se obtendrá una ganancia libre de riesgo, sin considerar el ajuste teórico del precio ex-dividendo y los impuestos.',
      'Elegir empresas guiándose únicamente por un dividend yield muy elevado sin comprobar si se trata de una trampa de dividendo por caída del precio y deterioro del flujo de caja.',
      'Descartar empresas sólidas solo porque no pagan dividendo, ignorando que reinvertir utilidades a altas tasas de retorno puede crear igual o mayor valor patrimonial.',
    ],
    summary: [
      'Las acciones comunes otorgan propiedad residual con responsabilidad limitada, ocupando el último lugar en la prelación de pagos en caso de liquidación.',
      'El directorio decide entre reinvertir utilidades, distribuir dividendos en efectivo o recomprar acciones propias según sus oportunidades de crecimiento y generación de caja.',
      'El día de la fecha ex-dividendo los nuevos compradores pierden derecho al pago próximo y el precio suele ajustarse teóricamente a la baja por el monto repartido.',
      'Evaluar la sostenibilidad mediante el payout ratio, el flujo de caja libre y el endeudamiento ayuda a evitar trampas de rendimiento y a priorizar el retorno total neto de impuestos.',
    ],
    practicalExercise: {
      prompt:
        'Una acción ficticia cotiza a $80,00, reporta una Utilidad por Acción (UPA) anual de $6,00 y paga un dividendo trimestral de $0,75 por acción. Calcula la razón de pago de dividendos (Payout Ratio) en porcentaje (%).',
      inputLabel: 'Razón de pago (Payout Ratio)',
      unit: '%',
      expectedValue: 50,
      tolerance: 0.1,
      hint: 'Primero anualiza el dividendo trimestral multiplicándolo por 4; luego divídelo entre la UPA (no entre el precio de la acción) y multiplica por 100.',
      solutionSteps: [
        'Paso 1: Calcular el dividendo anual por acción = 4 × $0,75 = $3,00.',
        'Paso 2: Dividir el dividendo anual entre la Utilidad por Acción (UPA) = $3,00 / $6,00 = 0,50.',
        'Paso 3: Convertir a porcentaje = 0,50 × 100 = 50,0%. (Nota: el precio de $80,00 serviría para el Dividend Yield = 3,75%, no para el Payout Ratio).',
      ],
    },
    quiz: [
      {
        id: 'q-12-1',
        question: 'En caso de liquidación judicial de una sociedad anónima, ¿en qué orden general cobran los distintos financiadores?',
        options: [
          'Primero acreedores y bonistas, luego accionistas preferentes y al final accionistas comunes.',
          'Primero accionistas comunes, luego accionistas preferentes y al final bonistas.',
          'Todos reciben exactamente el mismo porcentaje simultáneamente.',
          'Primero accionistas preferentes y luego acreedores laborales y fiscales.',
        ],
        correctIndex: 0,
        explanation:
          'Los accionistas comunes son titulares del derecho residual: cobran únicamente si existe remanente tras cubrir obligaciones laborales, fiscales, acreedores/bonistas y accionistas preferentes.',
        conceptTag: 'prelacion-de-pagos',
      },
      {
        id: 'q-12-2',
        question: 'Si una empresa declara un dividendo de $1,00 por acción y hoy es la fecha ex-dividendo, ¿qué ocurre normalmente con el comprador que adquiere la acción hoy y con el precio teórico de apertura?',
        options: [
          'El comprador recibe el dividendo de $1,00 y el precio abre $1,00 más alto.',
          'Tanto el comprador como el vendedor reciben $1,00 cada uno.',
          'El comprador NO recibe ese dividendo y, en ausencia de otras noticias, el precio teórico de apertura se ajusta a la baja aproximadamente en $1,00.',
          'La acción queda suspendida de cotización hasta la fecha de pago.',
        ],
        correctIndex: 2,
        explanation:
          'Desde la fecha ex-dividendo la acción cotiza sin derecho al dividendo anunciado, por lo que su valor teórico disminuye aproximadamente en el monto que saldrá de la caja corporativa.',
        conceptTag: 'fecha-ex-dividendo',
      },
      {
        id: 'q-12-3',
        question: '¿Por qué un rendimiento por dividendo (dividend yield) del 13% en una empresa industrial puede ser una señal de alerta en lugar de una ganga automática?',
        options: [
          'Porque los dividendos superiores al 10% están prohibidos en todas las bolsas.',
          'Porque implica necesariamente que el payout ratio es del 0%.',
          'Porque significa que la empresa tiene exceso de efectivo ocioso sin deudas.',
          'Porque puede originarse en un desplome severo del precio de la acción ante problemas financieros que anticipan un recorte o suspensión del dividendo.',
        ],
        correctIndex: 3,
        explanation:
          'Al estar el precio en el denominador de Dividend Yield = Dividendo / Precio, una caída abrupta del precio dispara artificialmente el porcentaje antes de que el directorio anuncie el recorte (trampa de dividendo).',
        conceptTag: 'trampa-de-dividendo',
      },
      {
        id: 'q-12-4',
        question: 'Una empresa tecnológica rentable con excelentes proyectos internos de expansión decide no pagar dividendos y retener el 100% de sus utilidades. ¿Qué indica esto en principio?',
        options: [
          'Que la empresa está necesariamente cerca de la quiebra.',
          'Que el directorio considera que reinvertir las ganancias dentro del negocio puede generar más valor a largo plazo que repartir efectivo hoy.',
          'Que sus accionistas pierden el derecho a voto en las juntas.',
          'Que las acciones no pueden subir de precio en el mercado secundario.',
        ],
        correctIndex: 1,
        explanation:
          'Empresas en crecimiento con oportunidades de reinversión rentables suelen retener utilidades para expandir su capacidad y flujos futuros; el valor se refleja potencialmente en la apreciación de capital.',
        conceptTag: 'politica-de-dividendos',
      },
    ],
    flashcards: [
      {
        id: 'fc-12-1',
        front: '¿Qué diferencia esencial existe entre Dividend Yield y Payout Ratio?',
        back: 'El Dividend Yield compara el dividendo anual con el precio de mercado de la acción; el Payout Ratio compara el dividendo con la utilidad (o flujo de caja libre) generada por la empresa.',
        tag: 'Métricas de dividendos',
      },
      {
        id: 'fc-12-2',
        front: '¿Qué es una trampa de dividendo (dividend yield trap)?',
        back: 'Una acción que exhibe un rendimiento por dividendo inusualmente alto porque su cotización se desplomó ante problemas operativos, con alto riesgo de que el dividendo sea recortado o suspendido.',
        tag: 'Análisis de riesgo',
      },
      {
        id: 'fc-12-3',
        front: '¿En qué consiste una recompra de acciones (share buyback)?',
        back: 'La empresa usa efectivo para adquirir sus propias acciones en el mercado y retirarlas de circulación, elevando la participación porcentual y la utilidad por acción de los accionistas que permanecen.',
        tag: 'Asignación de capital',
      },
      {
        id: 'fc-12-4',
        front: '¿Por qué conviene verificar el flujo de caja libre además de la UPA al evaluar dividendos?',
        back: 'Porque los dividendos se pagan con dinero real en caja y no con ganancias contables; una empresa puede reportar utilidad contable positiva pero flujo de caja libre insuficiente para cubrir el dividendo sin endeudarse.',
        tag: 'Sostenibilidad financiera',
      },
    ],
    references: [
      {
        author: 'Brealey, Richard A.; Myers, Stewart C.; Allen, Franklin',
        year: '2020',
        title: 'Principios de Finanzas Corporativas (13.ª ed.)',
        publisherOrSource: 'McGraw-Hill',
        note: 'Análisis riguroso sobre política de dividendos, recompras de acciones y creación de valor.',
      },
      {
        author: 'Damodaran, Aswath',
        year: '2012',
        title: 'Investment Valuation: Tools and Techniques for Determining the Value of Any Asset (3.ª ed.)',
        publisherOrSource: 'Wiley',
        note: 'Evaluación de dividendos, flujo de caja libre al accionista y sostenibilidad del payout.',
      },
      {
        author: 'Banco Central Europeo (BCE)',
        year: '2020',
        title: 'Recommendation of the European Central Bank of 27 March 2020 on dividend distributions during the COVID-19 pandemic (ECB/2020/19)',
        publisherOrSource: 'Banco Central Europeo',
        note: 'Documento oficial que ilustra la naturaleza discrecional y regulatoria de los dividendos.',
      },
    ],
    academicNote:
      'Nota académica y fiscal: las acciones están sujetas a riesgo de mercado, riesgo empresarial y posible pérdida total del capital invertido; ningún dividendo está garantizado. Los dividendos y ganancias de capital suelen estar sujetos a impuestos locales y, en inversiones internacionales, a retenciones en origen que varían según convenios tributarios vigentes.',
  },

  // =========================================================================
  // MÓDULO 13: ETF Y FONDOS DE INVERSIÓN
  // =========================================================================
  {
    id: 'mod-13',
    number: 13,
    title: 'ETF y fondos de inversión',
    shortTitle: 'ETF y fondos',
    level: 'Intermedio',
    track: 'Banca, Mercados e Inversión',
    estimatedMinutes: 35,
    prerequisites: ['mod-10', 'mod-11', 'mod-12'],
    relatedLab: 'stock-market',
    objectives: [
      'Explicar cómo los fondos de inversión colectiva y los ETF permiten lograr diversificación amplia de activos con capitales accesibles y custodia segregada.',
      'Comparar la operativa de un fondo mutuo tradicional frente a un ETF (valor liquidativo NAV, negociación intradía y arbitraje de participantes autorizados).',
      'Analizar las diferencias entre gestión activa y gestión pasiva (indexada), cuantificando el impacto compuesto de las comisiones anuales (TER) a largo plazo.',
      'Evaluar criterios técnicos de selección de un fondo o ETF: error de seguimiento, replicación física frente a sintética, política de acumulación o distribución y riesgos de vehículos temáticos o apalancados.',
    ],
    sections: [
      {
        heading: '1. Inversión colectiva: fondos mutuos tradicionales frente a ETF',
        paragraphs: [
          'Construir por cuenta propia una cartera diversificada con cientos de acciones o bonos de distintos países requeriría un capital considerable, múltiples comisiones de corretaje y tiempo constante para rebalancear. Los vehículos de inversión colectiva resuelven ese problema agrupando el ahorro de miles de participantes en un patrimonio común invertido conforme a un reglamento o prospecto oficial. Ese patrimonio se mantiene legalmente separado del balance de la gestora bajo la custodia de una entidad depositaria, protegiendo los activos del fondo frente a una eventual quiebra de la sociedad administradora (aunque no contra caídas del mercado).',
          'En un fondo mutuo tradicional (o fondo de inversión abierto), las participaciones se compran (suscriben) y venden (reembolsan) directamente a la gestora una vez al día al Valor Liquidativo o NAV (Net Asset Value) calculado al cierre de mercado. En cambio, un ETF (Exchange-Traded Fund o fondo cotizado en bolsa) agrupa también una canasta diversificada de activos, pero sus participaciones cotizan continuamente en la bolsa durante toda la sesión bursátil, permitiendo utilizar órdenes limitadas y conocer precios en tiempo real.',
          'Para evitar que el precio bursátil de un ETF se aleje persistentemente del valor real de sus activos subyacentes (NAV), existe un mecanismo de arbitraje operado por instituciones especializadas llamadas participantes autorizados. Si el ETF cotiza con prima por encima de su NAV, crean nuevas participaciones entregando la canasta subyacente y las venden en bolsa; si cotiza con descuento, compran participaciones baratas en bolsa y las redimen por la canasta subyacente, manteniendo habitualmente una brecha estrecha en mercados líquidos.',
        ],
        keyTakeaway:
          'Tanto los fondos mutuos como los ETF democratizan la diversificación con patrimonio segregado; la diferencia operativa clave radica en que el fondo mutuo opera al NAV del cierre diario y el ETF cotiza en bolsa durante la jornada.',
      },
      {
        heading: '2. Gestión activa frente a gestión pasiva y el costo compuesto del TER',
        paragraphs: [
          'Los fondos y ETF se dividen principalmente en dos filosofías de administración. En la gestión activa, un equipo de analistas selecciona títulos concretos o modifica el peso en efectivo intentando superar a un índice de referencia (benchmark). Dado el costo de investigación, salarios y mayor rotación de cartera, los fondos activos suelen cobrar un ratio de gastos anuales (TER o Expense Ratio) más alto, con frecuencia entre 1,0% y 2,0% anual (e incluso comisiones de suscripción o éxito en algunos productos).',
          'En la gestión pasiva o indexada, el fondo no intenta adivinar qué acciones individuales ganarán el próximo trimestre, sino que replica de manera sistemática y transparente la composición de un índice amplio (como el S&P 500, el MSCI World o un índice agregado de bonos), reduciendo drásticamente la rotación y los gastos anuales (en muchos ETF amplios el TER se sitúa entre 0,03% y 0,25% anual). La evidencia empírica acumulada durante décadas —incluidos los informes periódicos SPIVA de S&P Dow Jones Indices— muestra que, en horizontes de 10 a 15 años, una amplia mayoría de fondos activos de renta variable rinde por debajo de su índice comparable una vez descontadas las comisiones.',
          'La aritmética de las comisiones es implacable: mientras los rendimientos futuros son inciertos, las comisiones anuales se descuentan todos los años con absoluta certeza, tanto si el mercado sube como si baja. Una diferencia de 1,5 puntos porcentuales anuales en el TER puede parecer pequeña en un mes, pero compuesta durante 20 o 30 años absorbe una fracción muy elevada del patrimonio final del inversionista.',
        ],
        keyTakeaway:
          'Las comisiones son el único componente garantizado de un fondo; a largo plazo, mantener costos bajos mediante indexación diversificada evita una erosión compuesta muy difícil de compensar con gestión activa.',
      },
      {
        heading: '3. Criterios técnicos clave y riesgos poco evidentes en ETF',
        paragraphs: [
          'Al examinar la ficha técnica (prospecto o KID) de un ETF conviene revisar cuatro variables adicionales al TER. Primero, la diferencia de seguimiento (tracking difference) y el error de seguimiento (tracking error), que miden qué tan fielmente reproduce el ETF el retorno de su índice objetivo. Segundo, el método de replicación: física (el fondo posee efectivamente las acciones o bonos del índice, completa o por muestreo) frente a sintética (utiliza contratos swap con bancos contraparte, lo que introduce riesgo de contraparte aunque regulado con colateral).',
          'Tercero, la política de dividendos y el domicilio fiscal del fondo: los ETF de distribución entregan periódicamente en efectivo los dividendos o cupones cobrados, mientras los ETF de acumulación los reinvierten automáticamente dentro del fondo, mejorando a menudo la eficiencia administrativa y fiscal según la jurisdicción del inversionista. Cuarto, el tamaño patrimonial (AUM) y el spread bid-ask en bolsa: fondos muy pequeños presentan mayor riesgo de cierre liquidatorio y spreads más amplios.',
          'Finalmente, no todo ETF es conservador ni diversificado. Existen ETF sectoriales o temáticos concentrados en unas pocas empresas muy correlacionadas, así como ETF apalancados (2x, 3x) o inversos que reinician su exposición diariamente. Debido a la matemática de la composición diaria, los ETF apalancados sufren erosión por volatilidad (volatility drag) en mercados laterales o turbulentos, por lo que no están diseñados como instrumentos de ahorro patrimonial de largo plazo.',
        ],
        keyTakeaway:
          'La etiqueta «ETF» describe solo un envoltorio legal y operativo, no el nivel de riesgo: un ETF amplio de bajo costo es radicalmente distinto de un ETF temático concentrado o apalancado.',
      },
    ],
    definitions: [
      {
        term: 'ETF (Exchange-Traded Fund)',
        definition:
          'Fondo de inversión colectivo cuyas participaciones se negocian en bolsa durante el horario bursátil como una acción, replicando habitualmente un índice o estrategia definida.',
        category: 'Vehículos de inversión',
      },
      {
        term: 'Valor liquidativo (NAV, Net Asset Value)',
        definition:
          'Valor neto contable de cada participación de un fondo, calculado dividiendo el valor de mercado de los activos menos los pasivos del fondo entre el número total de participaciones en circulación.',
        category: 'Vehículos de inversión',
      },
      {
        term: 'Ratio de gastos totales (TER / Expense Ratio)',
        definition:
          'Porcentaje anual sobre el patrimonio administrado que un fondo o ETF deduce automáticamente para cubrir honorarios de gestión, custodia, auditoría y administración.',
        category: 'Costos de inversión',
      },
      {
        term: 'Error de seguimiento (Tracking error)',
        definition:
          'Medida estadística (desviación estándar de las diferencias de retorno) que cuantifica cuán estrechamente sigue un fondo o ETF la evolución de su índice de referencia.',
        category: 'Gestión de portafolios',
      },
    ],
    formulas: [
      {
        name: 'Valor Liquidativo por participación (NAV)',
        expression: 'NAV = (Activos totales a valor de mercado - Pasivos del fondo) / Participaciones en circulación',
        variables: [
          'Activos totales a valor de mercado: suma de valores en cartera más efectivo e intereses devengados',
          'Pasivos del fondo: comisiones acumuladas por pagar y otras obligaciones operativas',
          'Participaciones en circulación: número total de cuotas emitidas del fondo',
        ],
        interpretation:
          'Establece el valor intrínseco diario por cuota del fondo. Comparar el precio bursátil de un ETF con su NAV permite detectar primas o descuentos.',
        limitations:
          'Cuando un ETF cotiza en una bolsa local pero invierte en mercados extranjeros cerrados en ese horario (o en bonos ilíquidos), el NAV oficial puede quedar rezagado temporalmente respecto al precio bursátil vivo.',
      },
      {
        name: 'Impacto compuesto aproximado de la comisión anual (TER)',
        expression: 'VF_neto = Capital_inicial × (1 + r_bruta - TER)^n',
        variables: [
          'Capital_inicial: importe invertido al inicio',
          'r_bruta: rendimiento anual bruto hipotético antes de comisiones (en decimal)',
          'TER: ratio anual de gastos totales del fondo (en decimal)',
          'n: número de años del horizonte de inversión',
        ],
        interpretation:
          'Ilustra cuánto patrimonio acumulado se pierde a largo plazo debido a comisiones recurrentes aparentemente pequeñas en un solo año.',
        limitations:
          'Aproximación determinística con rendimiento constante. En la práctica, las rentabilidades reales oscilan cada año, el TER se descuenta diariamente y deben considerarse además spreads, comisiones de correduría e impuestos.',
      },
    ],
    numericalExample: {
      title: 'Cálculo del NAV de un ETF y comparación del efecto del TER en 20 años',
      scenario:
        'Un ETF ficticio mantiene $252 millones en acciones, $3 millones en efectivo y $5 millones en pasivos por gastos acumulados, con 10 millones de participaciones en circulación. Adicionalmente, comparamos invertir $10.000 durante 20 años bajo una rentabilidad bruta hipotética del 7,0% anual en un fondo indexado con TER del 0,10% (6,90% neto) frente a un fondo costoso con TER del 1,60% (5,40% neto).',
      steps: [
        '1. Activo neto del ETF = ($252M + $3M) - $5M = $250 millones.',
        '2. NAV por participación = $250 millones / 10 millones = $25,00.',
        '3. Fondo indexado bajo costo (6,90% anual, 20 años): VF = $10.000 × (1,069)^20 = $37.979,93.',
        '4. Fondo costoso (5,40% anual, 20 años): VF = $10.000 × (1,054)^20 = $28.629,40.',
        '5. Diferencia patrimonial causada por 1,50% anual extra de comisión: $37.979,93 - $28.629,40 = $9.350,53.',
      ],
      result: 'NAV = $25,00 por participación; diferencia de patrimonio a 20 años = $9.350,53 a favor del fondo de bajo costo.',
      insight:
        'Un 1,50% adicional de comisión anual terminó costando casi el equivalente al 94% del capital inicial invertido ($9.350,53 sobre $10.000) al cabo de dos décadas, sin que el inversionista haya asumido menos riesgo de mercado.',
    },
    chartConfig: {
      title: 'Impacto compuesto del TER sobre $10.000 durante 25 años (7,0% bruto hipotético)',
      subtitle: 'Comparación entre fondo indexado (TER 0,10% → 6,90% neto) y fondo costoso (TER 1,60% → 5,40% neto)',
      kind: 'comparison',
      primaryLabel: 'TER 0,10% (6,90% neto)',
      secondaryLabel: 'TER 1,60% (5,40% neto)',
      unit: 'USD',
      dataNote:
        'Serie ilustrativa sintética determinística asumiendo un rendimiento bruto hipotético constante de 7,0% anual antes de impuestos y comisiones de correduría. Su propósito es cuantificar el efecto matemático de los gastos anuales; los mercados reales son volátiles y no garantizan retornos positivos.',
      points: [
        { label: 'Año 0', value: 10000, secondaryValue: 10000 },
        { label: 'Año 5', value: 13960, secondaryValue: 13008 },
        { label: 'Año 10', value: 19488, secondaryValue: 16920 },
        { label: 'Año 15', value: 27206, secondaryValue: 22009 },
        { label: 'Año 20', value: 37980, secondaryValue: 28629 },
        { label: 'Año 25', value: 53020, secondaryValue: 37240 },
      ],
    },
    analogy:
      'Invertir mediante un ETF de índice amplio es como comprar una canasta surtida de frutas de toda la cosecha a precio mayorista en lugar de apostar todo tu presupuesto a adivinar cuál único árbol dará la mejor fruta este año; y el TER actúa como una pequeña fuga en el balde de agua que, si no se vigila, vacía una parte sustancial del caudal en un trayecto largo.',
    caseStudy: {
      title: 'El nacimiento de los fondos indexados minoristas y el auge de los ETF (1976–2024)',
      classification: 'Caso histórico documentado',
      periodOrContext: '1976–2024, Estados Unidos y mercados internacionales (Vanguard, State Street y reportes SPIVA de S&P Dow Jones Indices)',
      narrative:
        'En agosto de 1976, John C. Bogle lanzó a través de Vanguard el First Index Investment Trust (hoy Vanguard 500 Index Fund), el primer fondo mutuo indexado accesible para inversionistas minoristas que replicaba el índice S&P 500 con costos muy bajos. En sus inicios fue duramente criticado por la industria tradicional como una apuesta por la «mediocridad». En enero de 1993 apareció en bolsa el SPDR S&P 500 ETF Trust (ticker SPY), reconocido como el primer ETF estadounidense, combinando diversificación indexada con negociación intradía. A lo largo de las décadas siguientes, los informes empíricos SPIVA de S&P Dow Jones Indices documentaron reiteradamente que en horizontes de 10 y 15 años la mayoría de fondos activos de acciones estadounidenses de gran capitalización rindió menos que el S&P 500 neto de comisiones, impulsando la expansión global de los fondos indexados y ETF de bajo costo.',
      lessons: [
        'Reducir costos recurrentes y diversificar ampliamente constituye una ventaja estructural verificable sobre horizontes largos.',
        'La gestión indexada no elimina el riesgo de mercado: cuando el índice cae un 30%, el ETF indexado cae aproximadamente lo mismo.',
        'El crecimiento de la industria de ETF obliga al inversionista a leer el prospecto para distinguir entre índices globales diversificados y productos nicho o apalancados de alto riesgo.',
      ],
    },
    commonMistakes: [
      'Asumir que todos los ETF son automáticamente diversificados y de bajo riesgo, sin revisar si el fondo concentra su cartera en un sector estrecho o utiliza apalancamiento diario.',
      'Subestimar una comisión anual del 1,5% o 2,0% pensando que «es poca cosa», ignorando su efecto compuesto devastador durante 15 a 30 años.',
      'Comprar dos o tres ETF diferentes que replican índices casi idénticos creyendo que así se duplica la diversificación (falsa diversificación por solapamiento).',
    ],
    summary: [
      'Los fondos de inversión y ETF agrupan el capital de múltiples ahorristas con custodia segregada para acceder a carteras diversificadas con montos accesibles.',
      'Los fondos mutuos tradicionales operan una vez al día al NAV de cierre, mientras los ETF cotizan intradía en bolsa con arbitraje institucional que alinea su precio al NAV.',
      'La gestión pasiva indexada reduce comisiones (TER) y rotación; la evidencia histórica muestra que la mayoría de fondos activos no supera a su benchmark neto de costos en horizontes largos.',
      'Antes de elegir un ETF conviene evaluar TER, tracking error, método de replicación, liquidez (spread), domicilio/tratamiento fiscal y concentración real de activos.',
    ],
    practicalExercise: {
      prompt:
        'Un ETF ficticio mantiene $184 millones en acciones, $4 millones en efectivo y $3 millones en pasivos acumulados por comisiones y gastos pendientes, con 5 millones de participaciones en circulación. Calcula el Valor Liquidativo (NAV) por participación en dólares.',
      inputLabel: 'Valor Liquidativo (NAV) por participación',
      unit: 'USD',
      expectedValue: 37,
      tolerance: 0.05,
      hint: 'Suma todos los activos (acciones + efectivo), resta los pasivos acumulados y divide el resultado entre el número de participaciones en circulación.',
      solutionSteps: [
        'Paso 1: Calcular activos totales = $184 millones + $4 millones = $188 millones.',
        'Paso 2: Restar pasivos del fondo = $188 millones - $3 millones = $185 millones de patrimonio neto.',
        'Paso 3: Dividir entre 5 millones de participaciones = $185 millones / 5 millones = $37,00 por participación.',
      ],
    },
    quiz: [
      {
        id: 'q-13-1',
        question: '¿Cuál es una diferencia operativa fundamental entre un fondo mutuo tradicional y un ETF?',
        options: [
          'El fondo mutuo no está diversificado y el ETF sí.',
          'El ETF está garantizado contra pérdidas de capital por la bolsa de valores.',
          'El fondo mutuo se suscribe y reembolsa al NAV del cierre diario, mientras el ETF cotiza en bolsa en tiempo real durante la sesión bursátil.',
          'Los fondos mutuos solo invierten en bonos y los ETF solo invierten en acciones.',
        ],
        correctIndex: 2,
        explanation:
          'Ambos son vehículos de inversión colectiva que pueden invertir en acciones, bonos u otros activos; la diferencia operativa clave es la negociación intradía en bolsa del ETF frente a la valoración diaria al cierre del fondo mutuo.',
        conceptTag: 'etf-vs-fondo-mutuo',
      },
      {
        id: 'q-13-2',
        question: '¿Cómo se cobra normalmente el ratio de gastos totales (TER / Expense Ratio) de un ETF o fondo de inversión?',
        options: [
          'Se descuenta de forma proporcional y automática del patrimonio (NAV) del fondo a lo largo del año, gane o pierda el mercado.',
          'Mediante una factura bancaria enviada una vez al año solo si el fondo obtuvo ganancias.',
          'Se cobra únicamente cuando el inversionista vende sus participaciones con ganancia.',
          'Lo paga la bolsa de valores para incentivar la liquidez.',
        ],
        correctIndex: 0,
        explanation:
          'El TER se devenga diariamente sobre el patrimonio administrado y se refleja de forma implícita en el NAV, reduciendo el rendimiento neto independientemente de si el año resulta positivo o negativo.',
        conceptTag: 'comisiones-ter',
      },
      {
        id: 'q-13-3',
        question: '¿Qué riesgo adicional introduce un ETF de replicación sintética frente a uno de replicación física?',
        options: [
          'No puede cotizar en bolsa durante el horario habitual.',
          'Imposibilidad legal de replicar índices bursátiles.',
          'Obligación de cobrar un TER superior al 3% anual.',
          'Riesgo de contraparte derivado del uso de contratos swap con entidades financieras (aunque mitigado parcialmente por garantías colaterales).',
        ],
        correctIndex: 3,
        explanation:
          'Un ETF sintético utiliza derivados (swaps) con contrapartes bancarias para recibir el retorno del índice en lugar de poseer todos los títulos físicos, lo que introduce exposición regulada a riesgo de contraparte.',
        conceptTag: 'replicacion-fisica-vs-sintetica',
      },
      {
        id: 'q-13-4',
        question: '¿Por qué los ETF apalancados (por ejemplo 3x diarios) suelen resultar inadecuados para mantener en una estrategia pasiva de largo plazo?',
        options: [
          'Porque su TER es siempre igual a cero.',
          'Porque el reajuste diario del apalancamiento genera erosión por volatilidad (volatility drag), pudiendo provocar pérdidas incluso cuando el índice subyacente termina lateral.',
          'Porque están diseñados exclusivamente para cuentas de ahorro bancarias.',
          'Porque no pueden bajar más de un 5% en un mes.',
        ],
        correctIndex: 1,
        explanation:
          'El objetivo de un ETF apalancado suele ser multiplicar el retorno de un solo día; en horizontes prolongados con altibajos, la composición diaria deteriora el capital frente al múltiplo simple del periodo.',
        conceptTag: 'riesgos-etf-apalancados',
      },
    ],
    flashcards: [
      {
        id: 'fc-13-1',
        front: '¿Qué función cumplen los participantes autorizados en el ecosistema de un ETF?',
        back: 'Crean o redimen grandes bloques de participaciones del ETF frente a la gestora para arbitrar diferencias entre el precio de mercado y el NAV, manteniendo ambos alineados.',
        tag: 'Mecánica de ETF',
      },
      {
        id: 'fc-13-2',
        front: '¿Qué diferencia a un ETF de acumulación frente a uno de distribución?',
        back: 'El de acumulación reinvierte automáticamente los dividendos o cupones dentro del patrimonio del fondo; el de distribución los reparte periódicamente en efectivo a los titulares.',
        tag: 'Política de rentas',
      },
      {
        id: 'fc-13-3',
        front: '¿Qué evidencia clave muestran los informes SPIVA sobre gestión activa frente a pasiva?',
        back: 'En horizontes largos (10–15 años), la mayoría de fondos de gestión activa en grandes mercados bursátiles rinde por debajo de su índice de referencia una vez descontadas las comisiones.',
        tag: 'Evidencia empírica',
      },
      {
        id: 'fc-13-4',
        front: '¿Protege la segregación patrimonial de un fondo contra caídas de la bolsa?',
        back: 'No. La segregación protege los activos del fondo frente a una eventual quiebra de la sociedad gestora, pero el inversionista asume plenamente las fluctuaciones de mercado de los activos subyacentes.',
        tag: 'Custodia y riesgo',
      },
    ],
    references: [
      {
        author: 'Bogle, John C.',
        year: '2017',
        title: 'The Little Book of Common Sense Investing (10th Anniversary ed.)',
        publisherOrSource: 'Wiley',
        note: 'Exposición clásica sobre inversión indexada, diversificación y aritmética de costos.',
      },
      {
        author: 'Bodie, Zvi; Kane, Alex; Marcus, Alan J.',
        year: '2021',
        title: 'Investments (12.ª ed.)',
        publisherOrSource: 'McGraw-Hill',
        note: 'Capítulo dedicado a compañías de inversión, cálculo de NAV, fondos mutuos y ETF.',
      },
      {
        author: 'U.S. Securities and Exchange Commission (SEC) — Investor.gov',
        year: '2023',
        title: 'Exchange-Traded Funds (ETFs) and Mutual Funds Investor Bulletin',
        publisherOrSource: 'U.S. Securities and Exchange Commission',
        note: 'Guía regulatoria oficial sobre estructura, costos, spreads y riesgos de ETF apalancados o inversos.',
      },
    ],
    academicNote:
      'Nota académica y regulatoria: la diversificación mediante fondos y ETF reduce el riesgo específico de una sola empresa, pero nunca elimina el riesgo sistemático de mercado ni garantiza rendimientos positivos. Las normas sobre domicilio del fondo, retención sobre dividendos, impuesto sucesorio internacional y tributación sobre ganancias varían según el país y están sujetas a cambios normativos.',
  },

  // =========================================================================
  // MÓDULO 14: BONOS Y RENTA FIJA
  // =========================================================================
  {
    id: 'mod-14',
    number: 14,
    title: 'Bonos y renta fija',
    shortTitle: 'Bonos y renta fija',
    level: 'Intermedio',
    track: 'Banca, Mercados e Inversión',
    estimatedMinutes: 40,
    prerequisites: ['mod-06', 'mod-09', 'mod-10'],
    relatedLab: 'stock-market',
    objectives: [
      'Identificar los elementos contractuales de un bono (valor nominal, cupón, vencimiento, emisor y prelación) y desmontar el mito de que la renta fija carece de riesgo.',
      'Explicar y calcular la relación inversa entre tasas de interés de mercado y el precio de un bono mediante el valor presente de sus flujos futuros y la rentabilidad al vencimiento (YTM).',
      'Aplicar la duración modificada para estimar la sensibilidad del precio de un bono ante cambios en las tasas de interés y analizar la curva de rendimientos.',
      'Evaluar los riesgos fundamentales de la renta fija: riesgo de tasa de interés, riesgo de crédito, riesgo país (prima soberana) y riesgo de inflación.',
    ],
    sections: [
      {
        heading: '1. Anatomía de un bono y por qué «renta fija» no significa «riesgo cero»',
        paragraphs: [
          'Un bono es un instrumento de deuda negociable mediante el cual un emisor —un Estado nacional (bono soberano), un gobierno local (bono municipal) o una empresa (bono corporativo)— obtiene financiamiento comprometiéndose legalmente a devolver el capital prestado o valor nominal (par value, habitualmente $1.000 por título) en una fecha de vencimiento determinada, junto con pagos periódicos de intereses denominados cupones. Existen también bonos cupón cero (zero-coupon), que no abonan intereses intermedios sino que se emiten con un descuento respecto al valor nominal reembolsado al final.',
          'Se les llama instrumentos de «renta fija» porque el calendario y la fórmula de los pagos prometidos quedan establecidos de antemano en el contrato de emisión (aunque también existen bonos de tasa variable indexados a una tasa de referencia). Sin embargo, el término genera un malentendido peligroso: el hecho de que los cupones contractuales sean conocidos NO significa que el precio de mercado del bono sea fijo ni que la inversión carezca de riesgo.',
          'Si un inversionista vende su bono en el mercado secundario antes del vencimiento, recibirá el precio vigente ese día, que puede ser sustancialmente inferior o superior al valor nominal. Incluso si mantiene el bono hasta el vencimiento, sigue expuesto al riesgo de que el emisor incumpla sus pagos (impago o default) o a que una inflación superior a la esperada erosione el poder adquisitivo real de los cupones y del capital reembolsado.',
        ],
        keyTakeaway:
          'Un bono es un contrato de deuda con pagos contractuales definidos, pero su precio de mercado fluctúa diariamente y el tenedor asume riesgos reales de tasa de interés, crédito e inflación.',
      },
      {
        heading: '2. Relación inversa precio–tasa, YTM y duración modificada',
        paragraphs: [
          'La regla matemática más importante de la renta fija es la relación inversa entre las tasas de interés de mercado y el precio de los bonos ya emitidos. Imagina un bono de valor nominal $1.000 con cupón fijo del 5% anual ($50 al año). Si mañana el mercado exige un 7% para bonos nuevos de riesgo y plazo equivalentes, ningún comprador pagará $1.000 por tu bono que solo entrega $50 anuales: su precio caerá «bajo la par» (por debajo de $1.000) hasta que el descuento compense exactamente la diferencia y el comprador obtenga una Rentabilidad al Vencimiento (YTM, Yield to Maturity) del 7%. A la inversa, si las tasas de mercado bajan al 3%, tu bono del 5% se vuelve más atractivo y sube «sobre la par».',
          'La Rentabilidad al Vencimiento (YTM) es la tasa interna de retorno anualizada que iguala el precio actual del bono con el valor presente de todos sus cupones futuros y su valor nominal al vencimiento, suponiendo que no haya incumplimiento y que los cupones puedan reinvertirse a esa misma tasa. Un bono cotiza a la par cuando su tasa cupón coincide con su YTM, bajo la par cuando la YTM supera al cupón, y sobre la par cuando la YTM es inferior al cupón.',
          'No todos los bonos reaccionan con igual intensidad ante un cambio de tasas. La sensibilidad se mide mediante la duración modificada (expresada en años): indica aproximadamente qué porcentaje cambia el precio de un bono ante una variación de 1 punto porcentual en la YTM. A mayor plazo hasta el vencimiento y menor cupón, mayor duración modificada y mayor volatilidad de precio. Además, debido a la convexidad de la curva precio–rendimiento, ante movimientos grandes de tasas el precio cae ligeramente menos cuando suben las tasas y sube ligeramente más cuando bajan respecto a la aproximación lineal simple.',
        ],
        keyTakeaway:
          'Cuando suben las tasas de interés cae el precio de los bonos existentes, y viceversa; cuanto mayor es la duración modificada de un bono, más pronunciada es su sensibilidad frente a los movimientos de tasas.',
      },
      {
        heading: '3. Curva de rendimientos, riesgo de crédito, riesgo país e inflación',
        paragraphs: [
          'La curva de rendimientos (yield curve) representa gráficamente la YTM de bonos soberanos del mismo emisor a distintos plazos (por ejemplo, desde 3 meses hasta 30 años). En condiciones normales presenta pendiente positiva: los inversionistas exigen mayor rendimiento por inmovilizar capital a plazos largos con mayor incertidumbre inflacionaria y de duración. En ocasiones la curva se invierte (las tasas cortas superan a las largas), reflejando usualmente una política monetaria restrictiva actual y expectativas de enfriamiento económico y recortes futuros de tasas.',
          'El riesgo de crédito (o impago) evalúa la probabilidad de que el emisor retrase, reestructure o incumpla el pago de cupones o principal. Las agencias calificadoras internacionales (como S&P, Moody’s y Fitch) asignan escalas orientativas divididas entre Grado de Inversión (desde AAA hasta BBB-/Baa3) y Grado Especulativo o Alto Rendimiento (High Yield, por debajo de BBB-). Estas calificaciones son referencias útiles, pero nunca infalibles y suelen ajustarse con rezago ante crisis rápidas. La tasa adicional que paga un bono corporativo o emergente sobre un bono del Tesoro estadounidense comparable se denomina prima de riesgo o spread crediticio; en el caso soberano emergente suele monitorearse con el índice EMBI (riesgo país), expresado en puntos básicos (100 puntos básicos = 1 punto porcentual).',
          'Finalmente, la inflación inesperada es el enemigo silencioso de los bonos nominales de tasa fija, pues reduce el valor real de cada cupón futuro. Para mitigar este riesgo específico, varios tesoros nacionales emiten bonos indexados a la inflación —como los TIPS en Estados Unidos—, cuyo capital se ajusta conforme evoluciona el índice oficial de precios al consumidor, aunque estos títulos siguen expuestos a variaciones en las tasas de interés reales.',
        ],
        keyTakeaway:
          'Invertir con rigor en renta fija exige analizar simultáneamente cuatro dimensiones: duración frente a tasas, calidad crediticia y spread de riesgo país, forma de la curva de rendimientos y protección frente a la inflación.',
      },
    ],
    definitions: [
      {
        term: 'Valor nominal (Par value) y cupón',
        definition:
          'El valor nominal es el capital base que el emisor se compromete a reembolsar al vencimiento del bono (habitualmente $1.000); el cupón es el interés periódico contractual calculado como porcentaje del valor nominal.',
        category: 'Renta fija',
      },
      {
        term: 'Rentabilidad al vencimiento (YTM, Yield to Maturity)',
        definition:
          'Tasa de descuento anualizada que iguala el precio de mercado actual de un bono con el valor presente de todos sus cupones futuros y su valor nominal al vencimiento.',
        category: 'Renta fija',
      },
      {
        term: 'Duración modificada',
        definition:
          'Medida de sensibilidad que estima el cambio porcentual aproximado en el precio de un bono ante una variación de 1 punto porcentual (100 puntos básicos) en su rendimiento al vencimiento.',
        category: 'Riesgo de tasa de interés',
      },
      {
        term: 'Prima de riesgo (Spread crediticio / Riesgo país)',
        definition:
          'Diferencial de tasa de interés —habitualmente medido en puntos básicos— que exige el mercado a un bono corporativo o soberano emergente por encima de un bono soberano de referencia (como el Tesoro de EE. UU.) de plazo comparable.',
        category: 'Riesgo de crédito',
      },
    ],
    formulas: [
      {
        name: 'Valoración de un bono con cupón fijo anual',
        expression: 'P = Σ [C / (1 + y)^t] + [VN / (1 + y)^n]   (para t = 1 hasta n)',
        variables: [
          'P: precio teórico de mercado del bono hoy',
          'C: cupón anual en unidades monetarias',
          'VN: valor nominal reembolsado al vencimiento',
          'y: rentabilidad al vencimiento o tasa de mercado (YTM en decimal)',
          'n: número de años hasta el vencimiento',
        ],
        interpretation:
          'Demuestra matemáticamente por qué el precio de un bono disminuye cuando sube la tasa de descuento y aumenta cuando la tasa baja, al ubicarse (1 + y) en el denominador.',
        limitations:
          'Asume una tasa única constante para todos los vencimientos (curva plana), pagos puntuales sin riesgo de impago y ausencia de cláusulas opcionales como rescate anticipado por parte del emisor (bonos callable).',
      },
      {
        name: 'Aproximación de variación porcentual del precio mediante Duración Modificada',
        expression: 'ΔP / P ≈ -D_mod × Δy',
        variables: [
          'ΔP / P: variación porcentual aproximada del precio del bono',
          'D_mod: duración modificada del bono (en años)',
          'Δy: cambio en la tasa de rendimiento de mercado (ej. +0,01 para +1%)',
        ],
        interpretation:
          'Proporciona una estimación rápida del impacto de un cambio de tasas sobre el precio del bono; el signo negativo formaliza la relación inversa entre tasa y precio.',
        limitations:
          'Es una aproximación lineal exacta solo para variaciones pequeñas de tasas. Ante cambios amplios, la convexidad del bono hace que la caída real por alza de tasas sea algo menor y la subida por baja de tasas algo mayor que la estimación lineal.',
      },
    ],
    numericalExample: {
      title: 'Valoración exacta de un bono a 3 años y comparación con su duración modificada',
      scenario:
        'Un bono gubernamental ficticio tiene valor nominal VN = $1.000, cupón anual fijo del 5% ($50 al final de cada año) y vence en exactamente 3 años. Inicialmente cotiza a la par ($1.000,00) porque la tasa de mercado es YTM = 5% (con una duración modificada calculada en ese punto de D_mod = 2,7232 años). Calculamos su nuevo precio exacto si la YTM sube inmediatamente al 7% (+2 puntos porcentuales) y comparamos con la aproximación por duración.',
      steps: [
        '1. Valor presente del cupón del Año 1 al 7%: $50 / (1,07)^1 = $46,73.',
        '2. Valor presente del cupón del Año 2 al 7%: $50 / (1,07)^2 = $43,67.',
        '3. Valor presente del cupón + nominal del Año 3 al 7%: $1.050 / (1,07)^3 = $857,11.',
        '4. Precio exacto del bono al 7%: $46,73 + $43,67 + $857,11 = $947,51 (variación exacta = -5,25%).',
        '5. Aproximación lineal por duración modificada para Δy = +2%: ΔP / P ≈ -2,7232 × 2% = -5,45% (precio estimado ≈ $945,54).',
      ],
      result: 'Nuevo precio exacto = $947,51 (-5,25%); estimación por duración modificada = -5,45% (diferencia de 0,20 puntos atribuible a la convexidad).',
      insight:
        'Aun tratándose de un bono a solo 3 años, un alza de 2 puntos porcentuales en las tasas reduce su precio de mercado en más de 5%. En bonos a 10, 20 o 30 años, la duración es mucho mayor y el impacto en precio se multiplica.',
    },
    chartConfig: {
      title: 'Relación inversa y convexa entre YTM y precio de un bono a 10 años (cupón 5%)',
      subtitle: 'Precio teórico exacto de un bono de valor nominal $1.000 con cupón anual de $50 según la tasa de mercado',
      kind: 'line',
      primaryLabel: 'Precio teórico del bono ($)',
      unit: 'USD',
      dataNote:
        'Serie ilustrativa sintética calculada matemáticamente mediante la fórmula estándar de valor presente de flujos descontados para un bono de $1.000 nominal, cupón anual 5% y vencimiento a 10 años exactos. Muestra tanto la relación inversa como la curvatura convexa.',
      points: [
        { label: 'YTM 2%', value: 1269.48 },
        { label: 'YTM 3%', value: 1170.6 },
        { label: 'YTM 5%', value: 1000.0 },
        { label: 'YTM 7%', value: 859.53 },
        { label: 'YTM 9%', value: 743.29 },
        { label: 'YTM 11%', value: 646.65 },
      ],
    },
    analogy:
      'Un bono a tasa fija funciona como un contrato de arrendamiento comercial firmado a 10 años con renta fija de $500 mensuales: si al año siguiente los alquileres nuevos en la misma avenida suben a $700, cualquiera que te compre ese contrato exigirá un descuento en el precio porque queda atado a cobrar una renta inferior a la del mercado actual.',
    caseStudy: {
      title: 'La histórica caída de precios de los bonos del Tesoro de EE. UU. a largo plazo (2022–2023)',
      classification: 'Caso histórico documentado',
      periodOrContext: '2022–2023, Estados Unidos (datos del Departamento del Tesoro de EE. UU. y FRED)',
      narrative:
        'Durante 2020 y 2021, en el punto más bajo de las tasas de interés tras la pandemia, el bono del Tesoro estadounidense a 10 años llegó a rendir por debajo del 1% anual y el de 30 años debajo del 2%. Al combinar plazos muy extensos con cupones bajos, la duración modificada de los bonos soberanos largos se encontraba en máximos históricos. Cuando la Reserva Federal elevó aceleradamente las tasas entre marzo de 2022 y julio de 2023 para contener la inflación, el rendimiento del Tesoro a 10 años escaló desde cerca de 1,5% al cierre de 2021 hasta rozar el 5,0% en octubre de 2023. Como resultado matemático de esa duración elevada, los bonos del Tesoro estadounidense a largo plazo (20 años o más) sufrieron caídas de precio de mercado superiores al 40% desde sus máximos de 2020, pese a que el gobierno estadounidense no incumplió un solo pago.',
      lessons: [
        'La máxima calidad crediticia elimina casi por completo el riesgo de impago nominal, pero NO protege contra caídas severas de precio por riesgo de tasa de interés.',
        'La duración modificada debe alinearse con el horizonte temporal real del inversionista: usar bonos a 20–30 años para dinero necesario en 1 o 2 años expone a pérdidas fuertes.',
        'Comprar bonos de larga duración cuando las tasas de partida son extraordinariamente bajas ofrece un margen de cupón muy pequeño para amortiguar eventuales alzas de tasas.',
      ],
    },
    commonMistakes: [
      'Creer que «renta fija» significa que el valor de un bono o de un fondo de bonos no puede bajar en el mercado secundario.',
      'Confundir la tasa cupón (fija sobre el valor nominal) con la rentabilidad al vencimiento (YTM), que depende del precio real pagado hoy en el mercado.',
      'Confiar ciegamente en una calificación crediticia histórica sin monitorear el endeudamiento del emisor, el riesgo país ni la inflación esperada.',
    ],
    summary: [
      'Los bonos son títulos de deuda con cupones y vencimiento definidos, pero su precio fluctúa en el mercado secundario y su valor real depende de la inflación y solvencia del emisor.',
      'El precio de un bono se mueve en sentido inverso a las tasas de interés de mercado; la YTM integra tanto el cupón como la ganancia o pérdida respecto al valor nominal.',
      'La duración modificada cuantifica la sensibilidad ante cambios de tasas: plazos largos y cupones bajos implican mayor volatilidad de precio.',
      'Gestionar una cartera de renta fija requiere balancear duración, calidad crediticia (spread / riesgo país), liquidez y protección inflacionaria.',
    ],
    practicalExercise: {
      prompt:
        'Un bono ficticio tiene una duración modificada de 6,5 años y cotiza hoy a $1.000. Si las tasas de interés de mercado (YTM) suben en 1,2 puntos porcentuales (+1,2%), ¿cuál es el cambio porcentual aproximado del precio del bono según la fórmula de duración modificada? (Incluye el signo negativo).',
      inputLabel: 'Cambio porcentual aproximado del precio',
      unit: '%',
      expectedValue: -7.8,
      tolerance: 0.1,
      hint: 'Aplica ΔP / P ≈ -D_mod × Δy multiplicando -6,5 por 1,2%.',
      solutionSteps: [
        'Paso 1: Identificar la duración modificada D_mod = 6,5 años y la variación de tasa Δy = +1,2% (+0,012).',
        'Paso 2: Aplicar la aproximación lineal: ΔP / P ≈ -6,5 × 1,2% = -7,8%.',
        'Paso 3: En términos aproximados de precio, el bono pasaría de $1.000 a cerca de $922 (antes del ajuste leve por convexidad).',
      ],
    },
    quiz: [
      {
        id: 'q-14-1',
        question: 'Un bono con cupón fijo anual del 5% y valor nominal de $1.000 cotiza hoy a $930 en el mercado secundario. ¿Cómo se relaciona su rentabilidad al vencimiento (YTM) con su tasa cupón?',
        options: [
          'La YTM es inferior al 5%.',
          'La YTM es exactamente igual al 5%.',
          'La YTM es superior al 5%, porque el comprador cobra los cupones del 5% y además gana la diferencia entre $930 y $1.000 al vencimiento.',
          'La YTM es negativa automáticamente cuando el precio cae bajo la par.',
        ],
        correctIndex: 2,
        explanation:
          'Cuando un bono cotiza bajo la par (por debajo de su valor nominal), su YTM siempre es mayor que su tasa cupón porque el inversionista percibe el cupón más la apreciación gradual hasta $1.000 al vencimiento.',
        conceptTag: 'relacion-precio-ytm',
      },
      {
        id: 'q-14-2',
        question: 'Entre dos bonos del mismo emisor con igual calidad crediticia, ¿cuál sufrirá una caída porcentual de precio MÁS pronunciada si las tasas de mercado suben 1 punto porcentual?',
        options: [
          'Un bono con vencimiento en 2 años y cupón del 7%.',
          'Un bono cupón cero con vencimiento en 20 años.',
          'Ambos caerán exactamente el mismo porcentaje porque tienen el mismo emisor.',
          'Ninguno caerá porque son instrumentos de renta fija.',
        ],
        correctIndex: 1,
        explanation:
          'Un plazo muy largo combinado con un cupón bajo o cero maximiza la duración modificada, provocando una sensibilidad mucho mayor ante variaciones en las tasas de interés.',
        conceptTag: 'duracion-sensibilidad',
      },
      {
        id: 'q-14-3',
        question: 'Si el riesgo país (spread EMBI) de una economía emergente aumenta de 450 puntos básicos a 650 puntos básicos mientras las tasas del Tesoro de EE. UU. permanecen estables, ¿qué ha sucedido?',
        options: [
          'La prima de riesgo exigida a la deuda soberana aumentó en 2,0 puntos porcentuales, encareciendo nuevo financiamiento y presionando a la baja el precio de los bonos existentes.',
          'La tasa exigida a la deuda soberana bajó un 2,0% y los bonos subieron de precio.',
          'El país quedó automáticamente exento de pagar cupones.',
          'La prima aumentó solo 0,02 puntos porcentuales.',
        ],
        correctIndex: 0,
        explanation:
          'Cada 100 puntos básicos equivalen a 1 punto porcentual; un aumento de 200 puntos básicos (+2,0%) indica mayor percepción de riesgo crediticio, mayor rendimiento exigido y menor precio de mercado de los bonos soberanos.',
        conceptTag: 'riesgo-pais-spread',
      },
      {
        id: 'q-14-4',
        question: '¿Qué tipo de bono gubernamental está diseñado específicamente para proteger el capital y los intereses frente a sorpresas inflacionarias?',
        options: [
          'Bono corporativo de alto rendimiento (High Yield).',
          'Bono perpetuo de tasa fija nominal.',
          'Bono cupón cero nominal a 30 años.',
          'Bono indexado a la inflación (como los TIPS en Estados Unidos).',
        ],
        correctIndex: 3,
        explanation:
          'Los bonos indexados a la inflación ajustan su valor nominal (y consecuentemente los cupones aplicados sobre ese capital) según un índice oficial de precios al consumidor.',
        conceptTag: 'riesgo-inflacion-bonos',
      },
    ],
    flashcards: [
      {
        id: 'fc-14-1',
        front: '¿Cuándo cotiza un bono «a la par», «bajo la par» y «sobre la par»?',
        back: 'A la par cuando YTM = tasa cupón; bajo la par (descuento) cuando YTM > tasa cupón; sobre la par (prima) cuando YTM < tasa cupón.',
        tag: 'Valoración de bonos',
      },
      {
        id: 'fc-14-2',
        front: '¿Qué indica una duración modificada de 8 años?',
        back: 'Que ante un aumento de 1 punto porcentual en la tasa de interés (YTM), el precio del bono caerá aproximadamente un 8%; ante una baja de 1 punto porcentual, subirá aproximadamente un 8%.',
        tag: 'Duración',
      },
      {
        id: 'fc-14-3',
        front: '¿A cuántos puntos porcentuales equivalen 350 puntos básicos?',
        back: 'A 3,50 puntos porcentuales (1 punto porcentual = 100 puntos básicos).',
        tag: 'Renta fija',
      },
      {
        id: 'fc-14-4',
        front: '¿Qué describe una curva de rendimientos invertida?',
        back: 'Una situación en la que los bonos soberanos de corto plazo ofrecen una YTM superior a la de los bonos de largo plazo, asociada frecuentemente con política monetaria restrictiva y expectativas de desaceleración económica.',
        tag: 'Curva de rendimientos',
      },
    ],
    references: [
      {
        author: 'Fabozzi, Frank J.; Fabozzi, Francesco A.',
        year: '2021',
        title: 'Bond Markets, Analysis, and Strategies (10.ª ed.)',
        publisherOrSource: 'MIT Press',
        note: 'Manual universitario de referencia en valoración de bonos, duración, convexidad y riesgo crediticio.',
      },
      {
        author: 'Bodie, Zvi; Kane, Alex; Marcus, Alan J.',
        year: '2021',
        title: 'Investments (12.ª ed.)',
        publisherOrSource: 'McGraw-Hill',
        note: 'Capítulos sobre precios de bonos, estructura temporal de tasas de interés y gestión de carteras de renta fija.',
      },
      {
        author: 'CFA Institute',
        year: '2023',
        title: 'Fixed Income Analysis (CFA Program Curriculum)',
        publisherOrSource: 'CFA Institute / Wiley',
        note: 'Estándar profesional sobre YTM, duración modificada, spreads crediticios y bonos indexados a la inflación.',
      },
    ],
    academicNote:
      'Nota académica y de riesgos: la denominación «renta fija» no implica ausencia de riesgo ni rentabilidad garantizada. Los bonos y fondos de renta fija enfrentan riesgo de tasa de interés, riesgo de impago o reestructuración, riesgo de inflación, riesgo de liquidez y riesgo cambiario si se denominan en otra divisa; la fiscalidad de cupones y ganancias varía según cada legislación y puede cambiar.',
  },
];
