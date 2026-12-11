#!/usr/bin/env node
/**
 * Repeatable Phase 2 image optimization pipeline for Dreamy Vacations.
 *
 * - Inventories all active website source images (blog heroes, places, rooms,
 *   room categories, main gallery, activities, resort editorial images).
 * - Never overwrites or deletes original source files.
 * - Deduplicates identical source files by SHA-256 hash so shared assets across
 *   images/ and public/images/ reuse a single optimized WebP asset set.
 * - Generates responsive WebP variants under public/images/optimized/ (and
 *   updates responsive WebP siblings in public/images/places/).
 * - Emits src/lib/optimizedImagesManifest.ts with intrinsic dimensions and
 *   variant URLs shared by React components, Vite virtual modules, and the
 *   build-time static prerenderer.
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const OPTIMIZED_DIR = path.join(ROOT, 'public', 'images', 'optimized');
const MANIFEST_FILE = path.join(ROOT, 'src', 'lib', 'optimizedImagesManifest.ts');
const REPORT_FILE = process.argv[2] || '/tmp/optimize-report.json';

const RASTER_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp']);

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function sha256File(filePath) {
  const hash = crypto.createHash('sha256');
  hash.update(fs.readFileSync(filePath));
  return hash.digest('hex');
}

function slugifyName(filePath) {
  const base = path.basename(filePath, path.extname(filePath));
  return base
    .toLowerCase()
    .replace(/whatsapp image \d{4}-\d{2}-\d{2} at /g, 'wa-')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32) || 'img';
}

function getDimensions(filePath) {
  // Use auto-orient aware dimensions via ImageMagick identify
  const out = execFileSync(
    'identify',
    ['-quiet', '-format', '%w %h %[orientation]', `${filePath}[0]`],
    { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }
  ).trim();
  const [wStr, hStr, orient] = out.split(/\s+/);
  let width = Number(wStr);
  let height = Number(hStr);
  if (orient === 'LeftTop' || orient === 'RightTop' || orient === 'RightBottom' || orient === 'LeftBottom') {
    [width, height] = [height, width];
  }
  return { width, height };
}

function encodeWebp(srcPath, destPath, targetWidth, quality) {
  const args = [
    `${srcPath}[0]`,
    '-quiet',
    '-auto-orient',
    '-strip',
  ];
  if (targetWidth) {
    args.push('-resize', `${targetWidth}x>`);
  }
  args.push(
    '-quality',
    String(quality),
    '-define',
    'webp:method=6',
    '-define',
    'webp:auto-filter=true',
    destPath
  );
  execFileSync('convert', args, { stdio: ['ignore', 'ignore', 'ignore'] });
  return fs.statSync(destPath).size;
}

function encodeWebpCapped(srcPath, destPath, targetWidth, initialQuality, maxBytes) {
  let q = initialQuality;
  let bytes = encodeWebp(srcPath, destPath, targetWidth, q);
  while (bytes >= maxBytes && q > 64) {
    q = Math.max(64, q - 6);
    bytes = encodeWebp(srcPath, destPath, targetWidth, q);
  }
  return bytes;
}

function listFiles(relDir, filterFn = () => true) {
  const absDir = path.join(ROOT, relDir);
  if (!fs.existsSync(absDir)) return [];
  return fs
    .readdirSync(absDir)
    .filter((f) => {
      const ext = path.extname(f).toLowerCase();
      return RASTER_EXTS.has(ext) && filterFn(f);
    })
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map((f) => path.posix.join(relDir, f));
}

function encodePublicUrl(publicRel) {
  return (
    '/' +
    publicRel
      .split('/')
      .map((seg) => encodeURIComponent(seg))
      .join('/')
  );
}

// 1. Collect all source image groups with target widths
const sources = [];

// A. public/images/places originals (.jpeg / .png only — never treat generated .webp as source)
for (const rel of listFiles('public/images/places', (f) => /\.(jpe?g|png)$/i.test(f))) {
  const publicRel = rel.replace(/^public\//, '');
  sources.push({
    group: 'places',
    relPath: rel,
    keys: [encodePublicUrl(publicRel), '/' + publicRel],
    widths: [480, 640, 960],
    syncPlacesSiblings: true,
  });
}

// B. public/images/Act (e.g. swim.jpeg used as blog hero & finale)
for (const rel of listFiles('public/images/Act')) {
  const publicRel = rel.replace(/^public\//, '');
  sources.push({
    group: 'activities',
    relPath: rel,
    keys: [encodePublicUrl(publicRel), '/' + publicRel],
    widths: [320, 480, 640, 960, 1280],
  });
}

// C. public/images/gallery (unnamed*.webp used as blog heroes & finale)
for (const rel of listFiles('public/images/gallery')) {
  const publicRel = rel.replace(/^public\//, '');
  sources.push({
    group: 'public-gallery',
    relPath: rel,
    keys: [encodePublicUrl(publicRel), '/' + publicRel],
    widths: [480, 640, 960],
  });
}

// D. public/images/resort (5 resort editorial images used in rooms, home & blog)
for (const rel of listFiles('public/images/resort')) {
  const publicRel = rel.replace(/^public\//, '');
  sources.push({
    group: 'resort',
    relPath: rel,
    keys: [encodePublicUrl(publicRel), '/' + publicRel],
    widths: [320, 480, 640, 960],
  });
}

// E. public/images/rooms/df1 (used as blog hero, finale, room fallback)
for (const rel of listFiles('public/images/rooms/df1')) {
  const publicRel = rel.replace(/^public\//, '');
  sources.push({
    group: 'rooms-public',
    relPath: rel,
    keys: [encodePublicUrl(publicRel), '/' + publicRel],
    widths: [320, 480, 640, 960],
  });
}

// F. Room category folders (couple Rooms, family, common)
for (const folder of ['public/images/couple Rooms', 'public/images/family', 'public/images/common']) {
  for (const rel of listFiles(folder)) {
    const publicRel = rel.replace(/^public\//, '');
    sources.push({
      group: 'room-categories',
      relPath: rel,
      keys: [encodePublicUrl(publicRel), '/' + publicRel],
      widths: [320, 480, 640, 960, 1280],
    });
  }
}

// G. Room detail local assets (images/rooms/df1/*)
for (const rel of listFiles('images/rooms/df1')) {
  const filename = path.basename(rel);
  sources.push({
    group: 'rooms-detail',
    relPath: rel,
    keys: [`asset:rooms/${filename}`, `/${rel}`, encodePublicUrl(rel)],
    widths: [320, 480, 640, 960, 1280],
  });
}

// H. Main gallery images (images/gallery/*)
for (const rel of listFiles('images/gallery')) {
  const filename = path.basename(rel);
  sources.push({
    group: 'main-gallery',
    relPath: rel,
    keys: [`asset:gallery/${filename}`, `/${rel}`, encodePublicUrl(rel)],
    widths: [480, 640, 960, 1280],
  });
}

// I. Activity images (images/Act/*)
for (const rel of listFiles('images/Act')) {
  const filename = path.basename(rel);
  sources.push({
    group: 'activities',
    relPath: rel,
    keys: [`asset:act/${filename}`, `/${rel}`, encodePublicUrl(rel)],
    widths: [480, 640, 960, 1280],
  });
}

const FORCE_REBUILD = process.argv.includes('--force');
if (FORCE_REBUILD) {
  fs.rmSync(OPTIMIZED_DIR, { recursive: true, force: true });
}
ensureDir(OPTIMIZED_DIR);

// Merge sources by SHA-256 hash so duplicate source files share one set of optimized WebP outputs
const hashMap = new Map();
for (const src of sources) {
  const absPath = path.join(ROOT, src.relPath);
  const hash = sha256File(absPath);
  const existing = hashMap.get(hash);
  if (existing) {
    existing.allRelPaths.push(src.relPath);
    existing.groups.add(src.group);
    src.keys.forEach((k) => existing.keys.add(k));
    src.widths.forEach((w) => existing.widths.add(w));
    if (src.syncPlacesSiblings) {
      existing.syncPlacesSiblings = true;
      existing.placesRelPath = src.relPath;
    }
  } else {
    hashMap.set(hash, {
      hash,
      shortHash: hash.slice(0, 8),
      primaryRelPath: src.relPath,
      allRelPaths: [src.relPath],
      groups: new Set([src.group]),
      keys: new Set(src.keys),
      widths: new Set(src.widths),
      syncPlacesSiblings: Boolean(src.syncPlacesSiblings),
      placesRelPath: src.syncPlacesSiblings ? src.relPath : null,
    });
  }
}

const QUALITY_BY_WIDTH = (w) => {
  if (w <= 480) return 76;
  if (w <= 960) return 78;
  return 82;
};

const manifestEntries = {};
const reportItems = [];
const expectedFiles = new Set();
let totalGeneratedFiles = 0;
let totalOriginalBytesUnique = 0;
let totalOptimizedBytesUnique = 0;

for (const entry of hashMap.values()) {
  const absPath = path.join(ROOT, entry.primaryRelPath);
  const originalBytes = fs.statSync(absPath).size;
  const { width: origWidth, height: origHeight } = getDimensions(absPath);
  totalOriginalBytesUnique += originalBytes;

  const slug = slugifyName(entry.primaryRelPath);
  const sortedRequested = [...entry.widths].sort((a, b) => a - b);

  // Build actual target widths capped at native width (never upscale)
  const targetWidths = [];
  for (const w of sortedRequested) {
    if (w < origWidth) {
      targetWidths.push(w);
    }
  }
  const maxReq = sortedRequested[sortedRequested.length - 1];
  const topWidth = Math.min(origWidth, maxReq);
  if (!targetWidths.includes(topWidth)) {
    targetWidths.push(topWidth);
  }
  targetWidths.sort((a, b) => a - b);

  const variants = [];
  for (const w of targetWidths) {
    const outFileName = `${slug}-${entry.shortHash}-${w}.webp`;
    expectedFiles.add(outFileName);
    const outAbs = path.join(OPTIMIZED_DIR, outFileName);
    const outPublicUrl = `/images/optimized/${outFileName}`;
    let bytes;
    if (!FORCE_REBUILD && fs.existsSync(outAbs) && fs.statSync(outAbs).size < originalBytes) {
      bytes = fs.statSync(outAbs).size;
    } else {
      bytes = encodeWebpCapped(absPath, outAbs, w < origWidth ? w : null, QUALITY_BY_WIDTH(w), originalBytes);
    }
    const dims = getDimensions(outAbs);
    variants.push({
      width: dims.width,
      height: dims.height,
      url: outPublicUrl,
      bytes,
    });
    totalGeneratedFiles += 1;
    totalOptimizedBytesUnique += bytes;
  }

  // Also sync public/images/places/<base>-480.webp, -640.webp, .webp for places photos
  if (entry.syncPlacesSiblings && entry.placesRelPath) {
    const baseName = path.basename(entry.placesRelPath, path.extname(entry.placesRelPath));
    const placesDir = path.join(ROOT, 'public', 'images', 'places');
    const v480 = variants.find((v) => v.width <= 480) || variants[0];
    const v640 = variants.find((v) => v.width > 480 && v.width <= 640);
    const vTop = variants[variants.length - 1];

    if (v480) {
      fs.copyFileSync(path.join(ROOT, 'public', v480.url), path.join(placesDir, `${baseName}-480.webp`));
    }
    if (v640) {
      fs.copyFileSync(path.join(ROOT, 'public', v640.url), path.join(placesDir, `${baseName}-640.webp`));
    }
    if (vTop) {
      fs.copyFileSync(path.join(ROOT, 'public', vTop.url), path.join(placesDir, `${baseName}.webp`));
    }
  }

  const record = {
    width: origWidth,
    height: origHeight,
    originalBytes,
    variants: variants.map((v) => ({ w: v.width, h: v.height, src: v.url, bytes: v.bytes })),
  };

  for (const key of entry.keys) {
    manifestEntries[key] = record;
  }

  reportItems.push({
    primaryRelPath: entry.primaryRelPath,
    allRelPaths: entry.allRelPaths,
    groups: [...entry.groups],
    width: origWidth,
    height: origHeight,
    originalBytes,
    variants,
  });
}

// Prune any stale files in public/images/optimized/
for (const f of fs.readdirSync(OPTIMIZED_DIR)) {
  if (!expectedFiles.has(f)) {
    fs.unlinkSync(path.join(OPTIMIZED_DIR, f));
  }
}

const uniqueRecords = [];
const keyToIdx = {};

for (const item of reportItems) {
  const firstVariantUrl = item.variants[0]?.url || '';
  const match = firstVariantUrl.match(/^\/images\/optimized\/(.+)-\d+\.webp$/);
  const prefix = match ? match[1] : '';
  const idx = uniqueRecords.length;
  uniqueRecords.push([
    item.width,
    item.height,
    prefix,
    item.variants.map((v) => v.width),
    item.variants.map((v) => v.height),
  ]);
  for (const k of Object.keys(manifestEntries)) {
    if (manifestEntries[k].variants[0]?.src === firstVariantUrl) {
      // Skip percent-encoded aliases because getOptimizedEntry decodes URI components
      if (!k.includes('%')) {
        keyToIdx[k] = idx;
      }
    }
  }
}

const sortedKeyToIdx = {};
for (const k of Object.keys(keyToIdx).sort()) {
  sortedKeyToIdx[k] = keyToIdx[k];
}

const tsContent = `// AUTO-GENERATED by scripts/optimize-images.mjs — do not hand-edit.
// Re-run \`node scripts/optimize-images.mjs\` whenever source images change.

export interface OptimizedImageVariant {
  w: number;
  h: number;
  src: string;
}

export interface OptimizedImageEntry {
  width: number;
  height: number;
  variants: OptimizedImageVariant[];
}

type CompactRecord = readonly [number, number, string, readonly number[], readonly number[]];

const RECORDS: readonly CompactRecord[] = ${JSON.stringify(uniqueRecords)};

const KEY_TO_INDEX: Record<string, number> = ${JSON.stringify(sortedKeyToIdx)};

const BUILT: OptimizedImageEntry[] = RECORDS.map(([width, height, prefix, ws, hs]) => ({
  width,
  height,
  variants: ws.map((w, i) => ({
    w,
    h: hs[i],
    src: \`/images/optimized/\${prefix}-\${w}.webp\`,
  })),
}));

export const OPTIMIZED_IMAGES_MANIFEST: Record<string, OptimizedImageEntry> = Object.fromEntries(
  Object.entries(KEY_TO_INDEX).map(([k, idx]) => [k, BUILT[idx]])
);
`;

fs.writeFileSync(MANIFEST_FILE, tsContent, 'utf8');

const summary = {
  generatedAt: new Date().toISOString(),
  totalSourceFileInstances: sources.length,
  uniqueSourceImages: hashMap.size,
  deduplicatedCopies: sources.length - hashMap.size,
  totalGeneratedWebpFiles: totalGeneratedFiles,
  totalOriginalBytesUnique,
  totalOptimizedBytesAllVariants: totalOptimizedBytesUnique,
  items: reportItems,
};

fs.writeFileSync(REPORT_FILE, JSON.stringify(summary, null, 2), 'utf8');

console.log(`Source file instances inventoried: ${sources.length}`);
console.log(`Unique source images (SHA-256 deduplicated): ${hashMap.size} (${sources.length - hashMap.size} duplicate copies shared)`);
console.log(`Generated WebP variant files in public/images/optimized/: ${totalGeneratedFiles}`);
console.log(`Unique source original total: ${(totalOriginalBytesUnique / 1024 / 1024).toFixed(2)} MB`);
console.log(`All generated WebP variants combined: ${(totalOptimizedBytesUnique / 1024 / 1024).toFixed(2)} MB`);
console.log('\nSample blog hero & heavy image savings:');
for (const item of reportItems.filter((x) => x.groups.includes('places') || x.primaryRelPath.includes('swim') || x.primaryRelPath.includes('f1.jpeg') || x.primaryRelPath.includes('C4.jpeg'))) {
  const vs = item.variants.map((v) => `${v.width}w=${(v.bytes / 1024).toFixed(1)}KB`).join(', ');
  console.log(`  ${item.primaryRelPath.padEnd(36)} orig=${(item.originalBytes / 1024).toFixed(1).padStart(7)}KB -> ${vs}`);
}
