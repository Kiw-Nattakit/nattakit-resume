/**
 * Generate public/og-image.png (1200x630) — Cyberpunk terminal style OG image
 * ใช้ Node.js ล้วน (ไม่พึ่ง dependency ภายนอก)
 * รัน: node scripts/generate-og-image.mjs
 */
import { deflateSync } from 'node:zlib';
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_PATH = resolve(__dirname, '../public/og-image.png');

const WIDTH = 1200;
const HEIGHT = 630;

// ===== Palette (ตรงกับ AntD tokens ของเว็บ) =====
const COLORS = {
  bgLayout: [11, 12, 16],
  bgContainer: [20, 22, 34],
  border: [38, 41, 61],
  primary: [139, 92, 246],
  primaryHover: [167, 139, 250],
  primaryText: [196, 181, 253],
  info: [56, 189, 248],
  text: [243, 244, 246],
  textSecondary: [156, 163, 175],
  textTertiary: [107, 114, 128],
};

// ===== 5x7 pixel font =====
const GLYPHS = {
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
  C: ['01110', '10001', '10000', '10000', '10000', '10001', '01110'],
  D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
  G: ['01110', '10001', '10000', '10111', '10001', '10001', '01111'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  I: ['01110', '00100', '00100', '00100', '00100', '00100', '01110'],
  J: ['00111', '00010', '00010', '00010', '00010', '10010', '01100'],
  K: ['10001', '10010', '10100', '11000', '10100', '10010', '10001'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
  Q: ['01110', '10001', '10001', '10001', '10101', '10010', '01101'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
  V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
  W: ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],
  X: ['10001', '10001', '01010', '00100', '01010', '10001', '10001'],
  Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
  Z: ['11111', '00001', '00010', '00100', '01000', '10000', '11111'],
  0: ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  1: ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  2: ['01110', '10001', '00001', '00010', '00100', '01000', '11111'],
  3: ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  4: ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  5: ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  6: ['00110', '01000', '10000', '11110', '10001', '10001', '01110'],
  7: ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  8: ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  9: ['01110', '10001', '10001', '01111', '00001', '00010', '01100'],
  ' ': ['00000', '00000', '00000', '00000', '00000', '00000', '00000'],
  '.': ['00000', '00000', '00000', '00000', '00000', '01100', '01100'],
  '>': ['10000', '01000', '00100', '00010', '00100', '01000', '10000'],
  '/': ['00001', '00010', '00010', '00100', '01000', '01000', '10000'],
  '-': ['00000', '00000', '00000', '11111', '00000', '00000', '00000'],
  '&': ['01100', '10010', '10100', '01000', '10101', '10010', '01101'],
  ':': ['00000', '00100', '00100', '00000', '00100', '00100', '00000'],
};

// ===== Canvas helpers =====
const pixels = new Uint8Array(WIDTH * HEIGHT * 4);

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const setPixel = (x, y, [r, g, b], alpha = 1) => {
  const px = Math.round(x);
  const py = Math.round(y);
  if (px < 0 || py < 0 || px >= WIDTH || py >= HEIGHT) return;

  const index = (py * WIDTH + px) * 4;
  const inv = 1 - alpha;
  pixels[index] = Math.round(pixels[index] * inv + r * alpha);
  pixels[index + 1] = Math.round(pixels[index + 1] * inv + g * alpha);
  pixels[index + 2] = Math.round(pixels[index + 2] * inv + b * alpha);
  pixels[index + 3] = 255;
};

// ===== Background: deep void + radial purple glow + subtle grid =====
const glowCenterX = WIDTH * 0.7;
const glowCenterY = HEIGHT * 0.2;
const glowRadius = WIDTH * 0.6;

for (let y = 0; y < HEIGHT; y += 1) {
  for (let x = 0; x < WIDTH; x += 1) {
    let [r, g, b] = COLORS.bgLayout;

    // radial-gradient(circle at 70% 20%, rgba(139,92,246,0.15), transparent 60%)
    const dist = Math.hypot(x - glowCenterX, y - glowCenterY);
    const glowT = clamp(1 - dist / glowRadius, 0, 1);
    const glowAlpha = 0.15 * glowT;
    r = r * (1 - glowAlpha) + COLORS.primary[0] * glowAlpha;
    g = g * (1 - glowAlpha) + COLORS.primary[1] * glowAlpha;
    b = b * (1 - glowAlpha) + COLORS.primary[2] * glowAlpha;

    // subtle cyan glow bottom-right
    const cyanDist = Math.hypot(x - WIDTH * 0.05, y - HEIGHT * 0.95);
    const cyanT = clamp(1 - cyanDist / (WIDTH * 0.45), 0, 1);
    const cyanAlpha = 0.06 * cyanT;
    r = r * (1 - cyanAlpha) + COLORS.info[0] * cyanAlpha;
    g = g * (1 - cyanAlpha) + COLORS.info[1] * cyanAlpha;
    b = b * (1 - cyanAlpha) + COLORS.info[2] * cyanAlpha;

    // subtle grid
    if (x % 48 === 0 || y % 48 === 0) {
      const gridAlpha = 0.14;
      r = r * (1 - gridAlpha) + COLORS.border[0] * gridAlpha;
      g = g * (1 - gridAlpha) + COLORS.border[1] * gridAlpha;
      b = b * (1 - gridAlpha) + COLORS.border[2] * gridAlpha;
    }

    const index = (y * WIDTH + x) * 4;
    pixels[index] = Math.round(r);
    pixels[index + 1] = Math.round(g);
    pixels[index + 2] = Math.round(b);
    pixels[index + 3] = 255;
  }
}

// ===== Drawing primitives =====
const fillRect = (x, y, w, h, color, alpha = 1) => {
  for (let py = y; py < y + h; py += 1) {
    for (let px = x; px < x + w; px += 1) {
      setPixel(px, py, color, alpha);
    }
  }
};

const strokeRect = (x, y, w, h, color, thickness = 2, alpha = 1) => {
  fillRect(x, y, w, thickness, color, alpha);
  fillRect(x, y + h - thickness, w, thickness, color, alpha);
  fillRect(x, y, thickness, h, color, alpha);
  fillRect(x + w - thickness, y, thickness, h, color, alpha);
};

const fillRoundedRect = (x, y, w, h, radius, color, alpha = 1) => {
  for (let py = y; py < y + h; py += 1) {
    for (let px = x; px < x + w; px += 1) {
      const dx = Math.min(px - x, x + w - 1 - px);
      const dy = Math.min(py - y, y + h - 1 - py);
      if (dx < radius && dy < radius) {
        const dist = Math.hypot(radius - dx, radius - dy);
        if (dist > radius) continue;
      }
      setPixel(px, py, color, alpha);
    }
  }
};

const strokeRoundedRect = (x, y, w, h, radius, color, thickness = 2, alpha = 1) => {
  for (let py = y; py < y + h; py += 1) {
    for (let px = x; px < x + w; px += 1) {
      const dx = Math.min(px - x, x + w - 1 - px);
      const dy = Math.min(py - y, y + h - 1 - py);
      let inside = true;
      if (dx < radius && dy < radius) {
        inside = Math.hypot(radius - dx, radius - dy) <= radius;
      }
      let insideInner = true;
      const ix = px - (x + thickness);
      const iy = py - (y + thickness);
      const iw = w - thickness * 2;
      const ih = h - thickness * 2;
      if (ix < 0 || iy < 0 || ix >= iw || iy >= ih) {
        insideInner = false;
      } else {
        const idx = Math.min(ix, iw - 1 - ix);
        const idy = Math.min(iy, ih - 1 - iy);
        const innerRadius = Math.max(radius - thickness, 0);
        if (idx < innerRadius && idy < innerRadius) {
          insideInner = Math.hypot(innerRadius - idx, innerRadius - idy) <= innerRadius;
        }
      }
      if (inside && !insideInner) setPixel(px, py, color, alpha);
    }
  }
};

const measureText = (text, scale, letterSpacing = 1) =>
  text.length * (5 * scale + letterSpacing * scale) - letterSpacing * scale;

const drawText = (text, x, y, scale, color, { alpha = 1, letterSpacing = 1 } = {}) => {
  let cursorX = x;
  for (const char of text.toUpperCase()) {
    const glyph = GLYPHS[char] ?? GLYPHS[' '];
    for (let row = 0; row < 7; row += 1) {
      for (let col = 0; col < 5; col += 1) {
        if (glyph[row][col] === '1') {
          fillRect(
            cursorX + col * scale,
            y + row * scale,
            scale,
            scale,
            color,
            alpha,
          );
        }
      }
    }
    cursorX += 5 * scale + letterSpacing * scale;
  }
};

// ===== Composition =====
const PAD = 64;

// Top terminal label
drawText('> NATTAKIT.DEV', PAD, 58, 3, COLORS.primaryHover);
strokeRect(PAD + measureText('> NATTAKIT.DEV', 3) + 18, 71, 14, 8, COLORS.info);

// divider
fillRect(PAD, 118, WIDTH - PAD * 2, 2, COLORS.border);

// Big name
drawText('NATTAKIT', PAD, 172, 12, COLORS.text);
drawText('CHOTIWILAIWAN', PAD, 266, 12, COLORS.primaryHover);

// Role + tagline
drawText('FULL-STACK DEVELOPER', PAD, 378, 3, COLORS.primaryHover);
drawText('// SCALABLE WEB & RUST DDD', PAD, 414, 3, COLORS.textSecondary);

// Tech chips
const chips = ['REACT', 'TYPESCRIPT', 'NODE.JS', 'RUST', 'POSTGRESQL', 'DOCKER'];
let chipX = PAD;
const chipY = 490;
const chipH = 50;
const chipScale = 2;
const chipPadX = 16;

for (const chip of chips) {
  const textW = measureText(chip, chipScale);
  const chipW = textW + chipPadX * 2;
  fillRoundedRect(chipX, chipY, chipW, chipH, 10, COLORS.primary, 0.12);
  strokeRoundedRect(chipX, chipY, chipW, chipH, 10, COLORS.primary, 2, 0.55);
  drawText(chip, chipX + chipPadX, chipY + 18, chipScale, COLORS.primaryText);
  chipX += chipW + 12;
}

// Footer URL + accent corners
drawText('KIW-NATTAKIT.GITHUB.IO/NATTAKIT-RESUME', PAD, 578, 2, COLORS.textTertiary);

const cornerLen = 42;
const cornerThickness = 4;
// top-right
fillRect(WIDTH - PAD - cornerLen, 40, cornerLen, cornerThickness, COLORS.primary, 0.7);
fillRect(WIDTH - PAD - cornerThickness, 40, cornerThickness, cornerLen, COLORS.primary, 0.7);
// bottom-left
fillRect(PAD - 24, HEIGHT - 40, cornerLen, cornerThickness, COLORS.info, 0.6);
fillRect(PAD - 24, HEIGHT - 40 - cornerLen, cornerThickness, cornerLen, COLORS.info, 0.6);

// ===== PNG encoder =====
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n += 1) {
  let c = n;
  for (let k = 0; k < 8; k += 1) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  crcTable[n] = c >>> 0;
}

const crc32 = (buffer) => {
  let c = 0xffffffff;
  for (let i = 0; i < buffer.length; i += 1) {
    c = crcTable[(c ^ buffer[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
};

const chunk = (type, data) => {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length, 0);
  const typeBuffer = Buffer.from(type, 'ascii');
  const crcBuffer = Buffer.alloc(4);
  crcBuffer.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])), 0);
  return Buffer.concat([length, typeBuffer, data, crcBuffer]);
};

const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(WIDTH, 0);
ihdr.writeUInt32BE(HEIGHT, 4);
ihdr[8] = 8; // bit depth
ihdr[9] = 6; // color type RGBA
ihdr[10] = 0;
ihdr[11] = 0;
ihdr[12] = 0;

const rawRows = Buffer.alloc((WIDTH * 4 + 1) * HEIGHT);
for (let y = 0; y < HEIGHT; y += 1) {
  const rowStart = y * (WIDTH * 4 + 1);
  rawRows[rowStart] = 0; // filter: None
  Buffer.from(pixels.buffer, y * WIDTH * 4, WIDTH * 4).copy(rawRows, rowStart + 1);
}

const idat = deflateSync(rawRows, { level: 9 });

const png = Buffer.concat([
  signature,
  chunk('IHDR', ihdr),
  chunk('IDAT', idat),
  chunk('IEND', Buffer.alloc(0)),
]);

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, png);
console.log(`Generated ${OUT_PATH} (${WIDTH}x${HEIGHT}, ${png.length} bytes)`);
