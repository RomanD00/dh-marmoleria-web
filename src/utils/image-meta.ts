import fs from 'node:fs';
import path from 'node:path';

export interface ImageDimensions {
  width: number;
  height: number;
}

const dimensionCache = new Map<string, ImageDimensions | null>();
const PUBLIC_DIR = path.resolve(process.cwd(), 'public');

function parsePng(buf: Buffer): ImageDimensions | null {
  if (buf.length < 24 || buf.toString('ascii', 1, 4) !== 'PNG') return null;
  return {
    width: buf.readUInt32BE(16),
    height: buf.readUInt32BE(20)
  };
}

function parseWebp(buf: Buffer): ImageDimensions | null {
  if (buf.length < 30 || buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WEBP') {
    return null;
  }
  const chunk = buf.toString('ascii', 12, 16);
  if (chunk === 'VP8X' && buf.length >= 30) {
    const width = 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16));
    const height = 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16));
    return { width, height };
  }
  if (chunk === 'VP8 ' && buf.length >= 30) {
    const width = buf.readUInt16LE(26) & 0x3fff;
    const height = buf.readUInt16LE(28) & 0x3fff;
    return { width, height };
  }
  if (chunk === 'VP8L' && buf.length >= 25) {
    const bits = buf.readUInt32LE(21);
    const width = (bits & 0x3fff) + 1;
    const height = ((bits >> 14) & 0x3fff) + 1;
    return { width, height };
  }
  return null;
}

function parseJpeg(buf: Buffer): ImageDimensions | null {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 8 < buf.length) {
    if (buf[offset] !== 0xff) {
      offset += 1;
      continue;
    }
    const marker = buf[offset + 1];
    // SOF0, SOF1, SOF2, SOF3
    if (marker >= 0xc0 && marker <= 0xc3) {
      return {
        height: buf.readUInt16BE(offset + 5),
        width: buf.readUInt16BE(offset + 7)
      };
    }
    if (marker === 0xd9 || marker === 0xda) break;
    const len = buf.readUInt16BE(offset + 2);
    if (len < 2) break;
    offset += 2 + len;
  }
  return null;
}

function parseAvif(buf: Buffer): ImageDimensions | null {
  // ISOBMFF 'ispe' box: 4-byte size + 'ispe' + 4-byte version/flags + 4-byte width + 4-byte height
  const idx = buf.indexOf(Buffer.from('ispe', 'ascii'));
  if (idx < 4 || idx + 16 > buf.length) return null;
  const width = buf.readUInt32BE(idx + 8);
  const height = buf.readUInt32BE(idx + 12);
  if (width > 0 && height > 0 && width < 20000 && height < 20000) {
    return { width, height };
  }
  return null;
}

/**
 * Lee las dimensiones intrínsecas reales de una imagen local en `public/` en tiempo de build SSG.
 * Resultado cacheado en memoria para evitar I/O repetido.
 */
export function getPublicImageDimensions(src?: string): ImageDimensions | null {
  if (!src || !src.startsWith('/')) return null;
  if (dimensionCache.has(src)) return dimensionCache.get(src) ?? null;

  const cleanRel = src.split('?')[0].replace(/^\/+/, '');
  const fullPath = path.join(PUBLIC_DIR, cleanRel);

  try {
    if (!fs.existsSync(fullPath)) {
      dimensionCache.set(src, null);
      return null;
    }
    const fd = fs.openSync(fullPath, 'r');
    const buf = Buffer.alloc(65536);
    const bytesRead = fs.readSync(fd, buf, 0, buf.length, 0);
    fs.closeSync(fd);
    const slice = buf.subarray(0, bytesRead);

    const ext = path.extname(fullPath).toLowerCase();
    let dims: ImageDimensions | null = null;
    if (ext === '.webp') dims = parseWebp(slice);
    else if (ext === '.png') dims = parsePng(slice);
    else if (ext === '.jpg' || ext === '.jpeg') dims = parseJpeg(slice);
    else if (ext === '.avif') dims = parseAvif(slice);

    dimensionCache.set(src, dims);
    return dims;
  } catch {
    dimensionCache.set(src, null);
    return null;
  }
}
