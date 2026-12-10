# EconLab — Academia y Laboratorios de Economía, Finanzas y Gestión

**EconLab** es una aplicación web progresiva (**PWA**) educativa, modular y **100% offline-first** escrita en React, TypeScript y Vite. Está diseñada para enseñar economía, finanzas personales, inversiones, contabilidad, marketing y administración empresarial desde nivel principiante absoluto hasta avanzado, sin requerir claves API, servicios de pago, CDN externas ni suscripciones de inteligencia artificial.

---

## Características Principales

- **Academia EconLab (35 módulos progresivos):** Desde la historia del dinero, microeconomía, macroeconomía y matemáticas financieras hasta valoración DCF, finanzas corporativas, marketing, economía ecuatoriana y dolarización, estadística financiera, ética y prevención de fraudes. Cada módulo incluye objetivos, explicaciones desde cero, glosario, fórmulas con limitaciones, ejemplo numérico desarrollado, gráfico interactivo, analogía, caso práctico, errores frecuentes, ejercicio verificable, evaluación con retroalimentación, tarjetas SM-2 y referencias bibliográficas verificables.
- **6 Laboratorios Cuantitativos Interactivos:**
  1. **Stock Market Lab:** Simulador bursátil sintético con velas japonesas OHLC, órdenes de mercado y límite, acciones ficticias, ETF, bonos, dividendos, comisiones, drawdown, volatilidad, escenarios (alcista, bajista, lateral, volátil, crisis) y semillas reproducibles.
  2. **Business Lab:** Simulador de gestión empresarial con sectores, precios, proveedores, inventario, empleados, salarios, publicidad, créditos bancarios, competidores simulados, punto de equilibrio, flujo de caja, solvencia y detección de quiebra.
  3. **Marketing Lab:** Simulador de embudos, CTR, CPC, CPM, CPA, CAC, LTV, diferencia explícita entre ingresos, ROAS y beneficio neto real, pruebas A/B con prueba Z bilateral y optimizador de presupuestos con rendimientos decrecientes.
  4. **Economics Lab:** Gráficos interactivos de oferta, demanda, equilibrio, elasticidad, impuestos, controles de precios, aranceles, monopolio vs competencia perfecta, externalidades, política fiscal/monetaria y transmisión monetaria bajo dolarización.
  5. **Wealth Lab:** Administrador de presupuesto persistente, fondo de emergencia, interés simple y compuesto, ecuación exacta de Fisher (rentabilidad nominal vs real), tablas de amortización francesa y alemana, inflación, metas financieras y jubilación en 3 escenarios.
  6. **Wall Street Lab:** Balance General (con verificación `Activos = Pasivos + Patrimonio`), Estado de Resultados, Flujo de Efectivo, EPS, P/E, P/B, EBITDA, ROE, ROA, ROIC, WACC, DCF (Gordon y múltiplo), matriz de sensibilidad 2D, VPN y TIR.
- **Tutor Offline Determinista (Sin IA generativa):** Buscador textual indexado insensible a tildes, glosario conectado de todo el currículo, detector adaptativo de temas débiles basado en reglas, explicación de errores y generador paramétrico de ejercicios similares.
- **Sistema de Aprendizaje Completo:** Prueba diagnóstica inicial de 15 preguntas, ruta guiada adaptativa, modo estudio libre y modo examen, sesiones cronometradas de 15/30/45 minutos, tarjetas de memorización con algoritmo de repetición espaciada **SM-2**, marcadores y notas personales.
- **Privacidad, Offline y Respaldo JSON:** Almacenamiento local persistente mediante **IndexedDB**, precarga completa vía Service Worker (Workbox) y sistema de exportación/importación JSON con verificación de integridad (checksum FNV-1a).

---

## Requisitos e Instalación Local

- **Node.js 20+** y **npm 10+**

```bash
cd econlab
npm install
```

### Modo desarrollo local

```bash
npm run dev
```

Abre la dirección local mostrada (por defecto `http://localhost:5173`).

### Compilación de producción y vista previa offline (PWA)

```bash
npm run build
npm run preview
```

La compilación genera la carpeta `dist/` lista para servir por HTTPS con `manifest.webmanifest`, iconos PNG locales y Service Worker `sw.js`.

### Ejecutar pruebas automatizadas

```bash
npm test
npm run typecheck
```

---

## Guías Incluidas

- [Instalación como PWA en iPhone e iPad](docs/INSTALACION_IOS_PWA.md)
- [Despliegue seguro mediante HTTPS y red local](docs/DESPLIEGUE_HTTPS.md)
- [Documentación de Arquitectura Técnica](docs/ARQUITECTURA.md)
- [Licencias de Dependencias y Recursos](docs/LICENCIAS.md)
- [Estado del Proyecto y Continuidad (`PROJECT_STATUS.md`)](PROJECT_STATUS.md)

---

## Aviso de Integridad Académica

EconLab tiene fines estrictamente educativos. Todos los precios bursátiles del Stock Market Lab y las empresas de ejemplo del Wall Street Lab están explícitamente identificados como sintéticos o ficticios. Ningún cálculo ni simulación constituye recomendación financiera, garantía de rentabilidad ni asesoramiento fiscal o legal. Las normativas tributarias y financieras varían según jurisdicción y pueden actualizarse con el tiempo.
