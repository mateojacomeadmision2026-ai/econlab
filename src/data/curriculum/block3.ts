import type { CurriculumModule } from '../../types';

export const block3Modules: CurriculumModule[] = [
  // =========================================================================
  // MÓDULO 15: GESTIÓN DE PORTAFOLIOS
  // =========================================================================
  {
    id: 'mod-15',
    number: 15,
    title: 'Gestión de portafolios',
    shortTitle: 'Gestión de Portafolios',
    level: 'Intermedio',
    track: 'Banca, Mercados e Inversión',
    estimatedMinutes: 40,
    prerequisites: ['mod-14'],
    relatedLab: 'stock-market',
    objectives: [
      'Explicar por qué el riesgo y el rendimiento deben evaluarse a nivel de portafolio completo y no de forma aislada por cada activo.',
      'Aplicar los principios de la Teoría Moderna de Portafolios (Markowitz), la covarianza y la correlación para diseñar carteras diversificadas.',
      'Calcular e interpretar el Ratio de Sharpe y distinguir entre riesgo sistemático (no diversificable) y riesgo idiosincrático (diversificable).',
      'Diseñar una política disciplinada de asignación de activos y rebalanceo considerando costes de transacción, horizonte temporal y fiscalidad.',
    ],
    sections: [
      {
        heading: '1. De activos aislados a carteras: la Teoría Moderna de Portafolios',
        paragraphs: [
          'Cuando una persona comienza a invertir, suele hacerse una pregunta intuitiva pero incompleta: «¿cuál es el mejor activo individual para comprar hoy?». Sin embargo, en finanzas modernas el verdadero foco no es un activo aislado, sino la interacción entre todos los activos que componen una cartera o portafolio. En 1952, Harry Markowitz demostró formalmente que dos inversiones riesgosas combinadas pueden producir un portafolio menos volátil que el promedio ponderado de sus riesgos individuales, siempre que sus precios no se muevan de forma perfectamente sincronizada.',
          'Para entender por qué ocurre este fenómeno desde cero, es necesario separar dos tipos de riesgo. El riesgo idiosincrático (o específico) proviene de eventos propios de una empresa o sector concreto, como la pérdida de un contrato clave o un fallo de gestión; este riesgo puede reducirse drásticamente al combinar decenas de emisores y sectores distintos. En cambio, el riesgo sistemático (o de mercado) obedece a fuerzas macroeconómicas amplias —como recesiones globales, choques inflacionarios o subidas abruptas de tasas de interés— que afectan simultáneamente a casi todos los activos riesgosos y no desaparece por añadir más acciones del mismo mercado.',
          'La pieza matemática que gobierna la diversificación es la correlación (ρ), un número entre −1 y +1 que mide cómo se mueven conjuntamente dos activos. Si ρ = +1, ambos suben y bajan al unísono y diversificar entre ellos no reduce la volatilidad. Si ρ < +1 (especialmente si es cercana a cero o negativa), las caídas temporales de un activo se ven amortiguadas por la estabilidad o ganancia del otro. Al trazar todas las combinaciones posibles de activos según su rendimiento esperado y su volatilidad, surge la frontera eficiente: el conjunto de portafolios que ofrecen el mayor rendimiento esperado para cada nivel dado de riesgo.',
        ],
        keyTakeaway:
          'Un activo riesgoso por sí solo puede reducir el riesgo total de un portafolio si mantiene baja correlación con el resto de la cartera.',
      },
      {
        heading: '2. Asignación estratégica de activos, falsa diversificación y Ratio de Sharpe',
        paragraphs: [
          'La decisión más influyente en el comportamiento de una cartera a largo plazo es la asignación estratégica de activos: qué proporción del capital se destina a grandes clases de activos con motores económicos distintos, como renta variable global (acciones), renta fija de alta calidad (bonos soberanos o corporativos de grado de inversión), liquidez en instrumentos del mercado monetario y, opcionalmente, bienes raíces o activos indexados a la inflación. Esta distribución debe reflejar el horizonte temporal del inversionista, su capacidad financiera real para soportar caídas sin vender en pánico y su tolerancia psicológica a la volatilidad.',
          'Un error sumamente frecuente entre principiantes es caer en la «falsa diversificación»: comprar quince acciones distintas que pertenecen al mismo sector (por ejemplo, software tecnológico) o al mismo país. Aunque el extracto muestre muchos símbolos diferentes, todas responden a los mismos factores económicos y caen al mismo tiempo. La diversificación genuina exige cruzar clases de activos, geografías, sectores y factores de riesgo, muchas veces de forma eficiente y de bajo coste mediante fondos indexados o ETF ampliamente diversificados.',
          'Para comparar objetivamente si el rendimiento adicional de una cartera compensa el riesgo asumido, William Sharpe propuso en 1966 el Ratio de Sharpe. Este indicador mide el exceso de rendimiento obtenido por encima de la tasa libre de riesgo (por ejemplo, letras del Tesoro de corto plazo en la misma moneda) dividido por la volatilidad total del portafolio. Un portafolio con mayor rendimiento absoluto no es necesariamente superior si requirió asumir una volatilidad desproporcionada; la eficiencia de cartera se evalúa siempre en términos ajustados por riesgo.',
        ],
        keyTakeaway:
          'Diversificar de verdad significa combinar fuentes distintas de riesgo económico y evaluar resultados por unidad de riesgo (Ratio de Sharpe), no solo por rendimiento bruto.',
      },
      {
        heading: '3. Horizonte temporal, rebalanceo disciplinado y fricciones reales',
        paragraphs: [
          'Incluso la mejor asignación inicial se desajusta con el paso del tiempo porque los activos crecen a ritmos diferentes. Imagina una cartera diseñada con 60% en acciones y 40% en bonos: tras varios años de mercado alcista bursátil, las acciones pueden pasar a representar el 75% del total. Sin que el inversionista haya tomado ninguna decisión consciente, su portafolio ahora asume mucho más riesgo bursátil del planeado y queda expuesto a una caída severa justo antes de necesitar el dinero.',
          'El rebalanceo consiste en restaurar periódicamente los pesos objetivo, ya sea por calendario (por ejemplo, una vez al año) o por bandas de tolerancia (por ejemplo, cuando una clase de activo se desvía más de ±5 puntos porcentuales de su peso meta). En la práctica, el rebalanceo impone disciplina contracíclica automática: vende parcialmente lo que ha subido de peso (relativamente caro) y aporta hacia lo que ha quedado rezagado (relativamente barato), evitando decisiones impulsivas dictadas por la euforia o el miedo.',
          'No obstante, en los mercados reales existen fricciones que los modelos teóricos sencillos omiten: comisiones de corretaje, diferenciales entre precio de compra y venta (bid-ask spread), costes anuales de gestión de fondos (TER) e impuestos sobre ganancias de capital realizadas al vender. Por ello, los gestores prudentes suelen rebalancear en primer lugar dirigiendo los nuevos aportes de ahorro hacia los activos infraponderados, reduciendo ventas innecesarias y costes fiscales. Recuerda siempre que el tratamiento tributario de ganancias y dividendos depende de la legislación vigente de cada país y está sujeto a reformas.',
        ],
        keyTakeaway:
          'El rebalanceo mantiene el nivel de riesgo alineado con tu plan financiero, pero debe ejecutarse vigilando comisiones, costes de fondos e impacto fiscal.',
      },
    ],
    definitions: [
      {
        term: 'Frontera eficiente',
        definition:
          'Conjunto de portafolios óptimos que, según el modelo de media-varianza de Markowitz, ofrecen el máximo rendimiento esperado para cada nivel dado de volatilidad o el mínimo riesgo para cada rendimiento esperado.',
        category: 'Gestión de Portafolios',
      },
      {
        term: 'Correlación (ρ)',
        definition:
          'Medida estadística acotada entre −1 y +1 que cuantifica el grado y dirección en que los rendimientos de dos activos se mueven conjuntamente. Valores menores que +1 habilitan beneficios de diversificación.',
        category: 'Gestión de Portafolios',
      },
      {
        term: 'Rebalanceo de portafolio',
        definition:
          'Proceso sistemático de ajustar las ponderaciones de los activos de una cartera para devolverlas a su asignación objetivo original y mantener controlado el perfil de riesgo.',
        category: 'Gestión de Portafolios',
      },
      {
        term: 'Ratio de Sharpe',
        definition:
          'Indicador de desempeño ajustado por riesgo que calcula el rendimiento excedente de un portafolio sobre la tasa libre de riesgo por cada unidad de volatilidad (desviación estándar) asumida.',
        category: 'Gestión de Portafolios',
      },
    ],
    formulas: [
      {
        name: 'Rendimiento esperado y volatilidad de un portafolio de dos activos',
        expression:
          'E(Rp) = w1·E(R1) + w2·E(R2)   |   σp = √(w1²·σ1² + w2²·σ2² + 2·w1·w2·ρ12·σ1·σ2)',
        variables: [
          'w1, w2: pesos o proporciones invertidas en cada activo (w1 + w2 = 1)',
          'E(R1), E(R2): rendimientos esperados anuales de cada activo',
          'σ1, σ2: desviaciones estándar (volatilidades) anuales de cada activo',
          'ρ12: coeficiente de correlación entre los rendimientos de ambos activos (−1 ≤ ρ12 ≤ +1)',
        ],
        interpretation:
          'Mientras el rendimiento del portafolio es un promedio lineal ponderado exacto, su volatilidad σp es estrictamente menor que el promedio ponderado de volatilidades siempre que ρ12 < +1.',
        limitations:
          'El modelo presupone rendimientos normalmente distribuidos y correlaciones estables; en crisis sistémicas agudas las correlaciones entre activos riesgosos suelen dispararse hacia +1, erosionando temporalmente la diversificación.',
      },
      {
        name: 'Ratio de Sharpe',
        expression: 'Sharpe = (Rp − Rf) / σp',
        variables: [
          'Rp: rendimiento anualizado del portafolio',
          'Rf: tasa libre de riesgo en el mismo horizonte y moneda',
          'σp: desviación estándar anualizada de los rendimientos del portafolio',
        ],
        interpretation:
          'Indica cuántos puntos porcentuales de rendimiento excedente genera el portafolio por cada punto porcentual de volatilidad total asumida. A mayor valor positivo, mayor eficiencia riesgo-rendimiento histórica.',
        limitations:
          'Penaliza por igual la volatilidad alcista que la bajista, es sensible a la ventana temporal elegida y puede sobreestimar la seguridad de activos ilíquidos o con pérdidas extremas poco frecuentes (colas pesadas).',
      },
    ],
    numericalExample: {
      title: 'Efecto matemático de la diversificación en un portafolio 60/40 ilustrativo',
      scenario:
        'Un inversionista construye un portafolio hipotético (caso ilustrativo sintético) con 60% en acciones globales (E(R1) = 9.0%, σ1 = 16.0%) y 40% en bonos soberanos de alta calidad (E(R2) = 4.5%, σ2 = 5.0%). La correlación estimada entre ambos es ρ12 = 0.10 y la tasa libre de riesgo es Rf = 3.0%.',
      steps: [
        'Calculamos el rendimiento esperado del portafolio: E(Rp) = 0.60 × 9.0% + 0.40 × 4.5% = 5.40% + 1.80% = 7.20%.',
        'Calculamos el primer término de varianza (acciones): w1²·σ1² = 0.60² × 0.16² = 0.36 × 0.0256 = 0.009216.',
        'Calculamos el segundo término de varianza (bonos): w2²·σ2² = 0.40² × 0.05² = 0.16 × 0.0025 = 0.000400.',
        'Calculamos el término de covarianza: 2·w1·w2·ρ12·σ1·σ2 = 2 × 0.60 × 0.40 × 0.10 × 0.16 × 0.05 = 0.000384.',
        'Sumamos la varianza total: σp² = 0.009216 + 0.000400 + 0.000384 = 0.010000. Al extraer la raíz cuadrada: σp = √0.010000 = 0.10 = 10.00%.',
        'Comparamos con el promedio simple de volatilidades (si ρ fuera +1): 0.60 × 16.0% + 0.40 × 5.0% = 11.60%. La baja correlación redujo la volatilidad en 1.60 puntos porcentuales.',
        'Calculamos los Ratios de Sharpe: Acciones solas = (9.0 − 3.0) / 16.0 = 0.375; Bonos solos = (4.5 − 3.0) / 5.0 = 0.300; Portafolio 60/40 = (7.20 − 3.00) / 10.00 = 0.420.',
      ],
      result:
        'Rendimiento esperado = 7.20% anual, volatilidad = 10.00% anual y Ratio de Sharpe = 0.42.',
      insight:
        'El portafolio 60/40 logra un Ratio de Sharpe (0.42) estrictamente superior tanto al de las acciones aisladas (0.375) como al de los bonos aislados (0.300), demostrando por qué la combinación mejora la eficiencia riesgo-rendimiento.',
    },
    chartConfig: {
      title: 'Frontera riesgo-rendimiento ilustrativa (Acciones / Bonos)',
      subtitle:
        'Evolución del rendimiento esperado frente a la volatilidad anual al variar la mezcla con correlación ρ = 0.10',
      kind: 'comparison',
      primaryLabel: 'Rendimiento esperado (%)',
      secondaryLabel: 'Volatilidad anual σ (%)',
      unit: '%',
      dataNote:
        'Serie ilustrativa sintética calculada mediante el modelo de media-varianza de Markowitz con dos activos hipotéticos (Acciones: E=9%, σ=16%; Bonos: E=4.5%, σ=5%; ρ=0.10). No representa rendimientos históricos ni garantiza resultados futuros.',
      points: [
        { label: '0/100', value: 4.5, secondaryValue: 5.0 },
        { label: '20/80', value: 5.4, secondaryValue: 5.37 },
        { label: '40/60', value: 6.3, secondaryValue: 7.33 },
        { label: '60/40', value: 7.2, secondaryValue: 10.0 },
        { label: '80/20', value: 8.1, secondaryValue: 12.94 },
        { label: '100/0', value: 9.0, secondaryValue: 16.0 },
      ],
    },
    analogy:
      'Construir un portafolio es como armar un equipo de fútbol profesional: si alineas a once delanteros estrella, quizá anotes goles espectaculares en partidos fáciles, pero te golearán en cuanto pierdas el balón. Combinar defensas, mediocampistas y delanteros con funciones complementarias produce un equipo mucho más sólido a lo largo de toda la temporada.',
    caseStudy: {
      title: 'El choque simultáneo de acciones y bonos en 2022: límites de las correlaciones históricas',
      classification: 'Caso histórico documentado',
      periodOrContext: 'Mercados financieros internacionales, enero–diciembre de 2022',
      narrative:
        'Durante casi dos décadas (2000–2020), marcadas por inflación baja y estable en las economías desarrolladas, los bonos soberanos de largo plazo solían subir cuando las bolsas caían, exhibiendo correlación negativa con la renta variable. Sin embargo, en 2022 un repunte inflacionario global llevó a bancos centrales como la Reserva Federal de Estados Unidos a elevar agresivamente su tasa objetivo (desde el rango de 0%–0.25% a inicios de 2022 hasta 4.25%–4.50% en diciembre de 2022). Ese choque de tasas golpeó al mismo tiempo el precio de los bonos y las valoraciones de las acciones: la correlación acciones-bonos se volvió positiva y las carteras tradicionales 60/40 sufrieron uno de sus peores años calendario en décadas.',
      lessons: [
        'Las correlaciones no son constantes físicas inmutables; cambian según el régimen macroeconómico (crecimiento frente a inflación).',
        'Incluso una cartera 60/40 bien diversificada puede registrar pérdidas relevantes en horizontes cortos; la diversificación amortigua riesgos pero nunca elimina la posibilidad de pérdidas.',
        'Incorporar reservas de liquidez de corto plazo o bonos de menor duración reduce la sensibilidad a subidas abruptas de tasas de interés.',
      ],
    },
    commonMistakes: [
      'Confundir cantidad de activos con diversificación real: poseer veinte acciones altamente correlacionadas dentro del mismo sector mantiene intacta la vulnerabilidad sectorial.',
      'Optimizar pesos mirando únicamente los ganadores de los últimos tres años (perseguir el rendimiento pasado), comprando activos tras fuertes subidas y elevando el riesgo del portafolio.',
      'Ignorar el efecto compuesto de las comisiones anuales de fondos activos y de la rotación excesiva, que merman de forma segura el rendimiento neto mientras la rentabilidad futura sigue siendo incierta.',
    ],
    summary: [
      'La Teoría Moderna de Portafolios demuestra que el riesgo de una cartera depende tanto de la volatilidad de cada activo como de las correlaciones entre ellos.',
      'La diversificación reduce el riesgo idiosincrático pero no elimina el riesgo sistemático de mercado.',
      'El Ratio de Sharpe permite comparar carteras por su exceso de rendimiento por unidad de volatilidad, aunque tiene límites ante distribuciones no normales.',
      'Una asignación estratégica coherente con tu horizonte, respaldada por rebalanceo disciplinado y costes bajos, supera con frecuencia a la búsqueda impulsiva de «acciones ganadoras».',
    ],
    practicalExercise: {
      prompt:
        'Un portafolio ilustrativo obtuvo un rendimiento anual de 11.4% con una volatilidad (desviación estándar) anual de 14.0%, mientras la tasa libre de riesgo fue de 3.0%. Calcula su Ratio de Sharpe (expresado como número decimal, por ejemplo 0.55).',
      inputLabel: 'Ratio de Sharpe',
      unit: 'ratio',
      expectedValue: 0.6,
      tolerance: 0.02,
      hint: 'Aplica Sharpe = (Rp − Rf) / σp usando porcentajes tanto en el numerador como en el denominador.',
      solutionSteps: [
        'Calculamos el rendimiento excedente sobre la tasa libre de riesgo: Rp − Rf = 11.4% − 3.0% = 8.4%.',
        'Dividimos entre la volatilidad anual del portafolio: 8.4% / 14.0% = 0.60.',
        'Interpretación: el portafolio generó 0.60 puntos porcentuales de exceso de retorno por cada 1% de volatilidad anual.',
      ],
    },
    quiz: [
      {
        id: 'q-15-1',
        question:
          'Si combinas dos activos riesgosos con pesos positivos en un portafolio, ¿en qué condición la volatilidad de la cartera será estrictamente menor que el promedio ponderado de sus volatilidades individuales?',
        options: [
          'Únicamente cuando la correlación entre ambos activos sea exactamente igual a −1.',
          'Siempre que el coeficiente de correlación entre ambos activos sea estrictamente menor que +1.',
          'Solo cuando ambos activos tengan exactamente el mismo rendimiento esperado.',
          'Nunca, porque la volatilidad de un portafolio es siempre el promedio lineal de sus componentes.',
        ],
        correctIndex: 1,
        explanation:
          'En la fórmula de varianza de cartera, solo cuando ρ = +1 la desviación estándar iguala al promedio ponderado w1·σ1 + w2·σ2. Para cualquier ρ < +1, el término de covarianza es menor y produce reducción de volatilidad por diversificación.',
        conceptTag: 'Diversificación y correlación',
      },
      {
        id: 'q-15-2',
        question:
          '¿Cuál de las siguientes situaciones ejemplifica mejor el riesgo sistemático (no diversificable dentro de un mismo mercado accionario)?',
        options: [
          'Un defecto de fabricación que obliga a una automotriz específica a retirar un modelo del mercado.',
          'La renuncia inesperada del director financiero de una cadena minorista regional.',
          'Una recesión global acompañada de un alza generalizada de tasas de interés por los bancos centrales.',
          'Un incendio en la planta principal de un fabricante de semiconductores.',
        ],
        correctIndex: 2,
        explanation:
          'Los eventos propios de una empresa (defectos, renuncias, siniestros) son riesgo idiosincrático y se diluyen diversificando. Un choque macroeconómico global de tasas y recesión afecta al conjunto del mercado (riesgo sistemático).',
        conceptTag: 'Riesgo sistemático vs idiosincrático',
      },
      {
        id: 'q-15-3',
        question:
          'Un inversionista mantiene un objetivo 60% acciones / 40% bonos. Tras un fuerte rally bursátil, su cartera pasa a 74% acciones / 26% bonos. ¿Cuál es el propósito principal de rebalancear de vuelta a 60/40?',
        options: [
          'Garantizar que las acciones caerán al mes siguiente y maximizar ganancias a corto plazo.',
          'Devolver el perfil de riesgo del portafolio al nivel originalmente planificado de forma disciplinada.',
          'Eliminar por completo el pago de impuestos sobre ganancias de capital.',
          'Aumentar el peso de los activos que más subieron para aprovechar la inercia del mercado.',
        ],
        correctIndex: 1,
        explanation:
          'El objetivo central del rebalanceo es el control del riesgo (evitar que la cartera derive hacia una exposición bursátil mayor a la tolerable), no predecir el corto plazo ni eliminar impuestos.',
        conceptTag: 'Rebalanceo',
      },
      {
        id: 'q-15-4',
        question:
          'La Cartera A rindió 10% anual con volatilidad de 20%; la Cartera B rindió 8% con volatilidad de 10%. Si la tasa libre de riesgo fue 2%, ¿cuál obtuvo mejor Ratio de Sharpe?',
        options: [
          'Cartera A (Sharpe = 0.50 frente a 0.40 de la Cartera B).',
          'Ambas obtuvieron exactamente el mismo Ratio de Sharpe.',
          'Cartera B (Sharpe = 0.60 frente a 0.40 de la Cartera A).',
          'No puede calcularse sin conocer la correlación entre la Cartera A y la Cartera B.',
        ],
        correctIndex: 2,
        explanation:
          'Sharpe A = (10% − 2%) / 20% = 0.40. Sharpe B = (8% − 2%) / 10% = 0.60. Aunque la Cartera A rindió más en bruto, la Cartera B fue significativamente más eficiente por unidad de volatilidad.',
        conceptTag: 'Ratio de Sharpe',
      },
    ],
    flashcards: [
      {
        id: 'fc-15-1',
        front: '¿Qué diferencia al riesgo idiosincrático del riesgo sistemático?',
        back: 'El riesgo idiosincrático es propio de una empresa o sector y puede reducirse diversificando; el riesgo sistemático afecta a todo el mercado (recesiones, inflación, tasas) y no desaparece comprando más acciones del mismo mercado.',
        tag: 'Riesgo de Portafolio',
      },
      {
        id: 'fc-15-2',
        front: '¿Qué representa la frontera eficiente de Markowitz?',
        back: 'El conjunto de combinaciones óptimas de activos que maximizan el rendimiento esperado para cada nivel de volatilidad (o minimizan la volatilidad para cada rendimiento esperado).',
        tag: 'Markowitz',
      },
      {
        id: 'fc-15-3',
        front: '¿Qué mide el Ratio de Sharpe y cuál es su limitación principal?',
        back: 'Mide (Rp − Rf) / σp, el rendimiento excedente por unidad de volatilidad total. Su limitación principal es tratar igual las subidas bruscas que las caídas extremas y depender de supuestos de estabilidad estadística.',
        tag: 'Sharpe',
      },
      {
        id: 'fc-15-4',
        front: '¿Por qué falló la protección tradicional de la cartera 60/40 durante 2022?',
        back: 'Porque el choque inflacionario y las rápidas alzas de tasas de interés provocaron caídas simultáneas en acciones y bonos, volviendo positiva una correlación que había sido negativa en las dos décadas previas.',
        tag: 'Correlación',
      },
    ],
    references: [
      {
        author: 'Markowitz, Harry',
        year: '1952',
        title: 'Portfolio Selection',
        publisherOrSource: 'The Journal of Finance, 7(1), 77–91',
        note: 'Artículo fundacional de la Teoría Moderna de Portafolios y la optimización media-varianza.',
      },
      {
        author: 'Sharpe, William F.',
        year: '1966',
        title: 'Mutual Fund Performance',
        publisherOrSource: 'The Journal of Business, 39(1), 119–138',
        note: 'Introducción del índice recompensa-variabilidad, hoy conocido como Ratio de Sharpe.',
      },
      {
        author: 'Bodie, Zvi; Kane, Alex; Marcus, Alan J.',
        year: '2023',
        title: 'Investments (13.ª ed.)',
        publisherOrSource: 'McGraw-Hill Education',
        note: 'Manual universitario de referencia sobre asignación de activos, frontera eficiente y gestión de carteras.',
      },
    ],
    academicNote:
      'La teoría de portafolios emplea medias, varianzas y correlaciones estimadas que no son constantes en el tiempo y están sujetas a error de estimación. Diversificar reduce el riesgo específico pero no protege frente a pérdidas en caídas generalizadas del mercado ni garantiza rentabilidades futuras. Cualquier decisión de rebalanceo debe considerar la normativa fiscal y costes locales vigentes.',
  },

  // =========================================================================
  // MÓDULO 16: ANÁLISIS FUNDAMENTAL
  // =========================================================================
  {
    id: 'mod-16',
    number: 16,
    title: 'Análisis fundamental',
    shortTitle: 'Análisis Fundamental',
    level: 'Intermedio',
    track: 'Valoración y Finanzas Corporativas',
    estimatedMinutes: 42,
    prerequisites: ['mod-14'],
    relatedLab: 'wall-street',
    objectives: [
      'Diferenciar entre el precio de mercado de una acción y su valor intrínseco económico, aplicando el marco clásico de Graham y Dodd.',
      'Integrar el Estado de Resultados, el Balance General y el Estado de Flujos de Efectivo para evaluar la calidad real de las utilidades.',
      'Descomponer la rentabilidad sobre el patrimonio (ROE) mediante la identidad DuPont para separar eficiencia operativa de apalancamiento financiero.',
      'Evaluar ventajas competitivas sostenibles (foso económico) y utilizar múltiplos relativos (P/E, EV/EBITDA) evitando trampas de valor.',
    ],
    sections: [
      {
        heading: '1. Precio de mercado frente a valor intrínseco: la lógica del propietario',
        paragraphs: [
          'El análisis fundamental parte de una premisa tan sencilla como poderosa: una acción no es un código parpadeante en una pantalla, sino un título de propiedad fraccional sobre una empresa real que produce bienes o servicios, emplea capital y genera flujos de efectivo. Benjamin Graham y David Dodd formalizaron en 1934 la distinción esencial entre precio y valor: el precio es lo que el mercado cotiza en cada instante —influido en el corto plazo por emociones, liquidez y noticias—, mientras que el valor intrínseco es el valor económico subyacente sustentado por la capacidad de la empresa de generar caja duradera.',
          'Para estimar esa solidez, los analistas suelen combinar dos enfoques complementarios. El análisis descendente (top-down) parte del entorno macroeconómico (crecimiento del PIB, tasas de interés, inflación y ciclo crediticio), pasa a la estructura competitiva de la industria y finalmente selecciona empresas concretas. El análisis ascendente (bottom-up) comienza estudiando a fondo una compañía específica —su modelo de negocio, gobierno corporativo, balance y capacidad de reinversión— y luego contrasta su sensibilidad frente al entorno macroeconómico.',
          'Debido a que el futuro empresarial siempre encierra incertidumbre, el análisis fundamental riguroso no busca una falsa exactitud decimal, sino comprar con un margen de seguridad: una diferencia prudente entre el valor económico conservadoramente estimado y el precio pagado. Este colchón absorbe errores de proyección, imprevistos operativos o desaceleraciones económicas.',
        ],
        keyTakeaway:
          'Analizar fundamentalmente una acción equivale a evaluar el negocio subyacente como si fueras a comprar la empresa entera y conservarla durante años.',
      },
      {
        heading: '2. Lectura integrada de estados financieros y calidad de las ganancias',
        paragraphs: [
          'Ningún estado financiero cuenta toda la historia por separado; los tres documentos contables funcionan como un sistema acoplado. El Estado de Resultados muestra ingresos, costes y utilidades devengadas durante un periodo; el Balance General presenta una fotografía de los activos, pasivos y patrimonio en una fecha exacta; y el Estado de Flujos de Efectivo rastrea el dinero real que entró y salió de la caja por operaciones, inversión y financiamiento.',
          'Uno de los pilares del análisis profesional es auditar la «calidad de las ganancias». Bajo el principio contable de devengo, una compañía puede registrar una venta y una utilidad contable hoy aunque el cliente pague en seis meses o nunca pague. Si la utilidad neta crece cada año pero el flujo de efectivo operativo se estanca o cae —por ejemplo, debido a cuentas por cobrar que se hinchan mucho más rápido que las ventas o inventarios obsoletos acumulados—, existe una señal de alerta sobre la sostenibilidad de esas utilidades.',
          'Por la misma razón, el analista fundamental distingue cuidadosamente entre EBITDA (ganancia operativa antes de intereses, impuestos, depreciación y amortización) y Flujo de Caja Libre (FCF = Flujo de Caja Operativo − CapEx). El EBITDA ignora cuánto dinero debe reinvertir la empresa cada año en maquinaria, servidores o infraestructura (CapEx de mantenimiento) solo para seguir operando. Dos compañías con idéntico EBITDA pueden tener valores muy diferentes si una requiere reinvertir el 70% de su flujo operativo y la otra apenas el 15%.',
        ],
        keyTakeaway:
          'Las utilidades contables son una opinión sujeta a criterios de devengo; el Flujo de Caja Libre sostenido verifica cuánto efectivo real queda disponible tras mantener el negocio.',
      },
      {
        heading: '3. Ratios clave, identidad DuPont y foso económico (Moat)',
        paragraphs: [
          'Los ratios financieros condensan relaciones entre partidas contables para comparar empresas de distinto tamaño y seguir su evolución histórica. Se agrupan en cuatro familias: rentabilidad (margen operativo, ROE y ROIC), liquidez a corto plazo (razón corriente y prueba ácida), solvencia y apalancamiento (Deuda Neta / EBITDA y cobertura de intereses = EBIT / Intereses), y múltiplos de mercado (P/E o PER, Precio/Valor en Libros y EV/EBITDA). Ningún ratio aislado es suficiente: un P/E bajo de 6x puede reflejar una ganga genuina o una «trampa de valor» en una empresa cuyas ventas están en declive estructural.',
          'La identidad DuPont ilustra brillantemente por qué hay que abrir la caja negra de los ratios. Al descomponer el ROE (Utilidad Neta / Patrimonio) en tres factores —Margen Neto × Rotación de Activos × Apalancamiento Financiero—, el analista descubre de inmediato si una empresa logra un ROE alto gracias a márgenes superiores y uso eficiente de sus activos, o si simplemente maquilla una operación mediocre cargándose de deuda peligrosa.',
          'Finalmente, los números reflejan el pasado y el presente; para proyectar si una rentabilidad superior al costo de capital sobrevivirá a la competencia futura, es indispensable analizar el foso económico (economic moat) y las cinco fuerzas competitivas de Michael Porter. Ventajas como altos costes de cambio para el cliente, efectos de red, patentes o marcas con poder de fijación de precios, y economías de escala reales explican por qué ciertas empresas mantienen un ROIC elevado durante décadas mientras otras ven erosionados sus márgenes rápidamente.',
        ],
        keyTakeaway:
          'Los ratios financieros solo cobran sentido cuando se descomponen (DuPont), se comparan contra el sector y se conectan con ventajas competitivas reales.',
      },
    ],
    definitions: [
      {
        term: 'Valor intrínseco',
        definition:
          'Estimación del valor económico real de una empresa basada en sus flujos de efectivo futuros esperados, activos netos y perfil de riesgo, con independencia de las fluctuaciones pasajeras de su cotización bursátil.',
        category: 'Análisis Fundamental',
      },
      {
        term: 'Flujo de Caja Libre (FCF)',
        definition:
          'Efectivo generado por las operaciones del negocio después de descontar las inversiones en activos fijos (CapEx) necesarias para mantener y expandir la base operativa: FCF = Flujo Operativo − CapEx.',
        category: 'Análisis Fundamental',
      },
      {
        term: 'Identidad DuPont',
        definition:
          'Descomposición analítica del ROE en tres impulsores: rentabilidad comercial (Margen Neto), eficiencia en el uso de activos (Rotación de Activos) y estructura financiera (Activos / Patrimonio).',
        category: 'Análisis Fundamental',
      },
      {
        term: 'Foso económico (Moat)',
        definition:
          'Ventaja competitiva estructural —como efectos de red, costes de cambio, activos intangibles o escala en costes— que protege los márgenes y retornos sobre el capital de una empresa frente a sus rivales.',
        category: 'Análisis Fundamental',
      },
    ],
    formulas: [
      {
        name: 'Descomposición DuPont del ROE',
        expression:
          'ROE = (Utilidad Neta / Ventas) × (Ventas / Activos Totales) × (Activos Totales / Patrimonio)',
        variables: [
          'Utilidad Neta / Ventas: Margen Neto (rentabilidad por dólar vendido)',
          'Ventas / Activos Totales: Rotación de Activos (eficiencia operativa)',
          'Activos Totales / Patrimonio: Multiplicador de Apalancamiento Financiero',
        ],
        interpretation:
          'Permite diagnosticar la fuente exacta del retorno para el accionista y distinguir entre calidad operativa sostenible y riesgo derivado de endeudamiento elevado.',
        limitations:
          'Puede distorsionarse cuando el patrimonio contable es muy pequeño o negativo (por pérdidas acumuladas o recompras masivas de acciones) y no incorpora el costo de capital como lo hace la brecha ROIC − WACC.',
      },
      {
        name: 'Múltiplos relativos: P/E (PER) y EV/EBITDA',
        expression:
          'P/E = Precio por Acción / UPA   |   EV/EBITDA = (Capitalización Bursátil + Deuda Total − Efectivo) / EBITDA',
        variables: [
          'UPA: Utilidad por Acción (Utilidad Neta / Acciones diluidas)',
          'EV (Enterprise Value): valor total del negocio operativo atribuible a accionistas y acreedores',
          'EBITDA: resultado operativo (EBIT) más depreciación y amortización',
        ],
        interpretation:
          'El P/E mide cuántos años de utilidad actual paga el mercado por cada acción; EV/EBITDA compara empresas con distinta estructura de deuda al incluir el endeudamiento neto en el numerador.',
        limitations:
          'El P/E ignora el apalancamiento y falla con beneficios negativos o cíclicos; EV/EBITDA omite impuestos y diferencias en intensidad de inversión de capital (CapEx).',
      },
    ],
    numericalExample: {
      title: 'Diagnóstico DuPont: dos empresas ficticias con el mismo ROE (20%) pero riesgo opuesto',
      scenario:
        'Comparamos dos cadenas minoristas ficticias ilustrativas: NorteComercio S.A. (Ventas $500M, Utilidad Neta $50M, Activos $400M, Patrimonio $250M) y DeudaExpress S.A. (Ventas $500M, Utilidad Neta $20M, Activos $500M, Patrimonio $100M, Pasivos $400M).',
      steps: [
        'NorteComercio S.A. — Margen Neto = $50M / $500M = 10.0%.',
        'NorteComercio S.A. — Rotación de Activos = $500M / $400M = 1.25x.',
        'NorteComercio S.A. — Apalancamiento (Activos / Patrimonio) = $400M / $250M = 1.60x.',
        'NorteComercio S.A. — ROE DuPont = 10.0% × 1.25 × 1.60 = 20.0% (verificación directa: $50M / $250M = 20.0%).',
        'DeudaExpress S.A. — Margen Neto = $20M / $500M = 4.0%; Rotación = $500M / $500M = 1.00x; Apalancamiento = $500M / $100M = 5.00x.',
        'DeudaExpress S.A. — ROE DuPont = 4.0% × 1.00 × 5.00 = 20.0% (verificación directa: $20M / $100M = 20.0%).',
      ],
      result:
        'Ambas registran un ROE idéntico de 20.0%, pero NorteComercio se sustenta en márgenes (10%) y rotación (1.25x), mientras DeudaExpress depende de un apalancamiento extremo (5.0x).',
      insight:
        'Mirar el ROE aislado habría ocultado que DeudaExpress financia el 80% de sus activos con pasivos; una leve caída en ventas o un alza de intereses podría borrar sus utilidades.',
    },
    chartConfig: {
      title: 'Señal de alerta fundamental: Utilidad Neta vs. Flujo de Caja Libre',
      subtitle:
        'Trayectoria ilustrativa de una empresa cuyas ganancias contables crecen mientras su caja real se deteriora',
      kind: 'comparison',
      primaryLabel: 'Utilidad Neta (M USD)',
      secondaryLabel: 'Flujo de Caja Libre (M USD)',
      unit: 'M USD',
      dataNote:
        'Serie ilustrativa sintética construida con fines pedagógicos para visualizar una divergencia clásica de baja calidad de ganancias (por acumulación de cuentas por cobrar, inventarios o CapEx creciente). No corresponde a una empresa real.',
      points: [
        { label: 'Año 1', value: 40, secondaryValue: 38 },
        { label: 'Año 2', value: 48, secondaryValue: 42 },
        { label: 'Año 3', value: 56, secondaryValue: 35 },
        { label: 'Año 4', value: 65, secondaryValue: 22 },
        { label: 'Año 5', value: 74, secondaryValue: 8 },
        { label: 'Año 6', value: 82, secondaryValue: -12 },
      ],
    },
    analogy:
      'Comprar una acción sin hacer análisis fundamental es como adquirir un edificio de departamentos mirando únicamente el letrero del precio en la fachada, sin inspeccionar si los inquilinos realmente pagan el alquiler, si el techo tiene filtraciones (CapEx) ni cuánto debe la hipoteca.',
    caseStudy: {
      title: 'El colapso de Enron (2001): por qué leer el flujo de caja y las notas al pie importa',
      classification: 'Caso histórico documentado',
      periodOrContext: 'Estados Unidos, quiebra corporativa declarada en diciembre de 2001',
      narrative:
        'A finales de la década de 1990, Enron Corporation era celebrada como una de las empresas energéticas más innovadoras de Estados Unidos por reportar crecimientos vertiginosos de ingresos y superar consistentemente las estimaciones trimestrales de utilidad por acción. Sin embargo, detrás de esa fachada contable, la compañía reconocía de forma anticipada ganancias proyectadas de contratos de largo plazo (contabilidad mark-to-market agresiva) y trasladaba miles de millones de dólares en deuda y activos problemáticos hacia entidades de propósito especial (SPE) fuera de balance. Analistas independientes que examinaron el bajo retorno sobre el capital invertido, la opacidad de las notas a los estados financieros y la brecha entre beneficios declarados y flujo operativo genuino detectaron graves inconsistencias antes de que la firma se declarara en bancarrota (Capítulo 11) en diciembre de 2001.',
      lessons: [
        'Las utilidades contables manipulables o excesivamente dependientes de supuestos futuros no sustituyen a la generación verificable de efectivo operativo.',
        'Las notas a los estados financieros (deuda fuera de balance, transacciones con partes relacionadas y políticas de reconocimiento de ingresos) son lectura obligatoria en análisis fundamental.',
        'La complejidad innecesaria y la falta de transparencia en cómo una empresa gana dinero deben tratarse como factores de riesgo de primer orden.',
      ],
    },
    commonMistakes: [
      'Asumir automáticamente que un múltiplo P/E bajo equivale a una acción barata sin investigar si el negocio enfrenta obsolescencia tecnológica, caída estructural de márgenes o vencimientos impagables de deuda (trampa de valor).',
      'Evaluar el Estado de Resultados ignorando el Balance y el Flujo de Efectivo, pasando por alto deuda oculta, dilución accionaria o fuerte consumo de caja en CapEx.',
      'Extrapolación lineal ingenua: suponer que las tasas de crecimiento extraordinarias de los últimos dos años continuarán indefinidamente sin atraer competencia.',
    ],
    summary: [
      'El análisis fundamental busca contrastar el precio de mercado contra una estimación razonada del valor intrínseco sustentada en caja futura y margen de seguridad.',
      'Integrar los tres estados financieros permite auditar la calidad de las ganancias y verificar si la utilidad neta se traduce en Flujo de Caja Libre.',
      'La descomposición DuPont y la razón Deuda Neta / EBITDA revelan si la rentabilidad proviene de excelencia operativa o de apalancamiento excesivo.',
      'Los múltiplos relativos son herramientas de comparación útiles, pero nunca reemplazan el análisis del foso económico ni de los flujos de caja.',
    ],
    practicalExercise: {
      prompt:
        'La empresa ficticia Andina Industrial cotiza a $42 por acción con 10 millones de acciones en circulación. Posee deuda financiera total de $130 millones, efectivo de $50 millones y genera un EBITDA anual de $50 millones. Calcula su múltiplo EV/EBITDA (en veces, por ejemplo 8.5).',
      inputLabel: 'Múltiplo EV/EBITDA',
      unit: 'x',
      expectedValue: 10,
      tolerance: 0.1,
      hint: 'Primero calcula Capitalización Bursátil = Precio × Acciones; luego EV = Capitalización + Deuda Total − Efectivo; finalmente divide EV entre EBITDA.',
      solutionSteps: [
        'Capitalización Bursátil = $42 × 10 millones = $420 millones.',
        'Deuda Neta = Deuda Total − Efectivo = $130M − $50M = $80 millones.',
        'Enterprise Value (EV) = $420M + $80M = $500 millones.',
        'EV / EBITDA = $500M / $50M = 10.0x.',
      ],
    },
    quiz: [
      {
        id: 'q-16-1',
        question:
          'Una empresa reporta crecimientos anuales del 20% en su Utilidad Neta durante cuatro años consecutivos, pero su Flujo de Caja Operativo cae cada año porque sus cuentas por cobrar crecen al 45% anual. ¿Qué indica principalmente esta divergencia?',
        options: [
          'Que la empresa está generando más efectivo que nunca y ocultando ganancias.',
          'Una señal de alerta sobre baja calidad de las ganancias: las ventas registradas contablemente no se están convirtiendo adecuadamente en cobros reales.',
          'Que la depreciación contable es demasiado alta y mejora la liquidez.',
          'Que el múltiplo P/E necesariamente debe multiplicarse por dos.',
        ],
        correctIndex: 1,
        explanation:
          'Cuando las cuentas por cobrar crecen mucho más rápido que las ventas y el flujo operativo cae frente a utilidades crecientes, puede existir reconocimiento prematuro de ingresos o clientes con problemas de pago.',
        conceptTag: 'Calidad de ganancias',
      },
      {
        id: 'q-16-2',
        question:
          'Según la identidad DuPont, ¿cuál de los siguientes factores puede elevar el ROE sin que mejore en absoluto la eficiencia operativa ni el margen del negocio?',
        options: [
          'Aumentar el apalancamiento financiero (elevar la relación Activos / Patrimonio mediante mayor deuda).',
          'Reducir la rotación de activos manteniendo las ventas constantes.',
          'Disminuir el margen neto mediante descuentos permanentes.',
          'Aumentar la tasa impositiva efectiva sobre las utilidades.',
        ],
        correctIndex: 0,
        explanation:
          'Dado que ROE = Margen Neto × Rotación de Activos × (Activos / Patrimonio), incrementar el endeudamiento eleva el multiplicador de apalancamiento y puede subir el ROE a costa de mayor riesgo financiero.',
        conceptTag: 'Identidad DuPont',
      },
      {
        id: 'q-16-3',
        question:
          '¿Por qué muchos analistas prefieren EV/EBITDA sobre el P/E cuando comparan dos empresas del mismo sector que tienen niveles de deuda muy distintos?',
        options: [
          'Porque el EBITDA incluye todos los gastos de capital (CapEx) y el P/E no.',
          'Porque el Enterprise Value incorpora la deuda neta en el numerador y el EBITDA es anterior a los gastos por intereses, haciendo más neutral la estructura de capital.',
          'Porque el EV/EBITDA garantiza que una empresa no puede quebrar.',
          'Porque el P/E no utiliza el precio de mercado de la acción.',
        ],
        correctIndex: 1,
        explanation:
          'EV/EBITDA compara el valor total de la firma (patrimonio + deuda neta) contra la generación operativa antes de intereses e impuestos, neutralizando mejor las diferencias de apalancamiento entre pares (aunque sigue requiriendo vigilar el CapEx).',
        conceptTag: 'Múltiplos relativos',
      },
      {
        id: 'q-16-4',
        question:
          '¿Qué es una «trampa de valor» (value trap) en el análisis fundamental?',
        options: [
          'Una empresa cuyo precio sube demasiado rápido tras publicar resultados trimestrales sólidos.',
          'Un bono gubernamental con vencimiento inferior a un año.',
          'Una acción que aparenta estar barata según múltiplos históricos (como P/E bajo), pero cuyas utilidades y ventaja competitiva están en deterioro estructural.',
          'Un error aritmético al sumar el Balance General.',
        ],
        correctIndex: 2,
        explanation:
          'Las trampas de valor seducen por múltiplos aparentemente bajos basados en ganancias pasadas; si el negocio pierde clientes o márgenes de forma permanente, las ganancias futuras caen y la acción resulta cara.',
        conceptTag: 'Trampa de valor',
      },
    ],
    flashcards: [
      {
        id: 'fc-16-1',
        front: '¿Cómo se calcula el Flujo de Caja Libre (FCF) y por qué supera al EBITDA como medida de caja disponible?',
        back: 'FCF = Flujo de Caja Operativo − CapEx. A diferencia del EBITDA, descuenta impuestos pagados, variaciones del capital de trabajo y las inversiones de capital necesarias para mantener el negocio en marcha.',
        tag: 'Flujo de Caja',
      },
      {
        id: 'fc-16-2',
        front: 'Escribe los tres componentes de la identidad DuPont del ROE.',
        back: 'ROE = Margen Neto (UN/Ventas) × Rotación de Activos (Ventas/Activos) × Apalancamiento Financiero (Activos/Patrimonio).',
        tag: 'DuPont',
      },
      {
        id: 'fc-16-3',
        front: '¿Cómo se calcula el Enterprise Value (EV) en su versión estándar?',
        back: 'EV = Capitalización Bursátil + Deuda Financiera Total − Efectivo y Equivalentes (más participaciones minoritarias y acciones preferentes si existen).',
        tag: 'Valor de Empresa',
      },
      {
        id: 'fc-16-4',
        front: 'Menciona cuatro fuentes clásicas de un foso económico (Moat) sostenible.',
        back: 'Efectos de red, altos costes de cambio para el cliente, activos intangibles (marcas fuertes, patentes o licencias regulatorias) y ventajas estructurales de costes por escala.',
        tag: 'Ventaja Competitiva',
      },
    ],
    references: [
      {
        author: 'Graham, Benjamin; Dodd, David L.',
        year: '1934 (ed. revisada 2008)',
        title: 'Security Analysis',
        publisherOrSource: 'McGraw-Hill',
        note: 'Obra fundacional del análisis fundamental, la distinción entre inversión y especulación y el margen de seguridad.',
      },
      {
        author: 'Penman, Stephen H.',
        year: '2013',
        title: 'Financial Statement Analysis and Security Valuation (5.ª ed.)',
        publisherOrSource: 'McGraw-Hill Education',
        note: 'Referencia académica sobre calidad de ganancias, contabilidad por devengo y vínculo entre estados financieros y valor.',
      },
      {
        author: 'Porter, Michael E.',
        year: '1980',
        title: 'Competitive Strategy: Techniques for Analyzing Industries and Competitors',
        publisherOrSource: 'Free Press',
        note: 'Marco de las cinco fuerzas competitivas para analizar la durabilidad de los márgenes sectoriales.',
      },
    ],
    academicNote:
      'El análisis fundamental reduce la improvisación, pero no elimina el riesgo de mercado ni asegura ganancias: incluso negocios excelentes pueden sufrir caídas prolongadas de cotización si se compran a precios excesivos o si enfrentan disrupciones imprevistas. Las normas contables (NIIF/IFRS y US GAAP) permiten criterios discrecionales que exigen lectura crítica y verificación de notas.',
  },

  // =========================================================================
  // MÓDULO 17: ANÁLISIS TÉCNICO Y SUS LIMITACIONES
  // =========================================================================
  {
    id: 'mod-17',
    number: 17,
    title: 'Análisis técnico y sus limitaciones',
    shortTitle: 'Análisis Técnico y Límites',
    level: 'Intermedio',
    track: 'Banca, Mercados e Inversión',
    estimatedMinutes: 38,
    prerequisites: ['mod-14', 'mod-15'],
    relatedLab: 'stock-market',
    objectives: [
      'Comprender los conceptos básicos del análisis técnico: tendencias, zonas de soporte y resistencia, volumen de negociación y medias móviles.',
      'Demostrar matemáticamente por qué las medias móviles son indicadores rezagados (lagging) que producen señales falsas en mercados laterales.',
      'Evaluar con rigor científico la evidencia empírica sobre el análisis técnico, la Hipótesis de Mercados Eficientes en forma débil y el impacto de costes de fricción.',
      'Identificar los sesgos metodológicos y cognitivos críticos —sesgo de retrospectiva, sobreajuste (overfitting) y apofenia— que explican por qué el análisis técnico NO es un método infalible.',
    ],
    sections: [
      {
        heading: '1. Qué observa el análisis técnico: tendencias, soportes, resistencias y volumen',
        paragraphs: [
          'Mientras el análisis fundamental examina los estados financieros y el negocio real detrás de una empresa, el análisis técnico estudia exclusivamente el historial público de precios y el volumen negociado en los mercados (a menudo representado en gráficos de velas japonesas OHLC: apertura, máximo, mínimo y cierre). Quienes utilizan estas herramientas intentan describir la estructura reciente de oferta y demanda: una tendencia alcista se caracteriza descriptivamente por una secuencia de máximos y mínimos crecientes; una tendencia bajista, por máximos y mínimos decrecientes; y un mercado lateral, por oscilaciones dentro de un rango acotado.',
          'Dentro de ese vocabulario descriptivo, un soporte es una zona de precios donde en el pasado surgió suficiente demanda compradora como para frenar temporalmente una caída, mientras que una resistencia es una zona donde apareció presión vendedora que detuvo temporalmente un ascenso. Desde un punto de vista conductual, estas zonas pueden reflejar precios psicológicos redondos o niveles donde quedaron concentradas órdenes límite pendientes. Sin embargo, es fundamental comprender que ningún soporte es un muro irrompible: cuando cambian las condiciones económicas o llegan noticias relevantes, cualquier nivel técnico puede romperse bruscamente.',
          'El volumen de negociación —número de acciones o contratos intercambiados en cada sesión— suele observarse como medida de liquidez y grado de participación. Un movimiento de precio acompañado de volumen muy bajo suele ser menos representativo y más vulnerable a distorsiones por órdenes aisladas que uno con alta participación institucional. Aun así, el volumen describe lo que ya ocurrió, no garantiza la dirección futura del precio.',
        ],
        keyTakeaway:
          'Soportes, resistencias, tendencias y volumen son herramientas descriptivas del comportamiento pasado del precio y la liquidez, nunca leyes físicas predictivas.',
      },
      {
        heading: '2. Medias móviles e indicadores derivados: suavizado, retraso y latigazos',
        paragraphs: [
          'Para filtrar las fluctuaciones diarias erráticas (ruido), el análisis técnico recurre a indicadores estadísticos sencillos construidos a partir del propio precio pasado. El más conocido es la Media Móvil Simple (SMA), que calcula el promedio aritmético de los últimos n precios de cierre y se desplaza un periodo cada día; su variante, la Media Móvil Exponencial (EMA), otorga mayor ponderación a los cierres más recientes. También se emplean cruces de medias (como el cruce de la media de 50 sesiones frente a la de 200 sesiones) y osciladores de impulso relativo (como el RSI) para medir la velocidad de movimientos recientes.',
          'Todo estudiante de finanzas debe entender la limitación matemática estructural de estos indicadores: al ser funciones de precios pasados, las medias móviles son intrínsecamente rezagadas (lagging indicators). Cuando una tendencia cambia abruptamente —por ejemplo, tras un reporte inesperado de resultados o un dato macroeconómico—, el precio cae de inmediato mientras la media móvil tarda varias sesiones o semanas en girar. Si se acorta la ventana n para reducir el retraso, aumenta drásticamente la sensibilidad al ruido.',
          'Este dilema genera un problema práctico severo conocido como «latigazos» (whipsaws): en mercados sin tendencia clara (laterales), el precio cruza repetidamente por encima y por debajo de la media móvil, disparando compras en picos locales y ventas en suelos locales. Cada señal falsa acumula pequeñas pérdidas de precio más comisiones y diferenciales de liquidez (spreads).',
        ],
        keyTakeaway:
          'Las medias móviles suavizan el ruido histórico a costa de reaccionar siempre tarde; en mercados laterales producen señales falsas costosas.',
      },
      {
        heading: '3. Evidencia empírica, sesgos cognitivos y por qué el análisis técnico NO es infalible',
        paragraphs: [
          '¿Funciona realmente el análisis técnico para batir al mercado de manera consistente? La Hipótesis de Mercados Eficientes en su forma débil (Eugene Fama, 1970) plantea que la información contenida en la serie histórica de precios ya está incorporada en las cotizaciones actuales, por lo que reglas simples basadas solo en gráficos no deberían generar rendimientos extraordinarios netos de riesgo y costes. La literatura empírica moderna ofrece conclusiones matizadas pero contundentes contra cualquier promesa de infalibilidad. Lo, Mamaysky y Wang (2000) hallaron que ciertos patrones chartistas contenían información estadística incremental sobre precios estadounidenses, pero advirtieron explícitamente que detectar significancia estadística no equivale a obtener beneficios económicos explotables después de costes de transacción.',
          'Más revelador aún fue el estudio de Sullivan, Timmermann y White (1999), quienes evaluaron casi 8,000 reglas técnicas sobre un siglo de datos del Dow Jones (1897–1996) corrigiendo el sesgo de minería de datos (data-snooping): aunque algunas reglas parecían exitosas en décadas remotas menos líquidas, ninguna superó de forma robusta al mercado fuera de muestra en el periodo moderno (1987–1996). Revisiones amplias posteriores (como Park y Irwin, 2007) confirman que cualquier aparente ventaja histórica en mercados líquidos desarrollados suele desvanecerse al incluir comisiones, deslizamiento de ejecución (slippage), impuestos y pruebas fuera de muestra.',
          'Tres trampas psicológicas y estadísticas explican por qué los gráficos parecen tan convincentes a simple vista: (1) el sesgo de retrospectiva (hindsight bias), que nos hace creer que un giro era «obvio» cuando miramos el lado izquierdo ya completado del gráfico, ignorando todas las veces en que un patrón idéntico falló en tiempo real; (2) el sobreajuste (overfitting), consistente en probar cientos de parámetros (por ejemplo, EMA de 17 frente a 43 días) hasta ajustar el ruido pasado y crear una simulación retrospectiva (backtest) ilusoria que fracasa en vivo; y (3) la pareidolia financiera, nuestra tendencia evolutiva a ver figuras ordenadas incluso en trayectorias completamente aleatorias. Por todo ello, el análisis técnico NO es un método infalible ni una máquina de predicción; si se usa, debe subordinarse siempre a la gestión de riesgos, los fundamentos económicos y la diversificación.',
        ],
        keyTakeaway:
          'La evidencia empírica demuestra que el análisis técnico NO es infalible: el sobreajuste, el sesgo de retrospectiva y los costes de transacción destruyen la mayoría de las estrategias basadas solo en gráficos.',
      },
    ],
    definitions: [
      {
        term: 'Soporte y resistencia',
        definition:
          'Zonas aproximadas de precio donde históricamente surgió presión compradora (soporte) o vendedora (resistencia) capaz de frenar temporalmente una tendencia. Son referencias probabilísticas que pueden romperse en cualquier momento.',
        category: 'Análisis Técnico',
      },
      {
        term: 'Media móvil simple (SMA)',
        definition:
          'Indicador rezagado que promedia aritméticamente los precios de cierre de las últimas n sesiones para suavizar la trayectoria visual del precio y resumir la dirección reciente.',
        category: 'Análisis Técnico',
      },
      {
        term: 'Sobreajuste (Overfitting)',
        definition:
          'Error estadístico que ocurre al calibrar en exceso reglas o parámetros de un modelo técnico para que encajen con el ruido histórico de una muestra pasada, perdiendo capacidad predictiva en datos futuros reales.',
        category: 'Metodología y Evidencia',
      },
      {
        term: 'Sesgo de retrospectiva (Hindsight Bias)',
        definition:
          'Distorsión cognitiva por la cual, una vez conocido el desenlace de un gráfico de precios, el observador percibe retrospectivamente las señales como evidentes y sobreestima su capacidad de haberlas anticipado en tiempo real.',
        category: 'Finanzas Conductuales',
      },
    ],
    formulas: [
      {
        name: 'Media Móvil Simple de n periodos (SMA)',
        expression: 'SMA_n(t) = (P_t + P_{t−1} + ... + P_{t−n+1}) / n',
        variables: [
          'P_t: precio de cierre en el periodo actual t',
          'n: número de periodos incluidos en la ventana móvil',
          'SMA_n(t): valor de la media móvil en el instante t',
        ],
        interpretation:
          'Resume el nivel promedio reciente del precio; suele usarse de forma descriptiva para visualizar si la cotización actual se ubica por encima o por debajo de su promedio histórico reciente.',
        limitations:
          'Ponderar igual datos antiguos y recientes provoca retraso inevitable ante giros bruscos; elegir n probando muchas combinaciones sobre datos pasados induce sobreajuste severo.',
      },
      {
        name: 'Rendimiento neto tras costes de fricción operativa',
        expression: 'R_neto ≈ R_bruto − (N_vueltas × Coste_total_por_vuelta)',
        variables: [
          'R_bruto: rendimiento porcentual simulado antes de costes',
          'N_vueltas: número de operaciones completas (compra y venta) en el año',
          'Coste_total_por_vuelta: suma de comisiones, diferencial bid-ask y deslizamiento (slippage) por operación completa',
        ],
        interpretation:
          'Muestra por qué las estrategias técnicas de alta rotación requieren una ventaja estadística extraordinaria solo para empatar después de fricciones de mercado.',
        limitations:
          'Esta aproximación lineal no incluye el impacto fiscal adicional de realizar ganancias de capital de corto plazo ni el riesgo de saltos de precio (gaps) fuera de horario.',
      },
    ],
    numericalExample: {
      title: 'Rezago de una SMA de 5 sesiones y erosión por costes de rotación',
      scenario:
        'Parte A: Un activo ficticio cierra 5 sesiones consecutivas en $100, $104, $102, $106 y $108; en el Día 6 cae súbitamente a $95. Parte B: Una estrategia técnica simulada genera +9.0% bruto anual pero exige 40 operaciones completas (vueltas) al año con un coste combinado de 0.15% por vuelta (y 0.25% en episodios volátiles).',
      steps: [
        'Parte A — SMA-5 al cierre del Día 5: (100 + 104 + 102 + 106 + 108) / 5 = 520 / 5 = $104.00.',
        'Parte A — SMA-5 al cierre del Día 6 (entra $95, sale $100): (104 + 102 + 106 + 108 + 95) / 5 = 515 / 5 = $103.00.',
        'Comparación de velocidad: el precio cayó de $108 a $95 (−12.04%), mientras la SMA-5 apenas cedió de $104 a $103 (−0.96%), evidenciando el retraso matemático.',
        'Parte B — Coste anual con fricción normal (0.15%): 40 × 0.15% = 6.0%. Rendimiento neto antes de impuestos = 9.0% − 6.0% = +3.0%.',
        'Parte B — Coste anual si la fricción sube a 0.25% por volatilidad o spread: 40 × 0.25% = 10.0%. Rendimiento neto = 9.0% − 10.0% = −1.0% (pérdida neta).',
      ],
      result:
        'SMA-5 pasa de $104.00 a $103.00 pese a una caída del −12.04%; la alta rotación convierte un +9.0% bruto en +3.0% o incluso −1.0% neto.',
      insight:
        'Los gráficos históricos sin fricción embellecen las estrategias técnicas; en la práctica, el rezago de los indicadores y los costes reales de transacción eliminan gran parte de los beneficios simulados.',
    },
    chartConfig: {
      title: 'Precio de cierre frente a Media Móvil Simple (SMA-3) en un giro bajista',
      subtitle:
        'Demostración visual del retraso matemático (lag) de una media móvil cuando el precio cambia bruscamente de dirección',
      kind: 'comparison',
      primaryLabel: 'Precio de cierre (USD)',
      secondaryLabel: 'SMA-3 (USD)',
      unit: 'USD',
      dataNote:
        'Serie ilustrativa sintética (con cierres previos ficticios Día 1 = $100 y Día 2 = $102) para mostrar exactamente cómo la SMA-3 permanece plana en $108 el Día 6 pese a que el precio ya cayó de $112 a $104.',
      points: [
        { label: 'Día 3', value: 104, secondaryValue: 102.0 },
        { label: 'Día 4', value: 108, secondaryValue: 104.67 },
        { label: 'Día 5', value: 112, secondaryValue: 108.0 },
        { label: 'Día 6', value: 104, secondaryValue: 108.0 },
        { label: 'Día 7', value: 96, secondaryValue: 104.0 },
        { label: 'Día 8', value: 92, secondaryValue: 97.33 },
      ],
    },
    analogy:
      'Conducir una inversión guiándote únicamente por medias móviles y patrones de precios pasados se parece a manejar un automóvil mirando solo el espejo retrovisor: si la carretera es larga y recta puedes intuir tu rumbo reciente, pero el espejo jamás te avisa a tiempo cuando aparece una curva cerrada o un obstáculo imprevisto adelante.',
    caseStudy: {
      title: 'El experimento de las monedas de Burton Malkiel (1973) y la prueba de minería de datos (1999)',
      classification: 'Caso histórico documentado',
      periodOrContext: 'Universidad de Princeton (1973) y estudio econométrico sobre el Dow Jones 1897–1996 (publicado en 1999)',
      narrative:
        'En su obra clásica A Random Walk Down Wall Street (publicada originalmente en 1973), el economista Burton Malkiel pidió a sus estudiantes construir un gráfico bursátil ficticio lanzando una moneda justa repetidamente (subiendo medio dólar si salía cara y bajando medio dólar si salía cruz). Cuando Malkiel mostró esa trayectoria puramente aleatoria a un analista chartista profesional sin revelarle su origen, el técnico identificó de inmediato figuras clásicas de ruptura alcista y recomendó comprar la acción sin demora. Años después, Sullivan, Timmermann y White (1999) sometieron a prueba casi 8,000 reglas técnicas sobre un siglo de datos del índice Dow Jones usando métodos estadísticos contra el sesgo de selección (data-snooping): demostraron que los resultados aparentemente brillantes del pasado se diluían al evaluarlos fuera de muestra en los mercados modernos líquidos de 1987–1996.',
      lessons: [
        'El cerebro humano detecta «soportes», «canales» y «hombro-cabeza-hombro» incluso en secuencias generadas por puro azar.',
        'Un resultado extraordinario en pruebas históricas (backtests) puede ser simplemente el ganador por azar entre miles de combinaciones probadas (data-snooping).',
        'Ninguna regla gráfica debe aceptarse sin validación rigurosa fuera de muestra, ajuste por riesgo y descuento realista de costes de ejecución.',
      ],
    },
    commonMistakes: [
      'Creer que un indicador técnico o un patrón de velas tiene capacidad predictiva garantizada y operar con apalancamiento elevado confiando en «señales infalibles».',
      'Optimizar retroactivamente los parámetros de medias móviles u osciladores sobre el último año (overfitting) y asumir que ese mismo rendimiento se repetirá en el futuro.',
      'Ignorar el sesgo de supervivencia y de retrospectiva al estudiar únicamente capturas de pantalla de operaciones exitosas en redes sociales, omitiendo la tasa real de fallos y los costes de transacción.',
    ],
    summary: [
      'Tendencias, soportes, resistencias, volumen y medias móviles ofrecen un lenguaje útil para describir la dinámica reciente de precios y liquidez, pero no predicen el futuro con certeza.',
      'Las medias móviles son indicadores rezagados por construcción matemática y generan señales falsas frecuentes en mercados sin tendencia.',
      'La evidencia académica (Fama, Malkiel, Sullivan-Timmermann-White, Lo-Mamaysky-Wang) muestra que el análisis técnico NO es infalible y rara vez genera ganancias netas consistentes tras costes y control de sobreajuste.',
      'El sesgo de retrospectiva, el overfitting y la fricción operativa explican gran parte del atractivo ilusorio de las estrategias puramente chartistas.',
    ],
    practicalExercise: {
      prompt:
        'Un activo ficticio cerró durante 5 días consecutivos en $48, $50, $52, $54 y $56. Si en el Día 6 el precio de cierre cae a $43, calcula la Media Móvil Simple de 5 días (SMA-5) al cierre del Día 6 (en USD).',
      inputLabel: 'SMA-5 al cierre del Día 6',
      unit: 'USD',
      expectedValue: 51,
      tolerance: 0.1,
      hint: 'Para la SMA-5 del Día 6 debes promediar los 5 cierres más recientes (del Día 2 al Día 6), excluyendo el Día 1 ($48).',
      solutionSteps: [
        'Identificamos los últimos 5 cierres (Días 2 al 6): $50, $52, $54, $56 y $43.',
        'Sumamos los cinco valores: 50 + 52 + 54 + 56 + 43 = 255.',
        'Dividimos entre 5 periodos: SMA-5 = 255 / 5 = $51.00 (nota cómo la SMA sigue en $51 pese a que el precio cayó a $43).',
      ],
    },
    quiz: [
      {
        id: 'q-17-1',
        question:
          '¿Cuál es la conclusión más rigurosa de la evidencia empírica financiera sobre las estrategias basadas exclusivamente en análisis técnico en mercados líquidos modernos?',
        options: [
          'Que garantizan rendimientos superiores al mercado si se combinan al menos tres indicadores.',
          'Que aunque ciertos patrones pueden mostrar señal estadística ocasional, no son infalibles y sus aparentes ganancias suelen desaparecer tras controlar por sobreajuste, riesgo y costes de transacción.',
          'Que los soportes históricos impiden legalmente que un precio caiga por debajo de ese nivel.',
          'Que las medias móviles predicen con exactitud los resultados financieros antes de su publicación.',
        ],
        correctIndex: 1,
        explanation:
          'Estudios de referencia (como Sullivan, Timmermann y White, 1999; Lo, Mamaysky y Wang, 2000) muestran que significancia estadística no implica rentabilidad neta estable y que el data-snooping y los costes de fricción erosionan la mayoría de las reglas técnicas.',
        conceptTag: 'Evidencia empírica',
      },
      {
        id: 'q-17-2',
        question:
          'Un operador prueba 500 combinaciones distintas de medias móviles sobre datos de los últimos dos años y elige la combinación exacta «EMA-13 / EMA-41» porque arrojó el mayor beneficio simulado. ¿Qué error metodológico grave está cometiendo?',
        options: [
          'Diversificación excesiva de cartera.',
          'Cobertura de tipo de cambio.',
          'Sobreajuste (overfitting) y minería de datos (data-snooping).',
          'Aplicación estricta del análisis fundamental.',
        ],
        correctIndex: 2,
        explanation:
          'Buscar entre cientos de parámetros hasta hallar el que mejor encaja en el pasado ajusta ruido histórico irrepetible (overfitting), produciendo resultados decepcionantes al operar en tiempo real.',
        conceptTag: 'Sobreajuste',
      },
      {
        id: 'q-17-3',
        question:
          '¿Por qué una Media Móvil Simple de 50 sesiones reacciona con retraso cuando una acción cae repentinamente un 18% en un solo día?',
        options: [
          'Porque los mercados cierran durante los fines de semana.',
          'Porque el volumen de negociación cancela el cambio de precio.',
          'Porque la SMA solo utiliza precios de apertura y omite cierres.',
          'Porque promedia el nuevo precio junto con los 49 precios anteriores, dándole a la caída reciente solo 1/50 del peso total.',
        ],
        correctIndex: 3,
        explanation:
          'Al ponderar equitativamente los últimos 50 cierres, un choque de un solo día apenas mueve 1/50 de la media móvil. Ese rezago es inherente a su definición matemática.',
        conceptTag: 'Rezago de medias móviles',
      },
      {
        id: 'q-17-4',
        question:
          '¿Cómo actúa el sesgo de retrospectiva (hindsight bias) cuando alguien estudia gráficos bursátiles pasados?',
        options: [
          'Hace que los soportes y puntos de giro ya ocurridos parezcan obvios y fáciles de operar, ocultando la incertidumbre real que existía en el momento de decidir.',
          'Obliga al inversionista a pagar comisiones más bajas en su corredor.',
          'Elimina la correlación entre acciones y bonos.',
          'Asegura que los patrones alcistas se repitan con igual magnitud en el futuro.',
        ],
        correctIndex: 0,
        explanation:
          'Al conocer ya el lado derecho del gráfico, la mente racionaliza a posteriori qué señales habría «seguido» e ignora las múltiples señales ambiguas o fallidas que habría enfrentado en tiempo real.',
        conceptTag: 'Sesgo de retrospectiva',
      },
    ],
    flashcards: [
      {
        id: 'fc-17-1',
        front: '¿Por qué el análisis técnico NO es un método infalible?',
        back: 'Porque los precios pasados ya son públicos, los mercados incorporan noticias impredecibles, los indicadores técnicos reaccionan con retraso y los costes de fricción, el sobreajuste y los cambios de régimen invalidan patrones pasados.',
        tag: 'Pensamiento Crítico',
      },
      {
        id: 'fc-17-2',
        front: '¿Qué es un «latigazo» (whipsaw) en estrategias de medias móviles?',
        back: 'Es una secuencia de señales falsas de compra y venta en un mercado lateral (sin tendencia definida), que genera pérdidas repetidas y acumulación de comisiones.',
        tag: 'Medias Móviles',
      },
      {
        id: 'fc-17-3',
        front: '¿Qué demostró el experimento del lanzamiento de monedas de Burton Malkiel (1973)?',
        back: 'Que el ojo humano y el análisis chartista suelen identificar patrones «alcistas» o «bajistas» aparentemente claros incluso en gráficos generados por puro azar.',
        tag: 'Evidencia Empírica',
      },
      {
        id: 'fc-17-4',
        front: '¿Qué distingue a un resultado estadísticamente significativo de uno económicamente rentable en análisis técnico?',
        back: 'Una señal puede diferir levemente del azar puro en pruebas estadísticas, pero resultar perdedora en la práctica tras restar comisiones, diferencial bid-ask, deslizamiento (slippage) e impuestos.',
        tag: 'Costes de Fricción',
      },
    ],
    references: [
      {
        author: 'Lo, Andrew W.; Mamaysky, Harry; Wang, Jiang',
        year: '2000',
        title: 'Foundations of Technical Analysis: Computational Algorithms, Statistical Inference, and Empirical Implementation',
        publisherOrSource: 'The Journal of Finance, 55(4), 1705–1765',
        note: 'Analiza rigurosamente patrones técnicos y advierte que información estadística incremental no garantiza rentabilidad económica tras costes.',
      },
      {
        author: 'Sullivan, Ryan; Timmermann, Allan; White, Halbert',
        year: '1999',
        title: 'Data-Snooping, Technical Trading Rule Performance, and the Bootstrap',
        publisherOrSource: 'The Journal of Finance, 54(5), 1647–1691',
        note: 'Evaluación econométrica de casi 8,000 reglas técnicas controlando el sesgo de minería de datos en el índice Dow Jones.',
      },
      {
        author: 'Malkiel, Burton G.',
        year: '2023 (1.ª ed. 1973)',
        title: 'A Random Walk Down Wall Street (edición del 50.º aniversario)',
        publisherOrSource: 'W. W. Norton & Company',
        note: 'Clásico sobre eficiencia de mercados, gráficos aleatorios y límites del chartismo.',
      },
    ],
    academicNote:
      'Este módulo tiene fines estrictamente educativos y adopta una postura científica crítica: ningún patrón gráfico ni indicador técnico garantiza ganancias ni reemplaza el análisis de valor y la gestión de riesgos. El comercio frecuente de corto plazo suele conllevar mayores costes de transacción, carga tributaria y elevada probabilidad de pérdidas para inversionistas minoristas.',
  },

  // =========================================================================
  // MÓDULO 18: GESTIÓN DE RIESGOS
  // =========================================================================
  {
    id: 'mod-18',
    number: 18,
    title: 'Gestión de riesgos',
    shortTitle: 'Gestión de Riesgos',
    level: 'Avanzado',
    track: 'Banca, Mercados e Inversión',
    estimatedMinutes: 45,
    prerequisites: ['mod-15'],
    relatedLab: 'stock-market',
    objectives: [
      'Clasificar las principales fuentes de riesgo financiero (mercado, crédito, liquidez, operacional y de modelo) y explicar la asimetría matemática de las pérdidas.',
      'Calcular e interpretar el Drawdown Máximo (MDD), el Valor en Riesgo (VaR) paramétrico y comprender por qué el Expected Shortfall (CVaR) y las pruebas de estrés son esenciales.',
      'Aplicar técnicas prácticas de control de riesgo: dimensionamiento de posiciones, límites al apalancamiento, cobertura (hedging) y reservas de liquidez.',
      'Analizar fallos históricos de modelos cuantitativos para evitar la falsa sensación de seguridad ante eventos de cola pesada (fat tails).',
    ],
    sections: [
      {
        heading: '1. Taxonomía del riesgo y la brutal asimetría de las pérdidas',
        paragraphs: [
          'En finanzas avanzadas, gestionar riesgos no significa evitar toda incertidumbre —sin riesgo no existe prima de rendimiento sobre los activos seguros—, sino identificar, medir y acotar aquellas exposiciones capaces de causar un daño patrimonial irreversible. Los profesionales distinguen al menos cinco dimensiones: riesgo de mercado (movimientos adversos en precios de acciones, tasas de interés, divisas o materias primas), riesgo de crédito (incumplimiento de un deudor o contraparte), riesgo de liquidez (incapacidad de vender un activo o financiar obligaciones sin asumir descuentos ruinosos), riesgo operacional (fraudes, errores humanos o fallos tecnológicos) y riesgo de modelo (usar supuestos matemáticos incorrectos que subestiman la realidad).',
          'La razón más profunda por la que la supervivencia antecede a la rentabilidad es la asimetría aritmética de las pérdidas. Si un portafolio de $100,000 cae un 20% hasta $80,000, no basta un +20% para volver a empatar (eso solo llevaría a $96,000): se requiere un +25%. Si sufre una caída del 50%, necesita duplicarse (+100%) únicamente para regresar al punto de partida. Y si cae un 75%, exige un +300% de ganancia para recuperarse.',
          'Esta convexidad explica el principio de supervivencia de capital: evitar pérdidas catastróficas importa mucho más para la riqueza compuesta a largo plazo que capturar la última fracción de ganancia en un mercado eufórico. Dos portafolios con igual rendimiento promedio aritmético pueden terminar con riquezas finales muy distintas si uno sufre volatilidad extrema y drawdowns profundos (lo que se conoce como arrastre de volatilidad o volatility drag).',
        ],
        keyTakeaway:
          'Las pérdidas golpean con asimetría creciente: cuanto más profunda es una caída, exponencialmente mayor es la ganancia requerida solo para volver al capital inicial.',
      },
      {
        heading: '2. Métricas cuantitativas: Drawdown Máximo, VaR, Expected Shortfall y estrés',
        paragraphs: [
          'La volatilidad anualizada es útil, pero a los inversionistas les duele sobre todo cuánto pueden perder desde un máximo hasta el peor piso posterior. Esa métrica es el Drawdown Máximo (MDD), que mide la mayor caída porcentual pico-a-valle registrada en un periodo. El MDD captura la experiencia real de sufrimiento financiero y permite comprobar si un inversionista o institución habría soportado una crisis sin verse obligado a liquidar sus posiciones.',
          'En la banca y la gestión institucional, una métrica clásica para horizontes cortos es el Valor en Riesgo (VaR). Un VaR diario al 95% de $25,000 significa que, bajo los supuestos del modelo, se estima que en el 95% de los días hábiles la pérdida no superará $25,000 (y que en el 5% restante —aproximadamente 1 de cada 20 sesiones— sí la superará). El defecto crítico del VaR es que actúa como un punto de corte ciego: dice dónde empieza la zona de peligro (el percentil 5%), pero guarda silencio absoluto sobre cuán catastrófica puede ser la pérdida una vez cruzado ese umbral.',
          'Debido a que los mercados reales exhiben «colas pesadas» (fat tails) —caídas extremas que ocurren con mucha mayor frecuencia de lo que predice la campana normal de Gauss—, la regulación bancaria internacional (marco FRTB de Basilea III) promovió el paso del VaR hacia el Expected Shortfall (ES o CVaR). El Expected Shortfall calcula el promedio de las pérdidas dentro del peor porcentaje de escenarios (por ejemplo, el promedio del peor 2.5% o 5%), capturando la severidad de la cola. Como complemento indispensable, las pruebas de estrés (stress testing) simulan impactos concretos de crisis históricas (como 2008 o 2020) y escenarios hipotéticos severos para evaluar solvencia y liquidez.',
        ],
        keyTakeaway:
          'El VaR marca un umbral de pérdida en condiciones habituales, pero solo el Expected Shortfall, el Drawdown Máximo y las pruebas de estrés iluminan la magnitud del desastre en las colas extremas.',
      },
      {
        heading: '3. Defensas operativas: tamaño de posición, apalancamiento y cobertura',
        paragraphs: [
          'Medir el riesgo no sirve de nada si no se traduce en límites operativos claros antes de que estalle una crisis. La primera defensa es el dimensionamiento de posiciones (position sizing): definir qué fracción máxima del patrimonio total puede comprometerse en un solo activo o factor de riesgo, de modo que incluso un colapso total de un emisor no comprometa la viabilidad del portafolio. Una posición pequeña sobre un activo volátil puede aportar menos riesgo total que una posición concentrada sobre un activo aparentemente tranquilo.',
          'La segunda defensa consiste en restringir severamente el apalancamiento (invertir con dinero prestado o derivados de alto margen). El apalancamiento amplifica por igual ganancias y pérdidas, pero introduce un riesgo cualitativamente nuevo: la llamada de margen (margin call) y la liquidación forzada. Quien posee un activo sin deuda puede esperar una recuperación si los fundamentos resisten; quien opera apalancado 5 a 1 pierde el 100% de su patrimonio con una simple caída del 20% y queda expulsado del mercado en el peor momento.',
          'La tercera defensa es la cobertura (hedging), que emplea activos descorrelacionados o instrumentos derivados (como opciones de venta o futuros) para compensar parcialmente pérdidas en escenarios adversos. Sin embargo, toda cobertura real tiene un coste explícito —por ejemplo, la prima pagada por una opción o la renuncia a parte del rendimiento alcista— y conlleva riesgo de contraparte o de base. Asimismo, herramientas populares como las órdenes stop-loss ayudan a disciplinar salidas, pero NO garantizan el precio de ejecución cuando el mercado abre con un salto brusco (gap) tras una noticia nocturna.',
        ],
        keyTakeaway:
          'El verdadero control de riesgos combina tamaño prudente de posiciones, moderación estricta del apalancamiento, liquidez disponible y comprensión realista del coste y límites de cada cobertura.',
      },
    ],
    definitions: [
      {
        term: 'Drawdown Máximo (MDD)',
        definition:
          'Mayor caída porcentual acumulada desde un pico máximo histórico hasta el valle más bajo posterior antes de alcanzar un nuevo máximo. Mide la peor pérdida sostenida experimentada por un portafolio.',
        category: 'Gestión de Riesgos',
      },
      {
        term: 'Valor en Riesgo (VaR)',
        definition:
          'Estimación estadística de la pérdida máxima que no debería superarse en un horizonte temporal dado con un nivel de confianza específico (como 95% o 99%), sin especificar la magnitud de las pérdidas que exceden dicho umbral.',
        category: 'Gestión de Riesgos',
      },
      {
        term: 'Expected Shortfall (CVaR)',
        definition:
          'Pérdida promedio esperada condicionada a que las pérdidas superen el umbral del VaR. Es una medida coherente de riesgo porque cuantifica la severidad de los eventos extremos en la cola de la distribución.',
        category: 'Gestión de Riesgos',
      },
      {
        term: 'Riesgo de liquidez',
        definition:
          'Riesgo de no poder vender un activo rápidamente a un precio cercano a su valor de mercado (liquidez de mercado) o de no contar con efectivo para cumplir obligaciones y llamadas de margen (liquidez de financiamiento).',
        category: 'Gestión de Riesgos',
      },
    ],
    formulas: [
      {
        name: 'Drawdown y ganancia requerida para la recuperación',
        expression:
          'd = (V_pico − V_valle) / V_pico   |   Ganancia_recuperación = d / (1 − d)',
        variables: [
          'V_pico: valor máximo alcanzado por el portafolio antes de la caída',
          'V_valle: valor mínimo alcanzado tras el pico',
          'd: magnitud de la caída en formato decimal (por ejemplo, 0.40 para una caída del 40%)',
        ],
        interpretation:
          'Cuantifica la severidad de una pérdida y demuestra la relación convexa: conforme d se acerca a 1 (100%), la ganancia necesaria para recuperarse tiende al infinito.',
        limitations:
          'El drawdown máximo observado en el pasado nunca garantiza que una crisis futura no pueda provocar una caída aún más profunda o prolongada.',
      },
      {
        name: 'VaR paramétrico normal a un periodo',
        expression: 'VaR_α ≈ V_0 · z_α · σ   (asumiendo rendimiento medio diario μ ≈ 0)',
        variables: [
          'V_0: valor actual del portafolio',
          'z_α: valor crítico de la distribución normal estándar (1.645 al 95%; 2.326 al 99%)',
          'σ: volatilidad (desviación estándar) correspondiente al horizonte del VaR',
        ],
        interpretation:
          'Proporciona una referencia rápida de pérdida diaria habitual bajo normalidad estadística; por ejemplo, al 95% se espera superar ese umbral alrededor del 5% de las sesiones.',
        limitations:
          'Subestima drásticamente eventos extremos (colas pesadas), supone volatilidad constante e ignora cuánto dinero se pierde cuando el umbral es rebasado.',
      },
    ],
    numericalExample: {
      title: 'Cálculo del VaR paramétrico diario y asimetría ante una caída extrema',
      scenario:
        'Un portafolio institucional ilustrativo de V_0 = $1,000,000 exhibe una volatilidad diaria estimada de σ = 1.5% (0.015), con media diaria aproximada μ ≈ 0. Calculamos su VaR diario al 95% y 99%, y luego analizamos qué ocurre si una crisis de cola provoca un drawdown del 40%.',
      steps: [
        'VaR diario al 95% (z = 1.645): $1,000,000 × 1.645 × 0.015 = $1,000,000 × 0.024675 = $24,675.',
        'VaR diario al 99% (z = 2.326): $1,000,000 × 2.326 × 0.015 = $1,000,000 × 0.03489 = $34,890.',
        'Interpretación crítica: el VaR al 95% indica que aproximadamente 1 de cada 20 días de mercado la pérdida puede superar $24,675 (no que $24,675 sea el tope máximo posible).',
        'Escenario de crisis acumulada (drawdown d = 40%): el portafolio cae desde $1,000,000 hasta $600,000 (pérdida de $400,000).',
        'Ganancia necesaria para recuperar el pico inicial: d / (1 − d) = 0.40 / (1 − 0.40) = 0.40 / 0.60 = 0.6667 = +66.67% sobre los $600,000 restantes.',
      ],
      result:
        'VaR diario 95% = $24,675; VaR diario 99% = $34,890; una caída del 40% exige ganar +66.67% solo para volver a empatar.',
      insight:
        'Confiar únicamente en un VaR diario aparentemente manejable (2.47% del capital) oculta cómo varios días consecutivos de estrés con colas pesadas pueden acumular drawdowns difíciles de revertir.',
    },
    chartConfig: {
      title: 'Asimetría convexa de las pérdidas: caída vs. ganancia necesaria para empatar',
      subtitle:
        'Porcentaje de rendimiento positivo requerido únicamente para recuperar el capital previo tras distintos niveles de drawdown',
      kind: 'bar',
      primaryLabel: 'Ganancia requerida para empatar (%)',
      unit: '%',
      dataNote:
        'Relación matemática exacta derivada de la identidad Ganancia = d / (1 − d). Aplica de forma universal a cualquier cartera o activo financiero.',
      points: [
        { label: 'Caída -10%', value: 11.11 },
        { label: 'Caída -20%', value: 25.0 },
        { label: 'Caída -30%', value: 42.86 },
        { label: 'Caída -40%', value: 66.67 },
        { label: 'Caída -50%', value: 100.0 },
        { label: 'Caída -75%', value: 300.0 },
      ],
    },
    analogy:
      'Usar únicamente el VaR para gestionar riesgos es como construir un dique costero sabiendo solo qué altura no superarán las olas el 95% de los días del año, pero sin preguntar jamás qué altura puede alcanzar un huracán o un tsunami el 5% restante de los días.',
    caseStudy: {
      title: 'El colapso de Long-Term Capital Management (LTCM, 1998): apalancamiento y riesgo de modelo',
      classification: 'Caso histórico documentado',
      periodOrContext: 'Estados Unidos y mercados globales de renta fija, agosto–septiembre de 1998',
      narrative:
        'Fundado en 1994 con socios tan prestigiosos como los premios Nobel Myron Scholes y Robert C. Merton, el fondo de cobertura Long-Term Capital Management (LTCM) explotaba pequeñas diferencias de precio entre bonos relacionados apostando a su convergencia histórica. Dado que esos diferenciales eran diminutos, LTCM amplificó sus retornos usando un apalancamiento extremo superior a 25 a 1 sobre su patrimonio (y una exposición nocional en derivados aún mayor), confiando en modelos estadísticos de volatilidad y correlaciones históricas (incluido el VaR). En agosto de 1998, tras la moratoria de deuda soberana de Rusia, los inversionistas globales huyeron simultáneamente hacia los bonos más líquidos del Tesoro estadounidense: los diferenciales se ampliaron drásticamente a la vez en mercados supuestamente independientes, destruyendo casi todo el patrimonio de LTCM en cuestión de semanas. Para evitar un contagio sistémico entre los grandes bancos contraparte, el Banco de la Reserva Federal de Nueva York coordinó en septiembre de 1998 un rescate privado de aproximadamente $3,600 millones.',
      lessons: [
        'El apalancamiento extremo convierte desviaciones temporales de precios en insolvencia irreversible al forzar liquidaciones en mercados sin liquidez.',
        'Los modelos calibrados con periodos tranquilos fallan cuando el pánico empuja todas las correlaciones hacia +1 simultáneamente.',
        'La brillantez académica o el historial reciente de grandes ganancias nunca inmunizan contra el riesgo de liquidez y las colas pesadas.',
      ],
    },
    commonMistakes: [
      'Interpretar el VaR al 95% como «la pérdida máxima que puedo sufrir», ignorando completamente la severidad de las pérdidas situadas en el 5% más extremo.',
      'Creer que una orden stop-loss elimina el riesgo de grandes caídas en posiciones apalancadas, olvidando los huecos de apertura (gaps) y la falta de liquidez en crisis.',
      'Medir el riesgo solo en mercados alcistas tranquilos, cuando la volatilidad realizada es artificialmente baja y oculta exposiciones concentradas.',
    ],
    summary: [
      'La gestión de riesgos abarca mercado, crédito, liquidez, operaciones y riesgo de modelo, priorizando la preservación del capital frente a pérdidas asimétricas irreversibles.',
      'El VaR es una medida de umbral útil pero incompleta; el Expected Shortfall (CVaR), el Drawdown Máximo y las pruebas de estrés son indispensables para evaluar colas pesadas.',
      'Controlar el tamaño de cada posición y evitar el apalancamiento excesivo son las barreras más eficaces contra llamadas de margen y ruina financiera.',
      'Episodios documentados como LTCM (1998) recuerdan que los modelos estadísticos son mapas aproximados que deben complementarse con liquidez y humildad cuantitativa.',
    ],
    practicalExercise: {
      prompt:
        'Un portafolio ficticio pasó de un pico máximo de $200,000 a un valle de $125,000 durante una crisis bursátil (un drawdown del 37.5%). ¿Qué porcentaje de ganancia positiva necesita obtener desde $125,000 únicamente para regresar a su valor original de $200,000?',
      inputLabel: 'Ganancia requerida para empatar',
      unit: '%',
      expectedValue: 60,
      tolerance: 0.2,
      hint: 'Calcula cuánto dinero falta recuperar ($200,000 − $125,000) y divídelo entre el capital actual reducido ($125,000), o aplica d / (1 − d).',
      solutionSteps: [
        'Calculamos el monto que se debe recuperar: $200,000 − $125,000 = $75,000.',
        'Dividimos entre la base actual ($125,000): $75,000 / $125,000 = 0.60.',
        'Expresamos en porcentaje: 0.60 × 100 = 60.0% (verificación con fórmula: 0.375 / (1 − 0.375) = 0.375 / 0.625 = 60.0%).',
      ],
    },
    quiz: [
      {
        id: 'q-18-1',
        question:
          '¿Cuál es la principal ventaja conceptual del Expected Shortfall (CVaR) frente al Valor en Riesgo (VaR) tradicional?',
        options: [
          'El Expected Shortfall garantiza que nunca se superará la pérdida estimada.',
          'El Expected Shortfall mide la pérdida promedio dentro de la cola extrema más allá del umbral del VaR, capturando la severidad de las crisis.',
          'El Expected Shortfall no requiere datos de rendimientos ni supuestos sobre pérdidas.',
          'El Expected Shortfall siempre arroja un valor más bajo que el VaR, reduciendo el capital exigido a los bancos.',
        ],
        correctIndex: 1,
        explanation:
          'Mientras el VaR solo señala un percentil de corte y es ciego a lo que ocurre más allá, el Expected Shortfall promedia todas las pérdidas en esa cola extrema, reflejando mejor el riesgo de cola pesada.',
        conceptTag: 'VaR vs Expected Shortfall',
      },
      {
        id: 'q-18-2',
        question:
          'Un inversionista sufre un drawdown del 50% en una posición concentrada. ¿Qué rendimiento necesita desde ese nuevo piso únicamente para recuperar su capital original?',
        options: ['+50%', '+75%', '+100%', '+150%'],
        correctIndex: 2,
        explanation:
          'Usando d / (1 − d) = 0.50 / (1 − 0.50) = 1.00 = +100%. Si $100 caen a $50, hace falta ganar $50 sobre $50 (+100%) para volver a $100.',
        conceptTag: 'Asimetría de pérdidas',
      },
      {
        id: 'q-18-3',
        question:
          '¿Qué combinación de factores precipitó principalmente el colapso de Long-Term Capital Management en 1998?',
        options: [
          'Apalancamiento extremo, confianza excesiva en correlaciones históricas y evaporación súbita de liquidez global tras la crisis rusa.',
          'Ausencia total de deuda e inversión exclusiva en letras del Tesoro a 3 meses.',
          'Invertir únicamente en empresas tecnológicas recién fundadas sin ingresos.',
          'Prohibición legal de utilizar derivados en Estados Unidos durante 1998.',
        ],
        correctIndex: 0,
        explanation:
          'LTCM combinó apalancamiento superior a 25:1 con modelos basados en correlaciones pasadas; cuando el choque ruso disparó la huida hacia la liquidez, todos sus diferenciales se movieron en contra a la vez.',
        conceptTag: 'Riesgo de modelo y apalancamiento',
      },
      {
        id: 'q-18-4',
        question:
          '¿Por qué una orden stop-loss fijada en $95 sobre una acción que cerró ayer en $100 NO garantiza vender exactamente en $95?',
        options: [
          'Porque las bolsas prohíben ejecutar órdenes de venta por debajo de $100.',
          'Porque el stop-loss solo funciona cuando la acción sube.',
          'Porque el stop-loss elimina el diferencial entre compra y venta.',
          'Porque si una noticia negativa hace que la acción abra al día siguiente con un hueco (gap) en $80, la orden se ejecutará al mejor precio disponible cercano a $80.',
        ],
        correctIndex: 3,
        explanation:
          'Una orden stop estándar se convierte en orden a mercado al tocar o cruzar el nivel activador; ante un gap de apertura sin transacciones intermedias, se ejecuta al precio disponible tras el salto.',
        conceptTag: 'Riesgo de ejecución y gaps',
      },
    ],
    flashcards: [
      {
        id: 'fc-18-1',
        front: '¿Por qué el VaR paramétrico normal subestima el riesgo durante crisis financieras?',
        back: 'Porque asume una distribución normal con volatilidad constante, ignorando que los mercados reales tienen colas pesadas (eventos extremos mucho más frecuentes) y que el VaR no mide la magnitud de la pérdida una vez rebasado el umbral.',
        tag: 'VaR y Colas Pesadas',
      },
      {
        id: 'fc-18-2',
        front: '¿Cuál es la fórmula exacta de la ganancia necesaria para recuperarse de un drawdown porcentual d?',
        back: 'Ganancia requerida = d / (1 − d). Por ejemplo, una caída de 20% exige +25%, una de 40% exige +66.67% y una de 50% exige +100%.',
        tag: 'Drawdown',
      },
      {
        id: 'fc-18-3',
        front: '¿Qué diferencia al riesgo de liquidez de mercado del riesgo de liquidez de financiamiento?',
        back: 'La liquidez de mercado es poder vender un activo sin hundir su precio; la liquidez de financiamiento es disponer de efectivo o crédito para cumplir pagos y llamadas de margen sin liquidar activos a la fuerza.',
        tag: 'Liquidez',
      },
      {
        id: 'fc-18-4',
        front: '¿Qué papel cumplen las pruebas de estrés (stress testing) en la gestión de riesgos?',
        back: 'Evalúan cómo resistiría una cartera o institución ante escenarios extremos históricos o hipotéticos (como choques severos de tasas, recesión o quiebre de correlaciones) donde los modelos estadísticos habituales fallan.',
        tag: 'Stress Testing',
      },
    ],
    references: [
      {
        author: 'Hull, John C.',
        year: '2023',
        title: 'Risk Management and Financial Institutions (6.ª ed.)',
        publisherOrSource: 'Wiley',
        note: 'Texto estándar universitario sobre VaR, Expected Shortfall, pruebas de estrés, riesgo de liquidez y Basilea III.',
      },
      {
        author: 'Jorion, Philippe',
        year: '2007',
        title: 'Value at Risk: The New Benchmark for Managing Financial Risk (3.ª ed.)',
        publisherOrSource: 'McGraw-Hill',
        note: 'Referencia clásica sobre medición cuantitativa de riesgo de mercado, limitaciones del VaR y casos históricos como LTCM.',
      },
      {
        author: 'Comité de Supervisión Bancaria de Basilea (BIS)',
        year: '2019',
        title: 'Minimum capital requirements for market risk',
        publisherOrSource: 'Bank for International Settlements',
        note: 'Estándar regulatorio internacional que sustituye el VaR por el Expected Shortfall en los requisitos de riesgo de mercado.',
      },
    ],
    academicNote:
      'Toda métrica cuantitativa de riesgo (volatilidad, VaR, CVaR) depende de parámetros estimados con datos pasados y no puede anticipar todos los eventos inéditos. Las técnicas de cobertura mediante derivados conllevan costes explícitos, riesgo de contraparte y complejidad operativa que pueden amplificar pérdidas si se utilizan de forma especulativa.',
  },

  // =========================================================================
  // MÓDULO 19: VALORACIÓN DE EMPRESAS
  // =========================================================================
  {
    id: 'mod-19',
    number: 19,
    title: 'Valoración de empresas',
    shortTitle: 'Valoración de Empresas',
    level: 'Avanzado',
    track: 'Valoración y Finanzas Corporativas',
    estimatedMinutes: 45,
    prerequisites: ['mod-16'],
    relatedLab: 'wall-street',
    objectives: [
      'Construir una valoración intrínseca mediante Flujos de Caja Descontados (DCF), conectando FCFF, WACC y el puente de Enterprise Value a valor por acción.',
      'Calcular e interpretar el Valor Terminal por el modelo de Gordon-Shapiro respetando las restricciones matemáticas y macroeconómicas del crecimiento perpetuo (g).',
      'Evaluar la sensibilidad de una valoración DCF frente a cambios en el WACC y la tasa terminal g, interpretando el valor como un rango y no como un punto único.',
      'Contrastar la valoración intrínseca con múltiplos comparables de mercado identificando sesgos del valuador y aplicando margen de seguridad.',
    ],
    sections: [
      {
        heading: '1. Principio rector del DCF: valor como presente de flujos futuros',
        paragraphs: [
          'En 1938, John Burr Williams formuló el principio que sigue siendo la columna vertebral de la valoración moderna: el valor económico intrínseco de cualquier negocio productivo equivale al valor presente de todos los flujos de efectivo netos que generará a lo largo de su existencia, descontados a una tasa acorde con su nivel de riesgo. Un dólar que la empresa producirá dentro de cinco años vale menos que un dólar disponible hoy debido al valor del dinero en el tiempo y a la incertidumbre inherente a que ese flujo realmente se materialice.',
          'En la práctica profesional existen dos rutas principales dentro del método de Flujos de Caja Descontados (DCF), y mezclarlas es un error grave de consistencia. La ruta más utilizada es la valoración de la firma completa: se proyecta el Flujo de Caja Libre para la Firma (FCFF —el efectivo disponible antes de pagar intereses y deuda, tras impuestos operativos y reinversiones en CapEx y capital de trabajo—) y se descuenta al Costo Promedio Ponderado de Capital (WACC). La suma de esos valores presentes arroja el Valor de Empresa (Enterprise Value, EV). Para obtener el valor atribuible a los accionistas (Equity Value), se resta la deuda financiera total y se suma el efectivo disponible.',
          'La segunda ruta es la valoración directa del patrimonio, que descuenta el Flujo de Caja Libre para el Accionista (FCFE —ya después de intereses y pagos/emisiones netas de deuda—) utilizando únicamente el costo del patrimonio (Ke). Ambas rutas deben conducir a conclusiones coherentes si los supuestos de apalancamiento son consistentes. Como recalca Aswath Damodaran, una buena valoración une una narrativa creíble sobre el negocio (tamaño de mercado, márgenes y reinversión necesaria para crecer) con disciplina numérica.',
        ],
        keyTakeaway:
          'El valor de una empresa proviene de los flujos de caja que puede distribuir después de financiar su propio crecimiento, descontados a una tasa coherente con quienes tienen derecho sobre esos flujos.',
      },
      {
        heading: '2. El Valor Terminal, Gordon-Shapiro y análisis de sensibilidad',
        paragraphs: [
          'Como las empresas no tienen una fecha de caducidad fija, resulta imposible proyectar ventas y gastos año por año hasta el infinito. Por ello, los modelos DCF dividen el tiempo en dos etapas: un periodo de proyección explícita (usualmente de 5 a 10 años, mientras la firma crece a tasas superiores al promedio económico) y un Valor Terminal (VT) que sintetiza en una sola cifra el valor presente de todos los flujos posteriores al último año explícito.',
          'El método más difundido para estimar el Valor Terminal es el modelo de perpetuidad creciente de Gordon-Shapiro: VT_n = FCFF_n × (1 + g) / (WACC − g). Esta fórmula impone dos reglas estrictas e innegociables. Primero, matemáticamente el WACC debe ser estrictamente superior a g (si g se acerca al WACC, el valor tiende erróneamente al infinito). Segundo, económicamente la tasa de crecimiento perpetuo g no puede superar de forma permanente el crecimiento nominal a largo plazo de la economía (aproximadamente inflación esperada más crecimiento real del PIB); si una sola empresa creciera para siempre más rápido que la economía mundial, acabaría siendo más grande que todo el planeta.',
          'Debido a que el Valor Terminal suele representar entre el 60% y el 80% del valor total en un DCF, pequeños cambios de medio punto porcentual en el WACC o en g alteran drásticamente el precio estimado por acción. Por esta razón, ningún analista riguroso entrega un único precio objetivo sin una matriz de sensibilidad (variando WACC y g simultáneamente) y escenarios alternativos (base, optimista y pesimista).',
        ],
        keyTakeaway:
          'El Valor Terminal domina la mayoría de los modelos DCF; someter WACC y g a límites macroeconómicos realistas y tablas de sensibilidad es obligatorio.',
      },
      {
        heading: '3. Valoración relativa (múltiplos), sesgos del valuador y margen de seguridad',
        paragraphs: [
          'Además del DCF, en Wall Street y la banca de inversión se utiliza masivamente la valoración relativa: estimar cuánto vale una empresa observando a qué múltiplos (EV/EBITDA, P/E, EV/Ventas o P/B) cotizan compañías comparables del mismo sector o a qué múltiplos se cerraron adquisiciones recientes. Los múltiplos son rápidos y reflejan el sentimiento actual del mercado, pero requieren ajustar por diferencias fundamentales: una empresa con mayor crecimiento rentable (ROIC alto) y menor riesgo merece legítimamente un múltiplo superior al promedio sectorial.',
          'El peligro clásico de confiar exclusivamente en múltiplos comparables es la ceguera ante burbujas sectoriales. Durante episodios de euforia, una empresa puede parecer «barata» a 40 veces beneficios solo porque sus competidores cotizan a 70 veces beneficios; cuando la burbuja estalla, todo el sector se desploma simultáneamente. Por ello, las mejores prácticas triangulan el DCF (ancla intrínseca) con los múltiplos comparables (referencia de mercado) y los múltiplos implícitos de salida.',
          'Por último, la valoración nunca es un ejercicio puramente mecánico libre de psicología. El sesgo de confirmación empuja con frecuencia a los analistas a ajustar sutilmente el WACC a la baja o a inflar g hasta que la hoja de cálculo «justifique» la recomendación que ya deseaban emitir. Reconocer la falibilidad de toda proyección lleva de vuelta a la defensa más sólida: exigir un margen de seguridad entre el valor intrínseco estimado de manera conservadora y el precio de mercado.',
        ],
        keyTakeaway:
          'Los múltiplos muestran qué precio paga hoy el mercado por empresas similares, pero solo el DCF anclado en flujos de caja y un margen de seguridad protegen frente a la sobrevaloración colectiva.',
      },
    ],
    definitions: [
      {
        term: 'Flujo de Caja Descontado (DCF)',
        definition:
          'Método de valoración intrínseca que estima el valor actual de un negocio descontando sus flujos de efectivo libres proyectados y su valor terminal a una tasa acorde con su riesgo.',
        category: 'Valoración de Empresas',
      },
      {
        term: 'Valor Terminal (VT)',
        definition:
          'Estimación del valor de una compañía al final del horizonte de proyección explícita, capturando todos los flujos de caja posteriores asumiendo un estado maduro y crecimiento estable.',
        category: 'Valoración de Empresas',
      },
      {
        term: 'Valor de Empresa (Enterprise Value, EV)',
        definition:
          'Valor económico total de los activos operativos de una empresa, equivalente a la suma del valor de mercado de su patrimonio y su deuda neta (deuda total menos efectivo).',
        category: 'Valoración de Empresas',
      },
      {
        term: 'Margen de seguridad',
        definition:
          'Descuento porcentual entre el valor intrínseco estimado de manera conservadora y el precio de mercado pagado, destinado a proteger al inversionista contra errores de estimación e imprevistos.',
        category: 'Valoración de Empresas',
      },
    ],
    formulas: [
      {
        name: 'Valoración DCF de la Firma (Enterprise Value)',
        expression:
          'EV = Σ_{t=1}^{n} [FCFF_t / (1 + WACC)^t] + [VT_n / (1 + WACC)^n],   donde   VT_n = FCFF_n·(1 + g) / (WACC − g)',
        variables: [
          'FCFF_t: Flujo de Caja Libre para la Firma proyectado en el año t',
          'WACC: Costo Promedio Ponderado de Capital (tasa de descuento)',
          'VT_n: Valor Terminal al final del último año explícito n',
          'g: tasa de crecimiento perpetuo nominal (siempre g < WACC y acotada por el PIB nominal de largo plazo)',
        ],
        interpretation:
          'Traduce toda la capacidad futura de generación de caja operativa en un valor equivalente a dinero de hoy.',
        limitations:
          'Es extremadamente sensible a pequeños cambios en WACC y g, y si se proyecta alto crecimiento sin presupuestar el CapEx necesario para sostenerlo (reinversión inconsistente), sobrevalora gravemente la firma.',
      },
      {
        name: 'Puente de Enterprise Value a Valor Intrínseco por Acción',
        expression:
          'Valor del Patrimonio = EV − Deuda Total + Efectivo   |   Valor por Acción = Valor del Patrimonio / Acciones Diluidas',
        variables: [
          'EV: Valor de Empresa obtenido mediante DCF o múltiplo EV/EBITDA',
          'Deuda Total: suma de deuda financiera de corto y largo plazo (incluidos arrendamientos financieros)',
          'Efectivo: caja y equivalentes no restringidos',
          'Acciones Diluidas: número total de acciones incluyendo dilución potencial por opciones o convertibles',
        ],
        interpretation:
          'Separa la parte del valor operativo que pertenece a los acreedores de la parte residual que corresponde a los accionistas comunes.',
        limitations:
          'En estructuras corporativas complejas deben deducirse también acciones preferentes, intereses minoritarios y pasivos laborales o contingentes no fondeados.',
      },
    ],
    numericalExample: {
      title: 'Valoración DCF paso a paso de Cordillera Cloud S.A. (empresa ficticia ilustrativa)',
      scenario:
        'Proyectamos 3 años explícitos para la empresa ficticia Cordillera Cloud S.A.: FCFF Año 1 = $110M, Año 2 = $121M y Año 3 = $133.10M. Su WACC es 10.0% y su tasa de crecimiento perpetuo a partir del Año 3 es g = 2.0%. Tiene Deuda Total de $200M, Efectivo de $60M (Deuda Neta = $140M) y 50 millones de acciones diluidas.',
      steps: [
        'Descontamos cada flujo explícito al 10.0%: PV_1 = 110 / 1.10 = $100.00M; PV_2 = 121 / 1.10² = 121 / 1.21 = $100.00M; PV_3 = 133.10 / 1.10³ = 133.10 / 1.331 = $100.00M.',
        'Sumamos el Valor Presente de los flujos explícitos: $100.00M + $100.00M + $100.00M = $300.00M.',
        'Calculamos el flujo del Año 4 (inicio de la perpetuidad): FCFF_4 = $133.10M × (1 + 0.02) = $135.762M.',
        'Calculamos el Valor Terminal al final del Año 3: VT_3 = $135.762M / (0.10 − 0.02) = $135.762M / 0.08 = $1,697.025M.',
        'Traemos VT_3 a valor presente dividiendo por (1.10)³ = 1.331: PV(VT_3) = $1,697.025M / 1.331 = $1,275.00M.',
        'Obtenemos el Valor de Empresa: EV = $300.00M + $1,275.00M = $1,575.00M (nota que el Valor Terminal representa el 80.95% del EV).',
        'Aplicamos el puente al patrimonio: Equity Value = $1,575.00M − $200.00M + $60.00M = $1,435.00M.',
        'Dividimos entre 50 millones de acciones: Valor Intrínseco por Acción = $1,435.00M / 50M = $28.70.',
      ],
      result:
        'Enterprise Value = $1,575.00M, Valor del Patrimonio = $1,435.00M y Valor Intrínseco estimado = $28.70 por acción.',
      insight:
        'Si esta acción cotizara en mercado a $34.00 no ofrecería margen de seguridad bajo estos supuestos; si cotizara a $21.50 ofrecería un margen de seguridad aproximado del 25%, siempre sujeto a verificar la solidez de los supuestos de crecimiento y WACC.',
    },
    chartConfig: {
      title: 'Sensibilidad del valor por acción al WACC (Cordillera Cloud S.A., ficticia)',
      subtitle:
        'Cómo cambia el valor intrínseco estimado por acción al variar el WACC entre 8% y 13% manteniendo g = 2.0%',
      kind: 'line',
      primaryLabel: 'Valor intrínseco por acción (USD)',
      unit: 'USD',
      dataNote:
        'Serie ilustrativa sintética calculada matemáticamente sobre el ejemplo numérico de Cordillera Cloud S.A. (FCFF $110M, $121M, $133.1M; g = 2.0%; Deuda Neta = $140M; 50M acciones). Demuestra la alta sensibilidad del DCF a la tasa de descuento.',
      points: [
        { label: 'WACC 8%', value: 39.35 },
        { label: 'WACC 9%', value: 33.26 },
        { label: 'WACC 10%', value: 28.7 },
        { label: 'WACC 11%', value: 25.15 },
        { label: 'WACC 12%', value: 22.31 },
        { label: 'WACC 13%', value: 19.99 },
      ],
    },
    analogy:
      'Valorar una empresa por DCF es como tasar una finca cafetalera productiva: su precio justo hoy no depende de cuánto entusiasmo haya esta semana en el pueblo, sino de cuántas cosechas netas (tras pagar fertilizantes, salarios y renovación de cafetales) producirá en los próximos años y cuánto riesgo climático y de precios asumes al comprarla.',
    caseStudy: {
      title: 'La burbuja puntocom (1999–2002): cuando los múltiplos narrativos desplazaron al flujo de caja',
      classification: 'Caso histórico documentado',
      periodOrContext: 'Mercado tecnológico Nasdaq (Estados Unidos), 1998–octubre de 2002',
      narrative:
        'Entre 1998 y marzo de 2000, el entusiasmo desbordado por Internet impulsó al índice Nasdaq Composite hasta un máximo histórico cercano a los 5,048 puntos. Decenas de empresas recién salidas a bolsa carecían de utilidades y quemaban efectivo aceleradamente, pero eran valoradas mediante métricas improvisadas como «precio por visitante» o comparaciones relativas frente a otros competidores igualmente sobrevalorados. Incluso compañías tecnológicas reales y rentables llegaron a cotizar a múltiplos que implícitamente requerían tasas de crecimiento extraordinarias durante décadas. Entre marzo de 2000 y octubre de 2002, el Nasdaq Composite perdió aproximadamente un 78% desde su pico, demostrando con severidad que las narrativas sin sustento en flujos de caja futuros acaban ajustándose.',
      lessons: [
        'La valoración relativa falla colectivamente cuando todo un sector cotiza en territorio de burbuja.',
        'Proyectar un crecimiento alto en ingresos sin verificar márgenes sostenibles y necesidades de capital conduce a valoraciones ilusorias.',
        'Incluso una empresa tecnológicamente revolucionaria puede ser una mala inversión si se compra a un precio que ya descuenta un futuro perfecto imposible.',
      ],
    },
    commonMistakes: [
      'Fijar una tasa de crecimiento perpetuo g superior al crecimiento nominal de largo plazo de la economía (por ejemplo, g = 7% u 8% para siempre), inflando artificialmente el Valor Terminal.',
      'Olvidar descontar el Valor Terminal desde el año n hasta el presente (t = 0), sumando dólares futuros del año 5 directamente con dólares de hoy.',
      'Descontar Flujos de Caja Libre para la Firma (FCFF) con el costo del patrimonio (Ke) en lugar del WACC, o restar la deuda dos veces al mezclar FCFE con Enterprise Value.',
    ],
    summary: [
      'La valoración DCF ancla el valor de una empresa en el valor presente de sus flujos de caja libres futuros descontados a una tasa coherente con su riesgo.',
      'El Valor Terminal suele explicar la mayor parte del resultado; por ello, g debe ser estrictamente menor que el WACC y coherente con el crecimiento económico nominal de largo plazo.',
      'Una valoración responsable siempre se expresa como un rango sensible a escenarios de WACC, crecimiento y reinversión, nunca como una cifra exacta garantizada.',
      'Combinar DCF, múltiplos comparables bien ajustados y margen de seguridad reduce la exposición a burbujas y sesgos de confirmación.',
    ],
    practicalExercise: {
      prompt:
        'Una compañía ficticia proyecta un Flujo de Caja Libre para la Firma (FCFF) de $80 millones al final del Año 5. Si su tasa de crecimiento perpetuo a partir de ese momento es g = 2.5% anual y su WACC es 10.5%, calcula el Valor Terminal al final del Año 5 (VT_5) mediante la fórmula de Gordon-Shapiro (en millones de USD).',
      inputLabel: 'Valor Terminal al final del Año 5 (VT_5)',
      unit: 'M USD',
      expectedValue: 1025,
      tolerance: 1,
      hint: 'Aplica VT_5 = FCFF_5 × (1 + g) / (WACC − g). Recuerda multiplicar primero FCFF_5 por (1 + 0.025).',
      solutionSteps: [
        'Calculamos el flujo proyectado del Año 6: FCFF_6 = $80M × (1 + 0.025) = $82.0 millones.',
        'Calculamos el diferencial de tasas en el denominador: WACC − g = 0.105 − 0.025 = 0.08.',
        'Dividimos para obtener el Valor Terminal al final del Año 5: VT_5 = $82.0M / 0.08 = $1,025.0 millones USD.',
      ],
    },
    quiz: [
      {
        id: 'q-19-1',
        question:
          'En un modelo DCF por Flujo de Caja Libre para la Firma (FCFF), ¿qué ajuste debes realizar sobre el Valor de Empresa (EV) para llegar al Valor del Patrimonio atribuible a los accionistas (en una estructura estándar)?',
        options: [
          'Sumar la deuda total y restar el efectivo disponible.',
          'Restar la deuda financiera total y sumar el efectivo y equivalentes.',
          'Dividir directamente el EV entre la tasa de impuestos.',
          'Multiplicar el EV por la tasa de crecimiento perpetuo g.',
        ],
        correctIndex: 1,
        explanation:
          'Dado que EV = Patrimonio + Deuda Total − Efectivo, al despejar se obtiene Patrimonio = EV − Deuda Total + Efectivo (es decir, EV menos Deuda Neta).',
        conceptTag: 'Puente EV a Equity',
      },
      {
        id: 'q-19-2',
        question:
          '¿Por qué resulta económicamente inválido utilizar una tasa de crecimiento perpetuo g = 8% anual en dólares en el modelo de Gordon-Shapiro para una empresa madura?',
        options: [
          'Porque g nunca puede ser un número par en valoración financiera.',
          'Porque una tasa g alta reduce artificialmente el Valor Terminal a cero.',
          'Porque una empresa que creciera indefinidamente por encima del crecimiento nominal de la economía global terminaría siendo matemáticamente mayor que toda la economía mundial.',
          'Porque el modelo de Gordon-Shapiro solo admite tasas g negativas.',
        ],
        correctIndex: 2,
        explanation:
          'A perpetuidad, ninguna compañía puede crecer permanentemente por encima del crecimiento nominal de largo plazo de la economía en la que opera; g suele acotarse cerca de la tasa libre de riesgo o el PIB nominal esperado.',
        conceptTag: 'Restricciones de Gordon-Shapiro',
      },
      {
        id: 'q-19-3',
        question:
          'Manteniendo constantes los flujos de caja proyectados y la tasa g, ¿qué sucede con el valor intrínseco estimado en un modelo DCF cuando aumenta el WACC (por ejemplo, por un alza generalizada de tasas de interés)?',
        options: [
          'El valor intrínseco disminuye, especialmente en empresas cuyos flujos están muy concentrados en el futuro lejano.',
          'El valor intrínseco aumenta proporcionalmente al alza del WACC.',
          'El valor intrínseco no cambia porque el WACC solo afecta a los bonos.',
          'El Valor Terminal se vuelve necesariamente negativo.',
        ],
        correctIndex: 0,
        explanation:
          'Un mayor WACC incrementa el denominador tanto en el descuento de cada flujo como en (WACC − g) del Valor Terminal, reduciendo el valor presente (con mayor impacto en empresas de crecimiento de larga duración).',
        conceptTag: 'Sensibilidad al WACC',
      },
      {
        id: 'q-19-4',
        question:
          'Un analista calcula VT_5 = $1,000M al final del Año 5 y, con un WACC de 10%, suma directamente $1,000M al valor presente de los flujos de los Años 1 a 5 ($250M), obteniendo EV = $1,250M. ¿Qué error cometió?',
        options: [
          'Ninguno; el Valor Terminal ya está expresado en dólares del año 0.',
          'Debió multiplicar VT_5 por (1.10)^5 antes de sumarlo.',
          'Debió restar el Valor Terminal en lugar de sumarlo.',
          'Olvidó descontar VT_5 cinco años atrás dividiendo entre (1.10)^5, lo que sobrevaloró severamente la empresa.',
        ],
        correctIndex: 3,
        explanation:
          'La fórmula de Gordon-Shapiro VT_5 = FCFF_6 / (WACC − g) expresa el valor de la perpetuidad en el Año 5, no hoy; para sumarlo al valor presente debe traerse a t = 0 dividiendo por (1 + WACC)^5.',
        conceptTag: 'Descuento del Valor Terminal',
      },
    ],
    flashcards: [
      {
        id: 'fc-19-1',
        front: '¿Con qué tasa se descuenta el FCFF y con cuál el FCFE?',
        back: 'El FCFF (flujo para la firma completa) se descuenta al WACC y produce el Enterprise Value; el FCFE (flujo residual para accionistas) se descuenta al costo del patrimonio (Ke) y produce directamente el Valor del Patrimonio.',
        tag: 'Consistencia DCF',
      },
      {
        id: 'fc-19-2',
        front: '¿Cuáles son las dos restricciones clave de la tasa de crecimiento perpetuo g en Gordon-Shapiro?',
        back: '1) Matemáticamente: g debe ser estrictamente menor que el WACC. 2) Económicamente: g no puede exceder de forma perpetua el crecimiento nominal de largo plazo de la economía.',
        tag: 'Valor Terminal',
      },
      {
        id: 'fc-19-3',
        front: '¿Por qué es imprescindible presentar una matriz de sensibilidad (WACC vs. g) en toda valoración DCF?',
        back: 'Porque el Valor Terminal suele representar entre el 60% y 80% del valor total y pequeñas variaciones en los supuestos de descuento o crecimiento alteran drásticamente el precio intrínseco estimado.',
        tag: 'Sensibilidad',
      },
      {
        id: 'fc-19-4',
        front: '¿Cuál es el riesgo principal de valorar una empresa solo con múltiplos de competidores?',
        back: 'Si todo el sector atraviesa una burbuja de valoración, una empresa puede parecer «barata» en términos relativos frente a pares carísimos y aun así estar severamente sobrevalorada en términos intrínsecos.',
        tag: 'Valoración Relativa',
      },
    ],
    references: [
      {
        author: 'Damodaran, Aswath',
        year: '2012',
        title: 'Investment Valuation: Tools and Techniques for Determining the Value of Any Asset (3.ª ed.)',
        publisherOrSource: 'Wiley',
        note: 'Guía exhaustiva sobre valoración DCF, valoración relativa, consistencia de reinversión y sesgos del valuador.',
      },
      {
        author: 'Koller, Tim; Goedhart, Marc; Wessels, David (McKinsey & Company)',
        year: '2020',
        title: 'Valuation: Measuring and Managing the Value of Companies (7.ª ed.)',
        publisherOrSource: 'Wiley',
        note: 'Estándar profesional sobre creación de valor, ROIC, valor terminal y valoración corporativa aplicada.',
      },
      {
        author: 'Williams, John Burr',
        year: '1938',
        title: 'The Theory of Investment Value',
        publisherOrSource: 'Harvard University Press',
        note: 'Texto pionero que formalizó el valor intrínseco como valor presente de los flujos de efectivo futuros.',
      },
    ],
    academicNote:
      'Los modelos de valoración DCF reflejan la calidad de sus supuestos («basura entra, basura sale»): un valor intrínseco estimado nunca constituye un precio objetivo garantizado ni asegura que el mercado reconozca dicha valoración en un plazo determinado. Las condiciones macroeconómicas, tasas impositivas y dinámicas competitivas pueden modificar radicalmente el valor real de una empresa.',
  },

  // =========================================================================
  // MÓDULO 20: FINANZAS CORPORATIVAS
  // =========================================================================
  {
    id: 'mod-20',
    number: 20,
    title: 'Finanzas corporativas',
    shortTitle: 'Finanzas Corporativas',
    level: 'Avanzado',
    track: 'Valoración y Finanzas Corporativas',
    estimatedMinutes: 45,
    prerequisites: ['mod-16', 'mod-19'],
    relatedLab: 'wall-street',
    objectives: [
      'Dominar las tres decisiones centrales de las finanzas corporativas: presupuesto de capital (inversión), estructura de capital (financiamiento) y asignación de excedentes.',
      'Calcular el Costo Promedio Ponderado de Capital (WACC) a valores de mercado integrando el CAPM y el costo de la deuda después de impuestos.',
      'Evaluar proyectos mediante Valor Presente Neto (VPN) y Tasa Interna de Retorno (TIR), explicando por qué el VPN prevalece ante conflictos de escala o flujos no convencionales.',
      'Analizar la estructura óptima de capital contrastando el punto de partida de Modigliani-Miller, la teoría del intercambio (Trade-Off) y el orden jerárquico (Pecking Order).',
    ],
    sections: [
      {
        heading: '1. Las tres decisiones maestras y el Costo Promedio Ponderado de Capital (WACC)',
        paragraphs: [
          'Las finanzas corporativas responden a tres preguntas estratégicas que definen el destino de cualquier empresa: (1) decisión de inversión o presupuesto de capital: ¿en qué proyectos, plantas, tecnología o adquisiciones debemos invertir el capital?; (2) decisión de financiamiento o estructura de capital: ¿qué combinación de deuda y patrimonio conviene utilizar para financiar esos activos?; y (3) política de distribución: una vez financiados los proyectos rentables, ¿debemos retener caja, pagar dividendos o recomprar acciones?',
          'El hilo conductor que une estas decisiones es la creación sostenible de valor económico: una empresa solo crea valor cuando invierte capital en proyectos cuyo rendimiento sobre el capital invertido (ROIC) supera el costo de oportunidad de ese capital. Ese umbral mínimo de rentabilidad es el WACC (Costo Promedio Ponderado de Capital), que combina el rendimiento exigido por los accionistas (Ke, usualmente estimado mediante el modelo CAPM: Rf + β × Prima de Riesgo de Mercado) y el costo efectivo de la deuda después de impuestos (Kd × (1 − T)), ponderados estrictamente por sus valores de mercado —no por sus cifras históricas contables.',
          '¿Por qué el costo de la deuda se multiplica por (1 − T)? Porque en muchos sistemas tributarios los intereses de la deuda son deducibles de la base imponible del impuesto sobre la renta corporativa, generando un ahorro fiscal conocido como escudo fiscal de la deuda. No obstante, las reglas de subcapitalización y topes a la deducibilidad de intereses varían según el país y cambian con las reformas fiscales, por lo que nunca debe asumirse un beneficio fiscal automático sin revisar la legislación aplicable.',
        ],
        keyTakeaway:
          'El WACC marca la valla mínima de rentabilidad: crecer invirtiendo por debajo del WACC (ROIC < WACC) destruye valor económico aunque aumenten las ventas.',
      },
      {
        heading: '2. Presupuesto de capital: VPN, TIR y por qué el VPN tiene la última palabra',
        paragraphs: [
          'Al evaluar un proyecto de inversión concreto —como construir una planta logística o lanzar una nueva línea industrial—, la herramienta teórica y práctica superior es el Valor Presente Neto (VPN o NPV). El VPN descuenta al costo de capital apropiado todos los flujos de caja incrementales futuros que generará el proyecto y resta la inversión inicial. Si el VPN es positivo, el proyecto crea riqueza neta equivalente a esa suma en dólares de hoy; si es negativo, destruye valor y debe rechazarse.',
          'La Tasa Interna de Retorno (TIR o IRR) es la tasa de descuento específica que hace que el VPN de un proyecto sea exactamente igual a cero. Para un proyecto independiente con flujos convencionales (un desembolso inicial seguido solo de entradas positivas), la regla «aceptar si TIR > WACC» coincide con «aceptar si VPN > 0». Su atractivo es intuitivo porque expresa la rentabilidad como un porcentaje fácil de comunicar a un directorio.',
          'Sin embargo, la TIR adolece de tres fallas bien documentadas que obligan a priorizar el VPN cuando surgen conflictos. Primero, en proyectos mutuamente excluyentes de distinta escala, un proyecto pequeño puede exhibir una TIR del 40% pero un VPN de solo $2 millones, mientras un proyecto mayor exhibe una TIR del 22% con un VPN de $15 millones: los accionistas se enriquecen con dólares de VPN, no con porcentajes. Segundo, cuando los flujos cambian de signo más de una vez (por ejemplo, costes fuertes de cierre ambiental al final de una mina), pueden existir múltiples TIR matemáticas o ninguna. Tercero, la TIR asume implícitamente que los flujos intermedios se reinvierten a la propia TIR (a veces irreales), mientras el VPN asume reinversión al costo de capital.',
        ],
        keyTakeaway:
          'El VPN mide directamente la riqueza económica creada en dinero de hoy y resuelve correctamente los conflictos de escala y de flujos no convencionales donde la TIR falla.',
      },
      {
        heading: '3. Estructura de capital, dificultad financiera y disciplina en asignación de capital',
        paragraphs: [
          'En 1958, Franco Modigliani y Merton Miller demostraron un resultado revolucionario que sirve como punto de referencia teórico: en un mercado perfecto sin impuestos, sin costes de quiebra y con información simétrica, el valor de una empresa depende exclusivamente de la capacidad generadora de caja de sus activos reales, no de cómo se reparta el financiamiento entre deuda y patrimonio. Si la deuda es más barata que el patrimonio, endeudarse más hace al patrimonio residual más riesgoso, elevando exactamente Ke para compensar el ahorro.',
          'Al incorporar las fricciones del mundo real surgen dos teorías explicativas complementarias. La Teoría del Intercambio (Trade-Off Theory) sostiene que existe un balance óptimo entre los beneficios del escudo fiscal de la deuda y los crecientes costes de dificultad financiera (pérdida de clientes y proveedores temerosos de quiebra, tasas de crédito punitivas, gastos legales y renuncia a proyectos rentables por falta de caja). Por su parte, la Teoría del Orden Jerárquico (Pecking Order Theory, Myers y Majluf, 1984) explica que, debido a la asimetría de información entre gerentes e inversionistas externos, las empresas prefieren financiarse primero con flujo interno retenido, luego con deuda segura y solo en último extremo emitiendo nuevas acciones.',
          'Finalmente, la asignación de capital del directorio marca la diferencia a largo plazo entre empresas que multiplican el patrimonio y empresas que lo dilapidan. Cuando existen oportunidades con VPN positivo y ROIC superior al WACC, reinvertir crea valor; cuando el negocio madura sin proyectos rentables, devolver excedentes mediante dividendos sostenibles o recompras de acciones ejecutadas por debajo del valor intrínseco protege al accionista frente a adquisiciones costosas motivadas por el ego corporativo.',
        ],
        keyTakeaway:
          'La deuda prudente puede reducir el WACC por su escudo fiscal, pero el endeudamiento excesivo eleva el riesgo de dificultad financiera y arrebata flexibilidad estratégica en crisis.',
      },
    ],
    definitions: [
      {
        term: 'WACC (Costo Promedio Ponderado de Capital)',
        definition:
          'Tasa mínima de rendimiento que una empresa debe generar sobre sus activos para compensar proporcionalmente a sus acreedores (después de impuestos) y accionistas, ponderada a valores de mercado.',
        category: 'Finanzas Corporativas',
      },
      {
        term: 'Valor Presente Neto (VPN / NPV)',
        definition:
          'Diferencia entre el valor presente de los flujos de caja incrementales futuros de un proyecto y su inversión inicial. Mide el valor económico neto creado o destruido en dinero actual.',
        category: 'Finanzas Corporativas',
      },
      {
        term: 'Tasa Interna de Retorno (TIR / IRR)',
        definition:
          'Tasa de descuento porcentual que iguala a cero el Valor Presente Neto de una serie de flujos de efectivo. Es útil como referencia, pero inferior al VPN ante proyectos excluyentes o flujos no convencionales.',
        category: 'Finanzas Corporativas',
      },
      {
        term: 'Escudo fiscal de la deuda',
        definition:
          'Reducción en el impuesto sobre la renta corporativa originada por la deducibilidad fiscal de los intereses pagados por financiamiento, sujeto a generar utilidades gravables y a las normas tributarias locales.',
        category: 'Finanzas Corporativas',
      },
    ],
    formulas: [
      {
        name: 'Costo Promedio Ponderado de Capital (WACC)',
        expression:
          'WACC = [E / (E + D)] · Ke + [D / (E + D)] · Kd · (1 − T),   con   Ke = Rf + β · ERP',
        variables: [
          'E, D: valores de mercado del patrimonio y de la deuda financiera',
          'Ke: costo del capital propio estimado mediante el CAPM (Rf + β · Prima de Riesgo)',
          'Kd: costo de la deuda antes de impuestos (tasa marginal de financiamiento)',
          'T: tasa impositiva corporativa marginal aplicable a la deducibilidad de intereses',
        ],
        interpretation:
          'Representa el costo compuesto de financiar un dólar adicional de activos manteniendo constante la estructura de capital objetivo.',
        limitations:
          'Requiere pesos a valor de mercado (no contables), depende de estimaciones inciertas de beta y prima de riesgo, y solo aplica a proyectos cuyo riesgo operativo sea similar al de la empresa actual.',
      },
      {
        name: 'Valor Presente Neto (VPN)',
        expression: 'VPN = −I_0 + Σ_{t=1}^{n} [FC_t / (1 + r)^t]',
        variables: [
          'I_0: inversión inicial desembolsada en t = 0',
          'FC_t: flujo de caja incremental neto generado en el periodo t',
          'r: tasa de descuento ajustada al riesgo del proyecto (WACC si tiene riesgo similar a la empresa)',
        ],
        interpretation:
          'Si VPN > 0, el proyecto supera su costo de oportunidad y aumenta el valor económico de la empresa en la cuantía exacta del VPN.',
        limitations:
          'El VPN estático ignora la flexibilidad gerencial futura (opciones reales de postergar, ampliar o abandonar un proyecto si cambia el entorno) y es sensible a errores en los flujos proyectados.',
      },
    ],
    numericalExample: {
      title: 'Cálculo del WACC y decisión de inversión (VPN) en Pacífico Logística S.A. (ficticia)',
      scenario:
        'La empresa ficticia ilustrativa Pacífico Logística S.A. tiene un valor de mercado de patrimonio E = $800M (80%) y deuda D = $200M (20%). Datos de mercado: Rf = 4.0%, β = 1.40, prima de riesgo de mercado ERP = 5.0%, costo de deuda Kd = 8.0% y tasa impositiva T = 25%. Evalúa un centro automatizado con inversión inicial I_0 = $100M y flujos de caja incrementales de $44.00M (Año 1), $48.40M (Año 2) y $53.24M (Año 3).',
      steps: [
        'Calculamos el costo del patrimonio (CAPM): Ke = 4.0% + 1.40 × 5.0% = 4.0% + 7.0% = 11.0%.',
        'Calculamos el costo de la deuda después de impuestos: Kd × (1 − T) = 8.0% × (1 − 0.25) = 6.0%.',
        'Calculamos el WACC: (0.80 × 11.0%) + (0.20 × 6.0%) = 8.8% + 1.2% = 10.0%.',
        'Descontamos los flujos del proyecto al WACC de 10.0%: PV_1 = 44.00 / 1.10 = $40.00M; PV_2 = 48.40 / 1.21 = $40.00M; PV_3 = 53.24 / 1.331 = $40.00M.',
        'Sumamos los valores presentes de las entradas: $40.00M + $40.00M + $40.00M = $120.00M.',
        'Restamos la inversión inicial: VPN = −$100.00M + $120.00M = +$20.00M (la TIR exacta de estos flujos es 20.67%, muy superior al WACC de 10.0%).',
      ],
      result:
        'WACC = 10.0%, Valor Presente Neto (VPN) = +$20.00 millones y TIR = 20.67%: el proyecto crea valor y debe aprobarse financieramente.',
      insight:
        'Aun si el WACC subiera hasta 15%, el proyecto mantendría un VPN positivo (+$9.86M); solo destruiría valor si el costo de capital rebasara la TIR de 20.67%.',
    },
    chartConfig: {
      title: 'Perfil del Valor Presente Neto (VPN) según la tasa de descuento',
      subtitle:
        'Evolución del VPN del proyecto de Pacífico Logística S.A. (ficticia): cruza cero en la TIR exacta de 20.67%',
      kind: 'line',
      primaryLabel: 'VPN del proyecto (M USD)',
      unit: 'M USD',
      dataNote:
        'Serie ilustrativa sintética calculada exactamente sobre los flujos I_0 = −$100M, FC_1 = $44M, FC_2 = $48.40M y FC_3 = $53.24M. Al 10% (WACC) el VPN es +$20.00M; al 25% se vuelve negativo (−$6.57M).',
      points: [
        { label: 'r = 0%', value: 45.64 },
        { label: 'r = 5%', value: 31.8 },
        { label: 'r = 10%', value: 20.0 },
        { label: 'r = 15%', value: 9.86 },
        { label: 'r = 20%', value: 1.09 },
        { label: 'r = 25%', value: -6.57 },
      ],
    },
    analogy:
      'El WACC es como el listón en una prueba de salto de altura: no importa cuán espectacular sea la carrera de impulso (crecimiento de ventas), si el proyecto no logra saltar por encima del listón (WACC), el intento es nulo y el esfuerzo financiero destruye valor.',
    caseStudy: {
      title: 'La compra apalancada (2005) y quiebra de Toys "R" Us (2017): límites reales de la deuda',
      classification: 'Caso histórico documentado',
      periodOrContext: 'Estados Unidos, compra apalancada en 2005 y bancarrota (Capítulo 11) en septiembre de 2017',
      narrative:
        'En 2005, un consorcio de capital privado (KKR, Bain Capital y Vornado Realty Trust) adquirió la icónica juguetera Toys "R" Us mediante una compra apalancada (LBO) valorada en torno a $6,600 millones, cargando el balance de la compañía con aproximadamente $5,000 millones de deuda. Aunque los intereses eran deducibles fiscalmente en teoría, el servicio anual de esa deuda (cerca de $400 millones al año en gastos financieros) absorbió la mayor parte del flujo operativo justamente cuando la disrupción del comercio electrónico (Amazon y grandes cadenas omnicanal) exigía fuertes inversiones en logística, tecnología y remodelación de tiendas. Atrapada entre la falta de caja para invertir y el peso de los vencimientos, Toys "R" Us se acogió al Capítulo 11 en septiembre de 2017 y liquidó sus tiendas estadounidenses en 2018.',
      lessons: [
        'En la Teoría del Intercambio real, los costes indirectos de dificultad financiera —como no poder invertir ante competidores agresivos— pueden superar con creces al escudo fiscal de la deuda.',
        'Un nivel de apalancamiento sostenible en un entorno estable puede volverse mortal cuando cambia la estructura competitiva de una industria.',
        'La estructura de capital debe diseñarse para preservar flexibilidad financiera en periodos adversos, no solo para optimizar impuestos en el escenario base.',
      ],
    },
    commonMistakes: [
      'Calcular el WACC usando valores contables del patrimonio (del Balance General) en lugar de valores de mercado (capitalización bursátil), subestimando frecuentemente el peso real del capital propio.',
      'Aplicar el WACC promedio de toda la compañía para evaluar una nueva unidad de negocio mucho más riesgosa, aprobando proyectos que en realidad destruyen valor ajustado por riesgo.',
      'Elegir automáticamente el proyecto con mayor TIR entre dos alternativas mutuamente excluyentes sin comprobar cuál genera mayor VPN en dólares.',
    ],
    summary: [
      'Las finanzas corporativas buscan asignar capital y elegir estructura financiera para que el retorno sobre el capital invertido supere de manera sostenible al WACC.',
      'El WACC pondera a valores de mercado el costo del patrimonio (CAPM) y el costo de la deuda neto del escudo fiscal aplicable.',
      'El VPN es el criterio rector en presupuesto de capital porque mide valor absoluto creado y evita las trampas de escala y signos múltiples de la TIR.',
      'Equilibrar escudo fiscal, costes de dificultad financiera y flexibilidad estratégica evita crisis de endeudamiento como las observadas en compras excesivamente apalancadas.',
    ],
    practicalExercise: {
      prompt:
        'Una empresa ficticia mantiene una estructura de capital a valores de mercado compuesta por 70% patrimonio y 30% deuda. Su costo de capital propio (Ke) es 12.0%, su costo de deuda antes de impuestos (Kd) es 8.0% y su tasa de impuesto sobre la renta corporativa es 25%. Calcula su WACC en porcentaje (%).',
      inputLabel: 'WACC anual',
      unit: '%',
      expectedValue: 10.2,
      tolerance: 0.1,
      hint: 'Primero ajusta el costo de la deuda por impuestos: Kd × (1 − T). Luego pondera 0.70 × Ke + 0.30 × Kd_neto.',
      solutionSteps: [
        'Calculamos el costo de la deuda después de impuestos: 8.0% × (1 − 0.25) = 8.0% × 0.75 = 6.0%.',
        'Calculamos el aporte del patrimonio: 0.70 × 12.0% = 8.4%.',
        'Calculamos el aporte de la deuda neta de impuestos: 0.30 × 6.0% = 1.8%.',
        'Sumamos ambos componentes: WACC = 8.4% + 1.8% = 10.2%.',
      ],
    },
    quiz: [
      {
        id: 'q-20-1',
        question:
          'Una empresa debe elegir entre dos proyectos mutuamente excluyentes con igual riesgo y horizonte: el Proyecto A requiere $1M y tiene TIR = 35% y VPN = $0.30M; el Proyecto B requiere $10M y tiene TIR = 22% y VPN = $2.40M (ambos evaluados al WACC de 10%). Si la firma dispone de financiamiento, ¿cuál maximiza el valor para los accionistas?',
        options: [
          'El Proyecto A porque su TIR de 35% es superior.',
          'El Proyecto B porque genera un Valor Presente Neto mucho mayor ($2.40M frente a $0.30M).',
          'Ninguno, porque la TIR debe ser al menos el cuádruple del WACC.',
          'Ambos crean exactamente el mismo valor porque superan el WACC de 10%.',
        ],
        correctIndex: 1,
        explanation:
          'En proyectos mutuamente excluyentes de distinta escala, la TIR favorece artificialmente proyectos pequeños; el objetivo financiero es maximizar el valor económico absoluto creado (VPN).',
        conceptTag: 'VPN vs TIR',
      },
      {
        id: 'q-20-2',
        question:
          '¿Por qué el WACC debe calcularse ponderando deuda y patrimonio a valores de mercado y no a valores contables en libros?',
        options: [
          'Porque el costo de oportunidad real que enfrentan hoy los inversionistas y acreedores refleja el capital a precios actuales de mercado, no su costo histórico contable.',
          'Porque los valores contables no aparecen en el Balance General.',
          'Porque los valores de mercado eliminan el impuesto sobre la renta.',
          'Porque el valor contable siempre es mayor que el valor de mercado.',
        ],
        correctIndex: 0,
        explanation:
          'El WACC mide el rendimiento exigido hoy para financiar activos a precios vigentes; los valores en libros reflejan costos históricos que suelen diferir drásticamente del valor económico actual del patrimonio.',
        conceptTag: 'Ponderación del WACC',
      },
      {
        id: 'q-20-3',
        question:
          'Según la Teoría del Intercambio (Trade-Off Theory) de la estructura de capital, ¿qué impide que una empresa se financie al 99% con deuda para maximizar el escudo fiscal?',
        options: [
          'Que los intereses dejan de existir cuando la deuda supera el 50%.',
          'Que la deuda siempre tiene un costo más alto que el patrimonio incluso sin riesgo.',
          'Que las empresas con deuda no pueden calcular el VPN de sus proyectos.',
          'Que a partir de cierto nivel de endeudamiento los costes esperados de dificultad financiera, quiebra y pérdida de flexibilidad operativa superan el beneficio fiscal adicional.',
        ],
        correctIndex: 3,
        explanation:
          'La Trade-Off Theory contrapone el ahorro fiscal de los intereses contra los costes directos e indirectos de insolvencia y rigidez operativa que crecen aceleradamente al elevar el apalancamiento.',
        conceptTag: 'Estructura de capital',
      },
      {
        id: 'q-20-4',
        question:
          'De acuerdo con la Teoría del Orden Jerárquico (Pecking Order Theory) de Myers y Majluf (1984), ¿qué orden de fuentes de financiamiento tienden a preferir las empresas ante asimetría de información?',
        options: [
          '1. Emisión de nuevas acciones, 2. Deuda bancaria, 3. Flujo interno retenido.',
          '1. Deuda de alto riesgo, 2. Emisión de acciones, 3. Efectivo interno.',
          '1. Financiamiento interno (utilidades retenidas), 2. Deuda, 3. Emisión de nuevas acciones como último recurso.',
          'Les resulta completamente indiferente el orden en cualquier escenario.',
        ],
        correctIndex: 2,
        explanation:
          'Cuando los directivos saben más que el mercado sobre el valor real de la firma, emitir acciones suele interpretarse como señal de sobrevaloración; por eso prefieren caja interna primero, luego deuda y finalmente capital accionario.',
        conceptTag: 'Pecking Order',
      },
    ],
    flashcards: [
      {
        id: 'fc-20-1',
        front: '¿Cuándo crea valor económico el crecimiento de una empresa y cuándo lo destruye?',
        back: 'Crea valor cuando el capital reinvertido genera un ROIC estrictamente superior al WACC (VPN > 0). Si ROIC < WACC, crecer destruye valor para los propietarios aunque aumenten los ingresos.',
        tag: 'Creación de Valor',
      },
      {
        id: 'fc-20-2',
        front: 'Menciona tres situaciones donde la TIR puede conducir a una decisión errónea frente al VPN.',
        back: '1) Proyectos mutuamente excluyentes de distinta escala o duración; 2) flujos de caja no convencionales con múltiples cambios de signo (múltiples TIR); 3) supuesto irreal de reinversión a la propia TIR.',
        tag: 'VPN y TIR',
      },
      {
        id: 'fc-20-3',
        front: '¿Qué establece la Proposición I de Modigliani-Miller (1958) en mercados perfectos?',
        back: 'Sin impuestos, costes de quiebra ni asimetrías de información, el valor total de una empresa es independiente de su mezcla de deuda y patrimonio y depende únicamente de los flujos de sus activos.',
        tag: 'Modigliani-Miller',
      },
      {
        id: 'fc-20-4',
        front: '¿Cuándo una recompra de acciones crea valor para los accionistas que permanecen en la empresa?',
        back: 'Cuando se financia con excedentes genuinos (sin sacrificar proyectos de VPN positivo ni comprometer la solvencia) y las acciones se recompran a un precio inferior a su valor intrínseco.',
        tag: 'Asignación de Capital',
      },
    ],
    references: [
      {
        author: 'Brealey, Richard A.; Myers, Stewart C.; Allen, Franklin; Edmans, Alex',
        year: '2023',
        title: 'Principles of Corporate Finance (14.ª ed.)',
        publisherOrSource: 'McGraw-Hill Education',
        note: 'Manual universitario de referencia mundial sobre presupuesto de capital, WACC, estructura de capital y política de dividendos.',
      },
      {
        author: 'Modigliani, Franco; Miller, Merton H.',
        year: '1958',
        title: 'The Cost of Capital, Corporation Finance and the Theory of Investment',
        publisherOrSource: 'American Economic Review, 48(3), 261–297',
        note: 'Artículo fundacional sobre estructura de capital y costo de capital corporativo.',
      },
      {
        author: 'Myers, Stewart C.; Majluf, Nicholas S.',
        year: '1984',
        title: 'Corporate Financing and Investment Decisions When Firms Have Information That Investors Do Not Have',
        publisherOrSource: 'Journal of Financial Economics, 13(2), 187–221',
        note: 'Base teórica de la Teoría del Orden Jerárquico (Pecking Order Theory) en decisiones de financiamiento.',
      },
    ],
    academicNote:
      'Los modelos corporativos (CAPM, WACC, VPN y Trade-Off) simplifican la realidad para guiar decisiones racionales, pero requieren adaptar la tasa de descuento al riesgo específico de cada proyecto. La deducibilidad fiscal de intereses, la tributación de dividendos y las reglas sobre recompras de acciones varían ampliamente según la jurisdicción y están sujetas a reformas legales.',
  },
];
