import type { CurriculumModule } from '../../types';

export const block1Modules: CurriculumModule[] = [
  // =========================================================================
  // MÓDULO 1: HISTORIA Y NATURALEZA DEL DINERO
  // =========================================================================
  {
    id: 'mod-01',
    number: 1,
    title: 'Historia y naturaleza del dinero',
    shortTitle: 'Historia del dinero',
    level: 'Principiante',
    track: 'Fundamentos y Economía',
    estimatedMinutes: 35,
    prerequisites: [],
    relatedLab: 'economics',
    objectives: [
      'Explicar los costos de coordinación del trueque puro y por qué las economías complejas requieren un medio de intercambio ampliamente aceptado.',
      'Distinguir las tres funciones clásicas del dinero (medio de cambio, unidad de cuenta y depósito de valor) y las propiedades técnicas que facilitan su uso.',
      'Contrastar la evolución histórica desde el dinero mercancía y los patrones metálicos hasta el dinero fiduciario y los depósitos bancarios electrónicos actuales.',
      'Interpretar los agregados monetarios básicos (base monetaria, M1 y M2) y el papel de la credibilidad institucional en la preservación del poder adquisitivo.',
    ],
    sections: [
      {
        heading: 'Del trueque y el crédito comunitario al surgimiento del dinero',
        paragraphs: [
          'En una economía sin dinero, intercambiar bienes exige un trueque directo: si un panadero necesita calzado, debe encontrar a un zapatero que justamente desee pan en ese mismo momento y en la proporción adecuada. Los economistas llaman a esta barrera «doble coincidencia de deseos». Además, el trueque encarece enormemente el cálculo económico: en un mercado con solo 100 bienes distintos, sin una unidad común habría que conocer 4.950 precios relativos entre pares de productos, lo que paralizaría el comercio a gran escala.',
          'La investigación histórica y antropológica aporta un matiz importante: en aldeas pequeñas de la Antigüedad, las personas no dependían exclusivamente del trueque instantáneo, sino que empleaban redes de reciprocidad y registros de crédito diferido (como las tablillas cuneiformes de Mesopotamia, datadas hacia el tercer milenio a. C., que anotaban deudas en medidas de cebada o plata). Sin embargo, cuando el comercio superó los círculos de confianza personal —entre ciudades distantes, mercados impersonales y recaudación de impuestos estatales—, se volvió indispensable un activo estandarizado que liquidara obligaciones de inmediato.',
          'Así se consolidó el dinero, definido funcionalmente por tres tareas: medio de cambio (aceptado de forma generalizada para pagar bienes y deudas), unidad de cuenta (patrón común para expresar precios y llevar contabilidad) y depósito de valor (vehículo para trasladar poder adquisitivo hacia el futuro). Para cumplir bien esas funciones, un buen dinero suele mostrar durabilidad, portabilidad, divisibilidad, homogeneidad (cada unidad es idéntica a otra), fácil verificación y escasez relativa controlada.',
        ],
        keyTakeaway:
          'El dinero no es riqueza física en sí mismo, sino una tecnología social de coordinación que reduce los costos de transacción y permite la especialización productiva.',
      },
      {
        heading: 'Evolución histórica: dinero mercancía, patrón oro y dinero fiduciario',
        paragraphs: [
          'Durante milenios predominó el dinero mercancía: bienes con valor de uso propio —como granos, sal, ganado o metales preciosos— que terminaron cristalizando en monedas acuñadas. Las primeras monedas metálicas estandarizadas de las que se tiene registro arqueológico surgieron en el reino de Lidia (actual Turquía) hacia el siglo VII a. C., hechas de electro (aleación natural de oro y plata) con un sello estatal que certificaba peso y pureza, reduciendo la necesidad de pesar metal en cada operación.',
          'Transportar metal precioso en grandes cantidades resultaba costoso y riesgoso, lo que impulsó el surgimiento de recibos de depósito y billetes de papel: primero en China durante la dinastía Song (siglo XI) y siglos después en Europa mediante certificados emitidos por orfebres y bancos comerciales. Durante el patrón oro clásico (aproximadamente 1870–1914) y más tarde bajo el sistema de Bretton Woods (acordado en 1944, donde el dólar estadounidense era convertible a oro para bancos centrales extranjeros a razón de USD 35 por onza troy), las monedas nacionales mantenían un anclaje metálico directo o indirecto.',
          'En agosto de 1971, ante presiones fiscales y déficits externos de Estados Unidos, el presidente Richard Nixon suspendió la convertibilidad oficial del dólar en oro, inaugurando la era global del dinero fiduciario (o dinero fiat). Hoy las principales monedas del mundo (dólar, euro, yen, libra) no tienen respaldo en metal físico; su valor descansa en el curso legal, su aceptación obligatoria para pagar impuestos, los efectos de red y, sobre todo, la confianza en que el banco central y las autoridades fiscales evitarán una emisión descontrolada que destruya su poder adquisitivo.',
        ],
        keyTakeaway:
          'La transición del patrón oro al dinero fiduciario otorgó flexibilidad para estabilizar crisis, pero trasladó el ancla del valor del metal hacia la credibilidad institucional.',
      },
      {
        heading: 'Dinero moderno, agregados monetarios y la ecuación de intercambio',
        paragraphs: [
          'Un error frecuente consiste en pensar que todo el dinero de una economía son los billetes y monedas impresos por el banco central. En realidad, en los sistemas financieros modernos la mayor parte del dinero existe como anotaciones digitales en cuentas bancarias. Cuando un banco comercial concede un préstamo hipotecario o empresarial, acredita un depósito nuevo en la cuenta del cliente; ese proceso de creación de dinero bancario no es ilimitado, pues está restringido por la demanda de crédito solvente, los requisitos de capital regulatorio, el encaje o reservas y las tasas de interés fijadas por el banco central.',
          'Para medir cuánto dinero circula, los bancos centrales clasifican los activos según su grado de liquidez mediante agregados monetarios. La base monetaria (M0) incluye el efectivo en circulación más las reservas que los bancos mantienen en el banco central. El agregado M1 suma el efectivo en manos del público más los depósitos a la vista (cuentas corrientes inmediatamente gastables). El agregado M2 añade a M1 instrumentos muy líquidos de ahorro, como cuentas de ahorro y depósitos a plazo de menor denominación (la delimitación exacta varía ligeramente según el país y el banco central).',
          'Para estudiar el vínculo entre la cantidad de dinero y los precios, los economistas utilizan la ecuación de intercambio formulada por Irving Fisher (M × V = P × Y), donde M es la oferta monetaria, V la velocidad de circulación del dinero, P el nivel general de precios y Y la producción real. Esta relación recuerda una intuición esencial: si la cantidad de dinero crece persistentemente mucho más rápido que la capacidad de producir bienes y servicios reales (sin que caiga la velocidad de circulación), el resultado histórico suele ser la inflación y la erosión del poder adquisitivo.',
        ],
        keyTakeaway:
          'La mayoría del dinero contemporáneo es dinero bancario digital regulado; su poder adquisitivo se preserva cuando el crecimiento monetario guarda coherencia con la producción real.',
      },
    ],
    definitions: [
      {
        term: 'Dinero fiduciario (fiat)',
        definition:
          'Dinero emitido por autoridad estatal sin respaldo físico en oro ni otra mercancía, cuyo valor se sostiene en la confianza institucional, su aceptación para pagos e impuestos y la disciplina monetaria.',
        category: 'Economía Monetaria',
      },
      {
        term: 'Doble coincidencia de deseos',
        definition:
          'Condición del trueque puro según la cual dos personas solo pueden intercambiar si cada una posee exactamente el bien que la otra quiere, en el momento y cantidad requeridos.',
        category: 'Fundamentos Monetarios',
      },
      {
        term: 'Poder adquisitivo',
        definition:
          'Cantidad real de bienes y servicios que puede comprarse con una unidad monetaria; disminuye cuando sube el nivel general de precios (inflación).',
        category: 'Economía Monetaria',
      },
      {
        term: 'Agregados monetarios (M1 y M2)',
        definition:
          'Medidas estadísticas de la oferta monetaria agrupadas por liquidez: M1 abarca efectivo y depósitos a la vista, mientras M2 suma depósitos de ahorro y a plazo de fácil conversión a efectivo.',
        category: 'Banca y Dinero',
      },
    ],
    formulas: [
      {
        name: 'Ecuación de intercambio de Fisher',
        expression: 'M × V = P × Y',
        variables: [
          'M: Oferta monetaria en circulación (por ejemplo, M1 o M2).',
          'V: Velocidad de circulación del dinero (veces al año que una unidad monetaria financia gasto final).',
          'P: Nivel general de precios de la economía.',
          'Y: Producción real de bienes y servicios (PIB real).',
        ],
        interpretation:
          'Expresa que el gasto nominal total de la economía (M × V) es contablemente igual al valor nominal de la producción final (P × Y). Si V y Y permanecen estables en el largo plazo, cambios sostenidos en M se reflejan en P.',
        limitations:
          'Por construcción es una identidad contable y no demuestra causalidad por sí sola. En el corto plazo, V puede caer abruptamente durante recesiones o crisis financieras, debilitando la relación directa entre M y la inflación.',
      },
      {
        name: 'Valor real del efectivo bajo inflación constante',
        expression: 'Valor Real = Monto Nominal / (1 + π)^t',
        variables: [
          'Monto Nominal: Suma de dinero expresada en unidades corrientes (sin rendimiento).',
          'π: Tasa de inflación anual promedio expresada en forma decimal (p. ej., 4 % = 0,04).',
          't: Número de años transcurridos.',
        ],
        interpretation:
          'Mide cuánto equivalen hoy, en capacidad real de compra, los billetes mantenidos inactivos tras t años de subida sostenida de precios.',
        limitations:
          'Supone una tasa de inflación constante cada año y una canasta promedio estándar; en la práctica, la inflación fluctúa año a año y afecta de modo distinto a cada hogar según su estructura de consumo.',
      },
    ],
    numericalExample: {
      title: 'Erosión del poder adquisitivo de USD 1.000 guardados sin rendimiento',
      scenario:
        'En un escenario pedagógico simplificado, una persona guarda USD 1.000 en efectivo en casa (rendimiento 0 %) durante 5 años en una economía con una inflación anual constante del 4 % (π = 0,04).',
      steps: [
        'Calculamos el factor acumulado de precios durante 5 años: (1 + 0,04)^5 = 1,04 × 1,04 × 1,04 × 1,04 × 1,04 = 1,216653.',
        'Dividimos el monto nominal entre ese factor para obtener el valor real: USD 1.000 / 1,216653 = USD 821,93.',
        'Calculamos la pérdida de poder adquisitivo acumulada: USD 1.000 − USD 821,93 = USD 178,07.',
        'Expresamos la pérdida en porcentaje: (178,07 / 1.000) × 100 = 17,81 % menos capacidad de compra.',
      ],
      result: 'Al cabo de 5 años, los USD 1.000 nominales conservan un poder adquisitivo real de USD 821,93.',
      insight:
        'Incluso una inflación moderada del 4 % anual erosiona casi una quinta parte del poder de compra del efectivo inactivo en apenas cinco años, debilitando la función de depósito de valor.',
    },
    chartConfig: {
      title: 'Poder adquisitivo real de USD 1.000 en efectivo sin intereses',
      subtitle: 'Comparación ilustrativa de la pérdida de valor real con inflación del 3 % frente al 8 % anual',
      kind: 'comparison',
      primaryLabel: 'Inflación 3 % anual',
      secondaryLabel: 'Inflación 8 % anual',
      unit: 'USD reales',
      dataNote:
        'Serie ilustrativa sintética calculada mediante Valor_t = 1.000 / (1 + π)^t con tasas anuales constantes del 3 % y 8 %. No corresponde a un país específico.',
      points: [
        { label: 'Año 0', value: 1000, secondaryValue: 1000 },
        { label: 'Año 2', value: 942.6, secondaryValue: 857.34 },
        { label: 'Año 4', value: 888.49, secondaryValue: 735.03 },
        { label: 'Año 6', value: 837.48, secondaryValue: 630.17 },
        { label: 'Año 8', value: 789.41, secondaryValue: 540.27 },
        { label: 'Año 10', value: 744.09, secondaryValue: 463.19 },
      ],
    },
    analogy:
      'El dinero actúa como un idioma común en el comercio: igual que compartir una lengua evita traducir entre cientos de dialectos en cada conversación, usar una moneda aceptada evita negociar miles de tasas de trueque distintas.',
    caseStudy: {
      title: 'La hiperinflación de la República de Weimar y la estabilización con el Rentenmark',
      classification: 'Caso histórico documentado',
      periodOrContext: 'Alemania, 1922–1924 (hecho histórico documentado)',
      narrative:
        'Tras la Primera Guerra Mundial, Alemania enfrentó pesadas obligaciones de reparación, déficits fiscales crónicos y la parálisis industrial durante la ocupación del Ruhr en 1923. Para cubrir el gasto estatal, el Reichsbank financió al gobierno mediante emisión monetaria masiva. Entre mediados de 1922 y noviembre de 1923, el Papiermark perdió prácticamente todo su valor: los precios llegaron a duplicarse cada pocos días, los trabajadores exigían cobrar a diario para comprar alimentos de inmediato y la población recurrió a divisas extranjeras y trueque. En noviembre de 1923, la reforma monetaria introdujo el Rentenmark con un techo estricto de emisión, pero el factor decisivo fue suspender el financiamiento monetario del déficit y equilibrar las cuentas fiscales, lo que restauró la confianza y permitió estabilizar los precios.',
      lessons: [
        'Cuando el Estado financia déficits persistentes con emisión monetaria, el dinero fiduciario pierde primero su función de depósito de valor y luego la de unidad de cuenta.',
        'Cambiar el nombre de los billetes no frena una hiperinflación por sí solo: se requiere disciplina fiscal y credibilidad institucional real.',
        'La estabilidad monetaria es un bien público cuya ruptura destruye los ahorros, paraliza el crédito y distorsiona toda la economía.',
      ],
    },
    commonMistakes: [
      'Confundir el dinero con la riqueza real de un país: imprimir más billetes aumenta la oferta monetaria nominal, pero no crea automáticamente fábricas, alimentos ni tecnología.',
      'Creer que el dinero fiduciario carece de todo fundamento por no ser convertible en oro: su valor se apoya en la institucionalidad, el pago de impuestos, la capacidad productiva de la economía y la confianza colectiva.',
      'Pensar que el efectivo guardado sin intereses «no pierde valor» porque el número impreso en el billete permanece igual (fenómeno conocido como ilusión monetaria).',
    ],
    summary: [
      'El dinero surgió para superar las fricciones del trueque y del crédito puramente local, cumpliendo tres funciones: medio de cambio, unidad de cuenta y depósito de valor.',
      'Históricamente evolucionó desde mercancías y monedas metálicas hacia billetes respaldados y, desde 1971 a escala global, hacia dinero fiduciario y depósitos digitales.',
      'En las economías modernas, los depósitos bancarios constituyen la mayor parte de M1 y M2, bajo la regulación y tasa de política del banco central.',
      'El poder adquisitivo del dinero depende de la estabilidad de precios; la inflación erosiona de manera compuesta el valor real del efectivo ocioso.',
    ],
    practicalExercise: {
      prompt:
        'En una economía hipotética simplificada, la oferta monetaria (M) es de USD 500 millones, la velocidad de circulación del dinero (V) es 4 veces al año y la producción real (Y) asciende a 1.000 millones de unidades estándar. Aplicando la ecuación de intercambio (M × V = P × Y), calcula el nivel promedio de precios (P) por unidad.',
      inputLabel: 'Nivel de precios promedio (P)',
      unit: 'USD/unidad',
      expectedValue: 2,
      tolerance: 0.05,
      hint: 'Despeja P en la ecuación M × V = P × Y dividiendo el gasto nominal total (M × V) entre la producción real (Y).',
      solutionSteps: [
        'Escribimos la ecuación de intercambio: M × V = P × Y.',
        'Calculamos el gasto nominal total: M × V = 500 millones × 4 = USD 2.000 millones.',
        'Despejamos el nivel promedio de precios: P = (M × V) / Y = 2.000 millones / 1.000 millones = USD 2 por unidad.',
      ],
    },
    quiz: [
      {
        id: 'q-01-1',
        question: '¿Cuál de las siguientes situaciones ejemplifica mejor la función del dinero como «unidad de cuenta»?',
        options: [
          'Guardar ahorros en una cuenta bancaria para comprar una computadora el próximo año.',
          'Comparar el precio de una bicicleta (USD 300) y un televisor (USD 600) en la misma escala monetaria.',
          'Entregar efectivo al cajero de un supermercado para llevarse alimentos.',
          'Intercambiar dos quintales de arroz directamente por un par de botas sin usar moneda.',
        ],
        correctIndex: 1,
        explanation:
          'La unidad de cuenta sirve como patrón de medida común para expresar y comparar precios, ingresos y deudas. Guardar ahorros corresponde a depósito de valor y pagar en caja corresponde a medio de cambio.',
        conceptTag: 'Funciones del dinero',
      },
      {
        id: 'q-01-2',
        question: '¿Qué evento histórico marcó en agosto de 1971 el fin formal de la convertibilidad del dólar estadounidense en oro para bancos centrales extranjeros?',
        options: [
          'La creación del patrón oro clásico en Europa occidental.',
          'La fundación del Banco de Inglaterra en 1694.',
          'La suspensión de la convertibilidad oficial del dólar en oro anunciada por Richard Nixon, cerrando la era de Bretton Woods.',
          'La introducción del Rentenmark durante la República de Weimar.',
        ],
        correctIndex: 2,
        explanation:
          'En agosto de 1971 el gobierno de Estados Unidos suspendió la convertibilidad oficial del dólar en oro establecida en Bretton Woods (1944), consolidando el sistema internacional moderno de monedas fiduciarias.',
        conceptTag: 'Historia monetaria',
      },
      {
        id: 'q-01-3',
        question: 'Según la definición habitual de agregados monetarios, ¿en qué se diferencia M2 respecto de M1?',
        options: [
          'M2 excluye los billetes y monedas en circulación y solo cuenta lingotes de oro.',
          'M2 es más amplio que M1 porque incluye M1 más activos casi líquidos como cuentas de ahorro y ciertos depósitos a plazo.',
          'M2 mide únicamente las reservas físicas que los bancos guardan en el banco central.',
          'M2 es siempre menor que M1 porque resta las deudas de tarjetas de crédito.',
        ],
        correctIndex: 1,
        explanation:
          'M1 incluye efectivo en manos del público y depósitos a la vista. M2 engloba a M1 y suma instrumentos financieros de alta liquidez como cuentas de ahorro y depósitos a plazo de menor denominación.',
        conceptTag: 'Agregados monetarios',
      },
      {
        id: 'q-01-4',
        question: 'Respecto a la ecuación de intercambio (M × V = P × Y), ¿qué afirmación es académicamente correcta?',
        options: [
          'Garantiza que cualquier aumento del 10 % en M provocará de inmediato y siempre exactamente un 10 % de inflación ese mismo mes.',
          'Demuestra que la velocidad de circulación (V) es una constante física que nunca cambia en crisis económicas.',
          'Es una identidad contable; implica una relación estrecha entre M y P en el largo plazo solo si V es relativamente estable y Y evoluciona cerca de su capacidad productiva.',
          'Solo aplica a economías basadas en trueque y dinero mercancía.',
        ],
        correctIndex: 2,
        explanation:
          'M × V = P × Y es una identidad contable. Para inferir efectos directos de M sobre P deben evaluarse cambios en la velocidad V y en el producto real Y, que fluctúan especialmente en el corto plazo.',
        conceptTag: 'Ecuación de intercambio',
      },
    ],
    flashcards: [
      {
        id: 'fc-01-1',
        front: '¿Cuáles son las tres funciones clásicas del dinero?',
        back: '1) Medio de cambio (facilita transacciones), 2) Unidad de cuenta (patrón común de precios y contabilidad) y 3) Depósito de valor (conserva poder adquisitivo a lo largo del tiempo).',
        tag: 'Funciones del dinero',
      },
      {
        id: 'fc-01-2',
        front: '¿Qué problema central resuelve el dinero frente al trueque directo?',
        back: 'Elimina la «doble coincidencia de deseos» y reduce drásticamente el número de precios relativos que hay que calcular para comerciar.',
        tag: 'Trueque',
      },
      {
        id: 'fc-01-3',
        front: '¿En qué se apoya el valor del dinero fiduciario (fiat) actual?',
        back: 'No en un metal físico, sino en su curso legal, aceptación para pagar impuestos, efectos de red y la credibilidad institucional del banco central y la política fiscal para contener la inflación.',
        tag: 'Dinero fiat',
      },
      {
        id: 'fc-01-4',
        front: '¿Qué diferencia existe entre base monetaria (M0), M1 y M2?',
        back: 'M0: efectivo + reservas bancarias en el banco central. M1: efectivo en manos del público + depósitos a la vista. M2: M1 + depósitos de ahorro y a plazo líquidos.',
        tag: 'Agregados monetarios',
      },
    ],
    references: [
      {
        author: 'Frederic S. Mishkin',
        year: '2019',
        title: 'The Economics of Money, Banking, and Financial Markets (12.ª ed.)',
        publisherOrSource: 'Pearson',
        note: 'Capítulos sobre significado del dinero, evolución de los sistemas de pagos y agregados monetarios.',
      },
      {
        author: 'Barry Eichengreen',
        year: '2019',
        title: 'Globalizing Capital: A History of the International Monetary System (3.ª ed.)',
        publisherOrSource: 'Princeton University Press',
        note: 'Análisis histórico documentado del patrón oro, Bretton Woods y el sistema fiduciario posterior a 1971.',
      },
      {
        author: 'N. Gregory Mankiw',
        year: '2021',
        title: 'Principios de economía (8.ª ed.)',
        publisherOrSource: 'Cengage Learning',
        note: 'Introducción rigurosa al sistema monetario, inflación y teoría cuantitativa del dinero.',
      },
    ],
    academicNote:
      'La ecuación de intercambio y el cálculo de valor real con inflación constante son modelos pedagógicos simplificados. En la práctica, las definiciones operativas de M1 y M2 varían entre bancos centrales (por ejemplo, Reserva Federal, Banco Central Europeo o Banco Central del Ecuador), la velocidad del dinero cambia con la tecnología de pagos y la regulación sobre dinero electrónico, monedas digitales de banco central (CBDC) y criptoactivos evoluciona continuamente.',
  },

  // =========================================================================
  // MÓDULO 2: FUNDAMENTOS DE ECONOMÍA
  // =========================================================================
  {
    id: 'mod-02',
    number: 2,
    title: 'Fundamentos de economía',
    shortTitle: 'Fundamentos económicos',
    level: 'Principiante',
    track: 'Fundamentos y Economía',
    estimatedMinutes: 40,
    prerequisites: ['mod-01'],
    relatedLab: 'economics',
    objectives: [
      'Formular el problema económico fundamental a partir de la escasez y calcular correctamente el costo de oportunidad explícito e implícito de una decisión.',
      'Aplicar el pensamiento en el margen (beneficio marginal frente a costo marginal) y el papel de los incentivos en el comportamiento económico.',
      'Interpretar la Frontera de Posibilidades de Producción (FPP) para distinguir eficiencia, ineficiencia, crecimiento económico y costo de oportunidad creciente.',
      'Diferenciar ventaja absoluta de ventaja comparativa y separar enunciados de economía positiva de juicios de economía normativa.',
    ],
    sections: [
      {
        heading: 'Escasez, elección y costo de oportunidad',
        paragraphs: [
          'La economía no trata únicamente de dinero o bolsas de valores; en esencia, es la ciencia social que estudia cómo individuos, empresas y sociedades administran recursos escasos para satisfacer necesidades múltiples y jerarquizables. El tiempo diario tiene 24 horas, el presupuesto familiar es limitado y los factores productivos de un país —recursos naturales, trabajo, capital físico y capital humano— son finitos en cualquier momento dado.',
          'Debido a la escasez, toda elección implica una renuncia. El «costo de oportunidad» de una decisión es el valor de la mejor alternativa descartada (no la suma de todas las opciones posibles, sino únicamente la más valiosa a la que renuncias). Este costo incluye tanto desembolsos explícitos en dinero como costos implícitos, como el salario que dejas de ganar por dedicar tiempo a estudiar o el rendimiento que pierde tu capital propio invertido en un negocio.',
          'Comprender el costo de oportunidad también enseña a ignorar los «costos hundidos»: gastos ya realizados e irrecuperables que no cambian independientemente de lo que elijas hoy. Si pagaste una entrada no reembolsable para una película que resulta aburrida, ese dinero ya se perdió; la decisión racional hacia adelante depende solo de si disfrutas más quedándote en la sala o aprovechando esas dos horas en otra actividad.',
        ],
        keyTakeaway:
          'El verdadero costo económico de cualquier decisión es el valor de la mejor alternativa sacrificada, combinando costos explícitos e implícitos y excluyendo costos hundidos.',
      },
      {
        heading: 'Pensamiento marginal, incentivos y la Frontera de Posibilidades de Producción',
        paragraphs: [
          'Pocas decisiones económicas son del tipo «todo o nada»; casi siempre decidimos cuánto más o cuánto menos hacer: contratar un trabajador adicional, producir diez unidades extra o estudiar una hora más antes de un examen. El análisis marginal compara el beneficio marginal (BM, utilidad o ingreso de una unidad adicional) con el costo marginal (CM, sacrificio adicional requerido). Una acción conviene mientras BM ≥ CM, y el punto óptimo suele alcanzarse donde el beneficio adicional iguala al costo adicional.',
          'Las personas y organizaciones responden a incentivos: cuando cambian los precios relativos, los impuestos, las multas o las recompensas, se alteran los costos y beneficios marginales y con ello cambian las conductas. Un análisis económico cuidadoso examina siempre los incentivos indirectos o efectos no deseados de una política pública o regla empresarial.',
          'Para visualizar las disyuntivas de toda una economía, los economistas emplean la Frontera de Posibilidades de Producción (FPP), que muestra las combinaciones máximas de dos bienes que pueden producirse usando plenamente los recursos y la tecnología disponibles. Los puntos sobre la frontera representan eficiencia productiva; los puntos interiores reflejan ineficiencia o desempleo de factores; los puntos exteriores son inalcanzables hoy y solo pueden lograrse mediante crecimiento económico (más capital, educación o innovación tecnológica). Su forma curvada hacia afuera refleja el costo de oportunidad creciente: los recursos no son igualmente aptos para producir todos los bienes.',
        ],
        keyTakeaway:
          'Las decisiones racionales se toman en el margen (BM vs. CM), y la FPP muestra que la eficiencia productiva obliga a sacrificar cantidades crecientes de un bien para obtener más de otro.',
      },
      {
        heading: 'Especialización, ventaja comparativa y método científico en economía',
        paragraphs: [
          'Uno de los hallazgos más contraintuitivos y poderosos de la economía, formulado por David Ricardo en 1817, es el principio de la ventaja comparativa. Tener «ventaja absoluta» significa producir un bien usando menos recursos o generando más unidades por hora que otro productor. Sin embargo, lo que determina las ganancias mutuas del comercio no es la ventaja absoluta, sino la «ventaja comparativa»: tener un menor costo de oportunidad en la producción de un bien.',
          'Incluso si un país o un profesional es más productivo que otro en absolutamente todas las tareas, ambos pueden beneficiarse si cada uno se especializa en aquello donde su desventaja relativa es menor (o su ventaja relativa es mayor) e intercambian a una relación de precios situada entre ambos costos de oportunidad. Este principio explica por qué un cirujano brillante que además escribe muy rápido a máquina contrata a un asistente administrativo para dedicar sus horas a operar.',
          'Finalmente, para debatir con rigor es imprescindible distinguir entre «economía positiva» y «economía normativa». La economía positiva formula proposiciones descriptivas y verificables sobre cómo funciona la realidad («si sube el impuesto a los combustibles, caerá el consumo de gasolina en el mediano plazo»). La economía normativa expresa juicios de valor sobre qué debería hacerse («el gobierno debería subsidiar el transporte público antes que los combustibles»). Para aislar relaciones causales, los modelos económicos emplean el supuesto ceteris paribus («manteniendo todo lo demás constante»).',
        ],
        keyTakeaway:
          'El comercio voluntario crea valor mediante la ventaja comparativa (menor costo de oportunidad), mientras el método económico separa hechos contrastables de juicios de valor.',
      },
    ],
    definitions: [
      {
        term: 'Costo de oportunidad',
        definition:
          'Valor de la mejor alternativa a la que se renuncia al elegir un uso determinado de recursos escasos (tiempo, capital o trabajo).',
        category: 'Fundamentos',
      },
      {
        term: 'Frontera de Posibilidades de Producción (FPP)',
        definition:
          'Curva que representa las combinaciones máximas de dos bienes que una economía puede producir de forma eficiente con sus recursos y tecnología actuales.',
        category: 'Modelos Económicos',
      },
      {
        term: 'Ventaja comparativa',
        definition:
          'Capacidad de un individuo, empresa o país para producir un bien con un costo de oportunidad menor que el de otro productor.',
        category: 'Comercio y Especialización',
      },
      {
        term: 'Ceteris paribus',
        definition:
          'Locución latina que significa «manteniendo todo lo demás constante», utilizada en economía para aislar el efecto de una variable sobre otra.',
        category: 'Metodología Económica',
      },
    ],
    formulas: [
      {
        name: 'Costo de oportunidad promedio entre dos bienes',
        expression: 'CO(X en términos de Y) = |ΔY / ΔX|',
        variables: [
          'ΔY: Cantidad sacrificada del bien Y.',
          'ΔX: Cantidad adicional producida del bien X.',
        ],
        interpretation:
          'Indica cuántas unidades del bien Y se deben dejar de producir por cada unidad adicional obtenida del bien X. Gráficamente equivale al valor absoluto de la pendiente de la FPP en ese tramo.',
        limitations:
          'Cuando la FPP es cóncava (costo de oportunidad creciente), esta razón mide el promedio entre dos puntos discretos y no es constante a lo largo de toda la curva.',
      },
      {
        name: 'Condición de decisión marginal racional',
        expression: 'Beneficio Marginal (BM) ≥ Costo Marginal (CM)',
        variables: [
          'BM: Beneficio o ingreso adicional generado por una unidad extra.',
          'CM: Costo económico adicional incurrido por esa misma unidad extra.',
        ],
        interpretation:
          'Conviene expandir una actividad siempre que el beneficio de la unidad adicional iguale o supere su costo adicional; conviene detenerse cuando CM supera a BM.',
        limitations:
          'En la realidad, los costos y beneficios marginales futuros son inciertos, existen externalidades no reflejadas en precios privados y las personas exhiben sesgos cognitivos estudiados por la economía conductual.',
      },
    ],
    numericalExample: {
      title: 'Ventaja comparativa y ganancias del intercambio entre dos talleres (ilustrativo)',
      scenario:
        'En un caso ilustrativo ficticio, el Taller A puede fabricar en un día 20 camisas o 10 pantalones (o combinaciones lineales entre ambos). El Taller B puede fabricar 12 camisas o 4 pantalones.',
      steps: [
        'Calculamos los costos de oportunidad del Taller A: 1 pantalón cuesta 20 / 10 = 2 camisas; 1 camisa cuesta 10 / 20 = 0,50 pantalones.',
        'Calculamos los costos de oportunidad del Taller B: 1 pantalón cuesta 12 / 4 = 3 camisas; 1 camisa cuesta 4 / 12 = 0,33 pantalones (1/3).',
        'Identificamos la ventaja comparativa: aunque el Taller A tiene ventaja absoluta en ambos bienes (20 > 12 y 10 > 4), A tiene menor costo de oportunidad en pantalones (2 < 3 camisas) y B tiene menor costo de oportunidad en camisas (0,33 < 0,50 pantalones).',
        'Fijamos un precio de intercambio mutuamente beneficioso entre 2 y 3 camisas por pantalón: 1 pantalón = 2,5 camisas.',
        'Si A produce 10 pantalones y vende 4 a B por 10 camisas, A termina con 6 pantalones y 10 camisas (en autarquía, para tener 10 camisas solo podía hacer 5 pantalones: gana 1 pantalón). B produce 12 camisas, entrega 10 y recibe 4 pantalones: termina con 2 camisas y 4 pantalones (en autarquía, para tener 4 pantalones quedaba con 0 camisas: gana 2 camisas).',
      ],
      result:
        'Ambos talleres consumen fuera de su FPP individual: A gana 1 pantalón adicional y B gana 2 camisas adicionales sin añadir trabajadores ni máquinas.',
      insight:
        'Incluso quien es menos productivo en todo tiene una ventaja comparativa en alguna actividad y puede beneficiarse del intercambio voluntario.',
    },
    chartConfig: {
      title: 'Frontera de Posibilidades de Producción (FPP) ilustrativa',
      subtitle: 'Disyuntiva entre alimentos producidos (miles u.) según la producción de máquinas',
      kind: 'line',
      primaryLabel: 'Alimentos producidos',
      unit: 'miles u.',
      dataNote:
        'Serie ilustrativa sintética que representa una FPP cóncava con costo de oportunidad creciente: cada bloque adicional de 10 máquinas sacrifica sucesivamente 5, 10, 17, 26 y 42 mil unidades de alimentos.',
      points: [
        { label: '0 máq.', value: 100 },
        { label: '10 máq.', value: 95 },
        { label: '20 máq.', value: 85 },
        { label: '30 máq.', value: 68 },
        { label: '40 máq.', value: 42 },
        { label: '50 máq.', value: 0 },
      ],
    },
    analogy:
      'Una maleta con un límite estricto de 23 kg para un vuelo ilustra la escasez y el costo de oportunidad: puedes añadir libros técnicos solo si retiras ropa o calzado, y el costo real de cada libro es la prenda más útil que queda fuera.',
    caseStudy: {
      title: 'Decisión de estudios universitarios frente a empleo inmediato: caso de Valeria',
      classification: 'Caso ilustrativo ficticio',
      periodOrContext: 'Caso ilustrativo ficticio de decisión individual (horizonte de 4 años)',
      narrative:
        'Valeria evalúa cursar una carrera universitaria a tiempo completo durante 4 años con costos directos de matrícula, libros y transporte académico de USD 3.500 anuales (USD 14.000 en total), o aceptar una oferta laboral administrativa de USD 12.000 anuales netos (USD 48.000 en 4 años). Inicialmente creía que su carrera costaba solo USD 14.000. Al aplicar análisis económico incorpora el ingreso salarial sacrificado (costo implícito de USD 48.000) y excluye alimentación y vivienda básica que pagaría en cualquiera de los dos escenarios, obteniendo un costo económico diferencial de USD 62.000. Al comparar ese costo con la prima salarial esperada de largo plazo y explorar trabajo de medio tiempo desde el tercer año, logra estructurar una decisión financieramente realista.',
      lessons: [
        'Evaluar solo el desembolso explícito subestima drásticamente el costo económico real de una inversión en tiempo o capital.',
        'Los gastos que ocurren idénticamente en todas las alternativas no modifican el costo diferencial de la elección.',
        'El análisis marginal abre soluciones intermedias (como estudio combinado con trabajo parcial) mejores que decisiones rígidas de todo o nada.',
      ],
    },
    commonMistakes: [
      'Sumar todas las alternativas descartadas al calcular el costo de oportunidad, cuando solo debe contarse la mejor alternativa sacrificada.',
      'Dejarse guiar por la falacia del costo hundido («como ya invertí dinero y tiempo en este proyecto fallido, debo seguir metiendo más fondos para no perderlo»).',
      'Confundir ventaja absoluta con ventaja comparativa y concluir erróneamente que una persona o país muy productivo no gana nada especializándose e intercambiando.',
    ],
    summary: [
      'La escasez obliga a elegir y convierte al costo de oportunidad (explícito más implícito) en el criterio central del razonamiento económico.',
      'Las decisiones eficientes comparan beneficios marginales con costos marginales y responden a la estructura de incentivos existente.',
      'La Frontera de Posibilidades de Producción distingue producción eficiente, capacidad ociosa y crecimiento económico de largo plazo.',
      'La ventaja comparativa explica las ganancias mutuas de la especialización, mientras la distinción entre economía positiva y normativa aclara el debate riguroso.',
    ],
    practicalExercise: {
      prompt:
        'Una economía hipotética opera de forma eficiente sobre su Frontera de Posibilidades de Producción. Para aumentar su producción de computadoras de 200 a 250 unidades, debe reducir su producción de bicicletas de 900 a 750 unidades. ¿Cuál es el costo de oportunidad promedio de producir cada computadora adicional en este tramo, expresado en bicicletas?',
      inputLabel: 'Costo de oportunidad por computadora',
      unit: 'bicicletas/computadora',
      expectedValue: 3,
      tolerance: 0.05,
      hint: 'Divide la reducción total de bicicletas (|ΔBicicletas|) entre el aumento de computadoras (ΔComputadoras).',
      solutionSteps: [
        'Calculamos las bicicletas sacrificadas: |750 − 900| = 150 bicicletas.',
        'Calculamos las computadoras adicionales producidas: 250 − 200 = 50 computadoras.',
        'Dividimos ambos cambios: CO = 150 / 50 = 3 bicicletas por cada computadora adicional.',
      ],
    },
    quiz: [
      {
        id: 'q-02-1',
        question: 'Un punto situado estrictamente en el interior (debajo) de la Frontera de Posibilidades de Producción (FPP) indica que la economía:',
        options: [
          'Es productivamente eficiente y aprovecha todos sus recursos.',
          'Presenta ineficiencia productiva o recursos subutilizados (como desempleo).',
          'Ha alcanzado una combinación inalcanzable con su tecnología actual.',
          'Tiene un costo de oportunidad igual a cero en todos sus sectores de largo plazo.',
        ],
        correctIndex: 1,
        explanation:
          'Los puntos dentro de la FPP son factibles pero ineficientes: podría producirse más de al menos un bien sin sacrificar el otro empleando plenamente los factores ociosos o mejorando la asignación.',
        conceptTag: 'FPP',
      },
      {
        id: 'q-02-2',
        question: '¿Cuál de las siguientes afirmaciones corresponde a la economía POSITIVA y no a la economía normativa?',
        options: [
          'El Estado debería duplicar el presupuesto universitario antes que construir carreteras.',
          'Es injusto que existan salarios ejecutivos superiores a cincuenta veces el salario mínimo.',
          'Un incremento del 10 % en el impuesto a las bebidas azucaradas redujo su consumo en 8 % durante el año siguiente según datos observados.',
          'Los bancos centrales tendrían la obligación moral de priorizar el empleo sobre la inflación.',
        ],
        correctIndex: 2,
        explanation:
          'La economía positiva describe relaciones causales o empíricas contrastables con datos reales; las otras tres opciones contienen juicios de valor («debería», «injusto», «obligación moral»).',
        conceptTag: 'Economía positiva vs. normativa',
      },
      {
        id: 'q-02-3',
        question: 'Si una empresa ya gastó USD 5.000 no reembolsables en un estudio de diseño para un producto que ahora proyecta pérdidas si se lanza, esos USD 5.000 deben tratarse como:',
        options: [
          'Un costo hundido irrelevante para decidir si conviene continuar el proyecto.',
          'El principal argumento para invertir otros USD 20.000 y recuperar lo gastado.',
          'Un costo marginal futuro de fabricar cada unidad nueva.',
          'Un beneficio implícito que mejora la rentabilidad futura.',
        ],
        correctIndex: 0,
        explanation:
          'Los costos hundidos ya ocurrieron y no pueden recuperarse independientemente de la decisión presente; la elección racional solo evalúa costos y beneficios incrementales futuros.',
        conceptTag: 'Costos hundidos',
      },
      {
        id: 'q-02-4',
        question: 'En el modelo de ventaja comparativa con dos productores y dos bienes, ¿cuándo pueden ambos beneficiarse del comercio?',
        options: [
          'Únicamente cuando cada productor tiene ventaja absoluta en un bien distinto.',
          'Solo cuando ambos tienen exactamente el mismo costo de oportunidad en los dos bienes.',
          'Cuando sus costos de oportunidad difieren y pactan una relación de intercambio situada entre ambos costos de oportunidad.',
          'Nunca, porque si uno es más eficiente en todo siempre sale perdiendo al comerciar.',
        ],
        correctIndex: 2,
        explanation:
          'Mientras difieran los costos de oportunidad, cada parte posee ventaja comparativa en un bien distinto; un precio de intercambio entre ambos costos de oportunidad permite a ambos expandir su consumo.',
        conceptTag: 'Ventaja comparativa',
      },
    ],
    flashcards: [
      {
        id: 'fc-02-1',
        front: '¿Cómo se define con precisión el costo de oportunidad?',
        back: 'Es el valor de la mejor alternativa descartada al tomar una decisión, incluyendo tanto costos explícitos (desembolsos) como implícitos (ingresos o usos alternativos sacrificados).',
        tag: 'Costo de oportunidad',
      },
      {
        id: 'fc-02-2',
        front: '¿Por qué la FPP suele dibujarse curvada hacia afuera (cóncava)?',
        back: 'Porque los recursos no son perfectamente sustituibles entre industrias, lo que genera un costo de oportunidad creciente al trasladar factores hacia un solo bien.',
        tag: 'FPP',
      },
      {
        id: 'fc-02-3',
        front: '¿Cuál es la diferencia clave entre ventaja absoluta y ventaja comparativa?',
        back: 'Ventaja absoluta: producir más cantidad con los mismos recursos (o con menos insumos). Ventaja comparativa: producir un bien con un costo de oportunidad menor.',
        tag: 'Ventaja comparativa',
      },
      {
        id: 'fc-02-4',
        front: '¿Qué distingue a la economía positiva de la economía normativa?',
        back: 'La positiva analiza hechos y relaciones causa-efecto verificables («qué es»); la normativa expresa juicios de valor y recomendaciones éticas o políticas («qué debería ser»).',
        tag: 'Metodología',
      },
    ],
    references: [
      {
        author: 'N. Gregory Mankiw',
        year: '2021',
        title: 'Principios de economía (8.ª ed.)',
        publisherOrSource: 'Cengage Learning',
        note: 'Capítulos 1 a 3: los diez principios de la economía, FPP y ganancias derivadas del comercio.',
      },
      {
        author: 'Paul Krugman y Robin Wells',
        year: '2022',
        title: 'Introducción a la economía: Microeconomía (5.ª ed.)',
        publisherOrSource: 'Editorial Reverté',
        note: 'Exposición clara de modelos económicos, ventaja comparativa y análisis marginal.',
      },
      {
        author: 'Paul A. Samuelson y William D. Nordhaus',
        year: '2019',
        title: 'Economía con aplicaciones (19.ª ed.)',
        publisherOrSource: 'McGraw-Hill',
        note: 'Referencia clásica sobre escasez, eficiencia productiva y metodología económica.',
      },
    ],
    academicNote:
      'Los modelos introductorios de elección racional, FPP y ventaja comparativa emplean supuestos simplificadores (información perfecta, ceteris paribus y ausencia de costos de transporte o transición laboral). La economía conductual documenta sesgos sistemáticos en la toma de decisiones reales, y en el comercio internacional la redistribución interna de ingresos y las regulaciones comerciales influyen en cómo se reparten las ganancias agregadas.',
  },

  // =========================================================================
  // MÓDULO 3: MICROECONOMÍA
  // =========================================================================
  {
    id: 'mod-03',
    number: 3,
    title: 'Microeconomía',
    shortTitle: 'Microeconomía',
    level: 'Principiante',
    track: 'Fundamentos y Economía',
    estimatedMinutes: 45,
    prerequisites: ['mod-02'],
    relatedLab: 'economics',
    objectives: [
      'Distinguir movimientos a lo largo de las curvas de oferta y demanda frente a desplazamientos por factores exógenos, y resolver el equilibrio de mercado.',
      'Calcular e interpretar la elasticidad-precio de la demanda y predecir su impacto sobre el ingreso total de las empresas.',
      'Analizar costos de producción (fijos, variables, medios y marginales) y aplicar la regla de maximización de beneficios (IMg = CMg).',
      'Diferenciar las principales estructuras de mercado (competencia perfecta, monopolio, competencia monopolística y oligopolio) e identificar fallos de mercado clave.',
    ],
    sections: [
      {
        heading: 'Oferta, demanda, equilibrio y distorsiones de precios',
        paragraphs: [
          'La microeconomía estudia el comportamiento de consumidores individuales, empresas y mercados específicos. La «ley de la demanda» establece que, ceteris paribus, cuando sube el precio de un bien disminuye la cantidad demandada (y viceversa), reflejando efectos sustitución e ingreso. La «ley de la oferta» señala que, ceteris paribus, un precio mayor incentiva a los productores a ofrecer una cantidad mayor porque permite cubrir costos marginales crecientes.',
          'Es crucial no confundir un cambio en la cantidad demandada u ofrecida (movimiento a lo largo de la curva causado por un cambio en el propio precio del bien) con un cambio en la demanda o la oferta (desplazamiento completo de la curva). La demanda se desplaza cuando cambian el ingreso de los hogares, las preferencias, el precio de bienes sustitutos o complementarios, las expectativas o el número de compradores; la oferta se desplaza ante cambios en precios de insumos, tecnología, impuestos/subsidios o expectativas.',
          'El equilibrio competitivo surge en el precio (P*) donde la cantidad demandada iguala la cantidad ofrecida (Qd = Qs), maximizando la suma del excedente del consumidor y del productor en ausencia de fallos de mercado. Si se impone un precio máximo vinculante por debajo de P*, aparece escasez (exceso de demanda) y surgen filas o mercados paralelos; un precio mínimo vinculante por encima de P* genera excedentes no vendidos. Ambas intervenciones y los impuestos indirectos suelen ocasionar una pérdida irrecuperable de eficiencia al impedir transacciones mutuamente beneficiosas.',
        ],
        keyTakeaway:
          'El precio de equilibrio coordina compradores y vendedores; cambiar el propio precio mueve el punto sobre la curva, mientras otros factores desplazan la curva entera.',
      },
      {
        heading: 'Elasticidad-precio de la demanda y estrategias de ingresos',
        paragraphs: [
          'Saber que la cantidad demandada cae cuando sube el precio no basta para gestionar una empresa ni diseñar un impuesto: se necesita medir cuán sensible es la reacción. La elasticidad-precio de la demanda (E_d) mide el cambio porcentual en la cantidad demandada dividido entre el cambio porcentual en el precio. Como normalmente tiene signo negativo, suele analizarse en valor absoluto (|E_d|).',
          'Cuando |E_d| < 1, la demanda es inelástica: la cantidad responde menos que proporcionalmente al cambio de precio (típico en medicamentos esenciales, sal o servicios básicos sin sustitutos cercanos). Cuando |E_d| > 1, la demanda es elástica: los consumidores reaccionan fuertemente cambiando de marca o reduciendo consumo (típico en bienes con muchos sustitutos o compras discrecionales). Cuando |E_d| = 1, la elasticidad es unitaria. La elasticidad aumenta cuantos más sustitutos cercanos existan, mayor proporción del presupuesto absorba el bien y más largo sea el horizonte temporal de ajuste.',
          'Esta métrica gobierna directamente el ingreso total (IT = P × Q). En un tramo inelástico, subir el precio incrementa el ingreso total porque la caída proporcional en ventas es menor que el alza porcentual del precio. En cambio, en un tramo elástico, subir el precio reduce el ingreso total porque se pierden proporcionalmente demasiados clientes. Por eso las empresas buscan diferenciar sus productos para reducir la elasticidad de su demanda.',
        ],
        keyTakeaway:
          'Subir precios solo eleva el ingreso total cuando la demanda es inelástica (|E_d| < 1); cuando abundan sustitutos cercanos (|E_d| > 1), un alza de precios contrae el ingreso.',
      },
      {
        heading: 'Costos de la firma, estructuras de mercado y fallos de mercado',
        paragraphs: [
          'Para decidir cuánto producir, toda empresa distingue el corto plazo —donde al menos un factor es fijo, como la planta o local, dando lugar a la ley de rendimientos marginales decrecientes— del largo plazo, donde todos los factores pueden ajustarse y aparecen economías o deseconomías de escala. El costo total es la suma del costo fijo y el costo variable (CT = CF + CV), mientras el costo marginal (CMg = ΔCT / ΔQ) mide cuánto cuesta producir una unidad adicional. Una firma maximiza beneficios eligiendo el volumen donde su ingreso marginal iguala su costo marginal (IMg = CMg), siempre que el precio cubra al menos el costo variable medio en el corto plazo.',
          'El poder de fijación de precios depende de la estructura del mercado. En «competencia perfecta» existen muchos vendedores pequeños, producto homogéneo y libre entrada, de modo que cada empresa es precio-aceptante (P = IMg = CMg). En un «monopolio» existen altas barreras de entrada y un único oferente restringe cantidad para cobrar P > CMg. Entre ambos extremos se ubican la «competencia monopolística» (muchas firmas con productos diferenciados, como restaurantes o ropa) y el «oligopolio» (pocas grandes empresas con interdependencia estratégica, analizable mediante teoría de juegos).',
          'Finalmente, los mercados reales no siempre asignan eficientemente los recursos cuando existen «fallos de mercado»: externalidades (costos como contaminación o beneficios como vacunación que recaen sobre terceros fuera del precio), bienes públicos (no rivales y no excluibles, como defensa nacional o alumbrado público), poder de mercado abusivo y asimetría de información (selección adversa y riesgo moral en seguros y crédito). Identificar estos fallos fundamenta regulaciones antimonopolio, impuestos pigouvianos o estándares de transparencia.',
        ],
        keyTakeaway:
          'Las empresas eligen producción igualando ingreso marginal y costo marginal, pero el bienestar social depende de la competencia efectiva y de corregir fallos de mercado como externalidades e información asimétrica.',
      },
    ],
    definitions: [
      {
        term: 'Elasticidad-precio de la demanda',
        definition:
          'Sensibilidad porcentual de la cantidad demandada de un bien ante una variación porcentual en su precio, manteniendo constantes los demás factores.',
        category: 'Microeconomía',
      },
      {
        term: 'Costo marginal (CMg)',
        definition:
          'Incremento en el costo total de producción resultante de fabricar una unidad adicional de un bien o servicio.',
        category: 'Teoría de la Firma',
      },
      {
        term: 'Pérdida irrecuperable de eficiencia',
        definition:
          'Reducción neta del excedente total (consumidores más productores) causada por una distorsión —como impuestos, controles de precios o monopolio— que impide intercambios mutuamente beneficiosos.',
        category: 'Economía del Bienestar',
      },
      {
        term: 'Externalidad',
        definition:
          'Efecto positivo o negativo que la actividad de producción o consumo de un agente impone sobre un tercero sin que medie compensación a través del precio de mercado.',
        category: 'Fallos de Mercado',
      },
    ],
    formulas: [
      {
        name: 'Elasticidad-precio de la demanda (método del punto medio)',
        expression: 'E_d = [(Q2 − Q1) / ((Q2 + Q1) / 2)] / [(P2 − P1) / ((P2 + P1) / 2)]',
        variables: [
          'P1, P2: Precio inicial y precio final del bien.',
          'Q1, Q2: Cantidad demandada inicial y final correspondiente.',
        ],
        interpretation:
          'Calcula la elasticidad promedio entre dos puntos sin que el resultado cambie según la dirección del movimiento (alza o baja de precio). Si |E_d| > 1 es elástica; si |E_d| < 1 es inelástica.',
        limitations:
          'Asume ceteris paribus (sin cambios paralelos en ingresos, estacionalidad o acciones de competidores). En una demanda lineal, la elasticidad no es constante: es más elástica en precios altos y más inelástica en precios bajos.',
      },
      {
        name: 'Equilibrio de mercado y maximización de beneficios',
        expression: 'Qd(P*) = Qs(P*)   |   IMg = CMg',
        variables: [
          'Qd(P*), Qs(P*): Cantidades demandada y ofrecida evaluadas en el precio de equilibrio P*.',
          'IMg: Ingreso marginal (en competencia perfecta, IMg = P).',
          'CMg: Costo marginal de producción.',
        ],
        interpretation:
          'La primera condición vacía el mercado sin escasez ni excedentes; la segunda identifica el nivel de producción óptimo que maximiza la utilidad económica de la firma.',
        limitations:
          'Para garantizar un máximo y no un mínimo, CMg debe cortar a IMg desde abajo (pendiente creciente) y el precio debe cubrir al menos el costo variable medio en el corto plazo (o el costo medio total en el largo plazo).',
      },
    ],
    numericalExample: {
      title: 'Equilibrio de mercado y elasticidad-precio en un mercado de café artesanal',
      scenario:
        'En un mercado competitivo ilustrativo de bolsas de café de 500 g, la demanda mensual es Qd = 1.200 − 40P y la oferta mensual es Qs = 200 + 60P (P en USD).',
      steps: [
        'Igualamos oferta y demanda para hallar el precio de equilibrio: 1.200 − 40P = 200 + 60P → 1.000 = 100P → P* = USD 10.',
        'Calculamos la cantidad de equilibrio: Q* = 1.200 − 40(10) = 800 bolsas (comprobación en oferta: 200 + 60(10) = 800 bolsas).',
        'Supongamos que un encarecimiento de granos eleva el precio de USD 10 a USD 12. La nueva cantidad demandada es Q2 = 1.200 − 40(12) = 720 bolsas.',
        'Aplicamos el método del punto medio: %ΔQ = (720 − 800) / 760 = −0,10526 (−10,53 %); %ΔP = (12 − 10) / 11 = +0,18182 (+18,18 %).',
        'Calculamos la elasticidad: E_d = −0,10526 / 0,18182 = −0,58 (|E_d| = 0,58 < 1, demanda inelástica en este tramo).',
        'Verificamos el ingreso total: a USD 10 era 10 × 800 = USD 8.000; a USD 12 sube a 12 × 720 = USD 8.640 (+USD 640), confirmando el comportamiento inelástico.',
      ],
      result: 'Equilibrio inicial: P* = USD 10 y Q* = 800 bolsas; elasticidad entre USD 10 y USD 12: E_d = −0,58 (inelástica).',
      insight:
        'Conocer tanto el punto de equilibrio como la elasticidad local permite anticipar si un aumento de costos trasladado al precio aumentará o reducirá la facturación total.',
    },
    chartConfig: {
      title: 'Curvas de demanda y oferta del mercado de café (ejemplo ilustrativo)',
      subtitle: 'Cantidad demandada (Qd) frente a cantidad ofrecida (Qs) en bolsas mensuales según el precio',
      kind: 'comparison',
      primaryLabel: 'Demanda (Qd)',
      secondaryLabel: 'Oferta (Qs)',
      unit: 'bolsas',
      dataNote:
        'Serie ilustrativa sintética generada con las ecuaciones Qd = 1.200 − 40P y Qs = 200 + 60P. El punto de equilibrio se observa en USD 10 con 800 bolsas.',
      points: [
        { label: 'USD 6', value: 960, secondaryValue: 560 },
        { label: 'USD 8', value: 880, secondaryValue: 680 },
        { label: 'USD 10', value: 800, secondaryValue: 800 },
        { label: 'USD 12', value: 720, secondaryValue: 920 },
        { label: 'USD 14', value: 640, secondaryValue: 1040 },
        { label: 'USD 16', value: 560, secondaryValue: 1160 },
      ],
    },
    analogy:
      'Los precios de mercado funcionan como un sistema descentralizado de señales de tráfico: cuando un insumo escasea, su precio sube avisando a los consumidores que ahorren y a los productores que amplíen la producción, sin necesitar una oficina central que ordene cada movimiento.',
    caseStudy: {
      title: 'Ajuste de precios en una cafetería independiente ante nuevos competidores',
      classification: 'Caso ilustrativo ficticio',
      periodOrContext: 'Caso ilustrativo ficticio de competencia monopolística urbana',
      narrative:
        'Una cafetería independiente vendía 200 tazas diarias de café filtrado a USD 2,50 (ingreso diario de USD 500). Tras la apertura de dos locales competidores en la misma cuadra, el propietario subió el precio a USD 3,00 intentando compensar mayores costos de alquiler. Sin embargo, las ventas cayeron a 140 tazas diarias y su facturación bajó a USD 420. Al calcular su elasticidad con el método del punto medio comprobó que |E_d| era 1,94 (demanda muy elástica por abundancia de sustitutos inmediatos). En vez de insistir en un alza directa del café estándar, reenfocó su estrategia hacia diferenciación (combos de desayuno con repostería propia de menor elasticidad cruzada) y optimizó su costo variable por taza.',
      lessons: [
        'La entrada de sustitutos cercanos vuelve más elástica la demanda individual de una empresa y limita su poder de fijación de precios.',
        'Subir el precio en un segmento elástico destruye ingresos en lugar de elevarlos.',
        'En competencia monopolística, la diferenciación genuina reduce la sensibilidad al precio mejor que una guerra de descuentos.',
      ],
    },
    commonMistakes: [
      'Confundir un movimiento sobre la curva de demanda (provocado por cambios en el precio del mismo bien) con un desplazamiento de toda la curva (provocado por ingreso, gustos o precios de otros bienes).',
      'Creer que «mayor precio siempre implica mayor ingreso total», olvidando el efecto de la elasticidad cuando los clientes disponen de sustitutos.',
      'Asumir que maximizar ventas (cantidad o ingresos) es lo mismo que maximizar utilidades: el beneficio máximo se alcanza donde IMg = CMg, no donde se vende la mayor cantidad posible.',
    ],
    summary: [
      'La oferta y la demanda determinan el precio y la cantidad de equilibrio en mercados competitivos; controles vinculantes de precios generan escasez o excedentes y pérdida de eficiencia.',
      'La elasticidad-precio mide la sensibilidad de los compradores y define si un incremento de precio sube (|E_d| < 1) o baja (|E_d| > 1) el ingreso total.',
      'Las empresas optimizan su producción igualando ingreso marginal con costo marginal, bajo restricciones propias de su estructura de mercado.',
      'Las externalidades, los bienes públicos, el monopolio y la información asimétrica constituyen fallos de mercado donde el equilibrio privado diverge del óptimo social.',
    ],
    practicalExercise: {
      prompt:
        'En un mercado competitivo ilustrativo, la función de demanda es Qd = 900 − 30P y la función de oferta es Qs = 150 + 20P (donde P se expresa en USD). Calcula el precio de equilibrio de mercado (P*).',
      inputLabel: 'Precio de equilibrio (P*)',
      unit: 'USD',
      expectedValue: 15,
      tolerance: 0.1,
      hint: 'Iguala Qd = Qs, agrupa los términos con P a un lado y las constantes al otro, y despeja P.',
      solutionSteps: [
        'Planteamos la condición de equilibrio: 900 − 30P = 150 + 20P.',
        'Agrupamos constantes y términos en P: 900 − 150 = 20P + 30P → 750 = 50P.',
        'Despejamos P*: P* = 750 / 50 = USD 15 (comprobación: Qd = 900 − 450 = 450; Qs = 150 + 300 = 450).',
      ],
    },
    quiz: [
      {
        id: 'q-03-1',
        question: 'Si el precio del té aumenta drásticamente y el café es un bien sustituto para los consumidores, ¿qué ocurre inicialmente en el mercado del café?',
        options: [
          'La curva de demanda de café se desplaza hacia la derecha, tendiendo a elevar el precio y la cantidad de equilibrio.',
          'La curva de demanda de café se desplaza hacia la izquierda, reduciendo el precio de equilibrio.',
          'Solo ocurre un movimiento descendente a lo largo de la misma curva de demanda de café.',
          'La curva de oferta de café se desplaza a la derecha de inmediato.',
        ],
        correctIndex: 0,
        explanation:
          'Al encarecerse un sustituto (té), más consumidores migran hacia el café a cualquier precio dado, lo cual desplaza la curva de demanda de café hacia la derecha y eleva P* y Q*.',
        conceptTag: 'Oferta y demanda',
      },
      {
        id: 'q-03-2',
        question: 'Si una empresa enfrenta una demanda con elasticidad-precio |E_d| = 0,4 y decide subir su precio un 10 %, ¿qué sucederá aproximadamente con su cantidad vendida y su ingreso total?',
        options: [
          'La cantidad bajará alrededor de 25 % y el ingreso total caerá.',
          'La cantidad bajará alrededor de 4 % y el ingreso total aumentará.',
          'La cantidad subirá 4 % y el ingreso total se mantendrá constante.',
          'La cantidad caerá exactamente 10 % y el ingreso total no cambiará.',
        ],
        correctIndex: 1,
        explanation:
          'Con |E_d| = 0,4 (inelástica), un alza del 10 % en el precio reduce la cantidad en torno a 0,4 × 10 % = 4 %. Como el aumento porcentual del precio supera la caída porcentual en volumen, el ingreso total sube.',
        conceptTag: 'Elasticidad e ingresos',
      },
      {
        id: 'q-03-3',
        question: '¿Cuál de las siguientes características distingue a un mercado de competencia perfecta frente a un monopolio?',
        options: [
          'En competencia perfecta existen barreras legales infranqueables y un único oferente.',
          'En competencia perfecta cada firma es precio-aceptante y produce donde P = IMg = CMg, mientras el monopolio fija P > CMg.',
          'En el monopolio el ingreso marginal siempre es mayor que el precio de venta.',
          'En competencia perfecta los productos son altamente diferenciados por marca y patente.',
        ],
        correctIndex: 1,
        explanation:
          'Las firmas perfectamente competitivas toman el precio de mercado como dado (P = IMg) y producen hasta P = CMg; un monopolio enfrenta una demanda decreciente y cobra un precio superior a su costo marginal.',
        conceptTag: 'Estructuras de mercado',
      },
      {
        id: 'q-03-4',
        question: 'Una fábrica química vierte residuos no tratados en un río, perjudicando a pescadores río abajo sin compensarlos. Este fenómeno es un ejemplo clásico de:',
        options: [
          'Bien privado sin fricciones.',
          'Externalidad negativa de producción.',
          'Economía de escala interna.',
          'Competencia perfecta eficiente.',
        ],
        correctIndex: 1,
        explanation:
          'La contaminación impone un costo social a terceros no incluido en el costo privado de la fábrica, lo que configura una externalidad negativa y conduce a sobreproducción respecto del óptimo social.',
        conceptTag: 'Fallos de mercado',
      },
    ],
    flashcards: [
      {
        id: 'fc-03-1',
        front: '¿Cuándo se desplaza la curva de demanda y cuándo nos movemos a lo largo de ella?',
        back: 'Un cambio en el propio precio del bien produce un movimiento a lo largo de la curva. Cambios en ingreso, preferencias, sustitutos, complementarios o expectativas desplazan toda la curva.',
        tag: 'Oferta y demanda',
      },
      {
        id: 'fc-03-2',
        front: '¿Cómo se relacionan elasticidad-precio de la demanda e ingreso total al subir el precio?',
        back: 'Demanda inelástica (|E_d| < 1): subir P aumenta el ingreso total. Demanda elástica (|E_d| > 1): subir P reduce el ingreso total. Unitaria (|E_d| = 1): ingreso total constante.',
        tag: 'Elasticidad',
      },
      {
        id: 'fc-03-3',
        front: '¿Cuál es la regla general de maximización de beneficios de una empresa?',
        back: 'Producir hasta el nivel donde Ingreso Marginal = Costo Marginal (IMg = CMg), verificando que CMg sea creciente y que en el corto plazo el precio cubra al menos el costo variable medio.',
        tag: 'Costos y firma',
      },
      {
        id: 'fc-03-4',
        front: '¿Cuáles son las dos propiedades definitorias de un bien público puro?',
        back: 'No rivalidad en el consumo (el uso por una persona no impide el uso por otra) y no exclusión (no es factible impedir su disfrute a quien no paga).',
        tag: 'Fallos de mercado',
      },
    ],
    references: [
      {
        author: 'Robert S. Pindyck y Daniel L. Rubinfeld',
        year: '2018',
        title: 'Microeconomía (9.ª ed.)',
        publisherOrSource: 'Pearson',
        note: 'Tratamiento detallado de oferta y demanda, elasticidad, costos, poder de mercado y fallos de mercado.',
      },
      {
        author: 'Hal R. Varian',
        year: '2015',
        title: 'Microeconomía intermedia: un enfoque actual (9.ª ed.)',
        publisherOrSource: 'Antoni Bosch Editor',
        note: 'Referencia universitaria para teoría del consumidor, tecnología, equilibrio competitivo y externalidades.',
      },
      {
        author: 'N. Gregory Mankiw',
        year: '2021',
        title: 'Principios de economía (8.ª ed.)',
        publisherOrSource: 'Cengage Learning',
        note: 'Capítulos 4 a 17 sobre mercados, elasticidad, bienestar, impuestos y organización industrial.',
      },
    ],
    academicNote:
      'El modelo de equilibrio parcial lineal y competencia perfecta constituye una referencia teórica simplificada que asume información simétrica y costos de transacción nulos. En la realidad, las leyes de defensa de la competencia, controles tarifarios, impuestos indirectos y regulaciones ambientales difieren según cada jurisdicción y se actualizan periódicamente.',
  },

  // =========================================================================
  // MÓDULO 4: MACROECONOMÍA
  // =========================================================================
  {
    id: 'mod-04',
    number: 4,
    title: 'Macroeconomía',
    shortTitle: 'Macroeconomía',
    level: 'Intermedio',
    track: 'Fundamentos y Economía',
    estimatedMinutes: 50,
    prerequisites: ['mod-01', 'mod-02', 'mod-03'],
    relatedLab: 'economics',
    objectives: [
      'Medir la actividad económica agregada diferenciando PIB nominal, PIB real y deflactor del PIB, reconociendo sus alcances y limitaciones.',
      'Analizar la inflación (IPC), los tipos de desempleo (friccional, estructural y cíclico) y las fases del ciclo económico.',
      'Contrastar instrumentos, mecanismos de transmisión y restricciones de la política fiscal y la política monetaria, incluyendo economías dolarizadas.',
      'Evaluar el impacto macroeconómico de choques de demanda y de oferta sobre el crecimiento, los precios y la sostenibilidad fiscal.',
    ],
    sections: [
      {
        heading: 'Producto Interno Bruto (PIB), crecimiento real y límites del indicador',
        paragraphs: [
          'La macroeconomía estudia el desempeño conjunto de toda la economía: producción agregada, empleo, inflación, ciclos de auge y recesión, finanzas públicas y sector externo. Su indicador central es el Producto Interno Bruto (PIB), definido como el valor de mercado de todos los bienes y servicios finales producidos dentro de las fronteras de un país durante un período determinado (trimestre o año). Solo se cuentan bienes finales para evitar la doble contabilización de insumos intermedios.',
          'Por el enfoque del gasto, el PIB se descompone en la identidad contable PIB = C + I + G + (X − M): consumo privado de los hogares (C), inversión bruta en maquinaria, construcción e inventarios (I), gasto público en bienes y servicios finales (G, excluyendo transferencias como pensiones o bonos, que se registran cuando los receptores las gastan en C) y exportaciones netas (X − M). Para saber si la producción física creció realmente, es imprescindible separar el PIB nominal (valuado a precios corrientes de cada año) del PIB real (valuado a precios constantes de un año base).',
          'Aunque el PIB real per cápita se correlaciona históricamente con mejores niveles materiales de vida, no es una medida completa del bienestar social: excluye el trabajo doméstico no remunerado, estima con dificultad la economía informal, no refleja la distribución del ingreso entre deciles ni descuenta la degradación ambiental o agotamiento de recursos naturales. Por ello se complementa con indicadores sociales, empleo formal y cuentas ambientales.',
        ],
        keyTakeaway:
          'El PIB real aísla el crecimiento efectivo de la producción eliminando el efecto de los precios, pero debe complementarse con otros indicadores para evaluar el bienestar integral.',
      },
      {
        heading: 'Inflación, desempleo y fluctuaciones del ciclo económico',
        paragraphs: [
          'La inflación es el aumento sostenido y generalizado del nivel de precios, medido habitualmente mediante la variación porcentual del Índice de Precios al Consumidor (IPC), basado en una canasta representativa de consumo urbano o nacional. Puede originarse por excesos persistentes de demanda agregada, por choques de oferta o costos (como encarecimiento de energía o alimentos), o perpetuarse por expectativas desancladas e indexación. Su opuesto, la deflación persistente, también es peligrosa porque pospone decisiones de consumo e incrementa el peso real de las deudas.',
          'En el mercado laboral, la tasa de desempleo divide el número de personas desempleadas que buscan activamente trabajo entre la Población Económicamente Activa (PEA = ocupados + desempleados). Los economistas distinguen tres tipos: desempleo friccional (búsqueda normal al cambiar de empleo o graduarse), desempleo estructural (desajuste duradero entre habilidades demandadas y ofrecidas o rigideces institucionales) y desempleo cíclico (asociado a recesiones económicas). Incluso en una economía sana existe una «tasa natural de desempleo» compuesta por componentes friccionales y estructurales.',
          'Las economías no crecen en línea recta, sino a través de ciclos económicos compuestos por expansión, pico o auge, contracción (recesión) y valle o recuperación. Un escenario particularmente complejo es la «estanflación», que combina estancamiento económico o recesión con inflación elevada —usualmente disparada por un choque negativo de oferta—, donde estimular la demanda agrava los precios y enfriar los precios agrava temporalmente el desempleo.',
        ],
        keyTakeaway:
          'Inflación y desempleo responden de forma distinta según el origen del choque: un choque de demanda suele moverlos en sentidos opuestos en el corto plazo, mientras un choque de oferta adverso puede empeorar ambos a la vez.',
      },
      {
        heading: 'Política fiscal, política monetaria y regímenes dolarizados',
        paragraphs: [
          'Los gobiernos intentan suavizar el ciclo económico y promover estabilidad mediante dos grandes palancas. La «política fiscal» maneja el gasto público (G), las transferencias y los impuestos (T): una política fiscal expansiva eleva G o reduce T para estimular la demanda en una recesión, pero amplía el déficit fiscal y la deuda pública; una política contractiva busca reducir presiones inflacionarias o restaurar la sostenibilidad de la deuda. Si el endeudamiento estatal absorbe crédito escaso y eleva tasas, puede producirse desplazamiento de la inversión privada (crowding out).',
          'La «política monetaria», conducida por el banco central en países con moneda propia, regula las condiciones financieras ajustando la tasa de interés de política monetaria, realizando operaciones de mercado abierto o modificando requisitos de encaje. A través de la ecuación de Fisher (r ≈ i − π), subir la tasa nominal por encima de la inflación eleva la tasa real, encarece el crédito, modera la demanda agregada y ancla las expectativas de inflación; reducir tasas busca abaratar el crédito y reactivar el gasto.',
          'Un caso institucional sumamente relevante para Latinoamérica es la dolarización oficial plena, adoptada por Ecuador en enero de 2000 (y vigente también en Panamá y El Salvador). Al adoptar el dólar estadounidense como moneda de curso legal, el país renuncia a la emisión monetaria propia y a la devaluación cambiaria, importando un ancla inflacionaria de largo plazo que históricamente ha contribuido a inflaciones bajas. Sin embargo, el banco central pierde la capacidad de emitir dinero como prestamista de última instancia, lo que vuelve decisivos la disciplina fiscal, el acceso a financiamiento externo, la competitividad productiva y los colchones de liquidez bancaria.',
        ],
        keyTakeaway:
          'Las políticas fiscal y monetaria operan con rezagos y restricciones de sostenibilidad; en economías dolarizadas, la ausencia de emisión propia otorga estabilidad de precios a cambio de exigir mayor rigor fiscal y competitividad real.',
      },
    ],
    definitions: [
      {
        term: 'Producto Interno Bruto (PIB) real',
        definition:
          'Valor de todos los bienes y servicios finales producidos en un país durante un período, medido a precios constantes de un año base para aislar el crecimiento físico de la inflación.',
        category: 'Cuentas Nacionales',
      },
      {
        term: 'Índice de Precios al Consumidor (IPC)',
        definition:
          'Indicador estadístico que mide la evolución promedio de los precios de una canasta fija o periódicamente actualizada de bienes y servicios adquiridos por los hogares.',
        category: 'Precios e Inflación',
      },
      {
        term: 'Tasa de interés real',
        definition:
          'Rendimiento o costo financiero ajustado por la pérdida de poder adquisitivo derivada de la inflación; se calcula exactamente como ((1 + i) / (1 + π)) − 1.',
        category: 'Política Monetaria',
      },
      {
        term: 'Estanflación',
        definition:
          'Situación macroeconómica caracterizada por la coexistencia de crecimiento económico estancado o negativo, desempleo creciente e inflación elevada.',
        category: 'Ciclos Económicos',
      },
    ],
    formulas: [
      {
        name: 'Identidad del PIB por el enfoque del gasto',
        expression: 'PIB = C + I + G + (X − M)',
        variables: [
          'C: Consumo privado de los hogares.',
          'I: Inversión bruta fija (maquinaria, construcción) más variación de inventarios.',
          'G: Gasto público en bienes y servicios finales (sin incluir transferencias monetarias directas).',
          'X − M: Exportaciones menos importaciones (exportaciones netas).',
        ],
        interpretation:
          'Descompone la producción agregada según qué sector compra los bienes y servicios finales. Un déficit comercial (M > X) resta en la identidad contable porque parte del gasto interno C, I o G se dirigió a producción extranjera.',
        limitations:
          'Es una identidad contable ex post que no indica automáticamente causalidad ni captura economía no registrada, distribución del ingreso ni depreciación del capital natural.',
      },
      {
        name: 'Deflactor del PIB y ecuación de Fisher exacta',
        expression: 'Deflactor del PIB = (PIB Nominal / PIB Real) × 100   |   r = ((1 + i) / (1 + π)) − 1',
        variables: [
          'PIB Nominal: Producción valuada a precios corrientes del año analizado.',
          'PIB Real: Producción valuada a precios constantes del año base.',
          'r: Tasa de interés real (en decimal).',
          'i: Tasa de interés nominal (en decimal).',
          'π: Tasa de inflación del período (en decimal).',
        ],
        interpretation:
          'El deflactor mide el nivel agregado de precios de toda la producción interna (no solo la canasta familiar del IPC), mientras la ecuación de Fisher transforma tasas nominales en tasas reales comparables en poder adquisitivo.',
        limitations:
          'La aproximación rápida r ≈ i − π solo es razonablemente precisa cuando i y π son bajos (inferiores al 10 %); con inflaciones altas debe aplicarse la fórmula exacta.',
      },
    ],
    numericalExample: {
      title: 'Cálculo de PIB nominal, PIB real, crecimiento real y deflactor en una economía simplificada',
      scenario:
        'Una economía hipotética produce solo pan y licencias de software. Año 1 (año base): 100 panes a USD 2,00 y 20 licencias a USD 50,00. Año 2: 110 panes a USD 2,50 y 24 licencias a USD 55,00.',
      steps: [
        'PIB Nominal Año 1 (= PIB Real Año 1 por ser año base): (100 × 2,00) + (20 × 50,00) = 200 + 1.000 = USD 1.200.',
        'PIB Nominal Año 2 (cantidades Año 2 × precios Año 2): (110 × 2,50) + (24 × 55,00) = 275 + 1.320 = USD 1.595.',
        'PIB Real Año 2 (cantidades Año 2 × precios Año 1): (110 × 2,00) + (24 × 50,00) = 220 + 1.200 = USD 1.420.',
        'Crecimiento nominal: ((1.595 − 1.200) / 1.200) × 100 = 32,92 %. Crecimiento real: ((1.420 − 1.200) / 1.200) × 100 = 18,33 %.',
        'Deflactor del PIB en el Año 2: (1.595 / 1.420) × 100 = 112,32 → la inflación implícita de la producción fue del 12,32 %.',
      ],
      result: 'PIB Real Año 2 = USD 1.420 (+18,33 % real); Deflactor = 112,32 (+12,32 % de precios).',
      insight:
        'El crecimiento nominal del 32,92 % sobreestimaba casi al doble la expansión física real porque combinaba más producción (+18,33 %) con precios más altos (+12,32 %; nótese que 1,1833 × 1,1232 ≈ 1,3292).',
    },
    chartConfig: {
      title: 'PIB nominal frente a PIB real durante un ciclo con inflación (ilustrativo)',
      subtitle: 'Evolución en 6 años con Año 1 como año base (miles de millones de USD)',
      kind: 'comparison',
      primaryLabel: 'PIB Nominal',
      secondaryLabel: 'PIB Real (precios Año 1)',
      unit: 'USD miles mill.',
      dataNote:
        'Serie ilustrativa sintética diseñada para mostrar que en el Año 4 el PIB nominal crece (114,6 a 117,0) aun cuando la economía sufre una recesión real (106,1 a 104,0) oculta por la inflación.',
      points: [
        { label: 'Año 1', value: 100.0, secondaryValue: 100.0 },
        { label: 'Año 2', value: 106.1, secondaryValue: 103.0 },
        { label: 'Año 3', value: 114.6, secondaryValue: 106.1 },
        { label: 'Año 4', value: 117.0, secondaryValue: 104.0 },
        { label: 'Año 5', value: 123.5, secondaryValue: 107.4 },
        { label: 'Año 6', value: 131.6, secondaryValue: 111.5 },
      ],
    },
    analogy:
      'Usar el PIB nominal para medir si un país produce más equivale a medir la estatura de un niño con una cinta métrica elástica que se encoge cada año: la cifra aumenta incluso si el niño dejó de crecer.',
    caseStudy: {
      title: 'La desinflación de Paul Volcker y el costo recesivo de corto plazo',
      classification: 'Caso histórico documentado',
      periodOrContext: 'Estados Unidos, 1979–1983 (hecho histórico documentado)',
      narrative:
        'A finales de los años setenta, tras dos choques petroleros (1973 y 1979) y expectativas inflacionarias arraigadas, la inflación anual del IPC estadounidense superó el 13 % en 1980 (datos del Bureau of Labor Statistics). Al asumir la presidencia de la Reserva Federal en agosto de 1979, Paul Volcker restringió drásticamente el crecimiento monetario, permitiendo que la tasa efectiva de fondos federales superara el 19 % en 1981 (datos de la Reserva Federal). Esta postura contractiva desató dos recesiones (1980 y 1981–1982), llevó el desempleo estadounidense por encima del 10 % a finales de 1982 y contribuyó a encarecer la deuda externa latinoamericana; sin embargo, logró quebrar la inercia inflacionaria y reducir la inflación anual hacia el 3 %–4 % entre 1983 y 1984.',
      lessons: [
        'Recuperar credibilidad antiinflacionaria una vez desancladas las expectativas puede exigir sacrificios severos de actividad y empleo en el corto plazo.',
        'La política monetaria de economías emisoras de moneda de reserva genera efectos de derrame internacionales sobre países endeudados en divisas.',
        'Preservar expectativas estables desde el inicio reduce drásticamente el costo económico de mantener controlada la inflación.',
      ],
    },
    commonMistakes: [
      'Sumar las transferencias estatales (pensiones, bonos sociales) dentro del componente G del PIB, provocando doble contabilización cuando los beneficiarios gastan esos fondos en C.',
      'Interpretar que un aumento del PIB nominal garantiza mayor prosperidad real sin deflactar primero por inflación y dividir entre la población (PIB real per cápita).',
      'Suponer que un país dolarizado puede «bajar su tasa de interés imprimiendo moneda» en recesión: sin emisión monetaria propia, los ajustes dependen del presupuesto fiscal, productividad y financiamiento.',
    ],
    summary: [
      'El PIB mide la producción final interna (C + I + G + X − M), pero solo el PIB real permite comparar volúmenes de producción a través del tiempo.',
      'La inflación (IPC y deflactor) y los distintos tipos de desempleo (friccional, estructural y cíclico) son variables clave para diagnosticar la fase del ciclo económico.',
      'La política fiscal y la política monetaria buscan estabilizar el ciclo, pero enfrentan rezagos, riesgo de deuda pública y disyuntivas frente a choques de oferta.',
      'En economías dolarizadas como Ecuador, la estabilidad de precios de largo plazo se apoya en la ausencia de emisión propia, elevando la importancia de la disciplina fiscal y la productividad.',
    ],
    practicalExercise: {
      prompt:
        'En una economía hipotética, durante un año se registran (en miles de millones de USD): Consumo privado (C) = 60, Inversión bruta (I) = 18, Gasto público en bienes y servicios finales (G) = 16, Exportaciones (X) = 22 e Importaciones (M) = 26. Adicionalmente, el gobierno pagó USD 5 mil millones en pensiones (transferencias). Calcula el PIB del país en miles de millones de USD.',
      inputLabel: 'PIB total',
      unit: 'miles de millones USD',
      expectedValue: 90,
      tolerance: 0.1,
      hint: 'Aplica PIB = C + I + G + (X − M) y recuerda que las transferencias no se suman aparte porque ya se reflejan cuando los hogares consumen.',
      solutionSteps: [
        'Excluimos las transferencias de USD 5 mil millones del cálculo directo de G para evitar doble contabilización.',
        'Calculamos las exportaciones netas: X − M = 22 − 26 = −4 miles de millones de USD.',
        'Sumamos los componentes del gasto: PIB = 60 + 18 + 16 + (−4) = 94 − 4 = USD 90 miles de millones.',
      ],
    },
    quiz: [
      {
        id: 'q-04-1',
        question: 'Si una economía registra un crecimiento del PIB nominal del 7 % en un año mientras el deflactor del PIB aumentó un 5 %, ¿qué ocurrió aproximadamente con el PIB real?',
        options: [
          'Creció alrededor del 12 %.',
          'Creció alrededor del 2 %.',
          'Se contrajo alrededor del 2 %.',
          'Permaneció exactamente en 0 %.',
        ],
        correctIndex: 1,
        explanation:
          'El crecimiento nominal combina crecimiento real más inflación del deflactor: (1,07 / 1,05) − 1 ≈ 1,90 % (aproximadamente 2 % de expansión real).',
        conceptTag: 'PIB nominal vs. real',
      },
      {
        id: 'q-04-2',
        question: 'Un trabajador industrial pierde su empleo porque su sector fue automatizado y carece de las habilidades digitales que ahora demandan las empresas, permaneciendo desempleado durante más de un año pese a que la economía crece. ¿Qué tipo de desempleo ilustra?',
        options: [
          'Desempleo estructural.',
          'Desempleo friccional breve.',
          'Desempleo puramente estacional.',
          'Desempleo cíclico recesivo.',
        ],
        correctIndex: 0,
        explanation:
          'El desempleo estructural proviene de un desajuste persistente entre las competencias de los trabajadores y los requerimientos tecnológicos o sectoriales del mercado laboral.',
        conceptTag: 'Desempleo',
      },
      {
        id: 'q-04-3',
        question: 'Si la tasa de interés nominal de un depósito es 8 % anual y la inflación anual es 10 %, ¿cuál es la tasa de interés real exacta?',
        options: [
          '+2,00 %',
          '−2,00 % exacto',
          '−1,82 % aproximadamente',
          '+18,00 %',
        ],
        correctIndex: 2,
        explanation:
          'Usando la fórmula exacta de Fisher: r = (1 + 0,08) / (1 + 0,10) − 1 = 1,08 / 1,10 − 1 = −0,01818, es decir, −1,82 %. El ahorrista perdió poder adquisitivo real.',
        conceptTag: 'Ecuación de Fisher',
      },
      {
        id: 'q-04-4',
        question: '¿Cuál es una consecuencia institucional directa de adoptar un régimen de dolarización plena como el vigente en Ecuador desde el año 2000?',
        options: [
          'El banco central local puede emitir dólares libremente para financiar el presupuesto estatal.',
          'Se elimina la posibilidad de usar devaluación cambiaria o emisión monetaria propia, haciendo crítica la disciplina fiscal y la competitividad real.',
          'La inflación desaparece a exactamente 0,0 % todos los años sin depender de precios internacionales.',
          'Los impuestos y el gasto público dejan de influir en la demanda agregada.',
        ],
        correctIndex: 1,
        explanation:
          'En una economía dolarizada no existe emisión monetaria doméstica ni tipo de cambio propio para devaluar; los precios pueden seguir variando por inflación externa o choques locales, y la política fiscal y productividad asumen el papel central.',
        conceptTag: 'Regímenes monetarios',
      },
    ],
    flashcards: [
      {
        id: 'fc-04-1',
        front: '¿Cuál es la fórmula del PIB por el enfoque del gasto y por qué se excluyen las transferencias de G?',
        back: 'PIB = C + I + G + (X − M). Las transferencias (pensiones, subsidios directos) no representan compra directa de bienes/servicios por el Estado y ya se cuentan cuando los hogares las gastan en C.',
        tag: 'PIB',
      },
      {
        id: 'fc-04-2',
        front: '¿En qué se diferencian el IPC y el deflactor del PIB?',
        back: 'El IPC mide los precios de una canasta de consumo de los hogares (incluye bienes importados); el deflactor del PIB mide los precios de toda la producción interna (excluye importaciones e incluye bienes de capital).',
        tag: 'Inflación',
      },
      {
        id: 'fc-04-3',
        front: '¿Qué es la ecuación exacta de Fisher para la tasa de interés real?',
        back: 'r = ((1 + i) / (1 + π)) − 1. Cuando i y π son bajas se aproxima mediante r ≈ i − π.',
        tag: 'Tasas reales',
      },
      {
        id: 'fc-04-4',
        front: '¿Qué diferencia al desempleo cíclico del friccional y estructural?',
        back: 'El cíclico surge por contracciones de la demanda agregada durante recesiones; el friccional (búsqueda normal) y el estructural (desajuste de habilidades/rigideces) persisten incluso en pleno empleo.',
        tag: 'Mercado laboral',
      },
    ],
    references: [
      {
        author: 'Olivier Blanchard',
        year: '2021',
        title: 'Macroeconomía (8.ª ed.)',
        publisherOrSource: 'Pearson',
        note: 'Análisis universitario de cuentas nacionales, mercados financieros, política fiscal/monetaria e inflación.',
      },
      {
        author: 'N. Gregory Mankiw',
        year: '2020',
        title: 'Macroeconomía (10.ª ed.)',
        publisherOrSource: 'Antoni Bosch Editor',
        note: 'Desarrollo detallado del PIB, inflación, desempleo, ciclos y regímenes cambiarios.',
      },
      {
        author: 'Fondo Monetario Internacional (FMI)',
        year: '2023',
        title: 'World Economic Outlook (Perspectivas de la economía mundial)',
        publisherOrSource: 'Fondo Monetario Internacional',
        note: 'Fuente empírica y metodológica internacional sobre ciclos globales, inflación y deuda soberana.',
      },
    ],
    academicNote:
      'Las estadísticas macroeconómicas (PIB, IPC, empleo) están sujetas a revisiones metodológicas, cambios de año base y actualización de canastas por parte de institutos nacionales de estadística y bancos centrales. Asimismo, las reglas fiscales, metas de inflación y marcos tributarios varían entre países y cambian con la legislación vigente.',
  },

  // =========================================================================
  // MÓDULO 5: FINANZAS PERSONALES
  // =========================================================================
  {
    id: 'mod-05',
    number: 5,
    title: 'Finanzas personales',
    shortTitle: 'Finanzas personales',
    level: 'Principiante',
    track: 'Finanzas Personales y Contabilidad',
    estimatedMinutes: 40,
    prerequisites: ['mod-01'],
    relatedLab: 'wealth',
    objectives: [
      'Elaborar un estado de flujo de efectivo mensual y un balance personal (activos, pasivos y patrimonio neto) para diagnosticar la salud financiera del hogar.',
      'Aplicar esquemas flexibles de presupuestación (como la guía 50/30/20 o el presupuesto base cero) y dimensionar un fondo de emergencia acorde al riesgo de ingresos.',
      'Evaluar el costo real del endeudamiento y comparar matemáticamente y conductualmente las estrategias de amortización (método avalancha frente a bola de nieve).',
      'Establecer prioridades de protección mediante seguros y metas financieras alineadas con el horizonte temporal y la tolerancia al riesgo.',
    ],
    sections: [
      {
        heading: 'Diagnóstico financiero: flujo de efectivo, presupuesto y patrimonio neto',
        paragraphs: [
          'El primer principio de las finanzas personales es distinguir entre «ingreso» y «riqueza». Una persona puede ganar un salario alto y, sin embargo, tener un patrimonio neto negativo si gasta todo lo que entra y financia su estilo de vida con deuda de consumo. Para diagnosticar con precisión la situación del hogar se necesitan dos herramientas complementarias: el estado de flujo de efectivo mensual (cuánto ingreso neto entra y en qué rubros exactos sale cada dólar) y el balance personal (Activos Totales menos Pasivos Totales = Patrimonio Neto).',
          'A partir del flujo real conviene construir un presupuesto consciente antes de gastar, no después. Un punto de partida didáctico popularizado por Elizabeth Warren y Amelia Warren Tyagi (2005) es la referencia orientativa 50/30/20: destinar alrededor del 50 % del ingreso neto a necesidades esenciales (vivienda, alimentación básica, servicios, transporte, salud y cuotas mínimas), 30 % a deseos discrecionales y 20 % a ahorro, inversión o pago acelerado de deudas.',
          'Conviene enfatizar que el 50/30/20 es una brújula flexible y no una ley rígida. En ciudades con alquileres altos o en hogares con ingresos iniciales ajustados, las necesidades pueden absorber 65 % o 70 %; en esos casos, el presupuesto base cero (asignar una función explícita a cada dólar del ingreso mensual) y la automatización del ahorro al inicio del mes («pagarte a ti mismo primero») permiten avanzar progresivamente sin frustración.',
        ],
        keyTakeaway:
          'Lo que construye estabilidad financiera no es cuánto ingresas en bruto, sino tu flujo excedente sostenido y la evolución de tu patrimonio neto.',
      },
      {
        heading: 'Fondo de emergencia y gestión disciplinada del endeudamiento',
        paragraphs: [
          'Antes de asumir riesgos en inversiones volátiles, el cimiento financiero de cualquier hogar es el fondo de emergencia: una reserva dedicada exclusivamente a imprevistos reales (pérdida de empleo, urgencias médicas no cubiertas o reparaciones críticas), nunca a vacaciones ni compras impulsivas. Como pauta prudencial, suele dimensionarse entre 3 y 6 meses de gastos esenciales para personas con empleo estable, y entre 6 y 12 meses para trabajadores independientes, emprendedores o hogares con un solo proveedor de ingresos. Debe mantenerse en instrumentos de alta liquidez y bajo riesgo.',
          'Respecto al crédito, no toda deuda tiene la misma calidad financiera. Endeudarse a tasa razonable para adquirir un activo duradero o mejorar la capacidad de generación de ingresos difiere radicalmente de financiar consumo efímero en tarjetas de crédito rotativas con tasas efectivas elevadas. Una trampa clásica es pagar solo el «pago mínimo» de la tarjeta: ese desembolso cubre principalmente intereses y comisiones, reduciendo apenas el capital y prolongando la deuda durante años.',
          'Para vigilar el sobreendeudamiento se monitorea la relación de carga financiera (cuotas mensuales totales de deuda / ingreso neto mensual), procurando que el total de cuotas no ahogue el flujo del hogar y que la deuda de consumo se mantenga muy acotada. Si ya existen varias deudas, existen dos métodos probados para eliminarlas destinando cualquier excedente mensual a una sola obligación a la vez (mientras se pagan mínimos en las demás): el «método avalancha» ataca primero la deuda con la tasa de interés más alta (siempre ahorra más dinero matemáticamente), y el «método bola de nieve» ataca primero el saldo más pequeño (genera victorias rápidas que fortalecen la disciplina conductual).',
        ],
        keyTakeaway:
          'Un fondo de emergencia líquido evita caer en deuda cara ante imprevistos; si ya existen deudas, el método avalancha minimiza intereses totales y la bola de nieve facilita la constancia.',
      },
      {
        heading: 'Protección con seguros, metas por horizonte y sesgos conductuales',
        paragraphs: [
          'Un solo evento catastrófico —una hospitalización grave, un accidente automovilístico con daños a terceros o el fallecimiento del sostén familiar— puede borrar décadas de ahorro. Por ello, los seguros cumplen una función económica precisa: transferir a una aseguradora aquellos riesgos de baja probabilidad pero impacto financiero devastador que el hogar no podría absorber por sí mismo (seguro médico, responsabilidad civil, seguro de vida a término si existen dependientes económicos y cobertura de vivienda). En cambio, suele ser ineficiente contratar garantías extendidas costosas para electrodomésticos menores que el fondo de emergencia sí puede cubrir.',
          'Al definir metas financieras concretas (monto, fecha y prioridad), el horizonte temporal dicta el nivel de riesgo prudente. Metas de corto plazo (menos de 2 a 3 años, como matrícula o entrada de vivienda) requieren preservación de capital y liquidez; metas de mediano plazo (3 a 7 años) exigen equilibrio cauteloso; metas de largo plazo (más de 7 a 10 años, como planificación del retiro) permiten considerar activos diversificados de mayor volatilidad histórica, siempre entendiendo que ningún activo de mercado ofrece rentabilidades garantizadas y que las pérdidas temporales son posibles.',
          'Finalmente, la economía conductual demuestra que los obstáculos financieros suelen ser psicológicos antes que aritméticos. La «inflación del estilo de vida» (subir el gasto cada vez que aumenta el salario), el sesgo del presente (preferir gratificación inmediata frente a seguridad futura) y la contabilidad mental (tratar un bono extraordinario como «dinero fácil» para gastar) se combaten con reglas automáticas: transferencias programadas el día de cobro, periodos de espera de 48 horas antes de compras discrecionales y revisiones trimestrales del patrimonio neto.',
        ],
        keyTakeaway:
          'Asegura lo catastrófico, alinea cada meta con su horizonte temporal y automatiza buenos hábitos para blindarte frente a sesgos conductuales.',
      },
    ],
    definitions: [
      {
        term: 'Patrimonio neto personal',
        definition:
          'Diferencia entre el valor total de los activos que posee una persona (efectivo, inversiones, inmuebles) y el total de sus pasivos o deudas vigentes.',
        category: 'Finanzas Personales',
      },
      {
        term: 'Fondo de emergencia',
        definition:
          'Reserva líquida y de bajo riesgo equivalente a varios meses de gastos esenciales, destinada únicamente a absorber imprevistos graves sin recurrir a deuda cara ni liquidar inversiones en mal momento.',
        category: 'Gestión de Liquidez',
      },
      {
        term: 'Tasa de ahorro',
        definition:
          'Porcentaje del ingreso neto disponible que una persona u hogar destina de forma regular al ahorro, la inversión o la reducción extraordinaria de capital de deuda.',
        category: 'Planificación Financiera',
      },
      {
        term: 'Inflación del estilo de vida (lifestyle creep)',
        definition:
          'Tendencia conductual a incrementar el gasto discrecional al mismo ritmo en que crecen los ingresos, impidiendo que los aumentos salariales mejoren la tasa de ahorro.',
        category: 'Finanzas Conductuales',
      },
    ],
    formulas: [
      {
        name: 'Patrimonio neto y tasa de ahorro',
        expression: 'Patrimonio Neto = Activos − Pasivos   |   Tasa de Ahorro (%) = (Ahorro Mensual / Ingreso Neto Mensual) × 100',
        variables: [
          'Activos: Valor razonable actual de efectivo, cuentas, inversiones y bienes relevantes.',
          'Pasivos: Saldo de capital pendiente en tarjetas, préstamos e hipotecas.',
          'Ahorro Mensual: Flujo destinado a ahorro líquido, inversión o prepago extra de capital.',
          'Ingreso Neto Mensual: Ingreso disponible tras impuestos y aportes obligatorios de ley.',
        ],
        interpretation:
          'El patrimonio neto resume la posición acumulada (foto) y la tasa de ahorro mide la velocidad con que construyes resiliencia financiera (flujo).',
        limitations:
          'Incluir bienes de consumo depreciables (como automóviles) a su precio de compra infla artificialmente el patrimonio neto; conviene valuarlos a su valor realista de mercado y vigilar por separado la liquidez disponible.',
      },
      {
        name: 'Ratio de carga financiera (servicio de deuda sobre ingreso)',
        expression: 'Carga Financiera (%) = (Cuotas Mensuales Totales de Deuda / Ingreso Neto Mensual) × 100',
        variables: [
          'Cuotas Mensuales Totales de Deuda: Suma de pagos obligatorios mensuales de hipoteca, préstamos y tarjetas.',
          'Ingreso Neto Mensual: Ingreso líquido mensual del hogar.',
        ],
        interpretation:
          'Mide qué proporción del ingreso disponible queda comprometida por obligaciones de crédito. Niveles elevados aumentan la vulnerabilidad ante caídas de ingreso o alzas de tasas.',
        limitations:
          'No distingue entre deudas con tasas muy altas y deudas a largo plazo de bajo costo; pagar solo cuotas mínimas de tarjeta puede mostrar un ratio engañosamente moderado mientras el capital apenas baja.',
      },
    ],
    numericalExample: {
      title: 'Comparación entre método avalancha y método bola de nieve en dos deudas',
      scenario:
        'En un caso ilustrativo simplificado, un hogar dispone de USD 300 mensuales para pagar dos obligaciones: Deuda A (tarjeta de crédito) por USD 1.200 al 2,0 % mensual (pago mínimo USD 100) y Deuda B (crédito comercial) por USD 600 al 1,0 % mensual (pago mínimo USD 100). Tras cubrir ambos mínimos (USD 200), quedan USD 100 extras mensuales.',
      steps: [
        'Intereses devengados en el Mes 1 (idénticos en ambos métodos): Deuda A = 1.200 × 0,02 = USD 24,00; Deuda B = 600 × 0,01 = USD 6,00 (total USD 30,00).',
        'Opción Avalancha (aplica el extra de USD 100 a Deuda A por mayor tasa): saldos fin Mes 1 → Deuda A = 1.200 + 24 − 200 = USD 1.024; Deuda B = 600 + 6 − 100 = USD 506.',
        'Intereses en el Mes 2 bajo Avalancha: Deuda A = 1.024 × 0,02 = USD 20,48; Deuda B = 506 × 0,01 = USD 5,06 → Total intereses Mes 2 = USD 25,54.',
        'Opción Bola de nieve (aplica el extra de USD 100 a Deuda B por menor saldo): saldos fin Mes 1 → Deuda A = 1.200 + 24 − 100 = USD 1.124; Deuda B = 600 + 6 − 200 = USD 406.',
        'Intereses en el Mes 2 bajo Bola de nieve: Deuda A = 1.124 × 0,02 = USD 22,48; Deuda B = 406 × 0,01 = USD 4,06 → Total intereses Mes 2 = USD 26,54.',
        'Diferencia solo en el Mes 2: USD 26,54 − USD 25,54 = USD 1,00 ahorrado con Avalancha (exactamente la brecha de tasas 1 % aplicada sobre los USD 100 extras), ventaja que se acumula cada mes hasta saldar ambas deudas.',
      ],
      result: 'Avalancha genera menores intereses (USD 25,54 vs. USD 26,54 en el Mes 2) y menor costo total al finalizar el plan.',
      insight:
        'Matemáticamente la avalancha siempre optimiza el costo financiero; la bola de nieve solo resulta preferible si el alivio psicológico de cerrar pronto la deuda pequeña evita abandonar el plan.',
    },
    chartConfig: {
      title: 'Presupuesto mensual orientativo (ingreso neto: USD 1.500)',
      subtitle: 'Distribución ilustrativa por categorías de gasto y ahorro en USD mensuales',
      kind: 'bar',
      primaryLabel: 'Asignación mensual',
      unit: 'USD',
      dataNote:
        'Serie ilustrativa sintética construida sobre la referencia orientativa 50 % necesidades (USD 750), 30 % deseos (USD 450) y 20 % ahorro (USD 300) para un ingreso neto mensual de USD 1.500. Debe ajustarse a la realidad de cada hogar.',
      points: [
        { label: 'Vivienda y servicios', value: 480 },
        { label: 'Comida y transporte', value: 270 },
        { label: 'Ocio y compras', value: 300 },
        { label: 'Salidas y suscripc.', value: 150 },
        { label: 'Fondo emerg. y ahorro', value: 300 },
      ],
    },
    analogy:
      'Las finanzas personales se asemejan a navegar un barco: el presupuesto diario es el timón, el fondo de emergencia es el bote salvavidas y los seguros son el casco reforzado ante tormentas imprevistas; sin ellos, un solo contratiempo puede desestabilizar años de esfuerzo.',
    caseStudy: {
      title: 'Reestructuración financiera de Mateo ante ingresos variables',
      classification: 'Caso ilustrativo ficticio',
      periodOrContext: 'Caso ilustrativo ficticio de profesional independiente (horizonte de 12 meses)',
      narrative:
        'Mateo, diseñador independiente con ingresos promedio de USD 1.800 mensuales pero sin presupuesto ni reserva líquida, perdió a su principal cliente durante dos meses y financió USD 2.200 de gastos básicos con tarjeta de crédito rotativa al 18 % anual. Al levantar su flujo de efectivo real descubrió que sus gastos estrictamente esenciales eran de USD 950 mensuales y que perdía USD 280 mensuales en suscripciones subutilizadas y compras impulsivas. Recortó USD 250 de gasto discrecional, destinó sus excedentes mediante el método avalancha a cancelar la tarjeta en 10 meses y luego canalizó ese mismo hábito automático a reunir un fondo de emergencia equivalente a 6 meses de gastos esenciales (USD 5.700) en una cuenta líquida separada.',
      lessons: [
        'Los ingresos variables exigen un fondo de emergencia más amplio (6 a 12 meses de gastos esenciales) para no depender del crédito rotativo.',
        'Registrar gastos durante 30 a 60 días suele revelar fugas silenciosas suficientes para acelerar el desendeudamiento sin sacrificar necesidades básicas.',
        'Una vez cancelada una deuda cara, mantener ese mismo débito automático hacia el ahorro evita recaer en la inflación del estilo de vida.',
      ],
    },
    commonMistakes: [
      'Ahorrar solo «lo que sobra al final del mes» en lugar de separar el ahorro al inicio del mes como un compromiso prioritario.',
      'Mantener el fondo de emergencia invertido en acciones volátiles o criptoactivos: justo cuando ocurre una recesión y pierdes ingresos, esos activos suelen caer de precio.',
      'Pagar únicamente el monto mínimo de la tarjeta de crédito creyendo que la deuda está bajo control mientras los intereses compuestos multiplican el saldo.',
    ],
    summary: [
      'El diagnóstico personal combina flujo de efectivo mensual y balance de patrimonio neto (Activos − Pasivos).',
      'Presupuestos adaptables y ahorro automatizado protegen al hogar frente a la inflación del estilo de vida y el sesgo del presente.',
      'Un fondo de emergencia líquido de 3 a 6 meses (o más para ingresos variables) y seguros contra riesgos catastróficos son previos a invertir en activos volátiles.',
      'El método avalancha minimiza matemáticamente los intereses al salir de deudas, mientras el método bola de nieve prioriza victorias psicológicas tempranas.',
    ],
    practicalExercise: {
      prompt:
        'Una familia registra gastos mensuales esenciales de USD 1.150 y gastos discrecionales de USD 350. Desea construir un fondo de emergencia equivalente a 6 meses de gastos esenciales (sin incluir discrecionales). Si ya cuenta con USD 1.900 ahorrados en una cuenta líquida, ¿cuánto dinero adicional necesita reunir para completar su meta?',
      inputLabel: 'Monto adicional requerido',
      unit: 'USD',
      expectedValue: 5000,
      tolerance: 1,
      hint: 'Multiplica los gastos esenciales mensuales por 6 meses y luego resta los USD 1.900 ya acumulados.',
      solutionSteps: [
        'Identificamos la base correcta del fondo de emergencia: únicamente los gastos esenciales (USD 1.150 mensuales).',
        'Calculamos la meta total para 6 meses: USD 1.150 × 6 = USD 6.900.',
        'Restamos el saldo ya ahorrado: USD 6.900 − USD 1.900 = USD 5.000 adicionales.',
      ],
    },
    quiz: [
      {
        id: 'q-05-1',
        question: 'Una persona posee ahorros por USD 8.000 y un automóvil valorado realistamente en USD 12.000, pero debe USD 15.000 del préstamo vehicular y USD 3.000 en tarjetas de crédito. ¿Cuál es su patrimonio neto?',
        options: [
          'USD 20.000',
          'USD 2.000',
          '−USD 2.000',
          'USD 38.000',
        ],
        correctIndex: 1,
        explanation:
          'Activos Totales = 8.000 + 12.000 = USD 20.000. Pasivos Totales = 15.000 + 3.000 = USD 18.000. Patrimonio Neto = 20.000 − 18.000 = USD 2.000.',
        conceptTag: 'Patrimonio neto',
      },
      {
        id: 'q-05-2',
        question: '¿Cuál es el instrumento más adecuado para alojar el fondo de emergencia de un hogar?',
        options: [
          'Acciones individuales de alta volatilidad para maximizar ganancias a corto plazo.',
          'Una cuenta líquida de bajo riesgo y acceso inmediato en una entidad regulada.',
          'Un terreno rural ilíquido que demora meses en venderse.',
          'Una línea de crédito rotativa de tarjeta de crédito sin ahorro propio.',
        ],
        correctIndex: 1,
        explanation:
          'El objetivo del fondo de emergencia no es maximizar rentabilidad sino garantizar disponibilidad inmediata y preservación de capital exactamente cuando surge una crisis.',
        conceptTag: 'Fondo de emergencia',
      },
      {
        id: 'q-05-3',
        question: '¿Qué diferencia principal existe entre el método «avalancha» y el método «bola de nieve» para pagar múltiples deudas?',
        options: [
          'Avalancha prioriza la deuda con mayor tasa de interés (ahorra más intereses totales); bola de nieve prioriza la deuda con menor saldo (busca victorias rápidas).',
          'Bola de nieve siempre paga menos intereses totales que avalancha.',
          'Avalancha suspende el pago mínimo de las demás deudas hasta liquidar la primera.',
          'Ambos métodos producen exactamente el mismo total de intereses pagados.',
        ],
        correctIndex: 0,
        explanation:
          'En ambos métodos se cubren todos los pagos mínimos puntualmente; la diferencia radica en dónde se aplica el abono extra: mayor tasa (avalancha, óptimo financiero) frente a menor saldo (bola de nieve, impulso conductual).',
        conceptTag: 'Gestión de deudas',
      },
      {
        id: 'q-05-4',
        question: '¿Qué criterio económico orienta de forma más racional la contratación de seguros personales?',
        options: [
          'Asegurar principalmente compras pequeñas frecuentes aunque el seguro cueste casi lo mismo que el objeto.',
          'Transferir riesgos de impacto financiero catastrófico que el hogar no podría afrontar con su patrimonio o fondo de emergencia.',
          'Evitar todo tipo de seguro mientras no exista certeza de sufrir un siniestro este año.',
          'Reemplazar el fondo de emergencia completamente por pólizas de seguro.',
        ],
        correctIndex: 1,
        explanation:
          'Los seguros tienen sentido económico para proteger el patrimonio ante pérdidas severas e improbables (salud mayor, responsabilidad civil, fallecimiento con dependientes), no para eventos menores cubribles con liquidez propia.',
        conceptTag: 'Seguros y riesgo',
      },
    ],
    flashcards: [
      {
        id: 'fc-05-1',
        front: '¿Cómo se calcula el patrimonio neto personal?',
        back: 'Patrimonio Neto = Activos Totales (a valor razonable actual) − Pasivos Totales (saldos vigentes de todas las deudas).',
        tag: 'Balance personal',
      },
      {
        id: 'fc-05-2',
        front: '¿De cuántos meses de gastos debe ser un fondo de emergencia orientativo?',
        back: 'Entre 3 y 6 meses de gastos esenciales para ingresos estables, y entre 6 y 12 meses para ingresos variables o independientes, siempre en activos líquidos de bajo riesgo.',
        tag: 'Fondo de emergencia',
      },
      {
        id: 'fc-05-3',
        front: '¿Qué prioriza el método avalancha frente al método bola de nieve?',
        back: 'Avalancha destina el abono extra a la deuda con mayor tasa de interés (minimiza intereses totales). Bola de nieve lo destina a la deuda con menor saldo (refuerza motivación).',
        tag: 'Deudas',
      },
      {
        id: 'fc-05-4',
        front: '¿Qué es la inflación del estilo de vida (lifestyle creep)?',
        back: 'El hábito de elevar el gasto discrecional cada vez que sube el ingreso, impidiendo aumentar la tasa de ahorro y el patrimonio neto.',
        tag: 'Finanzas conductuales',
      },
    ],
    references: [
      {
        author: 'Jeff Madura',
        year: '2020',
        title: 'Personal Finance (7.ª ed.)',
        publisherOrSource: 'Pearson',
        note: 'Texto universitario completo sobre presupuestos, liquidez, crédito, seguros y planificación patrimonial.',
      },
      {
        author: 'Elizabeth Warren y Amelia Warren Tyagi',
        year: '2005',
        title: 'All Your Worth: The Ultimate Lifetime Money Plan',
        publisherOrSource: 'Free Press',
        note: 'Obra original que difundió la regla presupuestaria orientativa 50/30/20.',
      },
      {
        author: 'U.S. Securities and Exchange Commission (SEC) — Investor.gov',
        year: '2024',
        title: 'Introduction to Investing and Personal Financial Planning Guides',
        publisherOrSource: 'SEC Investor.gov',
        note: 'Guías públicas verificables sobre presupuesto, gestión de deudas, fondo de emergencia y protección al inversionista.',
      },
    ],
    academicNote:
      'Reglas como el 50/30/20 y rangos de fondo de emergencia son referencias pedagógicas que deben adaptarse al contexto socioeconómico de cada hogar. Límites de tasas de interés, cobertura de seguro de depósitos (como COSEDE en Ecuador o FDIC en EE. UU.), aportes de seguridad social y deducciones tributarias dependen de la normativa vigente en cada país y pueden modificarse por ley. Este módulo es estrictamente educativo y no constituye asesoría financiera personalizada.',
  },

  // =========================================================================
  // MÓDULO 6: MATEMÁTICAS FINANCIERAS
  // =========================================================================
  {
    id: 'mod-06',
    number: 6,
    title: 'Matemáticas financieras',
    shortTitle: 'Matemáticas financieras',
    level: 'Principiante',
    track: 'Finanzas Personales y Contabilidad',
    estimatedMinutes: 50,
    prerequisites: ['mod-05'],
    relatedLab: 'wealth',
    objectives: [
      'Aplicar el principio del valor del dinero en el tiempo (VDT) distinguiendo capitalización, descuento, interés simple e interés compuesto.',
      'Convertir tasas nominales anuales (TNA) a tasas periódicas y Tasas Efectivas Anuales (TEA) para comparar préstamos y depósitos en bases homogéneas.',
      'Calcular cuotas de préstamos bajo el sistema de amortización francés y comprender la evolución de intereses y capital en cada cuota.',
      'Evaluar proyectos e inversiones mediante el Valor Presente Neto (VPN) reconociendo las propiedades y limitaciones prácticas de la Tasa Interna de Retorno (TIR).',
    ],
    sections: [
      {
        heading: 'El valor del dinero en el tiempo: capitalización, descuento e interés compuesto',
        paragraphs: [
          'Toda la arquitectura de las finanzas modernas descansa sobre una premisa sencilla: un dólar recibido hoy vale más que un dólar prometido dentro de un año. Existen tres razones económicas fundamentales: costo de oportunidad (el dinero disponible hoy puede invertirse para generar rendimiento), inflación esperada (que erosiona el poder de compra futuro) y riesgo o incertidumbre de cobro.',
          'Al proyectar un monto hacia el futuro («capitalización»), existen dos regímenes. En el «interés simple», los intereses se calculan siempre únicamente sobre el capital inicial: VF = VP × (1 + r × t), generando crecimiento lineal. En el «interés compuesto», los intereses devengados en cada período se suman al capital y comienzan a generar nuevos intereses: VF = VP × (1 + i)^n, generando crecimiento exponencial que se acelera notablemente en horizontes largos (tanto a favor del ahorro disciplinado como en contra en deudas caras).',
          'La operación inversa se denomina «descuento»: consiste en traer flujos de dinero futuros al presente dividiendo por (1 + i)^n, es decir, VP = VF / (1 + i)^n. El descuento permite sumar y comparar manzanas con manzanas: nunca se deben sumar directamente flujos de años distintos sin llevarlos primero a una misma fecha focal. Como regla mental aproximada para tasas moderadas, la «Regla del 72» estima los años necesarios para duplicar un capital compuesto dividiendo 72 entre la tasa porcentual anual (p. ej., al 8 % anual ≈ 9 años).',
        ],
        keyTakeaway:
          'Nunca sumes ni compares dinero de fechas distintas sin capitalizarlo o descontarlo primero; el interés compuesto amplifica el efecto del tiempo y de la tasa de forma exponencial.',
      },
      {
        heading: 'Tasa nominal, tasa periódica y Tasa Efectiva Anual (TEA)',
        paragraphs: [
          'En contratos bancarios, tarjetas y bonos suelen anunciarse tasas en distintos formatos, lo que confunde a muchos usuarios. La «Tasa Nominal Anual» (TNA o j) es una tasa de referencia que no incorpora todavía el efecto de la capitalización intraanual; siempre debe acompañarse de su frecuencia de capitalización (mensual m = 12, trimestral m = 4, semestral m = 2). La tasa que realmente se aplica en cada período es la tasa periódica: i = j / m.',
          'Para comparar honestamente dos créditos o depósitos con distintas frecuencias de capitalización se convierte cada tasa a su «Tasa Efectiva Anual» (TEA): TEA = (1 + j / m)^m − 1. Por ejemplo, una tasa nominal del 12 % capitalizable mensualmente (1 % mensual) no equivale al 12 % efectivo anual, sino al 12,68 % efectivo anual porque los intereses mensuales se capitalizan doce veces al año.',
          'Adicionalmente, en créditos reales es esencial distinguir la tasa de interés contractual del costo financiero total efectivo: comisiones de apertura, seguros de desgravamen obligatorios, gastos de mantenimiento y cargos administrativos elevan la tasa efectiva real que paga el prestatario. Comparar únicamente la tasa nominal publicitada puede llevar a elegir el préstamo más caro.',
        ],
        keyTakeaway:
          'Solo la Tasa Efectiva Anual (y el costo financiero total que incluye comisiones y seguros) permite comparar con rigor ofertas financieras con distintas frecuencias de pago.',
      },
      {
        heading: 'Anualidades, amortización de préstamos y criterios VPN y TIR',
        paragraphs: [
          'Muchos flujos cotidianos —cuotas de hipotecas, aportes mensuales a un plan de ahorro o cupones de bonos— forman una «anualidad»: una serie de pagos iguales separados por intervalos idénticos. Cuando los pagos ocurren al final de cada período se denomina anualidad ordinaria o vencida. A partir de su valor presente se obtiene la fórmula de cuota fija de un préstamo (sistema de amortización francés): C = VP × [i / (1 − (1 + i)^−n)].',
          'En una tabla de amortización francesa la cuota total permanece constante, pero su composición interna cambia cada mes: al principio, cuando el saldo adeudado es alto, la mayor parte de la cuota paga intereses y solo una fracción menor reduce capital; hacia el final del plazo, al haber bajado el saldo, casi toda la cuota amortiza capital. Esto explica por qué realizar abonos extraordinarios al capital en los primeros años de una hipoteca ahorra muchos más intereses que hacerlos al final.',
          'Para evaluar inversiones o proyectos con flujos desiguales, el criterio académico estándar es el «Valor Presente Neto» (VPN o VAN): la suma de todos los flujos futuros descontados al costo de oportunidad del capital (k), menos la inversión inicial (I_0). Si VPN > 0, el proyecto crea valor por encima del rendimiento mínimo exigido; si VPN < 0, destruye valor. La «Tasa Interna de Retorno» (TIR) es la tasa que iguala el VPN a cero; aunque resulta intuitiva, presenta limitaciones conocidas (asume reinversión de flujos intermedios a la propia TIR, puede arrojar múltiples soluciones si cambian los signos de los flujos y puede ordenar mal proyectos mutuamente excluyentes de distinta escala), por lo que el VPN sigue siendo el criterio rector.',
        ],
        keyTakeaway:
          'En préstamos de cuota fija pagas más intereses al inicio del plazo; en evaluación de proyectos, el VPN mide creación de valor en dólares de hoy y supera las ambigüedades técnicas de la TIR.',
      },
    ],
    definitions: [
      {
        term: 'Valor del dinero en el tiempo (VDT)',
        definition:
          'Principio financiero según el cual una unidad monetaria disponible hoy tiene mayor valor que la misma unidad recibida en el futuro debido al costo de oportunidad, la inflación y el riesgo.',
        category: 'Matemáticas Financieras',
      },
      {
        term: 'Tasa Efectiva Anual (TEA)',
        definition:
          'Tasa de interés anual que refleja el costo o rendimiento real incorporando el efecto de la capitalización periódica durante el año.',
        category: 'Tasas de Interés',
      },
      {
        term: 'Amortización (sistema francés)',
        definition:
          'Esquema de devolución de un préstamo en cuotas totales constantes, donde el pago de intereses decrece con el saldo y la amortización de capital crece progresivamente.',
        category: 'Crédito y Préstamos',
      },
      {
        term: 'Valor Presente Neto (VPN)',
        definition:
          'Diferencia entre el valor presente de los flujos de caja futuros estimados de un proyecto (descontados al costo de oportunidad del capital) y la inversión inicial requerida.',
        category: 'Evaluación de Proyectos',
      },
    ],
    formulas: [
      {
        name: 'Interés compuesto y Tasa Efectiva Anual (TEA)',
        expression: 'VF = VP × (1 + i)^n   |   TEA = (1 + j / m)^m − 1',
        variables: [
          'VF: Valor futuro al final del período n.',
          'VP: Valor presente o capital inicial.',
          'i: Tasa efectiva por período de capitalización.',
          'n: Número total de períodos.',
          'j: Tasa nominal anual; m: número de capitalizaciones por año.',
        ],
        interpretation:
          'Permite proyectar crecimiento compuesto y estandarizar cualquier tasa nominal a base anual efectiva para comparaciones rigurosas.',
        limitations:
          'Presupone tasas constantes durante todo el plazo y reinversión íntegra sin fricciones; no descuenta impuestos sobre intereses, inflación ni comisiones salvo que se incorporen explícitamente.',
      },
      {
        name: 'Cuota fija de amortización de un préstamo (anualidad vencida)',
        expression: 'C = VP × [i / (1 − (1 + i)^−n)]',
        variables: [
          'C: Cuota fija periódica (capital + interés).',
          'VP: Capital inicial prestado.',
          'i: Tasa de interés efectiva correspondiente al período de la cuota (p. ej., mensual).',
          'n: Número total de cuotas del préstamo.',
        ],
        interpretation:
          'Determina el pago periódico exacto que liquida capital e intereses al finalizar el período n dejando saldo cero.',
        limitations:
          'Aplica a préstamos de tasa fija y cuotas iguales vencidas; no incluye seguros obligatorios, comisiones bancarias ni recargos por mora, que deben sumarse para conocer el desembolso total real.',
      },
    ],
    numericalExample: {
      title: 'Tasa efectiva anual y cuota fija de un préstamo de USD 10.000 a 12 meses',
      scenario:
        'En un caso ilustrativo, una persona evalúa un préstamo de USD 10.000 a 12 cuotas mensuales fijas con tasa nominal anual del 12 % capitalizable mensualmente (sin comisiones adicionales para aislar el cálculo).',
      steps: [
        'Tasa efectiva mensual: i = 0,12 / 12 = 0,01 (1 % mensual).',
        'Tasa Efectiva Anual: TEA = (1 + 0,01)^12 − 1 = 1,126825 − 1 = 12,68 % anual efectiva.',
        'Calculamos el factor de descuento acumulado: (1,01)^−12 = 1 / 1,126825 = 0,887449.',
        'Obtenemos el denominador de la cuota: 1 − 0,887449 = 0,112551.',
        'Calculamos la cuota mensual fija: C = 10.000 × (0,01 / 0,112551) = 10.000 × 0,088849 = USD 888,49.',
        'Verificamos el Mes 1: Interés = 10.000 × 0,01 = USD 100,00; Capital amortizado = 888,49 − 100,00 = USD 788,49; Nuevo saldo = USD 9.211,51. Al cabo de 12 cuotas el total pagado es ≈ USD 10.661,85 (intereses totales ≈ USD 661,85).',
      ],
      result: 'TEA = 12,68 %; cuota mensual fija = USD 888,49; intereses totales del año ≈ USD 661,85.',
      insight:
        'Los intereses totales (USD 661,85) son menores que el 12 % de USD 10.000 (USD 1.200) porque el saldo adeudado se reduce mes a mes conforme amortizas capital.',
    },
    chartConfig: {
      title: 'Interés compuesto frente a interés simple sobre USD 1.000 (8 % anual)',
      subtitle: 'Evolución ilustrativa del capital en 25 años sin aportes adicionales ni impuestos',
      kind: 'comparison',
      primaryLabel: 'Interés compuesto (8 %)',
      secondaryLabel: 'Interés simple (8 %)',
      unit: 'USD',
      dataNote:
        'Serie ilustrativa sintética matemática (VF_compuesto = 1.000 × 1,08^t vs. VF_simple = 1.000 × (1 + 0,08t)). Es un ejercicio pedagógico determinista y no representa un rendimiento garantizado en mercados reales.',
      points: [
        { label: 'Año 0', value: 1000, secondaryValue: 1000 },
        { label: 'Año 5', value: 1469.33, secondaryValue: 1400 },
        { label: 'Año 10', value: 2158.92, secondaryValue: 1800 },
        { label: 'Año 15', value: 3172.17, secondaryValue: 2200 },
        { label: 'Año 20', value: 4660.96, secondaryValue: 2600 },
        { label: 'Año 25', value: 6848.48, secondaryValue: 3000 },
      ],
    },
    analogy:
      'El interés simple es como llenar un tanque con un grifo de caudal constante cada mes; el interés compuesto es como una bola de nieve que al rodar aumenta su superficie y acumula cada vez más nieve en cada vuelta (para bien en el ahorro a largo plazo o para mal en deudas impagas).',
    caseStudy: {
      title: 'Evaluación por VPN de compra de un horno eficiente en la panadería «Trigo Sur»',
      classification: 'Caso ilustrativo ficticio',
      periodOrContext: 'Caso ilustrativo ficticio de decisión de inversión (horizonte de 2 años)',
      narrative:
        'La panadería ficticia Trigo Sur analiza invertir USD 20.000 hoy en un horno eléctrico de alta eficiencia que reduciría costos y aumentaría capacidad, generando flujos netos adicionales estimados de USD 12.100 al final del Año 1 y USD 12.100 al final del Año 2. Su costo de oportunidad del capital es 10 % anual. Sumando flujos sin descontar (USD 24.200) parecería ganar USD 4.200, pero al descontar correctamente obtiene: VP(Año 1) = 12.100 / 1,10 = USD 11.000 y VP(Año 2) = 12.100 / 1,10^2 = USD 10.000. El valor presente total de los ingresos es USD 21.000 y el VPN resulta positivo en USD 1.000 (21.000 − 20.000), validando la viabilidad económica bajo esos supuestos, antes de someter el proyecto a pruebas de sensibilidad ante alzas eléctricas o menor demanda.',
      lessons: [
        'Restar flujos futuros sin descontar de la inversión inicial sobreestima el beneficio económico al ignorar el valor del dinero en el tiempo.',
        'Un VPN positivo significa que el proyecto no solo recupera la inversión inicial, sino que además supera el rendimiento mínimo exigido (10 %).',
        'El VPN depende críticamente de la calidad de las proyecciones de flujos y de la tasa de descuento, por lo que siempre debe acompañarse de análisis de escenarios.',
      ],
    },
    commonMistakes: [
      'Dividir o multiplicar tasas efectivas de forma lineal (por ejemplo, asumir que 1 % mensual equivale a 12 % efectivo anual en lugar de 12,68 %).',
      'Mezclar la periodicidad de la tasa con la de los pagos en las fórmulas de anualidades (usar tasa anual con número de meses n).',
      'Evaluar proyectos usando exclusivamente la TIR sin verificar escala de inversión ni si los flujos cambian de signo más de una vez.',
    ],
    summary: [
      'El valor del dinero en el tiempo exige llevar todos los flujos a una fecha común mediante capitalización o descuento antes de compararlos.',
      'La Tasa Efectiva Anual (TEA) homogeniza ofertas con distintas frecuencias de capitalización, aunque siempre deben incorporarse comisiones y seguros para conocer el costo real.',
      'En préstamos de cuota fija (sistema francés), la carga de intereses es mayor al principio del plazo y desciende a medida que se amortiza el capital.',
      'El Valor Presente Neto (VPN) mide directamente la creación de valor en unidades monetarias actuales y supera limitaciones técnicas de la TIR.',
    ],
    practicalExercise: {
      prompt:
        'Inviertes USD 2.000 en un certificado hipotético que ofrece una tasa efectiva anual fija del 5 % con capitalización anual durante 3 años, sin retiros ni impuestos. ¿Cuál será el valor futuro (VF) acumulado al finalizar el tercer año? (Redondea a dos decimales).',
      inputLabel: 'Valor futuro (VF)',
      unit: 'USD',
      expectedValue: 2315.25,
      tolerance: 0.5,
      hint: 'Aplica la fórmula de interés compuesto VF = VP × (1 + i)^n con VP = 2.000, i = 0,05 y n = 3.',
      solutionSteps: [
        'Escribimos la fórmula de interés compuesto: VF = 2.000 × (1 + 0,05)^3.',
        'Calculamos el factor de capitalización: (1,05)^3 = 1,05 × 1,05 × 1,05 = 1,157625.',
        'Multiplicamos por el capital inicial: VF = 2.000 × 1,157625 = USD 2.315,25.',
      ],
    },
    quiz: [
      {
        id: 'q-06-1',
        question: '¿Qué banco ofrece el mayor rendimiento efectivo anual para un depósito a 1 año (sin comisiones ni impuestos)?',
        options: [
          'Banco A: 12 % nominal anual capitalizable anualmente.',
          'Banco B: 12 % nominal anual capitalizable semestralmente.',
          'Banco C: 12 % nominal anual capitalizable mensualmente.',
          'Los tres generan exactamente el mismo rendimiento efectivo anual.',
        ],
        correctIndex: 2,
        explanation:
          'A igual tasa nominal anual (12 %), mayor frecuencia de capitalización eleva la TEA: anual = 12,00 %, semestral = (1,06)^2 − 1 = 12,36 %, mensual = (1,01)^12 − 1 = 12,68 %.',
        conceptTag: 'TEA y capitalización',
      },
      {
        id: 'q-06-2',
        question: 'Si la tasa de descuento relevante es 10 % efectiva anual, ¿cuál es el valor presente exacto de recibir USD 1.210 dentro de 2 años?',
        options: [
          'USD 1.100',
          'USD 1.000',
          'USD 968',
          'USD 1.210',
        ],
        correctIndex: 1,
        explanation:
          'VP = 1.210 / (1 + 0,10)^2 = 1.210 / 1,21 = USD 1.000 exactos.',
        conceptTag: 'Valor presente',
      },
      {
        id: 'q-06-3',
        question: 'En un préstamo hipotecario con sistema de amortización francés (cuotas fijas), ¿cómo cambia la proporción de intereses y capital dentro de cada cuota con el paso del tiempo?',
        options: [
          'Al inicio se paga más capital y menos intereses, y al final casi todo es interés.',
          'La proporción entre interés y capital se mantiene idéntica en todas las cuotas.',
          'Al inicio una mayor porción cubre intereses y, conforme baja el saldo adeudado, una porción creciente amortiza capital.',
          'Los intereses solo se pagan en la última cuota junto con el capital.',
        ],
        correctIndex: 2,
        explanation:
          'Como los intereses de cada período se calculan sobre el saldo de capital pendiente, disminuyen mes a mes; al ser la cuota fija, la porción que reduce capital aumenta progresivamente.',
        conceptTag: 'Amortización francesa',
      },
      {
        id: 'q-06-4',
        question: 'Un proyecto requiere USD 10.000 hoy y tiene un Valor Presente Neto (VPN) igual a USD 0 usando una tasa de descuento del 9 % anual. ¿Cómo debe interpretarse este resultado?',
        options: [
          'El proyecto pierde dinero y debe rechazarse inmediatamente.',
          'El proyecto genera exactamente el rendimiento mínimo exigido del 9 % anual, recuperando la inversión y su costo de oportunidad.',
          'El proyecto no genera ningún flujo de caja futuro.',
          'La Tasa Interna de Retorno (TIR) del proyecto es 0 %.',
        ],
        correctIndex: 1,
        explanation:
          'Un VPN igual a cero significa que los flujos futuros descontados al 9 % igualan exactamente la inversión inicial: el proyecto rinde exactamente 9 % (su TIR es 9 %, cubriendo el costo de oportunidad).',
        conceptTag: 'VPN y TIR',
      },
    ],
    flashcards: [
      {
        id: 'fc-06-1',
        front: '¿Cómo se convierte una tasa nominal anual (j) con m capitalizaciones al año en Tasa Efectiva Anual (TEA)?',
        back: 'TEA = (1 + j / m)^m − 1. Primero se divide j entre m para hallar la tasa periódica y luego se capitaliza m veces.',
        tag: 'TEA',
      },
      {
        id: 'fc-06-2',
        front: '¿Cuál es la diferencia fundamental entre interés simple e interés compuesto?',
        back: 'En el interés simple el interés se calcula siempre sobre el capital original; en el compuesto los intereses de cada período se suman al capital y generan nuevos intereses.',
        tag: 'Interés compuesto',
      },
      {
        id: 'fc-06-3',
        front: '¿Cuándo conviene aceptar un proyecto independiente según el criterio del VPN?',
        back: 'Cuando VPN > 0 (descontando al costo de oportunidad apropiado para su riesgo), pues indica creación neta de valor económico en unidades monetarias de hoy.',
        tag: 'VPN',
      },
      {
        id: 'fc-06-4',
        front: '¿Qué limitaciones clave tiene la TIR frente al VPN?',
        back: 'Asume implícitamente reinversión de flujos intermedios a la propia TIR, puede tener múltiples valores con flujos no convencionales y puede elegir mal entre proyectos mutuamente excluyentes de distinta escala.',
        tag: 'TIR',
      },
    ],
    references: [
      {
        author: 'Richard A. Brealey, Stewart C. Myers y Franklin Allen',
        year: '2020',
        title: 'Principios de finanzas corporativas (13.ª ed.)',
        publisherOrSource: 'McGraw-Hill',
        note: 'Capítulos 2 y 5: valor del dinero en el tiempo, anualidades, VPN y comparación crítica con la TIR.',
      },
      {
        author: 'Stephen A. Ross, Randolph W. Westerfield y Bradford D. Jordan',
        year: '2019',
        title: 'Fundamentos de finanzas corporativas (12.ª ed.)',
        publisherOrSource: 'McGraw-Hill',
        note: 'Desarrollo paso a paso de tasas efectivas, amortización de créditos y presupuesto de capital.',
      },
      {
        author: 'CFA Institute',
        year: '2023',
        title: 'Quantitative Methods — CFA Program Curriculum Level I',
        publisherOrSource: 'CFA Institute',
        note: 'Estándar profesional internacional para tasas efectivas, anualidades y valuación de flujos descontados.',
      },
    ],
    academicNote:
      'Las fórmulas de matemáticas financieras suponen tasas conocidas, reinversión sin fricciones y flujos deterministas. En los mercados financieros reales las rentabilidades fluctúan y conllevan riesgo de pérdida de capital; nunca deben proyectarse tablas de interés compuesto constante como garantías de retorno. Asimismo, comisiones, seguros obligatorios y retenciones fiscales sobre intereses dependen de la regulación vigente en cada país.',
  },

  // =========================================================================
  // MÓDULO 7: CONTABILIDAD BÁSICA Y AVANZADA
  // =========================================================================
  {
    id: 'mod-07',
    number: 7,
    title: 'Contabilidad básica y avanzada',
    shortTitle: 'Contabilidad',
    level: 'Intermedio',
    track: 'Finanzas Personales y Contabilidad',
    estimatedMinutes: 55,
    prerequisites: ['mod-05', 'mod-06'],
    relatedLab: 'wall-street',
    objectives: [
      'Aplicar la ecuación contable fundamental (Activo = Pasivo + Patrimonio), la partida doble y la diferencia crítica entre base de devengo y base de efectivo.',
      'Interpretar e interrelacionar los tres estados financieros básicos: Estado de Situación Financiera, Estado de Resultados y Estado de Flujos de Efectivo.',
      'Analizar partidas avanzadas clave para inversionistas y directivos: depreciación, valoración de inventarios bajo NIIF, capital de trabajo y reconocimiento de ingresos.',
      'Calcular razones esenciales de liquidez y rentabilidad (razón corriente, endeudamiento y ROE) y evaluar la calidad de las utilidades comparando beneficio neto con flujo operativo.',
    ],
    sections: [
      {
        heading: 'La ecuación contable, partida doble y el principio de devengo',
        paragraphs: [
          'La contabilidad financiera es el lenguaje estandarizado con el que las empresas miden y comunican su realidad económica a propietarios, acreedores, inversionistas y autoridades, siguiendo marcos técnicos como las Normas Internacionales de Información Financiera (NIIF / IFRS) —adoptadas ampliamente en Latinoamérica y Europa— o los US GAAP en Estados Unidos. Su piedra angular es la ecuación contable: Activo = Pasivo + Patrimonio. Todo recurso económico controlado por la empresa (Activo) ha sido financiado necesariamente o por terceros acreedores (Pasivo) o por aportes y utilidades acumuladas de los dueños (Patrimonio).',
          'Para preservar ese equilibrio en cada operación se utiliza el sistema de «partida doble», sistematizado por Luca Pacioli en 1494: toda transacción afecta simultáneamente al menos dos cuentas de manera que la suma de débitos iguala siempre a la suma de créditos. Si una empresa compra una máquina de USD 10.000 financiándola con un préstamo bancario, aumentan los Activos (+USD 10.000) y aumentan los Pasivos (+USD 10.000), manteniendo intacta la igualdad.',
          'El concepto más importante —y el que más confunde a los principiantes— es el «principio de devengo» (o causación): los ingresos se reconocen cuando se entrega el bien o se presta el servicio (cuando se ganan), y los gastos cuando se incurren para generar esos ingresos, independientemente de cuándo entra o sale el efectivo del banco. Por eso una empresa con ventas crecientes a crédito puede reportar utilidades contables positivas y aun así declararse insolvente si sus clientes no le pagan a tiempo para cubrir su nómina y proveedores.',
        ],
        keyTakeaway:
          'Utilidad contable no equivale a efectivo en caja: el principio de devengo registra el hecho económico, pero la supervivencia diaria de la empresa depende de su liquidez real.',
      },
      {
        heading: 'Los tres estados financieros y su integración técnica',
        paragraphs: [
          'Los tres estados financieros principales funcionan como un sistema integrado e inseparable. El «Estado de Situación Financiera» (Balance General) es una fotografía en una fecha específica (por ejemplo, al 31 de diciembre): clasifica Activos en corrientes (efectivo, cuentas por cobrar, inventarios realizables en hasta 12 meses) y no corrientes (propiedades, planta, equipo e intangibles), frente a Pasivos corrientes y no corrientes y Patrimonio.',
          'El «Estado de Resultados» es la película del desempeño económico durante un período: parte de los Ingresos por ventas, resta el Costo de ventas para obtener la Utilidad Bruta, deduce gastos administrativos, de ventas y depreciación para hallar la Utilidad Operativa (EBIT), incorpora ingresos/gastos financieros e impuestos y llega a la Utilidad Neta. Esa Utilidad Neta (menos los dividendos pagados) fluye hacia el Balance General incrementando las utilidades retenidas del Patrimonio.',
          'El «Estado de Flujos de Efectivo» reconcilia el resultado contable con el dinero real que entró y salió de las cuentas bancarias, clasificado en tres bloques: Actividades de Operación (efectivo generado por el negocio central), Actividades de Inversión (compra o venta de activos fijos/CAPEX e inversiones) y Actividades de Financiamiento (préstamos recibidos/pagados, emisión de acciones y dividendos). El efectivo final reportado en este estado debe coincidir exactamente con la partida de efectivo del Balance General.',
        ],
        keyTakeaway:
          'Balance, Estado de Resultados y Flujo de Efectivo están matemáticamente enlazados; analizar uno sin revisar los otros dos deja puntos ciegos críticos.',
      },
      {
        heading: 'Contabilidad avanzada: depreciación, inventarios, capital de trabajo y calidad de utilidades',
        paragraphs: [
          'En el análisis avanzado, varias reglas contables alteran significativamente las utilidades reportadas sin cambiar de inmediato el efectivo. La «depreciación» (y la amortización para intangibles) distribuye sistemáticamente el costo de un activo productivo a lo largo de su vida útil: es un gasto no monetario en el Estado de Resultados que reduce la utilidad contable y suele reducir la carga tributaria (escudo fiscal según normativa local), pero la salida de efectivo ocurrió cuando se compró el activo (CAPEX). Por ello, al calcular el Flujo de Efectivo Operativo por el método indirecto, la depreciación se vuelve a sumar a la utilidad neta.',
          'Otra área sensible es la valoración de inventarios y el capital de trabajo. Bajo NIIF (NIC 2), las empresas pueden valorar inventarios por identificación específica, método PEPS/FIFO (primeras entradas, primeras salidas) o costo promedio ponderado; el método UEPS/LIFO está prohibido bajo NIIF (aunque sigue permitido bajo US GAAP). En contextos inflacionarios, el método elegido cambia el costo de ventas y la utilidad bruta reportada. A su vez, el Capital de Trabajo Neto (Activo Corriente − Pasivo Corriente) refleja el oxígeno operativo de corto plazo: si las cuentas por cobrar o inventarios crecen mucho más rápido que las ventas, absorben efectivo y alertan sobre problemas comerciales o de cobranza.',
          'Finalmente, el análisis financiero evalúa razones como la Razón Corriente (liquidez), Deuda/Patrimonio (solvencia) y el ROE (Utilidad Neta / Patrimonio Promedio). Descomponer el ROE (enfoque DuPont: Margen Neto × Rotación de Activos × Apalancamiento Financiero) permite comprobar si una alta rentabilidad proviene de excelencia operativa o de endeudamiento riesgoso. Como regla de oro sobre «calidad de las utilidades», conviene verificar que, a lo largo de varios años, el Flujo de Efectivo Operativo respalde consistentemente la Utilidad Neta.',
        ],
        keyTakeaway:
          'Comprender partidas no monetarias, valoración de inventarios, capital de trabajo y la relación entre flujo operativo y utilidad neta permite detectar tanto negocios sólidos como señales tempranas de fragilidad contable.',
      },
    ],
    definitions: [
      {
        term: 'Principio de devengo (causación)',
        definition:
          'Base contable según la cual ingresos y gastos se reconocen en el período en que ocurren económicamente, con independencia de cuándo se cobran o pagan en efectivo.',
        category: 'Normativa Contable',
      },
      {
        term: 'Depreciación',
        definition:
          'Asignación sistemática del costo depreciable de un activo fijo tangible a lo largo de su vida útil estimada; constituye un gasto contable que no implica salida de efectivo en ese período.',
        category: 'Contabilidad Avanzada',
      },
      {
        term: 'Capital de trabajo neto',
        definition:
          'Diferencia entre el Activo Corriente y el Pasivo Corriente de una empresa, que mide su colchón financiero de corto plazo para operar y atender obligaciones próximas.',
        category: 'Análisis Financiero',
      },
      {
        term: 'Calidad de las utilidades',
        definition:
          'Grado en que las utilidades reportadas reflejan fielmente el desempeño económico recurrente de la empresa y se convierten en flujo de efectivo operativo sostenible.',
        category: 'Análisis de Estados Financieros',
      },
    ],
    formulas: [
      {
        name: 'Ecuación contable fundamental y Capital de Trabajo Neto',
        expression: 'Activo = Pasivo + Patrimonio   |   Capital de Trabajo Neto = Activo Corriente − Pasivo Corriente',
        variables: [
          'Activo: Recursos económicos controlados de los que se esperan beneficios futuros.',
          'Pasivo: Obligaciones presentes surgidas de sucesos pasados.',
          'Patrimonio: Participación residual sobre los activos tras deducir todos los pasivos.',
          'Activo/Pasivo Corriente: Partidas realizables o exigibles dentro de los próximos 12 meses.',
        ],
        interpretation:
          'La ecuación contable verifica el equilibrio estructural del balance; el capital de trabajo positivo indica que los activos de corto plazo superan los pasivos inmediatos.',
        limitations:
          'Muchos activos figuran a costo histórico menos depreciación y no a valor de mercado actual. Además, un capital de trabajo elevado puede ocultar inventarios obsoletos o clientes morosos.',
      },
      {
        name: 'Razón Corriente y Rentabilidad sobre el Patrimonio (ROE)',
        expression: 'Razón Corriente = Activo Corriente / Pasivo Corriente   |   ROE = Utilidad Neta / Patrimonio Promedio',
        variables: [
          'Utilidad Neta: Beneficio contable final atribuible a los accionistas en el período.',
          'Patrimonio Promedio: Promedio entre el patrimonio inicial y el patrimonio final del período.',
        ],
        interpretation:
          'La razón corriente evalúa cobertura de pagos de corto plazo (aunque el nivel saludable varía por sector); el ROE mide cuánto beneficio genera la empresa por cada dólar de capital contable de sus accionistas.',
        limitations:
          'Un ROE elevado puede estar inflado por un apalancamiento financiero excesivo (mucha deuda y poco patrimonio), lo que incrementa el riesgo de quiebra; siempre debe analizarse junto con endeudamiento, ROA y flujo de efectivo.',
      },
    ],
    numericalExample: {
      title: 'Conexión entre Utilidad Neta y Flujo de Efectivo Operativo (Andina Tech S.A.)',
      scenario:
        'En un ejercicio ilustrativo ficticio, la empresa Andina Tech S.A. factura USD 500.000 (USD 440.000 cobrados al contado y USD 60.000 aún en Cuentas por Cobrar). Sus egresos del año son: Costo de ventas pagado en efectivo USD 260.000, gastos operativos pagados en efectivo USD 100.000, depreciación (gasto no monetario) USD 30.000 e impuestos pagados USD 27.500 (tasa ilustrativa del 25 % sobre la utilidad antes de impuestos).',
      steps: [
        'Construimos el Estado de Resultados: Ingresos (500.000) − Costo de ventas (260.000) = Utilidad Bruta de USD 240.000.',
        'Restamos gastos operativos (100.000) y depreciación (30.000): Utilidad Operativa (EBIT) = 240.000 − 130.000 = USD 110.000.',
        'Calculamos impuestos (25 % × 110.000 = USD 27.500) y obtenemos Utilidad Neta = 110.000 − 27.500 = USD 82.500.',
        'Calculamos el Flujo de Efectivo Operativo (método indirecto): Utilidad Neta (82.500) + Depreciación no monetaria (30.000) − Aumento en Cuentas por Cobrar (60.000) = USD 52.500.',
        'Verificamos por método directo (caja real): Cobros (440.000) − Pagos de costo de ventas (260.000) − Pagos operativos (100.000) − Impuestos pagados (27.500) = USD 52.500.',
      ],
      result: 'Utilidad Neta = USD 82.500; Flujo de Efectivo Operativo = USD 52.500 (brecha de USD 30.000 explicada por +30.000 de depreciación y −60.000 en cuentas por cobrar).',
      insight:
        'Aunque la empresa fue rentable contablemente, las ventas fiadas absorbieron USD 60.000 de caja; si no gestiona su cobranza, crecer en ventas puede paradójicamente asfixiar su tesorería.',
    },
    chartConfig: {
      title: 'Puente de resultados y flujo operativo de Andina Tech S.A. (ilustrativo)',
      subtitle: 'Comparación de métricas del Estado de Resultados frente al Flujo Operativo (miles de USD)',
      kind: 'bar',
      primaryLabel: 'Monto en miles de USD',
      unit: 'miles USD',
      dataNote:
        'Serie ilustrativa sintética correspondiente al ejemplo numérico de la empresa ficticia Andina Tech S.A. Destaca la brecha entre EBITDA (140), Utilidad Neta (82,5) y Flujo Operativo real (52,5).',
      points: [
        { label: 'Ingresos', value: 500 },
        { label: 'Utilidad Bruta', value: 240 },
        { label: 'EBITDA', value: 140 },
        { label: 'EBIT', value: 110 },
        { label: 'Utilidad Neta', value: 82.5 },
        { label: 'Flujo Operativo', value: 52.5 },
      ],
    },
    analogy:
      'Si una empresa fuera un automóvil en viaje, el Balance General es la ficha técnica en un instante (valor del vehículo, combustible en el tanque y deuda pendiente), el Estado de Resultados mide el rendimiento promedio del recorrido y el Flujo de Efectivo es el nivel real de gasolina: puedes tener un auto costoso y eficiente, pero si te quedas sin combustible líquido el motor se detiene.',
    caseStudy: {
      title: 'El colapso contable de WorldCom: capitalización indebida de gastos operativos',
      classification: 'Caso histórico documentado',
      periodOrContext: 'Estados Unidos, 2001–2002 (hecho histórico documentado)',
      narrative:
        'Entre 2001 y el primer trimestre de 2002, el gigante de telecomunicaciones WorldCom ocultó el deterioro de su negocio reclasificando fraudulentamente miles de millones de dólares de costos recurrentes de acceso a redes locales (line costs) como inversiones de capital (CAPEX) en el Balance General en vez de reconocerlos como gastos operativos en el Estado de Resultados. Esta manipulación infló artificialmente el EBITDA y convirtió pérdidas operativas reales en supuestas ganancias, aunque el flujo de caja libre seguía deteriorándose. Tras una auditoría interna liderada por Cynthia Cooper y la intervención de la SEC en 2002, WorldCom se declaró en bancarrota —en aquel momento la mayor de la historia estadounidense— y el escándalo, sumado al de Enron, precipitó la aprobación de la Ley Sarbanes-Oxley (julio de 2002) para endurecer los controles internos y la responsabilidad ejecutiva.',
      lessons: [
        'Reclasificar gastos corrientes como activos infla temporalmente la utilidad contable y el EBITDA, pero nunca genera efectivo adicional real.',
        'Contrastar la utilidad reportada contra el flujo de efectivo operativo y el flujo de caja libre es una defensa indispensable para analistas e inversionistas.',
        'La calidad del gobierno corporativo y la independencia de auditoría son pilares esenciales para la integridad de los mercados.',
      ],
    },
    commonMistakes: [
      'Tratar la depreciación como una salida de efectivo anual o creer que el EBITDA es sinónimo de flujo de caja libre (el EBITDA ignora impuestos, intereses, capital de trabajo e inversiones de mantenimiento CAPEX).',
      'Interpretar que un ROE alto garantiza automáticamente una empresa sólida, sin revisar si proviene de deuda excesiva que eleva el riesgo financiero.',
      'Asumir que una razón corriente menor a 2 siempre indica crisis: modelos de negocio con cobro al contado y rotación rápida (como supermercados) operan sanamente con razones corrientes menores que industrias pesadas.',
    ],
    summary: [
      'La ecuación contable (Activo = Pasivo + Patrimonio), la partida doble y el principio de devengo estructuran toda la información financiera moderna.',
      'El Balance General, el Estado de Resultados y el Estado de Flujos de Efectivo están integrados y deben leerse de forma conjunta.',
      'Partidas como depreciación, valoración de inventarios (PEPS/promedio ponderado bajo NIIF) y variaciones del capital de trabajo explican por qué la utilidad neta difiere del efectivo operativo.',
      'Las razones financieras (liquidez, solvencia y ROE) cobran verdadero sentido cuando se comparan dentro del mismo sector y se contrastan con la generación real de caja.',
    ],
    practicalExercise: {
      prompt:
        'Al cierre del año, una empresa reporta Activos Totales por USD 480.000 (de los cuales USD 180.000 son Activos Corrientes) y Pasivos Totales por USD 280.000 (de los cuales USD 120.000 son Pasivos Corrientes). Su Utilidad Neta anual fue de USD 36.000 y su Patrimonio inicial era igual al Patrimonio final. Calcula el ROE (Rentabilidad sobre el Patrimonio) expresado en porcentaje (%).',
      inputLabel: 'ROE (Rentabilidad sobre el Patrimonio)',
      unit: '%',
      expectedValue: 18,
      tolerance: 0.1,
      hint: 'Primero calcula el Patrimonio Total con la ecuación contable (Activos Totales − Pasivos Totales) y luego divide la Utilidad Neta entre ese Patrimonio multiplicando por 100.',
      solutionSteps: [
        'Aplicamos la ecuación contable fundamental usando los totales: Patrimonio = Activos Totales − Pasivos Totales = 480.000 − 280.000 = USD 200.000.',
        'Como el patrimonio inicial y final son iguales, el Patrimonio Promedio es USD 200.000 (los montos corrientes sirven para liquidez, no para calcular el ROE).',
        'Calculamos el ROE: (36.000 / 200.000) × 100 = 0,18 × 100 = 18 %.',
      ],
    },
    quiz: [
      {
        id: 'q-07-1',
        question: 'Una empresa presta un servicio de consultoría en diciembre por USD 15.000 y acuerda con el cliente cobrar la factura en febrero del año siguiente. Bajo el principio contable de devengo, ¿cuándo se reconoce el ingreso?',
        options: [
          'En febrero, únicamente cuando el dinero ingresa en la cuenta bancaria.',
          'En diciembre, cuando se prestó el servicio, registrando paralelamente una Cuenta por Cobrar en el Activo.',
          'Mitad en diciembre y mitad en febrero por criterio de prudencia.',
          'No se registra en ningún estado financiero hasta pagar los impuestos del siguiente año.',
        ],
        correctIndex: 1,
        explanation:
          'Bajo devengo, el ingreso se reconoce cuando se cumple la obligación de desempeño (diciembre), creando un activo (Cuenta por Cobrar) que luego se convierte en efectivo al cobrarse en febrero.',
        conceptTag: 'Principio de devengo',
      },
      {
        id: 'q-07-2',
        question: 'En el cálculo del Flujo de Efectivo Operativo mediante el método indirecto, ¿cómo se ajustan la depreciación del período y un aumento en las Cuentas por Cobrar?',
        options: [
          'Se resta la depreciación y se suma el aumento en Cuentas por Cobrar.',
          'Se suma la depreciación (gasto no monetario) y se resta el aumento en Cuentas por Cobrar (ventas no cobradas aún).',
          'Se suman ambos conceptos a la utilidad neta.',
          'Ninguno de los dos afecta el flujo de efectivo operativo.',
        ],
        correctIndex: 1,
        explanation:
          'La depreciación redujo la utilidad neta sin sacar efectivo, por lo que se suma de vuelta; un aumento en cuentas por cobrar representa ventas contabilizadas pero aún no cobradas en caja, por lo que se resta.',
        conceptTag: 'Flujo de efectivo',
      },
      {
        id: 'q-07-3',
        question: '¿Qué método de valoración de inventarios está prohibido por las Normas Internacionales de Información Financiera (NIIF / NIC 2), aunque sigue permitido bajo US GAAP?',
        options: [
          'PEPS (FIFO: primeras entradas, primeras salidas).',
          'Costo promedio ponderado.',
          'Identificación específica para bienes no intercambiables.',
          'UEPS (LIFO: últimas entradas, primeras salidas).',
        ],
        correctIndex: 3,
        explanation:
          'La NIC 2 prohíbe expresamente el método UEPS/LIFO bajo NIIF porque suele distorsionar el valor del inventario en el balance respecto de costos recientes; US GAAP sí lo permite bajo ciertas condiciones fiscales.',
        conceptTag: 'Normativa NIIF e inventarios',
      },
      {
        id: 'q-07-4',
        question: 'Si una empresa exhibe durante tres años consecutivos una Utilidad Neta creciente pero un Flujo de Efectivo Operativo sistemáticamente negativo debido a cuentas por cobrar e inventarios desbordados, ¿qué señala principalmente este patrón?',
        options: [
          'Una excelente calidad de utilidades y liquidez sobrante.',
          'Una señal de alerta sobre baja calidad de utilidades, posibles problemas de cobranza o reconocimiento agresivo de ingresos.',
          'Que la empresa no tiene pasivos financieros ni costos fijos.',
          'Que el Estado de Flujos de Efectivo está necesariamente mal sumado.',
        ],
        correctIndex: 1,
        explanation:
          'Una divergencia persistente donde las ganancias contables no se traducen en efectivo operativo es una bandera roja clásica de estrés de capital de trabajo o prácticas contables agresivas.',
        conceptTag: 'Calidad de utilidades',
      },
    ],
    flashcards: [
      {
        id: 'fc-07-1',
        front: '¿Cuál es la ecuación contable fundamental y qué representa cada término?',
        back: 'Activo = Pasivo + Patrimonio. Activos son recursos controlados; Pasivos son obligaciones con terceros; Patrimonio es la participación residual de los propietarios.',
        tag: 'Ecuación contable',
      },
      {
        id: 'fc-07-2',
        front: '¿Por qué la depreciación se suma de nuevo al calcular el Flujo de Efectivo Operativo por el método indirecto?',
        back: 'Porque la depreciación se restó al calcular la Utilidad Neta como gasto contable, pero no implicó salida de efectivo durante ese año (la salida ocurrió al comprar el activo en CAPEX).',
        tag: 'Depreciación y flujo',
      },
      {
        id: 'fc-07-3',
        front: '¿Cómo se descompone el ROE en el análisis DuPont de tres factores?',
        back: 'ROE = Margen Neto (Utilidad Neta / Ventas) × Rotación de Activos (Ventas / Activos) × Multiplicador de Apalancamiento (Activos / Patrimonio).',
        tag: 'Razones financieras',
      },
      {
        id: 'fc-07-4',
        front: '¿Cómo conecta el Estado de Resultados con el Balance General?',
        back: 'La Utilidad Neta del período menos los dividendos declarados se traslada al Patrimonio del Balance General mediante la cuenta de Utilidades Retenidas.',
        tag: 'Integración contable',
      },
    ],
    references: [
      {
        author: 'Charles T. Horngren, Walter T. Harrison Jr. y M. Suzanne Oliver',
        year: '2010',
        title: 'Contabilidad (8.ª ed.)',
        publisherOrSource: 'Pearson Educación',
        note: 'Manual universitario clásico de ciclo contable, partida doble, inventarios, depreciación y estados financieros.',
      },
      {
        author: 'International Accounting Standards Board (IASB) — IFRS Foundation',
        year: '2023',
        title: 'Normas Internacionales de Información Financiera (NIIF / IFRS): Marco Conceptual, NIC 1, NIC 2 y NIC 7',
        publisherOrSource: 'IFRS Foundation',
        note: 'Marco normativo oficial de presentación de estados financieros, inventarios y flujos de efectivo.',
      },
      {
        author: 'CFA Institute',
        year: '2023',
        title: 'Financial Statement Analysis — CFA Program Curriculum Level I',
        publisherOrSource: 'CFA Institute',
        note: 'Referencia avanzada sobre calidad de utilidades, comparación NIIF vs. US GAAP y análisis de razones.',
      },
    ],
    academicNote:
      'Las normas contables (NIIF/IFRS vigentes en la mayoría de países latinoamericanos —incluido Ecuador bajo supervisión de la Superintendencia de Compañías— frente a US GAAP en Estados Unidos) presentan diferencias técnicas relevantes (como la prohibición de UEPS/LIFO en NIIF o reglas de deterioro). Asimismo, la contabilidad financiera difiere de la contabilidad tributaria: tasas de impuesto a la renta, vidas útiles deducibles y obligaciones formales varían según la legislación fiscal vigente de cada jurisdicción.',
  },
];
