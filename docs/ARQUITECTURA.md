# Arquitectura Técnica de EconLab

## 1. Principios de Diseño

- **Offline-first absoluto:** Ninguna fuente externa (Google Fonts), CDN, API o modelo de IA remoto es requerido en tiempo de ejecución. Todo reside en el bundle local precacheado por Workbox (`vite-plugin-pwa`).
- **Separación estricta dominio vs. interfaz:** Toda la matemática financiera, contable, económica, de marketing, simulación bursátil, repetición espaciada SM-2 y tutoría por reglas reside en módulos puros TypeScript (`src/engines/`) sin dependencia del DOM ni de React, permitiendo pruebas unitarias deterministas rápidas en Node/Vitest.
- **Eficiencia en hardware limitado:** Gráficos interactivos construidos en SVG ligero nativo (`src/components/charts/InteractiveCharts.tsx`) en lugar de librerías pesadas de canvas/WebGL, con mínima memoria y soporte total para `prefers-reduced-motion`.

## 2. Estructura de Directorios

```text
econlab/
├── public/                     # Iconos PNG y SVG locales para PWA / iOS
├── scripts/generate-icons.mjs  # Generador local de iconos PNG sin dependencias externas
├── src/
│   ├── types/index.ts          # Interfaces estrictas del dominio académico y simuladores
│   ├── storage/db.ts           # Wrapper IndexedDB + respaldo localStorage + Backup JSON/checksum
│   ├── engines/                # Motores puros verificados por Vitest
│   │   ├── prng.ts             # PRNG determinista Mulberry32 + Box-Muller
│   │   ├── sm2.ts              # Algoritmo SuperMemo SM-2 de repetición espaciada
│   │   ├── stockMarketEngine.ts# Simulador bursátil OHLC, órdenes límite, dividendos, drawdown
│   │   ├── businessEngine.ts   # Simulador empresarial con contabilidad coherente y quiebra
│   │   ├── marketingEngine.ts  # Embudo, ROAS vs ROI neto, prueba A/B Z-test, optimizador
│   │   ├── economicsEngine.ts  # Equilibrio micro, monopolio, macro IS-MP y dolarización
│   │   ├── wealthEngine.ts     # Interés simple/compuesto, Fisher, amortización, retiro
│   │   ├── wallStreetEngine.ts # 3 estados financieros, ratios, WACC, DCF, VPN/TIR, sensibilidad
│   │   └── tutorEngine.ts      # Buscador textual español, reglas adaptativas y ejercicios dinámicos
│   ├── data/
│   │   ├── diagnosticQuestions.ts
│   │   └── curriculum/         # 35 módulos divididos en 5 bloques + índice y glosario conectado
│   ├── context/AppContext.tsx  # Estado global sincronizado con IndexedDB y temporizador
│   ├── components/             # Layout responsivo, Modal diagnóstico y Gráficos SVG interactivos
│   ├── pages/                  # Inicio, Academia, Lección, Tutor, Estudio, Ajustes y 6 Labs
│   ├── styles/theme.css        # Design system inspirado en Apple (claro/oscuro, tabular-nums)
│   └── tests/                  # Suite automatizada Vitest
└── docs/                       # Guías de instalación, despliegue, arquitectura y licencias
```

## 3. Modelo de Persistencia (IndexedDB)

Base de datos: `econlab_db_v1` · Object Store: `app_state` · Clave: `user_data`.
Almacena un documento versionado (`version: 1`) que contiene:
- `preferences`: tema, movimiento reducido, meta diaria, duración de sesión (15/30/45 min), resultado diagnóstico y nivel guiado.
- `completedModules`, `bookmarkedModules`, `notesByModule`, `examAttempts`, `errorLog`.
- `flashcards`: diccionario de tarjetas SM-2 (`repetitions`, `intervalDays`, `easeFactor`, `nextReviewDate`).
- `studySessions`: registro histórico de sesiones de estudio completadas.
- `wealthData`: ingresos, presupuesto editable, fondo de emergencia y metas financieras.
- `savedSimulations`: estado serializable de Stock Market Lab y Business Lab.

## 4. Integridad de Copias de Seguridad

Al exportar, `createBackupPayload()` envuelve los datos con `app: 'EconLab'`, `schemaVersion: 1`, fecha ISO y un `checksum` hexadecimal FNV-1a. Al importar, `parseAndValidateBackup()` valida estructura, versión e integridad antes de sobrescribir IndexedDB.
