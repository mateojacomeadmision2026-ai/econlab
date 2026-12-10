import type { CurriculumModule } from '../../types';

export const block4Modules: CurriculumModule[] = [
  {
    id: 'mod-21',
    number: 21,
    title: 'Marketing tradicional y digital',
    shortTitle: 'Marketing Tradicional y Digital',
    level: 'Principiante',
    track: 'Marketing, Ventas y Empresa',
    estimatedMinutes: 35,
    prerequisites: ['mod-03'],
    relatedLab: 'marketing',
    objectives: [
      'Comprender el marketing como un sistema integral de creación, comunicación y entrega de valor rentable, más allá de la publicidad aislada.',
      'Aplicar la arquitectura STP (Segmentación, Público Objetivo y Posicionamiento) y la mezcla de las 4P tanto en entornos físicos como digitales.',
      'Analizar el embudo de conversión digital desde las impresiones hasta la recompra y diferenciar métricas de vanidad de métricas financieras.',
      'Calcular e interpretar CAC, ROAS, ROAS de equilibrio y ROI neto de campaña considerando el margen bruto real del negocio.',
    ],
    sections: [
      {
        heading: 'Del intercambio al valor: fundamentos del marketing, STP y las 4P',
        paragraphs: [
          'En el lenguaje cotidiano suele confundirse el marketing con hacer anuncios o insistir para que alguien compre algo que no necesita. Desde la economía empresarial y la definición de la American Marketing Association, el marketing es mucho más amplio: es el proceso mediante el cual una organización identifica necesidades reales de las personas o empresas, diseña una oferta que genere valor superior a las alternativas disponibles, comunica ese valor con claridad y construye relaciones de intercambio sostenibles y rentables.',
          'Antes de gastar un solo dólar en promoción, el marketing estratégico exige responder tres preguntas mediante el marco STP. Primero, Segmentación: dividir un mercado heterogéneo en grupos con necesidades o conductas similares usando criterios geográficos, demográficos, psicográficos o conductuales. Segundo, Público Objetivo (Targeting): evaluar qué segmentos son suficientemente grandes, accesibles y rentables para atenderlos bien con los recursos disponibles. Tercero, Posicionamiento: definir el lugar claro y distintivo que la oferta ocupará en la mente del comprador frente a la competencia.',
          'Una vez definida la estrategia STP, se traduce en decisiones operativas a través de las clásicas 4P propuestas por E. Jerome McCarthy (1960): Producto (qué problema resuelve, calidad, empaque y servicio), Precio (valor capturado, estructura tarifaria y descuentos), Plaza o Distribución (canales físicos o digitales donde el cliente accede a la oferta) y Promoción (publicidad, relaciones públicas, contenido y fuerza de ventas). En la práctica moderna conviene revisarlas junto a las 4C centradas en el comprador: Solución para el cliente, Costo total, Conveniencia de compra y Comunicación bidireccional.',
        ],
        keyTakeaway:
          'La publicidad es solo una parte de la cuarta P: un marketing sólido comienza entendiendo a quién sirves, qué problema resuelves y con qué estructura de precios y distribución entregas valor rentable.',
      },
      {
        heading: 'Canales tradicionales frente a ecosistemas digitales y el embudo de conversión',
        paragraphs: [
          'El marketing tradicional abarca medios como televisión, radio, prensa escrita, publicidad exterior (vallas, transporte) y activaciones en el punto de venta físico. Su principal fortaleza es la capacidad de generar alcance masivo, notoriedad compartida y legitimidad en públicos amplios, aunque suele requerir presupuestos mínimos más elevados y ofrece una atribución menos granular de qué anuncio exacto produjo cada venta individual.',
          'El marketing digital —que incluye búsqueda pagada (SEM), posicionamiento orgánico en buscadores (SEO), redes sociales pagadas y orgánicas, correo electrónico, marketing de contenidos y programas de afiliados— permite segmentar audiencias por intención o comportamiento, ajustar presupuestos diariamente y medir cada paso del recorrido del comprador mediante un embudo de conversión (funnel): impresiones (cuántas veces se muestra un anuncio), clics (CTR), prospectos o leads registrados, clientes pagadores y clientes que recompran.',
          'Presentar lo tradicional y lo digital como mundos opuestos es un error estratégico. En empresas consolidadas funcionan de manera complementaria: los canales de alcance amplio construyen reconocimiento en la parte alta del embudo, mientras los canales digitales de intención (como la búsqueda pagada o el retargeting) capturan esa demanda cuando el usuario decide comprar. Además, ningún canal escala indefinidamente al mismo costo: a medida que aumenta la inversión en una misma audiencia, primero se captan los compradores más dispuestos y luego el costo marginal por cliente sube por saturación y rendimientos decrecientes.',
        ],
        keyTakeaway:
          'Los canales tradicionales y digitales cumplen roles complementarios a lo largo del embudo, y todo canal pagado enfrenta rendimientos marginales decrecientes cuando se escala sobre la misma audiencia.',
      },
      {
        heading: 'Economía unitaria de campañas: CAC, ROAS, ROAS de equilibrio y ROI neto',
        paragraphs: [
          'La facilidad para medir clics y visitas en internet creó una trampa frecuente: gestionar campañas por "métricas de vanidad" como impresiones, seguidores o clics baratos que no se traducen en ventas rentables. Para conectar el marketing con el estado de resultados, es indispensable medir el Costo de Adquisición de Cliente (CAC) —cuánto cuesta en promedio conseguir un cliente nuevo— y distinguirlo entre el CPA estrictamente publicitario y el CAC totalmente cargado, que incluye sueldos del equipo comercial, comisiones de afiliados y herramientas.',
          'Otro indicador omnipresente es el ROAS (Return on Ad Spend), que divide los ingresos brutos atribuibles entre la inversión publicitaria. El error más costoso en marketing digital consiste en celebrar un ROAS de 2x o 3x asumiendo que equivale a ganancia. Si un producto tiene un margen bruto de 30%, cada dólar vendido deja solo $0.30 de utilidad bruta antes de publicidad; por lo tanto, se necesita un ROAS mínimo de 1 / 0.30 = 3.33x (el ROAS de equilibrio) solo para no perder dinero en la primera compra.',
          'Finalmente, la atribución digital nunca es perfecta. Los modelos simples de "último clic" (last-click) suelen otorgar todo el mérito al último anuncio antes de la compra —por ejemplo, alguien que buscó el nombre exacto de la marca tras ver una valla o recomendación previa—, sobreestimando la eficacia de ciertos canales. Por ello, los equipos rigurosos complementan las plataformas de anuncios con pruebas de incrementalidad y experimentos controlados para verificar cuántas ventas realmente no habrían ocurrido sin la campaña.',
        ],
        keyTakeaway:
          'Ingresos altos no garantizan beneficio neto: el ROAS siempre debe compararse con el ROAS de equilibrio determinado por el margen bruto del producto y validarse frente a la incrementalidad real.',
      },
    ],
    definitions: [
      {
        term: 'Segmentación de mercado',
        definition:
          'Proceso de dividir un mercado heterogéneo en subgrupos de compradores con necesidades, características o comportamientos diferenciados que pueden responder de forma distinta a una propuesta de valor.',
        category: 'Estrategia de Marketing',
      },
      {
        term: 'Embudo de conversión (Funnel)',
        definition:
          'Modelo secuencial que representa las etapas desde que un usuario conoce una oferta hasta que compra y vuelve a comprar (impresiones, clics, leads, clientes y retención), permitiendo detectar dónde se pierden oportunidades.',
        category: 'Marketing Digital',
      },
      {
        term: 'Costo de Adquisición de Cliente (CAC)',
        definition:
          'Costo promedio total invertido en marketing y ventas para conseguir un nuevo cliente pagador durante un período determinado.',
        category: 'Economía Unitaria',
      },
      {
        term: 'ROAS (Retorno sobre la Inversión Publicitaria)',
        definition:
          'Razón entre los ingresos brutos atribuibles a una campaña publicitaria y el gasto directo en anuncios; mide ventas generadas por cada unidad monetaria pautada, pero no descuenta costos del producto.',
        category: 'Métricas de Campaña',
      },
    ],
    formulas: [
      {
        name: 'ROAS y ROAS de equilibrio (Break-even ROAS)',
        expression:
          'ROAS = Ingresos atribuibles / Inversión publicitaria;   ROAS_equilibrio = 1 / Margen bruto',
        variables: [
          'Ingresos atribuibles: ventas brutas asociadas a la campaña (en USD)',
          'Inversión publicitaria: presupuesto gastado directamente en pauta (en USD)',
          'Margen bruto: proporción del ingreso que queda tras costo de mercancía, envío y comisiones variables (en decimal, ej. 0.40)',
        ],
        interpretation:
          'Si el ROAS observado supera al ROAS de equilibrio, la campaña genera beneficio neto positivo desde el primer pedido; si es inferior, produce pérdida neta inicial aunque las ventas parezcan elevadas.',
        limitations:
          'No refleja costos fijos de la empresa, depende del modelo de atribución (que puede sobrestimar ventas que habrían ocurrido orgánicamente) y no captura compras repetidas futuras.',
      },
      {
        name: 'ROI neto de campaña (primer pedido) y CAC',
        expression:
          'ROI (%) = [(Utilidad bruta atribuible - Costo total de marketing) / Costo total de marketing] × 100;   CAC = Costo total de adquisición / Nuevos clientes',
        variables: [
          'Utilidad bruta atribuible: Ingresos atribuibles × Margen bruto',
          'Costo total de marketing: inversión en anuncios más comisiones de afiliados u otros costos directos de campaña',
          'Nuevos clientes: número de compradores únicos adquiridos en el período',
        ],
        interpretation:
          'El ROI neto muestra el rendimiento porcentual efectivo tras cubrir el costo del producto y la pauta. Un CAC inferior al margen bruto del primer pedido garantiza recuperación inmediata.',
        limitations:
          'En negocios de suscripción o alta recompra, un ROI negativo en el primer pedido puede ser viable solo si el valor de vida futuro (LTV) está demostrado con cohortes reales y existe liquidez suficiente para financiar la recuperación.',
      },
    ],
    numericalExample: {
      title: 'Evaluación integral de un embudo SEM: del presupuesto al ROI neto',
      scenario:
        'Caso ilustrativo ficticio: la tienda "Café Andino Directo" invierte $2,000 en anuncios de búsqueda pagada (SEM) con un CPM de $20, tasa de clics (CTR) de 4%, tasa de conversión de clic a lead de 10% y cierre de lead a cliente de 25%. Su ticket promedio (AOV) es $60 y su margen bruto tras producto y envío es 40%.',
      steps: [
        '1. Impresiones compradas = ($2,000 / $20) × 1,000 = 100,000 impresiones.',
        '2. Clics obtenidos = 100,000 × 0.04 = 4,000 clics (CPC efectivo = $2,000 / 4,000 = $0.50).',
        '3. Leads generados = 4,000 × 0.10 = 400 leads.',
        '4. Clientes nuevos = 400 × 0.25 = 100 clientes (CAC = $2,000 / 100 = $20.00 por cliente).',
        '5. Ingresos brutos = 100 × $60 = $6,000; ROAS = $6,000 / $2,000 = 3.00x.',
        '6. ROAS de equilibrio = 1 / 0.40 = 2.50x (como 3.00x > 2.50x, la campaña es rentable en la primera orden).',
        '7. Utilidad bruta = $6,000 × 0.40 = $2,400; Beneficio neto = $2,400 - $2,000 = $400; ROI neto = ($400 / $2,000) × 100 = 20%.',
      ],
      result: 'ROAS = 3.00x, CAC = $20.00, Beneficio neto = $400 y ROI neto = 20% en el primer pedido.',
      insight:
        'Si el margen bruto de este producto bajara de 40% a 30%, el mismo ROAS de 3.00x generaría solo $1,800 de utilidad bruta frente a $2,000 de gasto, convirtiendo una campaña aparentemente exitosa en una pérdida neta de -$200.',
    },
    chartConfig: {
      title: 'Rendimientos decrecientes al escalar un solo canal pagado',
      subtitle: 'Utilidad bruta atribuible frente a inversión publicitaria mensual (margen bruto constante de 40%)',
      kind: 'comparison',
      primaryLabel: 'Utilidad bruta (USD)',
      secondaryLabel: 'Inversión publicitaria (USD)',
      unit: 'USD',
      dataNote:
        'Serie ilustrativa sintética construida con margen bruto constante de 40% y ROAS decreciente (de 4.0x en $1,000 hasta 2.0x en $6,000) para mostrar la saturación de audiencia al escalar un único canal.',
      points: [
        { label: '$1k pauta', value: 1600, secondaryValue: 1000 },
        { label: '$2k pauta', value: 2800, secondaryValue: 2000 },
        { label: '$3k pauta', value: 3600, secondaryValue: 3000 },
        { label: '$4k pauta', value: 4160, secondaryValue: 4000 },
        { label: '$5k pauta', value: 4600, secondaryValue: 5000 },
        { label: '$6k pauta', value: 4800, secondaryValue: 6000 },
      ],
    },
    analogy:
      'El marketing tradicional y de marca funciona como cuidar la fertilidad de un campo y sembrar semillas a lo largo de la temporada, mientras la publicidad digital de respuesta directa es la cosecha: cosechar sin sembrar agota rápidamente el terreno y eleva cada vez más el costo de obtener nuevos frutos.',
    caseStudy: {
      title: 'Procter & Gamble y el recorte de pauta digital ineficiente (2017–2018)',
      classification: 'Caso histórico documentado',
      periodOrContext: 'Estados Unidos y mercados globales, 2017–2018',
      narrative:
        'Entre 2017 y 2018, Procter & Gamble (P&G), uno de los mayores anunciantes del mundo, revisó exhaustivamente su cadena de suministro de publicidad digital bajo el liderazgo de su Chief Brand Officer, Marc Pritchard. La compañía detectó fraude publicitario (tráfico de bots), anuncios servidos en espacios no visibles y excesiva repetición de impactos sobre las mismas audiencias hipersegmentadas. P&G recortó en más de USD 200 millones su gasto digital ineficiente y reorientó parte del presupuesto hacia medios con mayor alcance verificable y estándares de transparencia exigidos ante la Association of National Advertisers (ANA), sin registrar caídas en su crecimiento orgánico de ventas durante el período.',
      lessons: [
        'Mayor segmentación o más gasto digital no equivale automáticamente a mayor eficacia comercial si existen fraude, baja visibilidad o sobreexposición.',
        'La medición rigurosa exige auditar la calidad de los inventarios publicitarios y comprobar el efecto real en ventas incrementales, no solo los paneles de las plataformas.',
        'Combinar alcance amplio de calidad con disciplina presupuestaria protege el retorno del capital invertido en marketing.',
      ],
    },
    commonMistakes: [
      'Confundir un ROAS mayor a 1x con ganancia real, olvidando descontar el costo de mercancía, empaque, envío, pasarelas de pago y devoluciones.',
      'Tomar decisiones basadas en métricas de vanidad (alcance bruto, me gusta o clics muy baratos) sin verificar si ese tráfico convierte en clientes rentables.',
      'Suponer que duplicar el presupuesto en un canal mantendrá el mismo CAC, ignorando la saturación de audiencia y los rendimientos decrecientes.',
    ],
    summary: [
      'El marketing estratégico se apoya en el marco STP (segmentación, público objetivo y posicionamiento) y se ejecuta con coherencia a través de las 4P.',
      'Los canales tradicionales y digitales se complementan a lo largo del embudo de conversión, desde el descubrimiento hasta la recompra.',
      'El umbral mínimo de rentabilidad en el primer pedido es el ROAS de equilibrio (1 / margen bruto), que conecta pauta con economía del producto.',
      'Escalar inversión sin diversificar canales ni controlar incrementalidad conduce a subidas rápidas del CAC y erosión del ROI neto.',
    ],
    practicalExercise: {
      prompt:
        'Una empresa ficticia invierte $1,500 en una campaña de anuncios en redes sociales y logra ventas atribuibles por $4,800 (ROAS = 3.2x). Si el margen bruto del producto después de costo de mercancía y envío es de 35%, ¿cuál es el beneficio neto de la campaña en el primer pedido en USD?',
      inputLabel: 'Beneficio neto de campaña',
      unit: 'USD',
      expectedValue: 180,
      tolerance: 1,
      hint: 'Primero calcula la utilidad bruta multiplicando las ventas atribuibles por el margen bruto (0.35), y luego resta la inversión publicitaria.',
      solutionSteps: [
        '1. Identificar datos: Inversión publicitaria = $1,500; Ventas atribuibles = $4,800; Margen bruto = 35% (0.35).',
        '2. Calcular utilidad bruta = $4,800 × 0.35 = $1,680.',
        '3. Restar inversión publicitaria: Beneficio neto = $1,680 - $1,500 = $180.',
        '4. Verificación con ROAS de equilibrio: 1 / 0.35 = 2.86x. Como el ROAS logrado (3.20x) supera 2.86x, el resultado es positivo ($180, ROI neto = 12%).',
      ],
    },
    quiz: [
      {
        id: 'q-21-1',
        question:
          'Si un producto tiene un margen bruto de 25% tras costos de mercancía y envío, ¿cuál es el ROAS mínimo (ROAS de equilibrio) necesario para no perder dinero en la primera compra?',
        options: ['1.25x', '2.50x', '4.00x', '5.00x'],
        correctIndex: 2,
        explanation:
          'El ROAS de equilibrio se calcula como 1 / Margen bruto = 1 / 0.25 = 4.00x. Por cada $1 invertido en anuncios deben generarse al menos $4 en ventas para que el 25% de margen ($1) cubra exactamente la pauta.',
        conceptTag: 'ROAS de equilibrio',
      },
      {
        id: 'q-21-2',
        question: '¿Qué secuencia lógica describe correctamente la arquitectura estratégica STP?',
        options: [
          'Segmentación, Público Objetivo (Targeting) y Posicionamiento.',
          'Seguimiento, Tráfico pagado y Promoción masiva.',
          'Suscripción, Tasa de clics y Precio dinámico.',
          'Selección de medios, Tiempo de pauta y Presupuesto.',
        ],
        correctIndex: 0,
        explanation:
          'STP corresponde a Segmentation, Targeting y Positioning: primero se divide el mercado en grupos homogéneos, luego se eligen los segmentos atractivos y finalmente se diseña una posición diferenciada en su mente.',
        conceptTag: 'Estrategia STP',
      },
      {
        id: 'q-21-3',
        question:
          '¿Por qué suele aumentar el CAC cuando una empresa triplica repentinamente su presupuesto publicitario dentro de un mismo segmento digital?',
        options: [
          'Porque los impuestos digitales aumentan automáticamente al superar un umbral de clics.',
          'Porque primero se agota la audiencia con mayor intención de compra y los anuncios llegan a usuarios menos receptivos o saturados (rendimientos decrecientes).',
          'Porque el margen bruto del producto siempre disminuye cuando aumentan las impresiones.',
          'Porque el CTR aumenta indefinidamente y eso reduce los ingresos por venta.',
        ],
        correctIndex: 1,
        explanation:
          'Los algoritmos publicitarios tienden a mostrar anuncios primero a los usuarios con mayor probabilidad de convertir. Al escalar fuerte en el mismo segmento se encarecen las subastas y cae la conversión marginal, elevando el CAC.',
        conceptTag: 'Saturación de canales',
      },
      {
        id: 'q-21-4',
        question: '¿Cuál es la principal limitación del modelo de atribución de último clic (last-click)?',
        options: [
          'No permite calcular el número total de clics de una campaña.',
          'Impide conocer el ticket promedio de la tienda en línea.',
          'Asigna 100% del crédito al punto de contacto final, subestimando canales previos que crearon notoriedad y sobrevalorando búsquedas de marca.',
          'Exige obligatoriamente invertir en televisión nacional para funcionar.',
        ],
        correctIndex: 2,
        explanation:
          'La atribución de último clic ignora todo el recorrido previo del consumidor (contenido, recomendación, branding) y atribuye la totalidad de la venta al último anuncio clicado, distorsionando la asignación presupuestaria.',
        conceptTag: 'Atribución digital',
      },
    ],
    flashcards: [
      {
        id: 'fc-21-1',
        front: '¿Qué significa el marco STP en marketing estratégico?',
        back: 'Segmentación (dividir el mercado), Targeting (elegir los segmentos objetivo rentables) y Posicionamiento (definir la propuesta distintiva en la mente del comprador).',
        tag: 'Estrategia',
      },
      {
        id: 'fc-21-2',
        front: '¿Cómo se calcula el ROAS de equilibrio y qué indica?',
        back: 'ROAS_equilibrio = 1 / Margen bruto (en decimal). Indica el múltiplo mínimo de ingresos por dólar publicitario para que la utilidad bruta iguale el gasto en anuncios en el primer pedido.',
        tag: 'Métricas',
      },
      {
        id: 'fc-21-3',
        front: '¿Cuál es la diferencia clave entre ROAS y ROI neto de campaña?',
        back: 'El ROAS mide ingresos brutos por dólar gastado en anuncios; el ROI neto descuenta los costos del producto y de marketing para medir la ganancia real sobre lo invertido.',
        tag: 'Rentabilidad',
      },
      {
        id: 'fc-21-4',
        front: '¿Por qué ocurren rendimientos decrecientes al escalar un canal digital?',
        back: 'Porque la audiencia con alta intención es finita: al aumentar el gasto en el mismo segmento sube la frecuencia de impacto, aumentan las pujas (CPM/CPC) y cae la tasa de conversión marginal.',
        tag: 'Marketing Digital',
      },
    ],
    references: [
      {
        author: 'Kotler, P. & Keller, K. L.',
        year: '2016',
        title: 'Dirección de Marketing (15.ª ed.)',
        publisherOrSource: 'Pearson Educación',
        note: 'Texto universitario de referencia sobre STP, mezcla de marketing y gestión del valor.',
      },
      {
        author: 'Farris, P. W., Bendle, N., Pfeifer, P. E. & Reibstein, D. J.',
        year: '2016',
        title: "Marketing Metrics: The Manager's Guide to Measuring Marketing Performance (3.ª ed.)",
        publisherOrSource: 'Pearson FT Press',
        note: 'Definiciones estándar de embudos, CAC, ROAS, márgenes y atribución.',
      },
      {
        author: 'Sharp, B.',
        year: '2010',
        title: "How Brands Grow: What Marketers Don't Know",
        publisherOrSource: 'Oxford University Press',
        note: 'Evidencia empírica sobre alcance, penetración de mercado y límites de la hipersegmentación.',
      },
    ],
    academicNote:
      'Toda campaña de marketing tradicional o digital debe respetar la publicidad veraz, el consentimiento informado y la normativa vigente de protección de datos personales (como el RGPD en la Unión Europea o la Ley Orgánica de Protección de Datos Personales en Ecuador, sujetas a actualizaciones regulatorias). Ninguna métrica de plataforma garantiza rentabilidad futura: las tasas de conversión y los costos de subasta fluctúan según competencia, estacionalidad y cambios en privacidad.',
  },
  {
    id: 'mod-22',
    number: 22,
    title: 'Psicología del consumidor',
    shortTitle: 'Psicología del Consumidor',
    level: 'Intermedio',
    track: 'Marketing, Ventas y Empresa',
    estimatedMinutes: 35,
    prerequisites: ['mod-21'],
    relatedLab: 'marketing',
    objectives: [
      'Explicar cómo interactúan el pensamiento rápido (Sistema 1) y el deliberativo (Sistema 2) a lo largo del proceso de decisión de compra.',
      'Identificar sesgos cognitivos respaldados por la economía conductual (anclaje, aversión a la pérdida, efecto señuelo y sobrecarga de elección) y sus condiciones límite.',
      'Distinguir la persuasión ética y los empujones transparentes (nudges) de prácticas manipuladoras o dark patterns.',
      'Evaluar experimentos A/B mediante mejora relativa (lift) y significancia estadística (prueba Z y valor p) antes de implementar cambios comerciales.',
    ],
    sections: [
      {
        heading: 'Racionalidad limitada, Sistema 1 y Sistema 2 en las decisiones de compra',
        paragraphs: [
          'Los modelos económicos introductorios suelen suponer un consumidor perfectamente informado que compara todas las alternativas y maximiza su utilidad con precisión matemática. Sin embargo, Herbert Simon (Premio Nobel de Economía, 1978) demostró que los seres humanos operan bajo "racionalidad limitada": disponen de tiempo, atención y capacidad de cálculo finitos, por lo que buscan decisiones suficientemente buenas en lugar de óptimos exhaustivos.',
          'Sobre esa base, los psicólogos Daniel Kahneman (Premio Nobel de Economía, 2002) y Amos Tversky desarrollaron la teoría prospectiva (1979) y el marco de dos modos de procesamiento popularizado en "Pensar rápido, pensar despacio" (2011). El Sistema 1 opera de forma rápida, automática, intuitiva y con mínimo esfuerzo; el Sistema 2 es analítico, deliberado, lento y consume energía mental. En compras cotidianas de bajo costo (como elegir café o detergente) domina el Sistema 1 mediante atajos mentales; en decisiones complejas (vivienda, educación superior o software corporativo) interviene el Sistema 2, aunque sigue influido por impresiones iniciales y encuadres.',
          'Estos procesos recorren las cinco etapas clásicas del comportamiento del consumidor: reconocimiento de una necesidad, búsqueda de información, evaluación de alternativas, decisión de compra y evaluación poscompra. Tras adquisiciones costosas suele aparecer la disonancia cognitiva descrita por Leon Festinger (1957): la tensión psicológica de dudar si se eligió bien. Un buen servicio posventa, garantías claras y comunicación honesta reducen esa disonancia y fomentan la lealtad.',
        ],
        keyTakeaway:
          'El consumidor real decide con atención escasa combinando atajos intuitivos (Sistema 1) y análisis deliberado (Sistema 2); reducir la fricción cognitiva y la incertidumbre poscompra es central para el valor percibido.',
      },
      {
        heading: 'Sesgos de precio, arquitectura de elección e influencia social',
        paragraphs: [
          'La percepción de un precio rara vez es absoluta; casi siempre es relativa a un punto de referencia. El efecto de anclaje (Tversky & Kahneman, 1974) muestra que la primera cifra observada —por ejemplo, un plan corporativo de $300 antes de ver el plan estándar de $90— condiciona el juicio de qué parece razonable. Asimismo, la aversión a la pérdida indica que el malestar psicológico de perder una suma suele pesar más que la satisfacción de ganar la misma cantidad (con una asimetría empírica habitual cercana a 2 a 1 en estudios controlados), explicando por qué los periodos de prueba gratuita generan fuerte resistencia a renunciar al servicio una vez adoptado.',
          'La forma en que se estructuran las alternativas también altera la elección. El efecto señuelo o atracción asimétrica (Huber, Payne & Puto, 1982) ocurre cuando introducir una tercera opción claramente inferior a una de las existentes desplaza la preferencia hacia la opción dominante. Por otro lado, la sobrecarga de elección sugiere que ofrecer demasiadas variantes sin guía ni filtros puede paralizar al comprador, aunque la investigación posterior (como el metaanálisis de Scheibehenne, Greifeneder & Todd, 2010) aclara que este fenómeno no es automático: aparece sobre todo cuando el cliente carece de preferencias previas o de criterios sencillos de comparación.',
          'En el plano social, Robert Cialdini sistematizó principios de influencia ampliamente estudiados: reciprocidad (responder favorablemente cuando se recibe valor genuino primero), compromiso y coherencia, prueba social (observar reseñas y conductas de pares similares), autoridad creíble, simpatía, escasez y sentido de unidad. Cuando se aplican con hechos verificables —escasez real de cupos, testimonios auténticos, expertos legítimos—, ayudan al comprador a decidir con menor riesgo; cuando se falsifican, destruyen la reputación.',
        ],
        keyTakeaway:
          'Los precios y opciones se interpretan en contexto: anclaje, aversión a la pérdida, prueba social y diseño del catálogo moldean la elección, pero su efecto depende del contexto y requiere veracidad para ser sostenible.',
      },
      {
        heading: 'Experimentación A/B, rigor estadístico y frontera ética',
        paragraphs: [
          'Comprender teoría conductual genera hipótesis valiosas, pero nunca garantiza que un cambio concreto funcionará en una audiencia específica. El método científico aplicado al marketing digital es la prueba A/B (experimento aleatorizado controlado): se divide el tráfico al azar entre una Variante A (control actual) y una Variante B (con una modificación puntual, como el encuadre de precio o el orden de planes) para medir si cambia la tasa de conversión o el margen por visitante.',
          'Uno de los errores más frecuentes consiste en confundir una mejora observada en una muestra pequeña con un efecto real. Para evaluar si la diferencia entre dos tasas de conversión puede explicarse por puro azar, se utiliza una prueba Z de dos proporciones y se calcula el valor p (p-value). Convencionalmente se exige un valor p menor a 0.05 (nivel de confianza de 95%, equivalente a |Z| ≥ 1.96 en prueba bilateral), junto con un tamaño muestral previamente definido, evitando detener el experimento prematuramente apenas el resultado parece favorable.',
          'Finalmente, el conocimiento psicológico impone una responsabilidad ética estricta. Existe una línea clara entre los nudges transparentes (Thaler & Sunstein, 2008) —que facilitan buenas decisiones sin restringir la libertad ni engañar, como mostrar comparativas claras— y los dark patterns (patrones oscuros), tales como contadores de urgencia falsos que se reinician al recargar la página, cargos sorpresa añadidos en el último paso o procesos deliberadamente laberínticos para cancelar una suscripción. Además de ser antiéticos, los dark patterns provocan devoluciones, pérdida de confianza y sanciones crecientes por autoridades de defensa del consumidor.',
        ],
        keyTakeaway:
          'Toda hipótesis psicológica debe validarse con pruebas A/B estadísticamente rigurosas y ejecutarse con transparencia ética: manipular con patrones oscuros erosiona la confianza y expone a la empresa a riesgos legales.',
      },
    ],
    definitions: [
      {
        term: 'Aversión a la pérdida',
        definition:
          'Tendencia psicológica documentada por Kahneman y Tversky según la cual el impacto emocional negativo de una pérdida es más intenso que el bienestar producido por una ganancia de igual magnitud.',
        category: 'Economía Conductual',
      },
      {
        term: 'Efecto de anclaje',
        definition:
          'Sesgo cognitivo por el cual una cifra o referencia inicial influye de manera desproporcionada en las estimaciones y juicios de valor posteriores del consumidor.',
        category: 'Psicología de Precios',
      },
      {
        term: 'Efecto señuelo (Atracción asimétrica)',
        definition:
          'Fenómeno de elección en el que añadir una alternativa asimétricamente dominada (peor que una opción objetivo pero no claramente comparable con otra) incrementa la preferencia por la opción dominante.',
        category: 'Arquitectura de Elección',
      },
      {
        term: 'Disonancia cognitiva poscompra',
        definition:
          'Malestar o duda que experimenta el comprador tras adquirir un bien importante al percibir aspectos negativos de lo elegido o ventajas de las opciones descartadas.',
        category: 'Comportamiento del Consumidor',
      },
    ],
    formulas: [
      {
        name: 'Mejora relativa (Lift) en prueba A/B',
        expression: 'Lift relativo (%) = [(p_B - p_A) / p_A] × 100',
        variables: [
          'p_A: tasa de conversión observada en la variante de control A (conversiones A / visitas A)',
          'p_B: tasa de conversión observada en la variante de prueba B (conversiones B / visitas B)',
        ],
        interpretation:
          'Cuantifica en porcentaje cuánto creció o cayó la conversión de la variante B en relación con la línea base A, diferenciándolo del cambio en puntos porcentuales.',
        limitations:
          'Por sí solo no demuestra significancia estadística: un lift de +50% basado en 20 visitas carece de validez inferencial.',
      },
      {
        name: 'Estadístico Z para diferencia de dos proporciones',
        expression:
          'Z = (p_B - p_A) / √[p_pool × (1 - p_pool) × (1/n_A + 1/n_B)],   donde p_pool = (c_A + c_B) / (n_A + n_B)',
        variables: [
          'n_A, n_B: número de visitantes asignados aleatoriamente a las variantes A y B',
          'c_A, c_B: número de conversiones registradas en A y B',
          'p_pool: proporción combinada bajo la hipótesis nula de que ambas variantes convierten igual',
        ],
        interpretation:
          'Si |Z| ≥ 1.96 (prueba bilateral al 95% de confianza, p < 0.05), existe evidencia estadística razonable para rechazar que la diferencia observada sea mero azar.',
        limitations:
          'Requiere aleatorización limpia, independencia entre usuarios, tamaño muestral suficiente y disciplina para no revisar repetidamente y frenar la prueba al primer pico favorable (problema de peeking).',
      },
    ],
    numericalExample: {
      title: 'Prueba A/B sobre encuadre de precio anual frente a equivalente mensual',
      scenario:
        'Caso ilustrativo ficticio: una plataforma de cursos en línea asigna aleatoriamente 2,000 visitantes (1,000 a cada variante). La Variante A presenta la membresía como "Pago único de $240 al año" y logra 40 suscripciones. La Variante B la presenta como "$20 al mes (facturado anualmente: total $240)" con total transparencia y logra 60 suscripciones.',
      steps: [
        '1. Tasas de conversión: p_A = 40 / 1,000 = 0.04 (4.00%); p_B = 60 / 1,000 = 0.06 (6.00%).',
        '2. Diferencia absoluta = 6.00% - 4.00% = +2.00 puntos porcentuales.',
        '3. Lift relativo = [(0.06 - 0.04) / 0.04] × 100 = +50.00%.',
        '4. Proporción combinada: p_pool = (40 + 60) / (1,000 + 1,000) = 100 / 2,000 = 0.05.',
        '5. Error estándar: SE = √[0.05 × 0.95 × (1/1,000 + 1/1,000)] = √(0.0475 × 0.002) = √0.000095 ≈ 0.009747.',
        '6. Estadístico Z = (0.06 - 0.04) / 0.009747 ≈ 2.05.',
        '7. Como |Z| = 2.05 > 1.96, el valor p bilateral es ≈ 0.0402 (< 0.05): la mejora es estadísticamente significativa al 95% de confianza.',
      ],
      result: 'La Variante B eleva la conversión en +50% relativo (Z = 2.05, p ≈ 0.0402 < 0.05).',
      insight:
        'El siguiente paso profesional no es celebrar de inmediato, sino monitorear las cancelaciones y reembolsos durante 30 días para comprobar que el encuadre mensual transparente no aumentó la disonancia poscompra.',
    },
    chartConfig: {
      title: 'Variedad de catálogo y fricción de decisión (modelo ilustrativo)',
      subtitle: 'Tasa de conversión (%) según el número de opciones presentadas sin filtros de comparación',
      kind: 'line',
      primaryLabel: 'Tasa de conversión (%)',
      unit: '%',
      dataNote:
        'Serie ilustrativa sintética en forma de U invertida: ampliar opciones inicialmente mejora el ajuste a las preferencias, pero un exceso de alternativas sin curaduría puede elevar la fricción cognitiva.',
      points: [
        { label: '2 opciones', value: 5.2 },
        { label: '4 opciones', value: 6.8 },
        { label: '6 opciones', value: 7.1 },
        { label: '10 opciones', value: 6.2 },
        { label: '16 opciones', value: 4.9 },
        { label: '24 opciones', value: 3.6 },
      ],
    },
    analogy:
      'Un catálogo digital bien estructurado es como un sommelier o librero experimentado: no oculta opciones, sino que las agrupa con criterios claros para que el Sistema 2 no se agote comparando decenas de detalles irrelevantes.',
    caseStudy: {
      title: 'El experimento de las mermeladas (2000) y su revisión metanalítica (2010)',
      classification: 'Caso histórico documentado',
      periodOrContext: 'California, 2000; metaanálisis internacional, 2010',
      narrative:
        'En el año 2000, Sheena Iyengar (Columbia University) y Mark Lepper (Stanford University) publicaron en el Journal of Personality and Social Psychology un célebre estudio de campo realizado en el supermercado gourmet Draeger’s Market en California. Cuando instalaron una mesa de degustación con 24 sabores de mermelada, el 60% de los transeúntes se detuvo a mirar, pero solo el 3% de quienes se detuvieron compró un frasco; con una mesa de 6 sabores se detuvo el 40%, pero compró el 30% de ellos. Una década después, el metaanálisis de Benjamin Scheibehenne, Rainer Greifeneder y Peter Todd (2010, Journal of Consumer Research), tras revisar 50 experimentos, concluyó que el efecto promedio de sobrecarga de elección es cercano a cero si no se controlan moderadores: el bloqueo ocurre sobre todo cuando el comprador desconoce la categoría o carece de filtros claros para ordenar opciones.',
      lessons: [
        'Atraer más atención (tráfico o miradas) no equivale a lograr mayor conversión si la complejidad paraliza la decisión.',
        'Los hallazgos conductuales deben leerse con rigor científico y conciencia de sus condiciones límite, evitando convertir un solo estudio famoso en dogma universal.',
        'Cuando una tienda ofrece amplia variedad, herramientas como comparadores, categorías claras y filtros reducen la carga cognitiva y preservan la conversión.',
      ],
    },
    commonMistakes: [
      'Asumir que los sesgos cognitivos funcionan como botones automáticos infalibles sin considerar el contexto cultural, el precio ni la experiencia del comprador.',
      'Detener una prueba A/B con pocas decenas de visitas apenas una variante va ganando (peeking), introduciendo falsos positivos en las decisiones comerciales.',
      'Emplear falsa escasez, reseñas inventadas o suscripciones difíciles de cancelar (dark patterns), sacrificando la retención y la legitimidad de marca por ventas fugaces.',
    ],
    summary: [
      'El comportamiento de compra combina heurísticas rápidas del Sistema 1 con evaluación deliberada del Sistema 2 bajo atención limitada.',
      'El anclaje, la aversión a la pérdida, el efecto señuelo y la prueba social influyen en la percepción de valor, pero siempre dependen del contexto.',
      'Las pruebas A/B con cálculo de lift relativo, estadístico Z y valor p permiten separar mejoras genuinas del ruido estadístico.',
      'La persuasión comercial sostenible se basa en transparencia y valor real, evitando patrones oscuros que dañan al consumidor y a la reputación empresarial.',
    ],
    practicalExercise: {
      prompt:
        'En una prueba A/B de una página de producto, la Variante A obtuvo una tasa de conversión de 3.2% (160 compras en 5,000 visitas) y la Variante B obtuvo 4.0% (200 compras en 5,000 visitas). ¿Cuál es el incremento porcentual relativo (lift relativo) de la Variante B respecto a la Variante A, expresado en %?',
      inputLabel: 'Lift relativo de la Variante B',
      unit: '%',
      expectedValue: 25,
      tolerance: 0.5,
      hint: 'No confundas puntos porcentuales (4.0% - 3.2% = 0.8 pp) con lift relativo: divide la diferencia entre la tasa base de la Variante A y multiplica por 100.',
      solutionSteps: [
        '1. Identificar las tasas: p_A = 160 / 5,000 = 3.2% (0.032); p_B = 200 / 5,000 = 4.0% (0.040).',
        '2. Calcular la diferencia absoluta = 4.0% - 3.2% = 0.8 puntos porcentuales.',
        '3. Calcular el lift relativo = (0.8 / 3.2) × 100 = 0.25 × 100 = 25%.',
        '4. Verificación estadística complementaria: p_pool = 360 / 10,000 = 0.036; SE = √(0.036 × 0.964 × 2/5,000) ≈ 0.003726; Z = 0.008 / 0.003726 ≈ 2.15 (p ≈ 0.0318 < 0.05), por lo que la mejora también es estadísticamente significativa.',
      ],
    },
    quiz: [
      {
        id: 'q-22-1',
        question: 'Según la aversión a la pérdida descrita por Kahneman y Tversky, ¿qué afirmación es más precisa?',
        options: [
          'Los consumidores valoran exactamente igual ganar $50 que evitar perder $50.',
          'El dolor psicológico de perder una suma suele ser más intenso que la satisfacción de ganar esa misma cantidad.',
          'Las personas siempre eligen la opción más barata sin importar la calidad.',
          'El Sistema 2 elimina por completo los sesgos cuando existen precios en pantalla.',
        ],
        correctIndex: 1,
        explanation:
          'La teoría prospectiva documentó una función de valor asimétrica más empinada en el dominio de las pérdidas que en el de las ganancias: perder duele más de lo que alegra una ganancia equivalente.',
        conceptTag: 'Aversión a la pérdida',
      },
      {
        id: 'q-22-2',
        question: '¿Cómo opera el efecto señuelo (atracción asimétrica) en una tabla de precios?',
        options: [
          'Bajando el precio de todos los planes en un mismo porcentaje.',
          'Ocultando el precio hasta que el cliente ingresa su tarjeta de crédito.',
          'Añadiendo una tercera opción claramente menos conveniente que el plan objetivo para que este último destaque como la mejor elección.',
          'Eliminando la opción más económica para forzar la compra de la más costosa.',
        ],
        correctIndex: 2,
        explanation:
          'Una opción señuelo está asimétricamente dominada por la alternativa objetivo (cuesta similar o igual pero ofrece menos valor), facilitando la comparación y desplazando elecciones hacia el plan dominante.',
        conceptTag: 'Efecto señuelo',
      },
      {
        id: 'q-22-3',
        question:
          'En una prueba A/B bien diseñada, obtener un valor p = 0.24 significa que:',
        options: [
          'La Variante B es 24% más rentable y debe implementarse de inmediato.',
          'Existe un 24% de probabilidad de observar una diferencia al menos tan grande como la registrada si en realidad no hubiera efecto alguno; no hay significancia estadística al umbral habitual de 0.05.',
          'El experimento demostró con 76% de certeza matemática absoluta que el precio es óptimo.',
          'La prueba debe repetirse eliminando a los usuarios que no compraron.',
        ],
        correctIndex: 1,
        explanation:
          'Un valor p de 0.24 supera ampliamente el umbral estándar de 0.05, indicando que la diferencia observada puede atribuirse fácilmente a variación aleatoria y no justifica declarar un ganador.',
        conceptTag: 'Significancia estadística',
      },
      {
        id: 'q-22-4',
        question: '¿Cuál de las siguientes prácticas constituye un dark pattern (patrón oscuro) y no un nudge ético?',
        options: [
          'Mostrar una tabla comparativa clara de características entre tres planes.',
          'Recordar al cliente qué artículos dejó en su carrito con precios totales visibles.',
          'Incluir un temporizador regresivo falso de "oferta expira en 10 minutos" que se reinicia automáticamente cada vez que el usuario abre la página.',
          'Ofrecer un resumen de reseñas verificadas de compradores reales.',
        ],
        correctIndex: 2,
        explanation:
          'Fabricar urgencia inexistente engaña deliberadamente al consumidor para apresurar la compra. Un nudge ético preserva transparencia y libertad de elección sin distorsionar los hechos.',
        conceptTag: 'Ética conductual',
      },
    ],
    flashcards: [
      {
        id: 'fc-22-1',
        front: '¿En qué se diferencian el Sistema 1 y el Sistema 2 según Daniel Kahneman?',
        back: 'El Sistema 1 es rápido, automático, asociativo y requiere poco esfuerzo; el Sistema 2 es lento, analítico, deliberado y consume recursos limitados de atención.',
        tag: 'Economía Conductual',
      },
      {
        id: 'fc-22-2',
        front: '¿Qué es el efecto de anclaje en la fijación de precios?',
        back: 'Es la influencia desproporcionada de un primer precio o cifra de referencia sobre el juicio posterior de si una oferta resulta cara o conveniente.',
        tag: 'Sesgos Cognitivos',
      },
      {
        id: 'fc-22-3',
        front: '¿Cuáles son los principios clásicos de influencia sistematizados por Robert Cialdini?',
        back: 'Reciprocidad, compromiso y coherencia, prueba social, autoridad, simpatía, escasez y unidad (identidad compartida), siempre efectivos de forma duradera cuando son veraces.',
        tag: 'Persuasión',
      },
      {
        id: 'fc-22-4',
        front: '¿Qué umbral del estadístico Z suele usarse para significancia al 95% (bilateral) en pruebas A/B?',
        back: '|Z| ≥ 1.96 (equivalente a p < 0.05), siempre que exista aleatorización adecuada, muestra suficiente y no se detenga el experimento prematuramente.',
        tag: 'Pruebas A/B',
      },
    ],
    references: [
      {
        author: 'Kahneman, D.',
        year: '2011',
        title: 'Pensar rápido, pensar despacio (Thinking, Fast and Slow)',
        publisherOrSource: 'Debate / Farrar, Straus and Giroux',
        note: 'Síntesis fundamental sobre Sistema 1 y 2, heurísticas, anclaje y teoría prospectiva.',
      },
      {
        author: 'Cialdini, R. B.',
        year: '2021',
        title: 'Influencia: La psicología de la persuasión (ed. revisada y ampliada)',
        publisherOrSource: 'HarperCollins',
        note: 'Marco empírico sobre los principios de influencia social y su uso responsable.',
      },
      {
        author: 'Iyengar, S. S. & Lepper, M. R.',
        year: '2000',
        title: 'When Choice Is Demotivating: Can One Desire Too Much of a Good Thing?',
        publisherOrSource: 'Journal of Personality and Social Psychology, 79(6), 995–1006',
        note: 'Estudio clásico de sobrecarga de elección, complementado por el metaanálisis de Scheibehenne et al. (2010).',
      },
    ],
    academicNote:
      'El estudio de la psicología del consumidor tiene fines de comprensión y diseño de mejores propuestas de valor, no de manipulación. Normativas de protección al consumidor en diversas jurisdicciones —como las directrices de la FTC en EE. UU., la Ley de Servicios Digitales (DSA) en la Unión Europea y las leyes nacionales de defensa del consumidor, sujetas a reformas— restringen activamente los patrones oscuros y la publicidad engañosa. Asimismo, los hallazgos de psicología experimental tienen grados variables de replicación y deben validarse en el contexto real de cada negocio.',
  },
  {
    id: 'mod-23',
    number: 23,
    title: 'Branding',
    shortTitle: 'Branding y Capital de Marca',
    level: 'Intermedio',
    track: 'Marketing, Ventas y Empresa',
    estimatedMinutes: 35,
    prerequisites: ['mod-21', 'mod-22'],
    relatedLab: 'marketing',
    objectives: [
      'Distinguir entre identidad visual superficial y marca entendida como sistema de asociaciones mentales que reduce la incertidumbre de compra.',
      'Aplicar la pirámide de Capital de Marca Basado en el Consumidor (CBBE) de Kevin Lane Keller para diagnosticar la fortaleza de una marca.',
      'Integrar el enfoque clásico de posicionamiento diferenciado con la evidencia empírica sobre disponibilidad mental, disponibilidad física y activos distintivos.',
      'Cuantificar el valor económico del branding mediante prima de precio, elasticidad precio menor y efecto en el margen de contribución.',
    ],
    sections: [
      {
        heading: 'Qué es una marca más allá del logotipo: capital de marca (Brand Equity)',
        paragraphs: [
          'Es común reducir el branding a diseñar un logotipo atractivo o elegir una paleta de colores. En economía y gestión estratégica, una marca es mucho más profundo: es una red de significados, expectativas y asociaciones almacenadas en la memoria del consumidor. Cuando un comprador ve una marca en la que confía, reduce su costo de búsqueda y el riesgo percibido de equivocarse; esa confianza acumulada constituye el capital de marca (brand equity).',
          'Kevin Lane Keller (1993, 2020) estructuró este fenómeno en el modelo CBBE (Customer-Based Brand Equity) como una pirámide de cuatro niveles ascendentes. En la base está la prominencia o notoriedad (¿me reconoces y me recuerdas cuando surge la necesidad?). En el segundo nivel están el desempeño funcional (calidad, confiabilidad, precio) y la imagen simbólica. En el tercero aparecen los juicios racionales (credibilidad, superioridad) y los sentimientos emocionales. En la cúspide se ubica la resonancia: lealtad conductual sostenida, apego y recomendación activa.',
          'Esta arquitectura subraya una verdad operativa ineludible: el branding no puede fabricarse únicamente con mensajes aspiracionales si el producto, la entrega o la atención posventa contradicen la promesa. Cada experiencia coherente fortalece las conexiones neuronales favorables; cada fallo grave no atendido erosiona capital acumulado durante años.',
        ],
        keyTakeaway:
          'Una marca no es un adorno gráfico, sino un activo de confianza y memoria que simplifica la decisión del comprador cuando la experiencia real respalda de forma consistente la promesa comunicada.',
      },
      {
        heading: 'Posicionamiento diferenciado y disponibilidad mental: dos lentes complementarias',
        paragraphs: [
          'La escuela clásica de posicionamiento estratégico (Kotler & Keller; Al Ries & Jack Trout) sostiene que una marca fuerte define claramente su categoría de referencia, cumple los puntos de paridad indispensables para ser considerada creíble y construye puntos de diferencia relevantes y defendibles. En mercados especializados, servicios profesionales o tecnología B2B, ofrecer una ventaja técnica o de servicio inequívoca constituye un ancla poderosa para justificar la elección.',
          'En paralelo, la investigación empírica encabezada por Byron Sharp y el Ehrenberg-Bass Institute ("How Brands Grow", 2010) aportó hallazgos cruciales especialmente en categorías de consumo masivo: la mayoría de los compradores de cualquier marca son compradores ocasionales que alternan dentro de un repertorio de competidores, y las marcas crecen principalmente ganando penetración (más compradores) más que logrando lealtad exclusiva extrema. Bajo esta evidencia, dos palancas son decisivas: la disponibilidad mental (que la marca venga con facilidad a la mente en situaciones cotidianas de compra) y la disponibilidad física (que sea fácil encontrarla y adquirirla).',
          'Para sostener la disponibilidad mental sin depender solo de argumentos racionales largos, las marcas construyen activos distintivos consistentes: combinaciones cromáticas, formas de envase, jingles, símbolos o personajes que el Sistema 1 identifica en fracciones de segundo. Lejos de ser opuestas, diferenciación relevante y distintividad consistente se potencian mutuamente: la primera da razones para preferir y pagar más; la segunda garantiza que el comprador te reconozca y recuerde en el momento decisivo.',
        ],
        keyTakeaway:
          'Las marcas sólidas combinan una propuesta relevante con activos distintivos consistentes que maximizan tanto su disponibilidad mental (recordación) como su disponibilidad física (facilidad de compra).',
      },
      {
        heading: 'Economía del branding: prima de precio, elasticidad y equilibrio de horizontes',
        paragraphs: [
          'El valor financiero del branding se manifiesta en tres mecanismos concretos del estado de resultados. Primero, permite sostener una prima de precio (price premium) respecto a productos genéricos de especificaciones comparables. Segundo, reduce la elasticidad precio de la demanda: cuando aumentan los costos de insumos y es necesario ajustar precios, una marca sólida pierde menos volumen que un competidor indiferenciado. Tercero, abarata el costo futuro de adquisición porque eleva el tráfico orgánico, la tasa de conversión de los anuncios y la recomendación boca a boca.',
          'El trabajo empírico de Les Binet y Peter Field para el Institute of Practitioners in Advertising (IPA, 2013) analizó décadas de campañas documentadas y mostró dos horizontes distintos: la activación de ventas a corto plazo genera picos inmediatos que se desvanecen rápido al apagar la pauta, mientras la construcción de marca produce efectos más lentos al inicio pero acumulativos en el tiempo. Como punto de referencia orientativo —variable según industria, madurez y modelo de negocio—, sus estudios destacaron el valor de equilibrar inversión de marca y activación (frecuentemente citado alrededor de 60/40 en mercados maduros) en lugar de sacrificar la marca con descuentos permanentes.',
          'Desde el punto de vista contable, conviene mantener rigor: bajo las Normas Internacionales de Información Financiera (NIC 38, Activos Intangibles), el valor de una marca desarrollada internamente no se reconoce como activo en el balance general porque no puede separarse con fiabilidad del costo total de operar el negocio; solo aparece capitalizada cuando una empresa compra otra y asigna parte del precio pagado a la marca adquirida. Por ello, los rankings mediáticos de "valor de marca" deben interpretarse como estimaciones basadas en modelos con supuestos específicos, no como cifras contables auditadas.',
        ],
        keyTakeaway:
          'El branding se justifica financieramente cuando la prima de precio, la menor elasticidad y el menor CAC futuro generan un margen incremental superior a la inversión sostenida para construir y proteger la marca.',
      },
    ],
    definitions: [
      {
        term: 'Capital de marca (Brand Equity)',
        definition:
          'Valor diferencial añadido que el conocimiento, reconocimiento y asociaciones favorables de una marca aportan a un producto o servicio frente a una versión genérica equivalente.',
        category: 'Gestión de Marca',
      },
      {
        term: 'Disponibilidad mental',
        definition:
          'Probabilidad de que un comprador piense o recuerde una marca específica en las situaciones y momentos en que surge la necesidad de comprar dentro de su categoría.',
        category: 'Ciencia del Marketing',
      },
      {
        term: 'Prima de precio (Price Premium)',
        definition:
          'Diferencia porcentual o monetaria que los consumidores están dispuestos a pagar por una marca en comparación con un competidor de referencia o un producto genérico comparable.',
        category: 'Economía de Marca',
      },
      {
        term: 'Activos distintivos de marca',
        definition:
          'Elementos sensoriales no verbales o verbales (colores, tipografías, empaques, sonidos, logotipos, personajes) que permiten identificar rápidamente una marca sin necesidad de leer su nombre.',
        category: 'Identidad y Posicionamiento',
      },
    ],
    formulas: [
      {
        name: 'Prima de precio porcentual (Price Premium)',
        expression: 'Prima de precio (%) = [(P_marca - P_referencia) / P_referencia] × 100',
        variables: [
          'P_marca: precio promedio efectivo al que se vende el producto con marca',
          'P_referencia: precio promedio de un producto genérico o competidor base comparable',
        ],
        interpretation:
          'Mide el porcentaje adicional de precio que el mercado acepta pagar por el posicionamiento y la confianza de la marca respecto a una referencia.',
        limitations:
          'Debe analizarse junto con el volumen de ventas y la estructura de costos: una prima muy alta acompañada de caída severa en unidades vendidas puede reducir la utilidad total.',
      },
      {
        name: 'Contribución neta incremental del posicionamiento de marca',
        expression:
          'ΔContribución neta = [Q_marca × (P_marca - CV_marca) - Gasto_branding] - [Q_gen × (P_gen - CV_gen)]',
        variables: [
          'Q_marca, Q_gen: unidades vendidas en el período bajo posicionamiento de marca y escenario genérico',
          'P_marca, P_gen: precios unitarios respectivos',
          'CV_marca, CV_gen: costos variables unitarios (incluyendo empaque o calidad superior)',
          'Gasto_branding: inversión periódica en construcción de marca',
        ],
        interpretation:
          'Permite comprobar si la inversión en branding y calidad se paga con creces o si el mayor costo absorbe por completo la prima de precio lograda.',
        limitations:
          'El gasto de branding suele generar retornos en varios trimestres, por lo que evaluarlo en un solo mes puede subestimar su efecto acumulativo.',
      },
    ],
    numericalExample: {
      title: '¿Cuándo es financieramente rentable invertir en branding?',
      scenario:
        'Caso ilustrativo ficticio: comparamos dos tostadores de café de 500 g que venden 2,000 bolsas mensuales cada uno. Un productor genérico vende a $10.00 con costo variable de $6.00 y $0 de branding. La marca "Sierra Viva" invierte $2,500 al mes en construcción de marca y mejora su empaque distintivo (+$0.50 de costo variable, total $6.50), logrando vender las 2,000 bolsas a $13.00.',
      steps: [
        '1. Prima de precio lograda = [($13.00 - $10.00) / $10.00] × 100 = 30.00%.',
        '2. Productor genérico: margen de contribución unitario = $10.00 - $6.00 = $4.00; contribución mensual = 2,000 × $4.00 = $8,000.',
        '3. Marca "Sierra Viva": margen de contribución unitario = $13.00 - $6.50 = $6.50; contribución mensual bruta = 2,000 × $6.50 = $13,000.',
        '4. Contribución neta tras gasto mensual de branding = $13,000 - $2,500 = $10,500.',
        '5. Beneficio operativo incremental del branding = $10,500 - $8,000 = +$2,500 mensuales (+31.25% respecto al genérico).',
      ],
      result: 'La prima de precio de 30% genera $2,500 adicionales de contribución neta mensual después de cubrir empaque y pauta de marca.',
      insight:
        'El branding es una inversión económica disciplinada: si la marca solo lograra cobrar $11.50 (margen $5.00, total $10,000 menos $2,500 = $7,500), ganaría menos que el genérico y tendría que revisar su propuesta de valor o su gasto.',
    },
    chartConfig: {
      title: 'Trayectoria ilustrativa: solo promociones vs. equilibrio con branding',
      subtitle: 'Índice de ingresos trimestrales (Base = 100 en T1) con presupuestos totales equivalentes',
      kind: 'comparison',
      primaryLabel: 'Mix Branding + Activación (Índice)',
      secondaryLabel: 'Solo Promociones Corto Plazo (Índice)',
      unit: 'índice',
      dataNote:
        'Serie ilustrativa sintética basada cualitativamente en los hallazgos de Binet & Field (IPA, 2013): las promociones generan picos inmediatos pero sufren desgaste y erosión de precio, mientras el branding construye demanda base acumulativa.',
      points: [
        { label: 'T1', value: 100, secondaryValue: 112 },
        { label: 'T2', value: 108, secondaryValue: 115 },
        { label: 'T3', value: 119, secondaryValue: 111 },
        { label: 'T4', value: 132, secondaryValue: 107 },
        { label: 'T5', value: 146, secondaryValue: 103 },
        { label: 'T6', value: 160, secondaryValue: 99 },
      ],
    },
    analogy:
      'Depender únicamente de descuentos y anuncios de respuesta directa es como alquilar un megáfono cada semana: en cuanto dejas de pagar, nadie recuerda tu nombre; construir marca equivale a levantar un faro reconocible que sigue orientando a los barcos tormenta tras tormenta.',
    caseStudy: {
      title: 'El rediseño fallido del empaque de Tropicana (PepsiCo, 2009)',
      classification: 'Caso histórico documentado',
      periodOrContext: 'Estados Unidos, enero–febrero de 2009',
      narrative:
        'En enero de 2009, PepsiCo reemplazó el empaque histórico de su jugo de naranja Tropicana Pure Premium —reconocido durante décadas por la imagen de una naranja fresca con una pajilla (sorbete) clavada y su logotipo horizontal clásico— por un diseño minimalista que mostraba un vaso genérico y cambiaba por completo la tipografía. Según reportó The New York Times en febrero de 2009, en menos de dos meses las ventas de la línea cayeron aproximadamente un 20% (con pérdidas estimadas en decenas de millones de dólares entre ventas no realizadas y costos de rediseño y campaña), debido a que compradores habituales pasaban de largo frente al anaquel sin reconocer su marca en los pocos segundos de compra. En febrero de 2009, PepsiCo revirtió la decisión y restauró el empaque original.',
      lessons: [
        'Los activos distintivos acumulados en la memoria del consumidor (envase, ícono, color) son activos económicos reales que guían decisiones automáticas del Sistema 1.',
        'Cambiar radicalmente la identidad visual por aburrimiento interno del equipo de marketing puede destruir disponibilidad física y mental en cuestión de semanas.',
        'Las actualizaciones de marca deben evolucionar preservando códigos reconocibles y probarse previamente en contexto real de compra.',
      ],
    },
    commonMistakes: [
      'Rediseñar constantemente el logotipo y la identidad visual, impidiendo que los compradores construyan memoria automática de los activos distintivos.',
      'Invertir en campañas emocionales mientras el producto o la atención al cliente incumplen sistemáticamente la promesa comunicada.',
      'Abusar de descuentos permanentes para cumplir metas mensuales, entrenando al consumidor a percibir el precio regular como inflado y destruyendo la prima de marca.',
    ],
    summary: [
      'El capital de marca (brand equity) refleja el valor de confianza y recordación que reduce el riesgo percibido y mejora los resultados comerciales.',
      'La pirámide CBBE de Keller conecta notoriedad, desempeño e imagen con juicios, sentimientos y resonancia a largo plazo.',
      'La disponibilidad mental, la disponibilidad física y la consistencia de los activos distintivos son pilares empíricos del crecimiento sostenido.',
      'El branding crea valor financiero medible cuando eleva el margen neto mediante prima de precio y menor elasticidad por encima de su costo de mantenimiento.',
    ],
    practicalExercise: {
      prompt:
        'Un termo genérico de acero inoxidable se vende en el mercado a $20. Una marca reconocida vende un termo de capacidad y especificaciones comparables a $29. ¿Cuál es la prima de precio porcentual (Price Premium) de la marca respecto al producto genérico?',
      inputLabel: 'Prima de precio porcentual',
      unit: '%',
      expectedValue: 45,
      tolerance: 0.5,
      hint: 'Aplica [(Precio de la marca - Precio de referencia) / Precio de referencia] × 100.',
      solutionSteps: [
        '1. Identificar datos: P_marca = $29; P_referencia = $20.',
        '2. Calcular diferencia absoluta de precio = $29 - $20 = $9.',
        '3. Dividir entre el precio de referencia: $9 / $20 = 0.45.',
        '4. Expresar en porcentaje: 0.45 × 100 = 45%.',
      ],
    },
    quiz: [
      {
        id: 'q-23-1',
        question: 'En la pirámide CBBE de Kevin Lane Keller, ¿qué representa el nivel más alto (Resonancia de marca)?',
        options: [
          'El gasto total en diseño gráfico durante el lanzamiento.',
          'La simple identificación del logotipo sin intención de compra.',
          'Un vínculo profundo caracterizado por lealtad activa, apego, sentido de comunidad y recomendación.',
          'El precio más bajo de la categoría en el supermercado.',
        ],
        correctIndex: 2,
        explanation:
          'La resonancia corona la pirámide CBBE: refleja la intensidad y profundidad de la relación psicológica y conductual entre el cliente y la marca una vez construidas notoriedad, desempeño, imagen y juicios favorables.',
        conceptTag: 'Modelo CBBE',
      },
      {
        id: 'q-23-2',
        question: 'Según la evidencia empírica de Byron Sharp (How Brands Grow), ¿cuáles son dos motores fundamentales del crecimiento de marca?',
        options: [
          'Atender exclusivamente a un micronicho hiperleal y evitar nuevos clientes ocasionales.',
          'Maximizar la disponibilidad mental y la disponibilidad física apoyándose en activos distintivos consistentes.',
          'Cambiar los colores y empaques cada trimestre para sorprender al consumidor.',
          'Competir exclusivamente mediante cupones de descuento diarios.',
        ],
        correctIndex: 1,
        explanation:
          'Sharp documentó que las marcas crecen principalmente aumentando su base de compradores (penetración), lo cual exige ser fácilmente recordadas en situaciones de compra (disponibilidad mental) y fáciles de hallar y comprar (disponibilidad física).',
        conceptTag: 'Disponibilidad mental',
      },
      {
        id: 'q-23-3',
        question: '¿Qué lección central dejó el rediseño de empaque de Tropicana en 2009?',
        options: [
          'Que el diseño minimalista siempre incrementa las ventas en supermercados.',
          'Que eliminar abruptamente activos distintivos muy reconocidos dificulta la identificación rápida en el anaquel y puede desplomar las ventas.',
          'Que los consumidores de jugos nunca reaccionan al empaque.',
          'Que las marcas históricas no necesitan investigar antes de relanzarse.',
        ],
        correctIndex: 1,
        explanation:
          'Al suprimir la naranja con la pajilla y la tipografía icónica, los clientes habituales no reconocieron el producto en el punto de venta, demostrando el valor económico tangible de los activos distintivos.',
        conceptTag: 'Activos distintivos',
      },
      {
        id: 'q-23-4',
        question: 'Bajo la norma contable internacional NIC 38 (NIIF), ¿cómo se trata habitualmente una marca creada internamente por la propia empresa?',
        options: [
          'Se registra automáticamente como activo en el balance según el número de seguidores en redes sociales.',
          'No se capitaliza como activo intangible en el balance general porque no puede separarse con fiabilidad su costo del resto del negocio; sí puede reconocerse si se adquiere en una compra empresarial.',
          'Se clasifica como efectivo equivalente.',
          'Se contabiliza como pasivo a corto plazo.',
        ],
        correctIndex: 1,
        explanation:
          'La NIC 38 prohíbe reconocer marcas generadas internamente como activos intangibles en el balance debido a la imposibilidad de distinguir fiablemente su costo; en cambio, una marca adquirida a un tercero sí tiene un costo transaccional medible.',
        conceptTag: 'Contabilidad de intangibles',
      },
    ],
    flashcards: [
      {
        id: 'fc-23-1',
        front: '¿Cuáles son los cuatro niveles ascendentes de la pirámide CBBE de Keller?',
        back: '1) Prominencia/Notoriedad, 2) Desempeño e Imagen, 3) Juicios y Sentimientos, y 4) Resonancia de marca.',
        tag: 'CBBE',
      },
      {
        id: 'fc-23-2',
        front: '¿Qué diferencia a la disponibilidad mental de la disponibilidad física?',
        back: 'La disponibilidad mental es la facilidad con que la marca viene a la mente en momentos de compra; la disponibilidad física es la facilidad para encontrarla y comprarla en canales físicos y digitales.',
        tag: 'Crecimiento de Marca',
      },
      {
        id: 'fc-23-3',
        front: '¿Qué son los puntos de paridad frente a los puntos de diferencia?',
        back: 'Los puntos de paridad son atributos mínimos exigidos para ser considerado creíble en la categoría; los puntos de diferencia son atributos relevantes y creíbles por los que el cliente prefiere tu marca.',
        tag: 'Posicionamiento',
      },
      {
        id: 'fc-23-4',
        front: '¿Cómo protege una marca fuerte los márgenes cuando suben los costos de insumos?',
        back: 'Reduce la elasticidad precio de la demanda y sostiene una prima de precio, permitiendo trasladar parte de los mayores costos con menor pérdida de clientes que un producto genérico.',
        tag: 'Economía de Marca',
      },
    ],
    references: [
      {
        author: 'Keller, K. L. & Swaminathan, V.',
        year: '2020',
        title: 'Strategic Brand Management: Building, Measuring, and Managing Brand Equity (5.ª ed.)',
        publisherOrSource: 'Pearson',
        note: 'Obra de referencia universitaria sobre capital de marca y modelo CBBE.',
      },
      {
        author: 'Sharp, B.',
        year: '2010',
        title: "How Brands Grow: What Marketers Don't Know",
        publisherOrSource: 'Oxford University Press',
        note: 'Investigación empírica sobre disponibilidad mental y física y activos distintivos.',
      },
      {
        author: 'Binet, L. & Field, P.',
        year: '2013',
        title: 'The Long and the Short of It: Balancing Short and Long-Term Marketing Strategies',
        publisherOrSource: 'Institute of Practitioners in Advertising (IPA)',
        note: 'Análisis de efectividad histórica entre construcción de marca y activación promocional.',
      },
    ],
    academicNote:
      'El posicionamiento de marca debe ser veraz y verificable: prácticas como el greenwashing (atributos ecológicos exagerados o falsos) o la infracción de propiedad intelectual y marcas registradas conllevan graves riesgos legales y reputacionales regulados por las leyes de propiedad industrial y competencia de cada país. Las valoraciones monetarias de marca publicadas por consultoras dependen de metodologías propietarias y no sustituyen los estados financieros auditados.',
  },
  {
    id: 'mod-24',
    number: 24,
    title: 'Ventas y negociación',
    shortTitle: 'Ventas y Negociación',
    level: 'Intermedio',
    track: 'Marketing, Ventas y Empresa',
    estimatedMinutes: 40,
    prerequisites: ['mod-22'],
    relatedLab: 'business',
    objectives: [
      'Diferenciar la venta transaccional de la venta consultiva y estructurar un pipeline comercial con etapas verificables y pronósticos calibrados.',
      'Aplicar el método de negociación basada en principios (intereses, opciones, criterios objetivos, BATNA/MAAN y ZOPA).',
      'Calcular con precisión el impacto de los descuentos comerciales sobre el margen de contribución y el volumen adicional requerido para compensarlos.',
      'Diseñar acuerdos integrativos intercambiando variables de distinto valor relativo (precio, plazo de pago, volumen, entregas y servicio) para proteger la rentabilidad.',
    ],
    sections: [
      {
        heading: 'Venta consultiva, diagnóstico y gestión disciplinada del pipeline comercial',
        paragraphs: [
          'Un prejuicio muy extendido retrata las ventas como el arte de presionar a alguien para que compre lo que no desea. En los mercados modernos —y particularmente en ventas complejas o entre empresas (B2B)— la presión produce rechazo, cancelaciones y pérdida de clientes. La venta consultiva funciona de manera opuesta: el vendedor actúa como diagnosticador que investiga la situación del cliente, identifica problemas costosos, cuantifica sus consecuencias y demuestra cómo su solución aporta un retorno verificable.',
          'El investigador Neil Rackham (1988), tras analizar miles de entrevistas comerciales en el estudio que dio origen a SPIN Selling, comprobó que en ventas de alto valor los vendedores más efectivos no hablan más, sino que formulan mejores preguntas en cuatro niveles: Situación (contexto actual), Problema (dificultades o cuellos de botella), Implicación (consecuencias financieras u operativas de no resolver el problema) y Necesidad-Beneficio (valor concreto que el propio cliente reconoce al solucionarlo).',
          'Para que un equipo comercial sea predecible, cada oportunidad se gestiona en un pipeline (embudo de ventas) dividido en etapas definidas por compromisos observables del cliente —por ejemplo: calificación inicial, diagnóstico completado, propuesta validada con el decisor, negociación contractual y cierre— y nunca por "sensaciones" del vendedor. Calificar con rigor desde el inicio (confirmando necesidad real, presupuesto y autoridad de decisión) evita desperdiciar horas comerciales en cuentas sin ajuste y mejora la productividad total del negocio.',
        ],
        keyTakeaway:
          'Vender profesionalmente consiste en diagnosticar problemas reales y gestionar un pipeline con criterios objetivos y probabilidades históricas, no en presionar cierres artificiales.',
      },
      {
        heading: 'Negociación basada en principios: intereses, BATNA y ZOPA',
        paragraphs: [
          'El marco más influyente en negociación universitaria proviene del Programa de Negociación de Harvard (Roger Fisher, William Ury y Bruce Patton, "¡Sí, de acuerdo!", 1981/2011). Su propuesta central supera la falsa disyuntiva entre ser "duro" (agresivo) o "blando" (ceder por evitar conflicto) mediante cuatro principios: separar a las personas del problema, concentrarse en los intereses subyacentes y no en posiciones rígidas, inventar opciones de beneficio mutuo antes de decidir e insistir en criterios objetivos (precios de referencia de mercado, costos auditables o estándares técnicos).',
          'Antes de sentarse a negociar, toda parte profesional determina dos elementos críticos. El primero es su BATNA (Best Alternative to a Negotiated Agreement, o MAAN en español: Mejor Alternativa a un Acuerdo Negociado), que representa el mejor curso de acción real disponible si no se llega a acuerdo alguno. El segundo es el precio de reserva o punto de abandono, fijado directamente a partir del BATNA: jamás debe aceptarse un trato inferior a lo que ya se tiene asegurado fuera de la mesa.',
          'Cuando el precio máximo que el comprador está dispuesto a pagar supera el precio mínimo que el vendedor acepta recibir, existe una ZOPA (Zona de Posible Acuerdo). Dentro de ese rango cualquier trato crea valor para ambos en comparación con sus alternativas externas. Si la ZOPA no existe porque las expectativas están completamente desconectadas, retirarse con cortesía y profesionalismo suele ser mejor decisión que firmar un contrato deficitario o incumplible.',
        ],
        keyTakeaway:
          'Tu poder real en una negociación nace de la calidad de tu BATNA y de tu claridad sobre la ZOPA; centrarse en intereses y criterios objetivos abre acuerdos donde el regateo rígido se estanca.',
      },
      {
        heading: 'Aritmética de los descuentos y negociación integrativa',
        paragraphs: [
          'Uno de los errores más destructivos en ventas es conceder descuentos "pequeños" sin calcular su efecto real sobre las utilidades. Debido a que el costo variable del producto no cambia cuando bajas el precio, cada dólar descontado se resta íntegramente del margen de contribución. En una empresa con margen bruto de 30%, bajar el precio en 10% no reduce el margen en 10%, sino en un tercio (de $30 a $20 por cada $100 originales), obligando a vender un 50% más de unidades solo para ganar exactamente el mismo dinero total.',
          'Para evitar la erosión de márgenes propia de la negociación puramente distributiva (donde cada dólar que gana uno lo pierde el otro), los negociadores avanzados practican la negociación integrativa. Esta consiste en introducir múltiples variables sobre la mesa —plazo de pago, compromisos de volumen anual, fechas de entrega, garantías extendidas, capacitación o exclusividad parcial— aprovechando que cada variable tiene distinto costo y distinto valor para cada parte.',
          'Por ejemplo, otorgar un descuento de 5% a cambio de pago al contado en lugar de crédito a 60 días y un contrato anual puede mejorar simultáneamente el flujo de caja y la utilización de planta del vendedor, mientras reduce el costo unitario del comprador. Finalmente, una negociación comercial solo concluye con éxito cuando todas las condiciones, entregables y plazos de cobro quedan formalizados por escrito y se cumplen operativamente.',
        ],
        keyTakeaway:
          'Un descuento sale directamente del margen de contribución y exige fuertes aumentos de volumen para compensarse; negocia intercambios integrativos (dar para recibir) en lugar de concesiones unilaterales.',
      },
    ],
    definitions: [
      {
        term: 'BATNA / MAAN (Mejor Alternativa a un Acuerdo Negociado)',
        definition:
          'Mejor opción concreta y ejecutable que tiene una parte si la negociación actual fracasa; fija el umbral mínimo aceptable y determina el verdadero poder de negociación.',
        category: 'Negociación',
      },
      {
        term: 'ZOPA (Zona de Posible Acuerdo)',
        definition:
          'Intervalo de términos (por ejemplo, de precio) comprendido entre el punto de reserva del vendedor y el del comprador, dentro del cual ambas partes quedan mejor que con sus respectivos BATNA.',
        category: 'Negociación',
      },
      {
        term: 'Pipeline comercial (Embudo de ventas)',
        definition:
          'Registro estructurado de todas las oportunidades comerciales activas clasificadas por etapa verificable, monto estimado y probabilidad histórica de cierre.',
        category: 'Gestión Comercial',
      },
      {
        term: 'Negociación integrativa',
        definition:
          'Enfoque que amplía el valor conjunto disponible intercambiando múltiples variables con costos y beneficios asimétricos para las partes, en lugar de disputar únicamente el precio.',
        category: 'Estrategia de Negociación',
      },
    ],
    formulas: [
      {
        name: 'Volumen adicional requerido para compensar un descuento',
        expression: 'ΔQ (%) = [d / (m - d)] × 100   (válido para d < m)',
        variables: [
          'd: descuento porcentual sobre el precio original (en decimal, ej. 0.10 para 10%)',
          'm: margen de contribución porcentual inicial sobre el precio (en decimal, ej. 0.40 para 40%)',
          'ΔQ (%): incremento porcentual en unidades vendidas necesario para conservar el mismo margen total',
        ],
        interpretation:
          'Muestra cuánto debe crecer el volumen de ventas para neutralizar un recorte de precio. Cuanto menor es el margen inicial del negocio, más explosivo es el volumen adicional requerido.',
        limitations:
          'Si el descuento iguala o supera el margen inicial (d ≥ m), cada unidad genera margen nulo o negativo y ningún volumen recupera la utilidad. Además no contabiliza costos fijos adicionales por ampliar capacidad operativa.',
      },
      {
        name: 'Valor esperado ponderado del pipeline comercial',
        expression: 'Pipeline ponderado = Σ (Valor de oportunidad_i × Probabilidad histórica de cierre_i)',
        variables: [
          'Valor de oportunidad_i: ingresos proyectados de cada negociación activa',
          'Probabilidad histórica de cierre_i: porcentaje real de tratos en esa etapa que históricamente terminan cerrándose',
        ],
        interpretation:
          'Ofrece una estimación disciplinada de ingresos futuros para planificar producción, inventario y flujo de caja.',
        limitations:
          'Pierde precisión si la cartera depende de muy pocos contratos gigantes (resultados binarios todo o nada) o si las probabilidades se asignan por intuición optimista en vez de registros históricos.',
      },
    ],
    numericalExample: {
      title: 'El costo oculto de un descuento de 10% en una negociación B2B',
      scenario:
        'Caso ilustrativo ficticio: la distribuidora "Insumos Pacífico" vende lotes de empaque a $100 con costo variable unitario de $60 (margen de contribución = $40, equivalente a 40%) y despacha 500 lotes al mes ($20,000 de margen total). Un cliente pide un descuento de 10% (nuevo precio $90) sin ofrecer nada a cambio.',
      steps: [
        '1. Situación actual: margen unitario = $100 - $60 = $40; margen total = 500 × $40 = $20,000.',
        '2. Tras un descuento de 10%: nuevo precio = $90; costo variable intacto = $60; nuevo margen unitario = $90 - $60 = $30 (una caída de 25% en el margen unitario).',
        '3. Incremento de volumen requerido por fórmula: ΔQ (%) = [0.10 / (0.40 - 0.10)] × 100 = (0.10 / 0.30) × 100 = 33.33%.',
        '4. Unidades necesarias para sostener $20,000 de margen total = $20,000 / $30 = 666.67 ≈ 667 lotes (+167 lotes adicionales al mes).',
        '5. Verificación: 667 lotes × $30 de margen = $20,010 (recupera el margen total original, pero asumiendo 33% más carga logística y de capital de trabajo).',
      ],
      result: 'Un descuento de 10% recorta 25% el margen unitario y exige vender +33.33% más unidades (+167 lotes) solo para quedar igual.',
      insight:
        'En lugar de aceptar el descuento sin condiciones, el vendedor puede proponer un trato integrativo: bajar a $94 solo si el cliente garantiza 650 lotes mensuales y reduce su plazo de pago de 60 a 15 días.',
    },
    chartConfig: {
      title: 'Aumento de volumen necesario para compensar un descuento fijo de 10%',
      subtitle: 'Incremento porcentual en unidades vendidas según el margen de contribución inicial del negocio',
      kind: 'bar',
      primaryLabel: 'Volumen adicional requerido (%)',
      unit: '%',
      dataNote:
        'Serie analítica exacta derivada de ΔQ(%) = [d / (m - d)] × 100 para un descuento d = 10% con costo variable unitario constante.',
      points: [
        { label: 'Margen 20%', value: 100 },
        { label: 'Margen 25%', value: 66.7 },
        { label: 'Margen 30%', value: 50 },
        { label: 'Margen 40%', value: 33.3 },
        { label: 'Margen 50%', value: 25 },
        { label: 'Margen 60%', value: 20 },
      ],
    },
    analogy:
      'Regatear únicamente por precio es discutir cómo cortar en trozos más pequeños una misma pizza; la negociación integrativa descubre que una parte prefiere la corteza (liquidez temprana) y la otra el relleno (entregas flexibles), creando un acuerdo donde ambos comen mejor.',
    caseStudy: {
      title: 'Acuerdo integrativo anual entre Textiles Sierra y Cadena Comercial Sol',
      classification: 'Caso ilustrativo ficticio',
      periodOrContext: 'Escenario ilustrativo B2B de contratación anual de suministro',
      narrative:
        'Textiles Sierra ofertaba prendas técnicas a un precio de lista de $25 (costo variable $15). Su BATNA real era vender su capacidad a distribuidores regionales a $21 al contado, por lo que su precio de reserva era $21. Cadena Comercial Sol tenía un tope presupuestario de $23, ya que su BATNA era importar un producto comparable a $23.50 con 60 días de tránsito y riesgo logístico. Aunque existía una ZOPA entre $21 y $23, las conversaciones iniciales se trabaron en posiciones fijas ($25 frente a $20). Al explorar intereses reales, descubrieron que Textiles Sierra necesitaba liquidez rápida y producción estable todo el año, mientras Cadena Sol necesitaba entregas quincenales sin saturar sus bodegas. Firmaron a $22.50 por unidad con compromiso anual de 10,000 prendas, pago a 15 días en lugar de 60 y entregas programadas quincenales.',
      lessons: [
        'Identificar con claridad el BATNA y la ZOPA evita tanto abandonar acuerdos rentables como aceptar condiciones destructivas.',
        'Desplazar la conversación desde posiciones fijas hacia intereses operativos permite intercambiar variables de valor asimétrico (pago rápido y volumen a cambio de precio preferencial y entregas frecuentes).',
        'Ambos actores terminaron sustancialmente mejor que con sus alternativas externas, sentando bases para renovar el contrato.',
      ],
    },
    commonMistakes: [
      'Negociar sin haber definido previamente el BATNA ni el precio de reserva, terminando en acuerdos peores que retirarse de la mesa.',
      'Conceder descuentos inmediatos ante la primera objeción sin exigir contraprestaciones medibles en volumen, plazo de pago o alcance.',
      'Pronosticar ventas sumando montos brutos de oportunidades optimistas sin calibrar probabilidades reales por etapa del pipeline.',
    ],
    summary: [
      'La venta consultiva se fundamenta en el diagnóstico riguroso de problemas y consecuencias (como el marco SPIN) y en la gestión disciplinada del pipeline.',
      'La negociación basada en principios separa personas y problemas, explora intereses y apoya las propuestas en criterios objetivos.',
      'Conocer el BATNA y la ZOPA protege contra malos acuerdos y permite identificar espacios reales de creación de valor.',
      'Evaluar la matemática de los descuentos y proponer intercambios integrativos protege tanto el margen de contribución como el flujo de caja.',
    ],
    practicalExercise: {
      prompt:
        'Un fabricante ficticio vende equipos con un margen de contribución inicial de 30% sobre el precio (m = 0.30). Si concede un descuento de 10% sobre el precio de venta (d = 0.10) sin modificar su costo variable unitario, ¿en qué porcentaje (%) debe aumentar su volumen de unidades vendidas solo para mantener exactamente el mismo margen de contribución total?',
      inputLabel: 'Incremento porcentual de volumen',
      unit: '%',
      expectedValue: 50,
      tolerance: 0.5,
      hint: 'Utiliza la fórmula ΔQ (%) = [d / (m - d)] × 100 con d = 0.10 y m = 0.30.',
      solutionSteps: [
        '1. Identificar datos: margen inicial m = 0.30 (30%); descuento d = 0.10 (10%).',
        '2. Calcular el nuevo margen residual respecto al precio original: m - d = 0.30 - 0.10 = 0.20.',
        '3. Aplicar fórmula: ΔQ (%) = (0.10 / 0.20) × 100 = 0.50 × 100 = 50%.',
        '4. Comprobación práctica: si un equipo valía $100 (costo variable $70, margen $30), vender 100 unidades genera $3,000. Al bajarlo a $90 (margen $20), se necesitan $3,000 / $20 = 150 unidades, es decir, +50% de volumen.',
      ],
    },
    quiz: [
      {
        id: 'q-24-1',
        question: '¿Qué es el BATNA (o MAAN) en una negociación profesional?',
        options: [
          'El primer precio que se menciona para anclar a la contraparte.',
          'La mejor alternativa concreta que tienes disponible si no llegas a un acuerdo en la mesa actual.',
          'El descuento máximo autorizado por el departamento de marketing.',
          'La comisión porcentual que recibe el equipo comercial al cerrar el contrato.',
        ],
        correctIndex: 1,
        explanation:
          'BATNA (Best Alternative to a Negotiated Agreement) es tu plan alternativo ejecutable fuera de la negociación; define tu punto de abandono para no aceptar acuerdos inferiores a lo que ya puedes lograr por otra vía.',
        conceptTag: 'BATNA / MAAN',
      },
      {
        id: 'q-24-2',
        question:
          'Si el precio mínimo aceptable de un vendedor es $1,600 y el precio máximo que un comprador puede pagar es $1,450 (sin otras variables negociables), ¿qué puede concluirse sobre la ZOPA?',
        options: [
          'La ZOPA se ubica entre $1,450 y $1,600.',
          'No existe ZOPA en precio puro; a menos que se redefina el alcance o se agreguen variables integrativas, conviene no cerrar el trato.',
          'El vendedor debe aceptar $1,450 para ganar participación de mercado.',
          'El promedio exacto ($1,525) satisface obligatoriamente a ambas partes.',
        ],
        correctIndex: 1,
        explanation:
          'La ZOPA existe únicamente cuando el tope del comprador es mayor o igual que el piso del vendedor. Si $1,450 < $1,600, no hay superposición en precio puro y forzar el trato destruye valor para al menos una parte.',
        conceptTag: 'ZOPA',
      },
      {
        id: 'q-24-3',
        question: 'En la metodología SPIN Selling (Neil Rackham), ¿qué función cumplen las preguntas de Implicación?',
        options: [
          'Recopilar datos básicos del tamaño de la empresa antes de la llamada.',
          'Presionar al comprador con fechas límite artificiales.',
          'Ayudar al cliente a dimensionar las consecuencias financieras u operativas de dejar sin resolver un problema detectado.',
          'Presentar el catálogo completo de precios desde el primer minuto.',
        ],
        correctIndex: 2,
        explanation:
          'Las preguntas de Implicación conectan un problema técnico u operativo con su impacto real en costos, ingresos o riesgos, creando urgencia genuina basada en el propio análisis del cliente.',
        conceptTag: 'Venta consultiva',
      },
      {
        id: 'q-24-4',
        question: '¿Cuál de las siguientes propuestas representa mejor una concesión integrativa?',
        options: [
          'Bajar el precio 12% sin pedir nada a cambio para cerrar hoy.',
          'Mantener el precio fijo y amenazar con retirarse si no firman en una hora.',
          'Conceder un descuento de 5% a cambio de pago al contado y compromiso contractual de volumen anual.',
          'Ocultar los costos de instalación en la letra pequeña del contrato.',
        ],
        correctIndex: 2,
        explanation:
          'Intercambiar un ajuste moderado de precio por pronto pago (liquidez) y volumen comprometido (estabilidad operativa) aprovecha prioridades distintas de ambas partes y protege la rentabilidad.',
        conceptTag: 'Negociación integrativa',
      },
    ],
    flashcards: [
      {
        id: 'fc-24-1',
        front: '¿Qué determina el precio de reserva en una negociación?',
        back: 'Tu BATNA (Mejor Alternativa a un Acuerdo Negociado): representa el umbral a partir del cual resulta más conveniente retirarse y ejecutar tu alternativa externa.',
        tag: 'Negociación',
      },
      {
        id: 'fc-24-2',
        front: '¿Cuándo existe una ZOPA (Zona de Posible Acuerdo)?',
        back: 'Cuando el precio máximo aceptable del comprador es mayor o igual que el precio mínimo aceptable del vendedor, generando un rango de acuerdo mutuamente beneficioso.',
        tag: 'Negociación',
      },
      {
        id: 'fc-24-3',
        front: '¿Cuál es la fórmula del aumento de volumen requerido para compensar un descuento d con margen inicial m?',
        back: 'ΔQ (%) = [d / (m - d)] × 100 (para d < m). Cuanto más estrecho es el margen inicial, mayor es el aumento de ventas exigido.',
        tag: 'Rentabilidad Comercial',
      },
      {
        id: 'fc-24-4',
        front: '¿Qué significan las siglas SPIN en la venta consultiva de Neil Rackham?',
        back: 'Preguntas de Situación, Problema, Implicación y Necesidad-Beneficio orientadas a diagnosticar valor real antes de presentar la oferta.',
        tag: 'Ventas B2B',
      },
    ],
    references: [
      {
        author: 'Fisher, R., Ury, W. & Patton, B.',
        year: '2011',
        title: '¡Sí, de acuerdo! Cómo negociar sin ceder (Getting to Yes, 3.ª ed.)',
        publisherOrSource: 'Grupo Editorial Norma / Penguin Books',
        note: 'Texto clásico del Programa de Negociación de Harvard sobre intereses, criterios objetivos y BATNA.',
      },
      {
        author: 'Rackham, N.',
        year: '1988',
        title: 'SPIN Selling',
        publisherOrSource: 'McGraw-Hill',
        note: 'Investigación empírica fundacional sobre venta consultiva en transacciones complejas.',
      },
      {
        author: 'Bazerman, M. H. & Moore, D. A.',
        year: '2013',
        title: 'Judgment in Managerial Decision Making (8.ª ed.)',
        publisherOrSource: 'Wiley',
        note: 'Análisis riguroso de sesgos cognitivos en negociación, ZOPA y acuerdos integrativos.',
      },
    ],
    academicNote:
      'La negociación profesional excluye el fraude, la ocultación dolosa de defectos materiales, el soborno comercial y los acuerdos colusorios de fijación de precios entre competidores (prohibidos por leyes antimonopolio y de control del poder de mercado). Asimismo, los incentivos de comisiones mal diseñados —basados solo en ventas brutas sin considerar cobro efectivo ni margen— suelen inducir descuentos destructivos y morosidad.',
  },
  {
    id: 'mod-25',
    number: 25,
    title: 'Emprendimiento',
    shortTitle: 'Emprendimiento y Modelos de Negocio',
    level: 'Principiante',
    track: 'Marketing, Ventas y Empresa',
    estimatedMinutes: 40,
    prerequisites: ['mod-03'],
    relatedLab: 'business',
    objectives: [
      'Distinguir una idea llamativa de un modelo de negocio viable y estructurarlo con el Lienzo de Modelo de Negocio (Business Model Canvas).',
      'Aplicar la validación disciplinada de hipótesis mediante el método Lean Startup y el Producto Mínimo Viable (MVP) para reducir desperdicio de capital.',
      'Calcular el margen de contribución, el punto de equilibrio operativo y la pista de efectivo (runway) para prevenir la insolvencia de liquidez.',
      'Comparar opciones de financiamiento temprano (autofinanciamiento, deuda comercial, inversionistas ángeles y capital de riesgo) según dilución y perfil de riesgo.',
    ],
    sections: [
      {
        heading: 'De la idea al modelo de negocio: propuesta de valor y Business Model Canvas',
        paragraphs: [
          'Emprender no significa simplemente tener una idea creativa ni renunciar sin plan a un empleo; desde el rigor económico, emprender es organizar recursos escasos bajo incertidumbre para crear una solución por la cual un grupo suficiente de clientes esté dispuesto a pagar un precio superior al costo total de producirla y entregarla. Gran parte de los emprendimientos tempranos no fracasan por falta de trabajo duro, sino por asumir que existe demanda donde no hay disposición real a pagar.',
          'Para visualizar cómo una empresa crea, entrega y captura valor en una sola página, Alexander Osterwalder e Yves Pigneur (2010) desarrollaron el Business Model Canvas, integrado por nueve bloques interdependientes. Cinco describen el frente de valor y mercado (segmentos de clientes, propuesta de valor, canales, relación con clientes y fuentes de ingresos) y cuatro la retaguardia operativa (recursos clave, actividades clave, socios clave y estructura de costos). Si un cambio en la propuesta de valor dispara los costos por encima de los ingresos esperados, el modelo es incoherente antes incluso de salir al mercado.',
          'Antes de invertir fuertemente en expansión, todo proyecto atraviesa dos hitos críticos: primero, el ajuste problema-solución (comprobar que el dolor es real y la oferta lo resuelve); segundo, el ajuste producto-mercado o Product-Market Fit (verificar demanda orgánica, recompra o retención saludable y economía unitaria sostenible). Escalar gastos fijos o publicidad antes de lograr ese ajuste acelera el agotamiento del efectivo.',
        ],
        keyTakeaway:
          'Una idea solo se convierte en negocio cuando los nueve bloques del modelo articulan una propuesta de valor validada con ingresos superiores a los costos totales.',
      },
      {
        heading: 'Validación temprana, Lean Startup y Producto Mínimo Viable (MVP)',
        paragraphs: [
          'Los planes de negocio tradicionales de cien páginas basados en proyecciones de cinco años suelen derrumbarse en el primer contacto con los clientes reales. Frente a ello, Steve Blank (Desarrollo de Clientes) y Eric Ries ("El método Lean Startup", 2011) propusieron tratar los supuestos de un emprendimiento como hipótesis científicas que deben contrastarse rápido mediante el ciclo Construir–Medir–Aprender.',
          'La herramienta central de ese ciclo es el Producto Mínimo Viable (MVP). Conviene corregir un malentendido común: un MVP no es un producto mal hecho ni incompleto sin utilidad, sino la versión más simple, económica y ética capaz de generar aprendizaje validado sobre si los clientes reales valoran la solución y están dispuestos a pagar o comprometerse por ella. Puede tomar la forma de preventas transparentes, un prototipo funcional, una prueba piloto acotada o un servicio ejecutado manualmente tras bastidores antes de automatizarlo.',
          'El aprendizaje validado exige indicadores accionables (conversión pagada, retención por cohortes, costo real de entrega) y nunca opiniones halagadoras de amigos o métricas acumuladas de vanidad. Cuando la evidencia refuta una hipótesis central, el equipo decide con objetividad si persevera ajustando la ejecución o realiza un pivote: un cambio estructurado de segmento, canal, modelo de ingresos o solución preservando el aprendizaje acumulado.',
        ],
        keyTakeaway:
          'El MVP busca comprar la mayor cantidad de evidencia real de mercado al menor costo de tiempo y dinero posible antes de comprometer grandes inversiones fijas.',
      },
      {
        heading: 'Supervivencia financiera: punto de equilibrio, flujo de caja y financiamiento',
        paragraphs: [
          'En el día a día operativo, la causa inmediata de quiebra de muchos emprendimientos no es la falta de ventas, sino la insolvencia de caja. Una empresa puede mostrar utilidad positiva en su estado de resultados y quedarse sin efectivo si compra inventario al contado, invierte en equipamiento y cobra a sus clientes a 60 o 90 días. Por eso el análisis del flujo de caja operativo y el capital de trabajo es tan importante como la rentabilidad contable.',
          'Tres herramientas cuantitativas son indispensables desde el primer mes: el margen de contribución unitario (precio menos costo variable unitario), el punto de equilibrio operativo (unidades que deben venderse cada mes para cubrir exactamente todos los costos fijos) y la pista de efectivo o runway (meses que durará la caja disponible al ritmo actual de consumo neto de efectivo o burn rate neto). Conocer estas cifras permite tomar decisiones correctivas con anticipación en lugar de improvisar cuando ya no hay liquidez para pagar nómina o proveedores.',
          'En cuanto al financiamiento, no existe una fuente universalmente superior. El autofinanciamiento (bootstrapping) con ahorros y flujo operativo evita dilución accionaria y deuda, aunque suele imponer un crecimiento más pausado. El crédito bancario o de microfinanzas funciona bien cuando existen flujos predecibles que cubran intereses y capital con holgura, pero multiplica el riesgo en etapas sin ventas validadas. Finalmente, los inversionistas ángeles y el capital de riesgo (venture capital) financian modelos altamente escalables asumiendo alto riesgo a cambio de participación patrimonial (dilución) y exigentes metas de crecimiento; solo resultan adecuados para una minoría de proyectos con potencial de gran escala.',
        ],
        keyTakeaway:
          'Dominar el punto de equilibrio, el flujo de caja y el runway distingue un emprendimiento gestionado con disciplina financiera de uno vulnerable a la quiebra técnica por liquidez.',
      },
    ],
    definitions: [
      {
        term: 'Modelo de negocio',
        definition:
          'Lógica integral mediante la cual una organización crea valor para segmentos específicos, lo entrega operativamente y captura ingresos sostenibles superiores a sus costos.',
        category: 'Estrategia Empresarial',
      },
      {
        term: 'Producto Mínimo Viable (MVP)',
        definition:
          'Versión más sencilla y económica de una propuesta que permite obtener aprendizaje validado sobre el comportamiento real y la disposición a pagar de clientes potenciales.',
        category: 'Validación Emprendedora',
      },
      {
        term: 'Punto de equilibrio (Break-even)',
        definition:
          'Nivel mínimo de ventas (en unidades o en dinero) en el cual los ingresos totales igualan exactamente los costos fijos más los costos variables, resultando en utilidad operativa igual a cero.',
        category: 'Finanzas Operativas',
      },
      {
        term: 'Runway (Pista de efectivo) y Burn Rate',
        definition:
          'El burn rate neto es la pérdida mensual neta de efectivo cuando los egresos superan los cobros; el runway indica cuántos meses operará la empresa antes de agotar su caja a ese ritmo.',
        category: 'Liquidez y Tesorería',
      },
    ],
    formulas: [
      {
        name: 'Punto de equilibrio operativo en unidades',
        expression: 'Q_eq = Costos fijos totales / (Precio unitario - Costo variable unitario) = CF / MC_u',
        variables: [
          'CF: costos fijos periódicos (alquiler, nómina fija, servicios base, depreciación, intereses fijos)',
          'Precio unitario: precio promedio de venta por unidad',
          'Costo variable unitario: insumos, empaque, flete y comisiones que varían proporcionalmente por cada unidad vendida',
          'MC_u: margen de contribución unitario (Precio - Costo variable unitario)',
        ],
        interpretation:
          'Establece la meta mínima de volumen mensual para no sufrir pérdidas operativas; cada unidad vendida por encima de Q_eq aporta su margen de contribución directamente a utilidad operativa.',
        limitations:
          'Asume precios y costos variables unitarios constantes, mezcla estable de productos y coincidencia entre ventas y cobros; no reemplaza el presupuesto de flujo de caja cuando hay compras fuertes de inventario o pagos de capital de deuda.',
      },
      {
        name: 'Pista de efectivo (Runway)',
        expression:
          'Runway (meses) = Efectivo disponible / Burn rate neto mensual,   con Burn rate neto = Egresos de caja - Ingresos cobrados',
        variables: [
          'Efectivo disponible: saldo líquido en caja y bancos de libre disponibilidad',
          'Burn rate neto mensual: salida neta promedio de efectivo por mes en etapas deficitarias',
        ],
        interpretation:
          'Indica el horizonte máximo de tiempo para alcanzar el punto de equilibrio de caja o levantar capital adicional antes de quedar insolvente.',
        limitations:
          'Si los gastos fijos aumentan (nuevas contrataciones) o se retrasan cobros de clientes, el runway real se acorta rápidamente; debe recalcularse cada mes con cifras reales de tesorería.',
      },
    ],
    numericalExample: {
      title: 'Punto de equilibrio, resultado inicial y runway de una cafetería artesanal',
      scenario:
        'Caso ilustrativo ficticio: el emprendimiento "Tostadora Urbana" arranca con $24,000 en caja tras instalar su local. Tiene costos fijos mensuales de $4,200, vende cada combo de café y panadería a $6.00 y su costo variable unitario es $2.50. Durante su primer mes vende 800 combos al contado.',
      steps: [
        '1. Margen de contribución unitario: MC_u = $6.00 - $2.50 = $3.50 por combo.',
        '2. Punto de equilibrio operativo: Q_eq = $4,200 / $3.50 = 1,200 combos mensuales (ingresos de equilibrio = 1,200 × $6.00 = $7,200).',
        '3. Ingresos cobrados en el mes 1 = 800 × $6.00 = $4,800; costos variables = 800 × $2.50 = $2,000.',
        '4. Margen de contribución total mes 1 = $4,800 - $2,000 = $2,800.',
        '5. Resultado operativo y flujo neto mensual = $2,800 - $4,200 = -$1,400 (burn rate neto = $1,400/mes).',
        '6. Pista de efectivo (Runway) al ritmo del mes 1 = $24,000 / $1,400 = 17.14 meses (aproximadamente 17 meses).',
      ],
      result: 'Punto de equilibrio = 1,200 combos/mes; déficit inicial = -$1,400/mes; Runway = 17.14 meses.',
      insight:
        'El equipo sabe con exactitud matemática que necesita sumar 400 combos mensuales adicionales (+50% sobre el mes 1) para alcanzar equilibrio operativo, y cuenta con un margen de maniobra aproximado de 17 meses para lograrlo sin quedar sin liquidez.',
    },
    chartConfig: {
      title: 'Análisis costo-volumen-utilidad (Punto de equilibrio operativo)',
      subtitle: 'Ingresos totales frente a costos totales mensuales (CF = $4,200, P = $6.00, CVu = $2.50)',
      kind: 'comparison',
      primaryLabel: 'Ingresos totales (USD)',
      secondaryLabel: 'Costos totales (USD)',
      unit: 'USD',
      dataNote:
        'Serie analítica exacta del modelo lineal costo-volumen-utilidad correspondiente al ejemplo numérico; las curvas se cruzan exactamente en 1,200 unidades ($7,200).',
      points: [
        { label: '0 u', value: 0, secondaryValue: 4200 },
        { label: '400 u', value: 2400, secondaryValue: 5200 },
        { label: '800 u', value: 4800, secondaryValue: 6200 },
        { label: '1,200 u', value: 7200, secondaryValue: 7200 },
        { label: '1,600 u', value: 9600, secondaryValue: 8200 },
        { label: '2,000 u', value: 12000, secondaryValue: 9200 },
      ],
    },
    analogy:
      'Lanzar un emprendimiento sin validar demanda ni calcular el punto de equilibrio es como construir un puente de cuatro carriles sin comprobar primero si alguien necesita cruzar el río ni cuánto combustible queda para las grúas; el MVP funciona como una pasarela de prueba que confirma el tránsito antes de comprometer toda la obra.',
    caseStudy: {
      title: 'El experimento MVP inicial de Zappos (1999)',
      classification: 'Caso histórico documentado',
      periodOrContext: 'Estados Unidos, 1999 (adquisición por Amazon en 2009)',
      narrative:
        'En 1999, Nick Swinmurn planteó una hipótesis que entonces generaba gran escepticismo: que los consumidores estarían dispuestos a comprar zapatos por internet sin probárselos antes. En lugar de levantar millones de dólares para alquilar bodegas y comprar inventario propio, ejecutó un MVP tipo "Mago de Oz": pidió permiso a zapaterías locales para fotografiar sus modelos, subió las imágenes a una página web sencilla y, cada vez que un cliente compraba en línea, iba físicamente a la tienda, adquiría el par a precio minorista y lo enviaba por correo. Aunque perdía dinero en esas entregas piloto, validó a costo mínimo que existía demanda real; solo después construyó su cadena logística y cultura de servicio, llegando a ser adquirida por Amazon en 2009 en una operación valorada en torno a USD 1,200 millones al cierre (según reportes regulatorios ante la SEC en 2009).',
      lessons: [
        'Validar la hipótesis más riesgosa (disposición real de compra) antes de invertir en infraestructura pesada evita pérdidas catastróficas.',
        'Un proceso manual temporal puede servir perfectamente como MVP si entrega una experiencia real al cliente y produce datos auténticos de comportamiento.',
        'Una vez validada la demanda, la excelencia operativa, la logística y el servicio posventa se convierten en las verdaderas ventajas competitivas.',
      ],
    },
    commonMistakes: [
      'Confundir ganancias contables con dinero en caja: vender mucho a crédito mientras se paga inventario al contado puede provocar insolvencia en pleno crecimiento.',
      'Invertir meses de desarrollo y casi todo el capital inicial en construir una versión "perfecta" antes de validar que clientes reales pagan por el producto.',
      'Omitir costos fijos reales —como un salario razonable de los fundadores, impuestos, mantenimiento o reposición de equipo—, subestimando gravemente el punto de equilibrio.',
    ],
    summary: [
      'El Business Model Canvas organiza en nueve bloques cómo una empresa crea, entrega y captura valor con coherencia financiera.',
      'El método Lean Startup y el MVP priorizan el aprendizaje validado con clientes reales antes de escalar inversiones fijas.',
      'El punto de equilibrio operativo (CF / MC_u) y el runway (Efectivo / Burn rate neto) son indicadores vitales de supervivencia temprana.',
      'Cada fuente de financiamiento (bootstrapping, deuda o capital accionario) conlleva equilibrios distintos entre control, dilución y riesgo financiero.',
    ],
    practicalExercise: {
      prompt:
        'Un taller artesanal ficticio tiene costos fijos mensuales de $3,600. Vende cada mochila de cuero a $75 y su costo variable unitario (materiales, empaque y comisión de pasarela) es de $30. ¿Cuántas mochilas necesita vender al mes para alcanzar exactamente su punto de equilibrio operativo?',
      inputLabel: 'Unidades en punto de equilibrio',
      unit: 'unidades',
      expectedValue: 80,
      tolerance: 0.5,
      hint: 'Primero obtén el margen de contribución unitario (Precio - Costo variable unitario) y divide los costos fijos mensuales entre ese resultado.',
      solutionSteps: [
        '1. Identificar datos: Costos fijos mensuales = $3,600; Precio = $75; Costo variable unitario = $30.',
        '2. Calcular margen de contribución unitario: MC_u = $75 - $30 = $45 por mochila.',
        '3. Calcular punto de equilibrio: Q_eq = $3,600 / $45 = 80 mochilas.',
        '4. Verificación: Ingresos = 80 × $75 = $6,000; Costos variables = 80 × $30 = $2,400; Costos totales = $2,400 + $3,600 = $6,000; Utilidad operativa = $0.',
      ],
    },
    quiz: [
      {
        id: 'q-25-1',
        question: '¿Cuál es el propósito principal de construir un Producto Mínimo Viable (MVP) según el enfoque Lean Startup?',
        options: [
          'Lanzar un producto con fallas técnicas para ahorrar permanentemente en control de calidad.',
          'Obtener el máximo aprendizaje validado sobre demanda real y disposición a pagar con la menor inversión posible de tiempo y capital.',
          'Evitar por completo la contabilidad y el cálculo de costos fijos.',
          'Convencer a inversionistas sin necesidad de hablar con clientes potenciales.',
        ],
        correctIndex: 1,
        explanation:
          'El MVP es un experimento económico diseñado para reducir incertidumbre y comprobar con evidencia real si los clientes valoran y pagan por la solución antes de comprometer grandes recursos.',
        conceptTag: 'Lean Startup y MVP',
      },
      {
        id: 'q-25-2',
        question:
          'Si un emprendimiento aumenta su alquiler mensual (mayor costo fijo) sin cambiar precios ni costos variables, ¿qué ocurre con su punto de equilibrio en unidades?',
        options: [
          'Disminuye proporcionalmente.',
          'Permanece exactamente igual.',
          'Aumenta, porque se requieren más unidades con el mismo margen de contribución unitario para cubrir los nuevos costos fijos.',
          'Se vuelve negativo automáticamente.',
        ],
        correctIndex: 2,
        explanation:
          'Como Q_eq = CF / MC_u, cualquier incremento en los costos fijos (numerador) manteniendo constante el margen de contribución unitario (denominador) eleva el volumen mínimo necesario para no perder dinero.',
        conceptTag: 'Punto de equilibrio',
      },
      {
        id: 'q-25-3',
        question:
          'Una startup dispone de $30,000 en caja, tiene egresos mensuales de efectivo por $11,000 y cobra $6,000 mensuales de clientes. ¿Cuál es su runway aproximado a este ritmo?',
        options: ['2.7 meses', '5.0 meses', '6.0 meses', '10.0 meses'],
        correctIndex: 2,
        explanation:
          'El burn rate neto mensual es Egresos ($11,000) - Cobros ($6,000) = $5,000/mes. Por tanto, Runway = $30,000 / $5,000 = 6.0 meses.',
        conceptTag: 'Runway y liquidez',
      },
      {
        id: 'q-25-4',
        question:
          '¿Cómo puede quebrar por liquidez una empresa que registra utilidades contables positivas en su estado de resultados?',
        options: [
          'No es posible: utilidad contable positiva siempre garantiza efectivo abundante en el banco.',
          'Cuando sus ventas se cobran con largos plazos de crédito mientras debe pagar inventario, nómina y proveedores al contado (descalce de capital de trabajo).',
          'Únicamente cuando sus costos fijos son iguales a cero.',
          'Porque la depreciación exige transferir efectivo todos los días.',
        ],
        correctIndex: 1,
        explanation:
          'La contabilidad por devengado reconoce el ingreso al facturar, no al cobrar. Si el efectivo sale antes en inventario y gastos que los cobros de clientes, la empresa puede quedar sin caja pese a mostrar ganancias contables.',
        conceptTag: 'Flujo de caja vs. utilidad',
      },
    ],
    flashcards: [
      {
        id: 'fc-25-1',
        front: '¿Qué nueve bloques integran el Business Model Canvas de Osterwalder y Pigneur?',
        back: 'Segmentos de clientes, propuesta de valor, canales, relación con clientes, fuentes de ingresos, recursos clave, actividades clave, socios clave y estructura de costos.',
        tag: 'Modelos de Negocio',
      },
      {
        id: 'fc-25-2',
        front: '¿En qué se diferencia un pivote de simplemente cambiar de idea al azar?',
        back: 'Un pivote es un cambio estructurado de estrategia (segmento, canal, precio o producto) guiado por evidencia empírica y aprendizaje validado tras refutar una hipótesis concreta.',
        tag: 'Lean Startup',
      },
      {
        id: 'fc-25-3',
        front: '¿Cuál es la fórmula del punto de equilibrio operativo en unidades?',
        back: 'Q_eq = Costos fijos totales / (Precio unitario - Costo variable unitario) = CF / MC_u.',
        tag: 'Finanzas Operativas',
      },
      {
        id: 'fc-25-4',
        front: '¿Qué diferencia existe entre burn rate bruto y burn rate neto?',
        back: 'El burn rate bruto mide el total de salidas mensuales de efectivo; el burn rate neto resta los ingresos efectivamente cobrados en caja y es el que determina el runway.',
        tag: 'Tesorería',
      },
    ],
    references: [
      {
        author: 'Osterwalder, A. & Pigneur, Y.',
        year: '2010',
        title: 'Generación de modelos de negocio (Business Model Generation)',
        publisherOrSource: 'Deusto / Wiley',
        note: 'Obra original que introduce el Business Model Canvas y patrones de modelos de negocio.',
      },
      {
        author: 'Ries, E.',
        year: '2011',
        title: 'El método Lean Startup (The Lean Startup)',
        publisherOrSource: 'Deusto / Crown Business',
        note: 'Metodología de validación de hipótesis, MVP, métricas accionables y pivote.',
      },
      {
        author: 'Blank, S. & Dorf, B.',
        year: '2012',
        title: "El manual del emprendedor (The Startup Owner's Manual)",
        publisherOrSource: 'Gestión 2000 / K&S Ranch',
        note: 'Guía sistemática de desarrollo de clientes y validación comercial temprana.',
      },
    ],
    academicNote:
      'El emprendimiento conlleva un riesgo elevado de pérdida de capital y las tasas históricas de cierre en los primeros años son significativas en la mayoría de economías; ninguna metodología elimina la incertidumbre de mercado. Todo proyecto formal debe contemplar oportunamente sus obligaciones legales, laborales, societarias y tributarias vigentes (registro fiscal, facturación, seguridad social e impuestos locales, sujetos a reformas) y documentar acuerdos claros entre socios.',
  },
  {
    id: 'mod-26',
    number: 26,
    title: 'Comercio electrónico',
    shortTitle: 'Comercio Electrónico y Unit Economics',
    level: 'Intermedio',
    track: 'Marketing, Ventas y Empresa',
    estimatedMinutes: 40,
    prerequisites: ['mod-21', 'mod-25'],
    relatedLab: 'marketing',
    objectives: [
      'Comparar modelos operativos de comercio electrónico (tienda propia D2C, marketplaces y dropshipping) según márgenes, control de datos y estructura logística.',
      'Descomponer los ingresos y el margen real por pedido incorporando tráfico, conversión, ticket promedio (AOV), última milla, pasarelas de pago y devoluciones.',
      'Calcular el Valor de Vida del Cliente (LTV) sobre margen bruto, la relación LTV:CAC y el período de recuperación del CAC (payback period).',
      'Diagnosticar palancas de retención y optimización de conversión que protejan la rentabilidad y el capital de trabajo.',
    ],
    sections: [
      {
        heading: 'Arquitectura del comercio electrónico: D2C, marketplaces y omnicanalidad',
        paragraphs: [
          'El comercio electrónico comprende la compraventa de bienes y servicios a través de canales digitales, abarcando modelos B2C (empresa a consumidor), B2B (empresa a empresa), C2C y suscripciones. Al diseñar su operación, un comercio elige entre tres arquitecturas frecuentes: tienda propia directa al consumidor (D2C), venta dentro de marketplaces de terceros (como Amazon o Mercado Libre) o dropshipping (donde el proveedor envía directamente al comprador sin que la tienda mantenga inventario).',
          'Cada estructura presenta equilibrios claros. Una tienda propia D2C otorga control total de la marca, la experiencia y los datos de clientes para fidelizarlos por correo o suscripción, pero exige generar todo el tráfico y asumir infraestructura y logística. Los marketplaces ofrecen tráfico inmediato con alta intención de compra y redes logísticas confiables, pero cobran comisiones relevantes, intensifican la comparación directa por precio y restringen el acceso directo a la relación con el comprador. El dropshipping reduce la inversión inicial en stock, pero suele operar con márgenes reducidos, baja diferenciación y alto riesgo reputacional si el proveedor incumple plazos o calidad.',
          'Las marcas más resilientes evolucionan hacia estrategias omnicanal que combinan presencia selectiva en marketplaces para descubrimiento, tienda propia para recompra y relación directa, y puntos físicos o retiro en tienda (BOPIS) que reducen costos de envío y fricción para el usuario.',
        ],
        keyTakeaway:
          'Elegir entre tienda propia D2C, marketplaces o modelos híbridos implica equilibrar acceso inmediato a tráfico frente a control de márgenes, diferenciación de marca y propiedad de los datos del cliente.',
      },
      {
        heading: 'Conversión, ticket promedio y costos reales de la última milla',
        paragraphs: [
          'Los ingresos brutos de una tienda en línea obedecen a una identidad multiplicativa transparente: Ingresos = Sesiones de tráfico × Tasa de conversión (CR) × Valor promedio de pedido (AOV). Mejorar simultáneamente en pequeñas proporciones las tres palancas produce un efecto compuesto importante, siempre que no se deteriore la calidad del tráfico ni el margen unitario mediante descuentos excesivos.',
          'Una fuga crítica del comercio electrónico es el abandono de carrito en la etapa de pago (checkout). Investigaciones continuas de usabilidad en e-commerce (como los compendios del Baymard Institute) muestran que las principales causas de abandono incluyen costos extra inesperados al final del proceso (envío, impuestos o recargos ocultos), obligación de crear cuentas extensas, desconfianza en la seguridad de pago y tiempos de carga lentos en dispositivos móviles.',
          'Para evaluar si cada orden es verdaderamente rentable, el margen bruto en comercio electrónico no puede limitarse a restar el costo de compra de fábrica del producto. Deben descontarse todos los costos variables por pedido: costo de mercancía (COGS), empaque y preparación (picking y packing), subsidio de envío de última milla, comisión de la pasarela de pagos (frecuentemente entre 2.5% y 4% más tarifa fija según país y medio de pago) y la provisión por logística inversa (devoluciones, fletes de retorno, revisión y merma).',
        ],
        keyTakeaway:
          'En comercio electrónico, el margen real por pedido exige descontar empaque, envío, comisiones de pago y devoluciones; ignorar la última milla y la logística inversa convierte ventas crecientes en pérdidas silenciosas.',
      },
      {
        heading: 'Economía de cohortes: LTV sobre margen bruto, LTV:CAC y período de recuperación',
        paragraphs: [
          'Debido a la competencia creciente en subastas publicitarias, muchos comercios digitales ya no logran grandes ganancias en la primera compra. Su viabilidad a largo plazo depende de transformar compradores únicos en clientes recurrentes, lo que se sintetiza mediante el Valor de Vida del Cliente (LTV, Lifetime Value).',
          'Una regla técnica imprescindible —y frecuentemente violada en análisis informales— es calcular el LTV sobre el margen bruto efectivo por cliente, nunca sobre ingresos brutos. Solo el margen que queda después de pagar producto, envío, pasarela y devoluciones está disponible para recuperar el CAC y cubrir costos fijos. En un modelo simplificado de retención mensual constante r (tasa de abandono o churn c = 1 - r), la vida activa esperada se aproxima por 1 / c meses, y el LTV equivale al margen bruto mensual por cliente multiplicado por esa vida útil.',
          'Para diagnosticar salud financiera, el LTV se analiza junto a dos métricas clave. Primera, la relación LTV:CAC: como referencia orientativa (no ley universal), muchos analistas buscan un múltiplo igual o superior a 3x para cubrir estructura fija y generar utilidad neta. Segunda, el CAC Payback Period (meses necesarios para que el margen bruto acumulado de un cliente recupere su CAC): aunque un negocio tenga un LTV:CAC elevado, si tarda 18 meses en recuperar el efectivo invertido en anuncios y carece de capital de trabajo, puede quedar sin liquidez mucho antes de cosechar ese valor futuro.',
        ],
        keyTakeaway:
          'La retención multiplica de forma no lineal el LTV; evaluar siempre LTV sobre margen bruto junto con el período de recuperación del CAC protege tanto la rentabilidad como la liquidez.',
      },
    ],
    definitions: [
      {
        term: 'Tasa de conversión (Conversion Rate, CR)',
        definition:
          'Porcentaje de sesiones o visitantes únicos de una tienda digital que completan una compra efectiva durante un período determinado.',
        category: 'Analítica E-commerce',
      },
      {
        term: 'Valor promedio de pedido (AOV)',
        definition:
          'Ingreso bruto promedio por transacción completada, calculado dividiendo los ingresos totales del período entre el número total de pedidos.',
        category: 'Métricas E-commerce',
      },
      {
        term: 'Valor de Vida del Cliente (LTV)',
        definition:
          'Margen bruto total estimado que generará un cliente promedio a lo largo de toda su relación comercial con la empresa antes de abandonar.',
        category: 'Economía Unitaria',
      },
      {
        term: 'Logística inversa (Devoluciones)',
        definition:
          'Flujo operativo y financiero de retorno de productos desde el cliente hacia el vendedor por cambios, defectos o retracto, incluyendo fletes de vuelta, inspección y posible merma.',
        category: 'Operaciones E-commerce',
      },
    ],
    formulas: [
      {
        name: 'Identidad de ingresos y margen operativo por pedido',
        expression:
          'Ingresos = Sesiones × CR × AOV;   MC_pedido = AOV - (COGS + Empaque + Envío asumido + Pasarela + Provisión devoluciones)',
        variables: [
          'Sesiones: visitas calificadas a la tienda en línea en el período',
          'CR: tasa de conversión (en decimal)',
          'AOV: valor promedio de pedido (USD)',
          'MC_pedido: margen bruto operativo disponible por cada orden para cubrir CAC y gastos fijos',
        ],
        interpretation:
          'Conecta directamente la analítica web con la contribución real en efectivo de cada pedido despachado.',
        limitations:
          'Los promedios ocultan diferencias fuertes entre canales y categorías de producto; conviene segmentar el análisis por línea de producto y tipo de cliente (nuevo frente a recurrente).',
      },
      {
        name: 'LTV sobre margen bruto, LTV:CAC y CAC Payback Period',
        expression:
          'LTV = (AOV × Pedidos/mes × Margen bruto %) / Churn mensual;   Payback (meses) = CAC / Margen bruto mensual por cliente',
        variables: [
          'Pedidos/mes: frecuencia promedio de pedidos por cliente activo al mes',
          'Margen bruto %: margen efectivo neto de costos variables de pedido (en decimal)',
          'Churn mensual: tasa mensual de abandono de clientes (1 - Retención mensual)',
          'CAC: costo total promedio para adquirir un cliente nuevo',
        ],
        interpretation:
          'El cociente LTV / CAC mide la eficiencia económica acumulada por cliente, mientras el Payback indica cuántos meses tarda en recuperarse el efectivo invertido en su adquisición.',
        limitations:
          'El supuesto de churn constante con horizonte infinito puede sobrestimar el LTV real; en la práctica se recomienda medir cohortes reales, limitar horizontes (12–36 meses) y descontar flujos futuros si el período es extenso.',
      },
    ],
    numericalExample: {
      title: 'Diagnóstico completo de economía unitaria en una tienda D2C',
      scenario:
        'Caso ilustrativo ficticio: la tienda en línea "Vitalis Direct" recibe 20,000 sesiones mensuales, convierte al 2.5% con un AOV de $50. Cada pedido tiene costos variables totales de $30 ($20 producto, $6 empaque y envío, $4 pasarela y provisión de devoluciones), dejando un margen bruto efectivo de 40% ($20 por pedido). Su CAC es $30, la frecuencia media es 0.6 pedidos por mes activo y la retención mensual es 80% (churn = 20%).',
      steps: [
        '1. Pedidos mensuales = 20,000 × 0.025 = 500 pedidos; Ingresos mensuales = 500 × $50 = $25,000.',
        '2. Rentabilidad del primer pedido = margen bruto $20 - CAC $30 = -$10 (requiere recompra para ser rentable).',
        '3. Vida útil esperada (modelo constante) = 1 / 0.20 = 5.0 meses.',
        '4. Margen bruto mensual promedio por cliente activo = $50 × 0.6 × 0.40 = $12.00/mes.',
        '5. LTV sobre margen bruto = $12.00 × 5.0 = $60.00 por cliente.',
        '6. Relación LTV:CAC = $60.00 / $30.00 = 2.00x.',
        '7. Período de recuperación (Payback) = $30.00 / $12.00 = 2.50 meses.',
      ],
      result: 'LTV = $60.00, relación LTV:CAC = 2.00x y Payback = 2.50 meses.',
      insight:
        'Una relación LTV:CAC de 2.0x es ajustada para sostener estructura fija. Si la tienda mejora su experiencia y logra reducir el churn de 20% a 12.5% (retención de 87.5%), la vida útil sube a 8 meses, el LTV salta a $96 y el LTV:CAC alcanza 3.2x sin aumentar el presupuesto publicitario.',
    },
    chartConfig: {
      title: 'Efecto no lineal de la retención mensual sobre el LTV',
      subtitle: 'LTV estimado sobre margen bruto frente a CAC fijo de $30 (margen bruto mensual constante de $12)',
      kind: 'comparison',
      primaryLabel: 'LTV estimado (USD)',
      secondaryLabel: 'CAC constante (USD)',
      unit: 'USD',
      dataNote:
        'Serie analítica ilustrativa calculada con LTV = $12 / (1 - Retención) y CAC constante de $30; en empresas reales las tasas de retención cambian entre cohortes y horizontes.',
      points: [
        { label: 'Ret. 60%', value: 30, secondaryValue: 30 },
        { label: 'Ret. 70%', value: 40, secondaryValue: 30 },
        { label: 'Ret. 75%', value: 48, secondaryValue: 30 },
        { label: 'Ret. 80%', value: 60, secondaryValue: 30 },
        { label: 'Ret. 85%', value: 80, secondaryValue: 30 },
        { label: 'Ret. 90%', value: 120, secondaryValue: 30 },
      ],
    },
    analogy:
      'Operar un comercio electrónico con publicidad intensa y pésima retención es como intentar llenar una cubeta con agujeros abriendo más el grifo: cada mes pagas nuevamente por reemplazar clientes perdidos; tapar las fugas mediante calidad, entregas puntuales y posventa multiplica el valor de cada cliente adquirido.',
    caseStudy: {
      title: 'Amazon Prime como motor de retención y frecuencia de compra (2005–2021)',
      classification: 'Caso histórico documentado',
      periodOrContext: 'Estados Unidos y mercados internacionales, lanzado en febrero de 2005',
      narrative:
        'En febrero de 2005, Amazon lanzó el programa de membresía Amazon Prime en Estados Unidos por una cuota anual de USD 79, ofreciendo envío ilimitado en dos días en millones de productos elegibles. En su momento, varios analistas cuestionaron la decisión porque el subsidio de envíos presionaba los márgenes de corto plazo por pedido. Sin embargo, al eliminar la fricción mental del costo de envío en cada compra y activar el compromiso previo de la cuota anual, Prime elevó de forma duradera la frecuencia de pedidos y la retención de sus clientes, convirtiéndose en un eje central de la economía de cohortes de la compañía. En su carta anual a accionistas publicada en abril de 2021, Amazon informó haber superado los 200 millones de miembros Prime a nivel global.',
      lessons: [
        'Eliminar fricciones recurrentes en la experiencia de envío puede transformar radicalmente la frecuencia de compra y el valor de vida del cliente.',
        'Las decisiones de comercio electrónico deben evaluarse a nivel de cohorte y relación LTV:CAC, no únicamente por el margen aislado de una transacción.',
        'Este tipo de estrategias exige espalda logística y financiera suficiente para financiar los costos iniciales mientras madura la retención.',
      ],
    },
    commonMistakes: [
      'Calcular el LTV usando ingresos brutos en lugar de margen bruto neto de envío, pasarela y devoluciones, inflando artificialmente el LTV:CAC.',
      'Subestimar el impacto financiero de la logística inversa (devoluciones y contracargos), especialmente en categorías sensibles como vestuario o electrónica.',
      'Depender al 100% de un único canal de anuncios o de un solo marketplace sin construir relación directa con los clientes, quedando expuesto a subidas de tarifas o cambios de algoritmo.',
    ],
    summary: [
      'El comercio electrónico combina decisiones estratégicas de canal (D2C, marketplaces, omnicanalidad) con disciplina operativa en pagos y logística.',
      'La ecuación Ingresos = Sesiones × CR × AOV debe evaluarse siempre junto al margen operativo real tras envío, empaque, pasarela y devoluciones.',
      'El LTV debe calcularse sobre margen bruto y leerse en conjunto con la relación LTV:CAC y el período de recuperación (Payback) para cuidar la caja.',
      'Pequeñas mejoras sostenidas en retención y reducción del abandono de carrito suelen ofrecer retornos mucho más estables que perseguir tráfico frío cada vez más caro.',
    ],
    practicalExercise: {
      prompt:
        'Una tienda en línea ficticia genera un margen bruto mensual promedio de $15 por cliente activo y mantiene una tasa de retención mensual de 75% (tasa de abandono o churn de 25% mensual). Si su Costo de Adquisición de Cliente (CAC) es de $20, ¿cuál es la relación LTV:CAC del negocio expresada como múltiplo (por ejemplo, 3)?',
      inputLabel: 'Relación LTV:CAC',
      unit: 'x',
      expectedValue: 3,
      tolerance: 0.1,
      hint: 'Primero calcula la vida útil esperada como 1 / churn (0.25), multiplica por el margen mensual ($15) para obtener el LTV y divide ese resultado entre el CAC ($20).',
      solutionSteps: [
        '1. Identificar datos: Margen bruto mensual = $15; Retención = 75%, por lo tanto Churn mensual = 1 - 0.75 = 0.25; CAC = $20.',
        '2. Calcular vida útil esperada = 1 / 0.25 = 4 meses.',
        '3. Calcular LTV sobre margen bruto = $15 × 4 = $60.',
        '4. Calcular relación LTV:CAC = $60 / $20 = 3.0x (y Payback = $20 / $15 = 1.33 meses).',
      ],
    },
    quiz: [
      {
        id: 'q-26-1',
        question: '¿Por qué es un error técnico grave calcular el LTV utilizando ingresos brutos en vez de margen bruto efectivo?',
        options: [
          'Porque los ingresos brutos no incluyen el IVA.',
          'Porque los ingresos brutos no descuentan el costo de mercancía, envío, pasarela ni devoluciones, sobrestimando cuánto dinero real queda disponible para pagar el CAC y los costos fijos.',
          'Porque el margen bruto siempre es mayor que los ingresos brutos.',
          'Porque las plataformas de anuncios prohíben medir ingresos.',
        ],
        correctIndex: 1,
        explanation:
          'Solo el margen bruto efectivo generado por el cliente contribuye a recuperar el CAC y cubrir la operación; usar ventas brutas puede hacer parecer rentable un negocio que pierde dinero en cada orden.',
        conceptTag: 'Cálculo de LTV',
      },
      {
        id: 'q-26-2',
        question:
          '¿Cuál es la principal contrapartida (trade-off) al vender exclusivamente a través de un marketplace de terceros frente a operar una tienda propia D2C?',
        options: [
          'El marketplace elimina por completo las devoluciones de los clientes.',
          'El marketplace brinda tráfico inmediato y confianza, pero implica comisiones, menor control sobre los datos del cliente y mayor comparación directa por precio.',
          'La tienda propia D2C no necesita invertir en adquisición de tráfico.',
          'El marketplace garantiza márgenes superiores al 80% en todas las categorías.',
        ],
        correctIndex: 1,
        explanation:
          'Los marketplaces reducen la fricción inicial de captar audiencia, pero cobran comisiones y restringen el control directo de marca y base de clientes, por lo que muchas empresas combinan ambos canales.',
        conceptTag: 'Canales e-commerce',
      },
      {
        id: 'q-26-3',
        question:
          'Manteniendo constante el margen bruto mensual por cliente, ¿qué sucede con el LTV estimado (modelo 1 / churn) si una tienda logra reducir su churn mensual de 20% a 10%?',
        options: [
          'Aumenta exactamente un 10%.',
          'Se reduce a la mitad.',
          'Se duplica, porque la vida útil esperada pasa de 5 meses (1 / 0.20) a 10 meses (1 / 0.10).',
          'No cambia mientras el CAC permanezca constante.',
        ],
        correctIndex: 2,
        explanation:
          'Al estar el churn en el denominador de la vida útil esperada (1 / churn), reducir el abandono a la mitad duplica la duración promedio y, con ella, el LTV estimado.',
        conceptTag: 'Sensibilidad del LTV',
      },
      {
        id: 'q-26-4',
        question: '¿Qué mide el CAC Payback Period y por qué importa incluso cuando el LTV:CAC parece atractivo?',
        options: [
          'Mide los meses necesarios para que el margen bruto generado por un cliente recupere el efectivo gastado en adquirirlo; si es demasiado largo, la empresa puede sufrir falta de liquidez al crecer.',
          'Mide el porcentaje de visitantes que abandonan el carrito antes de pagar.',
          'Mide el número de días que tarda un proveedor en fabricar inventario.',
          'Mide la comisión anual que cobra el banco por una cuenta corriente.',
        ],
        correctIndex: 0,
        explanation:
          'Un negocio con LTV:CAC de 4x pero Payback de 18 meses necesita financiar durante año y medio el efectivo invertido en cada nuevo cliente, lo que puede provocar tensiones severas de capital de trabajo.',
        conceptTag: 'Payback Period',
      },
    ],
    flashcards: [
      {
        id: 'fc-26-1',
        front: '¿Cuál es la ecuación multiplicativa fundamental de ingresos en comercio electrónico?',
        back: 'Ingresos = Sesiones de tráfico × Tasa de conversión (CR) × Valor promedio de pedido (AOV).',
        tag: 'Analítica E-commerce',
      },
      {
        id: 'fc-26-2',
        front: '¿Qué costos variables deben descontarse para conocer el margen real por pedido en e-commerce?',
        back: 'Costo de mercancía (COGS), empaque y alistamiento, envío asumido por la tienda, comisiones de pasarela de pago y provisión por devoluciones (logística inversa).',
        tag: 'Márgenes',
      },
      {
        id: 'fc-26-3',
        front: '¿Cómo se calcula el LTV simplificado con margen bruto mensual y tasa de abandono (churn)?',
        back: 'LTV = Margen bruto mensual por cliente / Churn mensual = Margen bruto mensual × (1 / Churn).',
        tag: 'Unit Economics',
      },
      {
        id: 'fc-26-4',
        front: '¿Qué indica el CAC Payback Period?',
        back: 'El número de meses que tarda el margen bruto acumulado de un nuevo cliente en recuperar el costo de adquisición (CAC / Margen bruto mensual por cliente).',
        tag: 'Liquidez E-commerce',
      },
    ],
    references: [
      {
        author: 'Laudon, K. C. & Traver, C. G.',
        year: '2023',
        title: 'E-commerce 2023–2024: Business, Technology, and Society (18.ª ed.)',
        publisherOrSource: 'Pearson',
        note: 'Texto universitario integral sobre modelos de negocio digitales, pagos, seguridad y logística.',
      },
      {
        author: 'Farris, P. W., Bendle, N., Pfeifer, P. E. & Reibstein, D. J.',
        year: '2016',
        title: "Marketing Metrics: The Manager's Guide to Measuring Marketing Performance (3.ª ed.)",
        publisherOrSource: 'Pearson FT Press',
        note: 'Formulación rigurosa de retención, churn, LTV sobre margen y retorno de adquisición.',
      },
      {
        author: 'Chaffey, D., Hemphill, T. & Edmundson-Bird, D.',
        year: '2019',
        title: 'Digital Business and E-Commerce Management (7.ª ed.)',
        publisherOrSource: 'Pearson',
        note: 'Estrategia omnicanal, optimización de conversión y gestión de canales digitales.',
      },
    ],
    academicNote:
      'El comercio electrónico está sujeto a exigencias estrictas de seguridad de pagos (como estándares PCI-DSS), protección de datos personales, transparencia previa de precios totales (incluyendo envío e impuestos antes de confirmar la compra), derechos de devolución o retracto en compras a distancia y obligaciones tributarias y aduaneras locales e internacionales que varían según jurisdicción y cambian periódicamente. Las fórmulas simplificadas de LTV no sustituyen el seguimiento de cohortes reales ni garantizan flujos futuros.',
  },
];
