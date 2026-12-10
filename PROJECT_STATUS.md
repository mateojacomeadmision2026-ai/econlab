# PROJECT_STATUS.md — EconLab

> Última actualización: 2026-11-26
> Estado general: **v1.0.0 Completa, compilada, probada y verificada visualmente**
> Ubicación del repositorio de la aplicación: `econlab/`

---

## 1. Resumen Ejecutivo para Continuidad de Agentes

**EconLab** es una aplicación web progresiva (PWA) educativa 100% offline-first desarrollada con **React 18 + TypeScript estricto + Vite 6 + vite-plugin-pwa (Workbox)** y persistencia local en **IndexedDB**. No depende de claves API, servicios pagos, CDNs externas ni modelos de IA generativa en tiempo de ejecución.

Todo el código fuente, compilado de producción (`dist/`), pruebas automatizadas (Vitest), iconos locales PWA/iOS y documentación en español se encuentran completos y verificados dentro de `econlab/`.

---

## 2. Registro de Funciones Implementadas y Verificadas

### Arquitectura y Offline / PWA
- [x] React 18 + TypeScript (`strict: true`) + Vite 6 con chunking optimizado (`vendor`, `curriculum-part1`, `curriculum-part2`, `curriculum-part3`, `index`).
- [x] PWA instalable con `manifest.webmanifest`, `sw.js` (Workbox precache de 18 archivos / ~1.17 MiB), `apple-touch-icon.png` (180×180), `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` y `favicon.svg` generados localmente (`scripts/generate-icons.mjs`).
- [x] Persistencia offline en IndexedDB (`econlab_db_v1`) con respaldo seguro a `localStorage` y fallback en memoria para pruebas (`src/storage/db.ts`).
- [x] Exportación e importación de copias de seguridad JSON versionadas (`schemaVersion: 1`) con checksum FNV-1a y validación estricta de integridad.
- [x] Diseño visual minimalista inspirado en Apple Health/Stocks/Wallet/Books (`src/styles/theme.css`), modo claro y oscuro, soporte para movimiento reducido (`prefers-reduced-motion` y conmutador manual), barra lateral adaptable en desktop/iPad y barra de navegación inferior táctil en iPhone.

### Academia EconLab (35/35 Módulos Completos)
Todos los módulos implementados en `src/data/curriculum/block1.ts` a `block5.ts` e indexados en `src/data/curriculum/index.ts`, con 140 tarjetas SM-2 iniciales, 140 preguntas de evaluación, glosario conectado de 140 términos y referencias bibliográficas reales verificables:
- [x] Bloque 1 (`block1.ts`): Módulos 1–7 (Dinero, Fundamentos de economía, Microeconomía, Macroeconomía, Finanzas personales, Matemáticas financieras, Contabilidad básica y avanzada).
- [x] Bloque 2 (`block2.ts`): Módulos 8–14 (Sistema bancario, Política monetaria y fiscal, Mercados financieros, Bolsa de valores, Acciones y dividendos, ETF y fondos de inversión, Bonos y renta fija).
- [x] Bloque 3 (`block3.ts`): Módulos 15–20 (Gestión de portafolios, Análisis fundamental, Análisis técnico y sus limitaciones, Gestión de riesgos, Valoración de empresas, Finanzas corporativas).
- [x] Bloque 4 (`block4.ts`): Módulos 21–26 (Marketing tradicional y digital, Psicología del consumidor, Branding, Ventas y negociación, Emprendimiento, Comercio electrónico).
- [x] Bloque 5 (`block5.ts`): Módulos 27–35 (Economía internacional, Geopolítica económica, Criptomonedas y blockchain, Economía conductual, Historia de las crisis financieras, Economía ecuatoriana y dolarización, Estadística y probabilidad financieras, Ética empresarial y financiera, Fraudes financieros y estafas).

