# Guía de Despliegue mediante HTTPS y Funcionamiento Local

EconLab se compila en archivos estáticos 100% autocontenidos dentro de `dist/`. No requiere servidor backend, bases de datos remotas ni variables de entorno secretas.

## 1. Compilar para producción

```bash
cd econlab
npm install
npm run build
```

Verifica que `dist/` contiene `index.html`, `manifest.webmanifest`, `sw.js`, `assets/` y `icons/`.

## 2. Opciones recomendadas de despliegue HTTPS estático (gratuitas)

### Opción A: Cloudflare Pages / Netlify / Vercel / GitHub Pages
1. Sube la carpeta `econlab/` a tu repositorio Git (o arrastra directamente `dist/` en Netlify Drop / Cloudflare Pages Direct Upload).
2. Configura:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
3. Todas estas plataformas proveen certificados **TLS/HTTPS automáticos**, requisito indispensable para instalar la PWA en iPhone, iPad, Android y escritorio.

### Opción B: Servidor propio con Caddy (HTTPS automático)

```caddyfile
econlab.tudominio.com {
    root * /var/www/econlab/dist
    encode gzip zstd
    try_files {path} /index.html
    file_server
}
```

### Opción C: Nginx con Let's Encrypt (Certbot)

```nginx
server {
    listen 443 ssl http2;
    server_name econlab.tudominio.com;
    root /var/www/econlab/dist;
    index index.html;

    location /sw.js {
        add_header Cache-Control "no-cache";
    }

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## 3. Funcionamiento local sin servidor externo

Para usar EconLab en tu propia computadora (Windows, macOS o Linux) en modo PWA:

```bash
npm run preview -- --port 4173 --host
```

Abre `http://localhost:4173` en Chrome, Edge o Brave. `localhost` es considerado origen seguro por los navegadores modernos, permitiendo registrar el Service Worker, probar IndexedDB e instalar la PWA localmente.
