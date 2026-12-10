# Guía de Instalación de EconLab en iPhone e iPad (PWA)

EconLab está optimizado para iOS y iPadOS con soporte de pantalla completa (`standalone`), iconos `apple-touch-icon` locales, barra de navegación inferior en iPhone con soporte de `safe-area-inset-bottom`, barra lateral en iPad horizontal y funcionamiento sin conexión.

## Requisitos previos

1. Despliega EconLab en un servidor con **HTTPS válido** (ver [DESPLIEGUE_HTTPS.md](DESPLIEGUE_HTTPS.md)). Safari en iOS requiere HTTPS para activar el Service Worker y el almacenamiento offline persistente.
2. Usa el navegador **Safari** en iPhone o iPad.

## Pasos en iPhone (iOS)

1. Abre **Safari** y visita la URL HTTPS donde alojaste EconLab.
2. Espera 2–3 segundos en la pantalla de inicio para que el Service Worker precachee todos los módulos, estilos e iconos localmente.
3. Toca el botón **Compartir** en la barra inferior de Safari (icono de cuadrado con una flecha hacia arriba).
4. Desliza hacia abajo en el menú y toca **«Añadir a pantalla de inicio»**.
5. Confirma el nombre **EconLab** y pulsa **Añadir**.
6. Abre EconLab desde el nuevo icono en tu pantalla de inicio.

## Pasos en iPad (iPadOS)

1. Abre **Safari** y visita la URL HTTPS de EconLab.
2. Toca el botón **Compartir** en la esquina superior derecha de la barra de herramientas.
3. Selecciona **«Añadir a pantalla de inicio»** y pulsa **Añadir**.
4. En orientación horizontal verás la barra lateral completa; en vertical compacta se adapta automáticamente.

## Verificación de funcionamiento sin conexión

1. Una vez abierta la app instalada, activa el **Modo Avión**.
2. Navega por los 35 módulos de la Academia, abre cualquiera de los 6 laboratorios y utiliza el Tutor Offline.
3. Verás la insignia **«Offline activo»** en la barra superior mientras todo continúa operando y guardando tus notas en IndexedDB.

## Transferir tu progreso entre dispositivos

Como IndexedDB es privado de cada dispositivo, para sincronizar manualmente entre iPhone, iPad y laptop:
1. Ve a **Ajustes y Backup → Exportar copia JSON** y guarda el archivo en Archivos / iCloud Drive / AirDrop.
2. En el otro dispositivo, ve a **Ajustes y Backup → Importar copia JSON** y selecciona el archivo exportado.