### Laboratorios Interactivos (6/6 Completos)
- [x] **Stock Market Lab** (`src/engines/stockMarketEngine.ts`, `src/pages/labs/StockMarketLabPage.tsx`): Capital y comisión configurables, 10 activos sintéticos (acciones ficticias, ETF, bonos) + índice de referencia `ECON-100`, semillas reproducibles, 5 escenarios (alcista, bajista, lateral, volátil, crisis), órdenes de mercado y límite, dividendos simulados, velas japonesas OHLC + SMA, P&L realizado/no realizado, volatilidad anualizada, Max Drawdown, diversificación y reinicio.
- [x] **Business Lab** (`src/engines/businessEngine.ts`, `src/pages/labs/BusinessLabPage.tsx`): 4 sectores económicos, precio, inventario, 3 niveles de proveedor, empleados/salarios, publicidad, préstamos/amortizaciones, expansión, 2 competidores dinámicos simulados, punto de equilibrio, flujo de caja, liquidez, solvencia y quiebra técnica.
- [x] **Marketing Lab** (`src/engines/marketingEngine.ts`, `src/pages/labs/MarketingLabPage.tsx`): 5 canales y 4 segmentos, embudo visual, CTR/CPC/CPM/CPA/CAC/LTV/Payback, distinción explícita entre ingresos brutos, ROAS y beneficio neto real (con ROAS de equilibrio), pruebas A/B con prueba Z bilateral y optimizador de presupuesto con rendimientos decrecientes.
- [x] **Economics Lab** (`src/engines/economicsEngine.ts`, `src/pages/labs/EconomicsLabPage.tsx`): Diagrama SVG interactivo de oferta/demanda/elasticidad/impuestos/controles/aranceles con áreas de excedentes y DWL; monopolio vs competencia perfecta y externalidades (impuesto Pigouviano); simulador macro IS-MP/Phillips/Okun; y módulo de transmisión monetaria bajo dolarización (enfoque Ecuador).
- [x] **Wealth Lab** (`src/engines/wealthEngine.ts`, `src/pages/labs/WealthLabPage.tsx`): Presupuesto editable persistente, fondo de emergencia, análisis de endeudamiento (DTI), interés simple/compuesto, ecuación exacta de Fisher (nominal vs real), erosión inflacionaria, comparador de inversiones, tablas de amortización francesa y alemana con abonos extra, metas financieras persistentes y jubilación en 3 escenarios.
- [x] **Wall Street Lab** (`src/engines/wallStreetEngine.ts`, `src/pages/labs/WallStreetLabPage.tsx`): 3 empresas ficticias precargadas y editables en vivo, 3 estados financieros con identidad contable verificada, ratios completos (EPS, P/E, P/B, EBITDA, ROE, ROA, ROIC, liquidez, endeudamiento, EV, márgenes), WACC (CAPM), valoración DCF (Gordon + múltiplo de salida), matriz de sensibilidad 2D (WACC vs `g`), y evaluador de proyectos VPN y TIR.

### Tutor Offline y Sistema de Aprendizaje
- [x] **Tutor Offline determinista** (`src/engines/tutorEngine.ts`, `src/pages/TutorPage.tsx`): Búsqueda textual española insensible a tildes, glosario conectado completo, detector adaptativo de temas débiles por reglas, gestión de errores explicados y generador determinista de ejercicios similares.
- [x] **Sistema de Aprendizaje** (`src/engines/sm2.ts`, `src/data/diagnosticQuestions.ts`, `src/pages/StudyPage.tsx`, `src/components/DiagnosticModal.tsx`): Prueba diagnóstica de 15 preguntas, ruta guiada adaptativa, modo estudio libre y modo examen, sesiones cronometradas de 15/30/45 min, repetición espaciada SM-2 con tarjetas personalizadas, marcadores, notas y estadísticas de dominio.

---

## 3. Verificaciones Ejecutadas

- **TypeScript estricto (`npm run typecheck`):** 0 errores (`tsc --noEmit`).
- **Suite automatizada (`npm test`):** 3 archivos, **24/24 pruebas aprobadas** (`financialEngines.test.ts`, `simulationEngines.test.ts`, `learningAndStorage.test.ts`).
- **Compilación de producción PWA (`npm run build`):** Exitosa sin advertencias, generando `dist/` con Service Worker Workbox y manifiesto PWA.
- **Verificación visual e interactiva en navegador real (`http://127.0.0.1:4173/`):**
  - 0 errores de consola a lo largo de todas las rutas.
  - Verificados: Dashboard, Academia (35 módulos), Módulo 32 completo, los 6 laboratorios con operaciones en vivo (compra bursátil y avance de días, simulación mes 1 empresarial, prueba A/B, curvas micro/dolarización, amortización, matriz DCF), Tutor Offline, Estudio SM-2, tema oscuro y vista móvil iPhone (`390×844`) sin desbordamiento horizontal.
  - Ajustes menores detectados durante QA visual (primer clic de conmutador de tema desde `Sistema`, alineación horizontal de filtros de nivel en Academia y campos Capital/Comisión en Stock Market Lab) corregidos y recompilados.

---

## 4. Mejoras Opcionales / Pendientes para Futuras Iteraciones

No existen funciones obligatorias pendientes ni botones decorativos sin implementación. Ideas opcionales para futuras versiones (`v1.1+`):
1. **Exportación de reportes a PDF/CSV** para tablas de amortización (Wealth Lab), historial de transacciones (Stock Market Lab) y análisis DCF (Wall Street Lab).
2. **Importación de estados financieros personalizados vía plantilla JSON/CSV** en Wall Street Lab.
3. **Pruebas E2E automatizadas con Playwright** integradas en CI para validar instalación PWA y modo offline real en navegadores headless.
4. **Modo de comparación multi-empresa** lado a lado en Wall Street Lab y comparación simultánea de portafolios en Stock Market Lab.
5. **Atajos de teclado globales** adicionales (`/` para enfocar buscador del Tutor, `Esc` para cerrar modales).

---

## 5. Comandos Clave de Desarrollo

```bash
cd econlab
npm install          # Instalar dependencias locales
npm run dev          # Servidor de desarrollo local
npm run typecheck    # Verificación estricta de tipos TypeScript
npm test             # Suite completa Vitest (24 pruebas)
npm run build        # Compilación de producción + PWA Service Worker en dist/
npm run preview      # Vista previa local de la PWA compilada (puerto 4173)
```

> Nota del entorno Windows actual: si `node` no está en el `PATH` del sistema, agrega tu carpeta de Node.js v20+ al `PATH` antes de ejecutar los comandos anteriores.
