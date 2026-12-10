// Generates crisp local PNG icons (180x180, 192x192, 512x512, maskable 512x512) without external tools
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, 'ascii');
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
  return Buffer.concat([len, t, data, crc]);
}

function encodePNG(width, height, rgba) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0;
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([sig, chunk('IHDR', ihdr), chunk('IDAT', idat), chunk('IEND', Buffer.alloc(0))]);
}

function distToSeg(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const l2 = dx * dx + dy * dy;
  if (l2 === 0) return Math.hypot(px - x1, py - y1);
  let t = ((px - x1) * dx + (py - y1) * dy) / l2;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

function inRoundRect(x, y, rx, ry, rw, rh, rad) {
  const cx = Math.max(rx + rad, Math.min(x, rx + rw - rad));
  const cy = Math.max(ry + rad, Math.min(y, ry + rh - rad));
  return Math.hypot(x - cx, y - cy) <= rad;
}

function renderIcon(size, maskable = false) {
  const buf = Buffer.alloc(size * size * 4);
  const pad = maskable ? 0.14 : 0.0;
  const scale = 1 - pad * 2;
  const bars = [
    { x: 0.22, y: 0.57, w: 0.088, h: 0.175, a: 0.36 },
    { x: 0.36, y: 0.48, w: 0.088, h: 0.265, a: 0.54 },
    { x: 0.50, y: 0.525, w: 0.088, h: 0.22, a: 0.46 },
    { x: 0.64, y: 0.345, w: 0.088, h: 0.40, a: 0.90 },
  ];
  const pts = [
    [0.23, 0.535],
    [0.40, 0.415],
    [0.54, 0.47],
    [0.695, 0.28],
    [0.79, 0.255],
  ];

  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      const ux = (px + 0.5) / size;
      const uy = (py + 0.5) / size;

      // Rounded squircle background (full bleed if maskable or apple-touch)
      const bgAlpha = maskable
        ? 1
        : inRoundRect(ux, uy, 0, 0, 1, 1, 0.22)
          ? 1
          : 0;

      const t = (ux + uy) * 0.5;
      let r = 10 + (0 - 10) * t;
      let g = 132 + (82 - 132) * t;
      let b = 255 + (204 - 255) * t;
      let a = bgAlpha;

      const nx = (ux - pad) / scale;
      const ny = (uy - pad) / scale;

      if (bgAlpha > 0 && nx >= 0 && nx <= 1 && ny >= 0 && ny <= 1) {
        // subtle grid lines
        for (const gy of [0.275, 0.43, 0.585, 0.745]) {
          if (nx >= 0.19 && nx <= 0.81 && Math.abs(ny - gy) < 0.003) {
            r = r * 0.84 + 255 * 0.16;
            g = g * 0.84 + 255 * 0.16;
            b = b * 0.84 + 255 * 0.16;
          }
        }
        // bars
        for (const bar of bars) {
          if (inRoundRect(nx, ny, bar.x, bar.y, bar.w, bar.h, 0.022)) {
            r = r * (1 - bar.a) + 255 * bar.a;
            g = g * (1 - bar.a) + 255 * bar.a;
            b = b * (1 - bar.a) + 255 * bar.a;
          }
        }
        // trend polyline
        let minD = 999;
        for (let i = 0; i < pts.length - 1; i++) {
          const d = distToSeg(nx, ny, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]);
          if (d < minD) minD = d;
        }
        if (minD < 0.019) {
          const blend = Math.max(0, Math.min(1, (0.019 - minD) / 0.006));
          r = r * (1 - blend) + 255 * blend;
          g = g * (1 - blend) + 255 * blend;
          b = b * (1 - blend) + 255 * blend;
        }
        // highlight dot
        const dDot = Math.hypot(nx - 0.695, ny - 0.28);
        if (dDot < 0.038) {
          if (dDot < 0.026) {
            r = 48; g = 209; b = 88;
          } else {
            r = 255; g = 255; b = 255;
          }
        }
      }

      const idx = (py * size + px) * 4;
      buf[idx] = Math.round(r);
      buf[idx + 1] = Math.round(g);
      buf[idx + 2] = Math.round(b);
      buf[idx + 3] = Math.round(a * 255);
    }
  }
  return encodePNG(size, size, buf);
}

fs.mkdirSync(path.resolve('public/icons'), { recursive: true });
fs.writeFileSync(path.resolve('public/apple-touch-icon.png'), renderIcon(180, true));
fs.writeFileSync(path.resolve('public/icons/icon-192.png'), renderIcon(192, false));
fs.writeFileSync(path.resolve('public/icons/icon-512.png'), renderIcon(512, false));
fs.writeFileSync(path.resolve('public/icons/icon-maskable-512.png'), renderIcon(512, true));
console.log('Generated PWA PNG icons successfully.');
