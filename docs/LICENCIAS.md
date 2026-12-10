# Licencias de Dependencias y Recursos

## Código y Contenido de EconLab

Todo el código fuente, gráficos SVG, iconos generados localmente (`public/favicon.svg`, `public/icons/*.png`, `public/apple-touch-icon.png`) y contenido pedagógico de EconLab han sido creados específicamente para este proyecto sin copiar marcas, activos ni interfaces propietarias de terceros.

## Dependencias de Producción (Empaquetadas localmente en el build)

| Paquete | Versión | Licencia | Uso |
| :--- | :--- | :--- | :--- |
| `react` | ^18.3.1 | MIT | Motor de interfaz de usuario |
| `react-dom` | ^18.3.1 | MIT | Renderizado DOM |
| `lucide-react` | ^0.469.0 | ISC | Iconografía vectorial SVG empaquetada localmente |

## Dependencias de Desarrollo y Compilación

| Paquete | Versión | Licencia | Uso |
| :--- | :--- | :--- | :--- |
| `vite` | ^6.0.7 | MIT | Empaquetador y servidor de desarrollo |
| `@vitejs/plugin-react` | ^4.3.4 | MIT | Soporte JSX/React Fast Refresh |
| `typescript` | ^5.7.2 | Apache-2.0 | Tipado estático estricto |
| `vite-plugin-pwa` | ^0.21.1 | MIT | Generación de manifest y Service Worker offline (Workbox — MIT) |
| `vitest` | ^2.1.8 | MIT | Ejecución de pruebas unitarias automatizadas |

## Fuentes Tipográficas

EconLab utiliza exclusivamente la pila tipográfica nativa del sistema operativo (`SF Pro` en iOS/macOS, `Segoe UI` en Windows, `Roboto`/sistema en Android/Linux) y fuentes monoespaciadas locales del sistema. No descarga ni distribuye fuentes propietarias externas.
