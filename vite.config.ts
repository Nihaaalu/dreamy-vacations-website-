import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';
import {prerenderBlogPlugin} from './src/blog/prerenderPlugin';
import {
  getBestWebpVariant,
  getOptimizedEntry,
  getResponsiveWebpSrcSet,
} from './src/lib/responsiveImages';

const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif']);

function detectImageOrientation(filePath: string): 'portrait' | 'landscape' {
  try {
    const buf = fs.readFileSync(filePath);
    // PNG signature check (bytes 16..24 hold width and height)
    if (buf.length >= 24 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
      const width = buf.readUInt32BE(16);
      const height = buf.readUInt32BE(20);
      return height > width ? 'portrait' : 'landscape';
    }
    // JPEG SOF0/SOF1/SOF2 marker scan
    if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8) {
      let offset = 2;
      while (offset + 8 < buf.length) {
        if (buf[offset] !== 0xff) break;
        const marker = buf[offset + 1];
        if (marker === 0xd9 || marker === 0xda) break;
        const segmentLength = buf.readUInt16BE(offset + 2);
        if (
          (marker >= 0xc0 && marker <= 0xc3) ||
          (marker >= 0xc5 && marker <= 0xc7) ||
          (marker >= 0xc9 && marker <= 0xcb) ||
          (marker >= 0xcd && marker <= 0xcf)
        ) {
          const height = buf.readUInt16BE(offset + 5);
          const width = buf.readUInt16BE(offset + 7);
          return height > width ? 'portrait' : 'landscape';
        }
        if (segmentLength < 2) break;
        offset += 2 + segmentLength;
      }
    }
  } catch {
    // Fall back to landscape if header cannot be parsed
  }
  return 'landscape';
}

function readPublicImageFolder(folderName: string) {
  const dirPath = path.resolve(__dirname, 'public', 'images', folderName);
  if (!fs.existsSync(dirPath)) return [];

  const entries = fs.readdirSync(dirPath, {withFileTypes: true});
  const uniqueFiles = Array.from(
    new Set(
      entries
        .filter((entry) => entry.isFile())
        .map((entry) => entry.name)
        .filter((name) => IMAGE_EXTENSIONS.has(path.extname(name).toLowerCase()))
    )
  ).sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));

  return uniqueFiles.map((filename) => {
    const src = `/images/${encodeURIComponent(folderName)}/${encodeURIComponent(filename)}`;
    const manifestEntry = getOptimizedEntry(src);
    const thumbVariant = getBestWebpVariant(src, 320);
    const cardVariant = getBestWebpVariant(src, 640);
    const mainVariant = getBestWebpVariant(src, 960);
    const fullVariant = getBestWebpVariant(src, 1280);
    const width = manifestEntry?.width ?? 1200;
    const height = manifestEntry?.height ?? 900;
    const orientation: 'portrait' | 'landscape' = manifestEntry
      ? height > width
        ? 'portrait'
        : 'landscape'
      : detectImageOrientation(path.join(dirPath, filename));

    return {
      filename,
      src,
      thumbSrc: thumbVariant?.src ?? src,
      cardSrc: cardVariant?.src ?? src,
      cardSrcSet: getResponsiveWebpSrcSet(src, {minWidth: 480, maxWidth: 640}),
      mainSrc: mainVariant?.src ?? src,
      mainSrcSet: getResponsiveWebpSrcSet(src, {minWidth: 480, maxWidth: 960}),
      fullSrc: fullVariant?.src ?? src,
      width,
      height,
      orientation,
    };
  });
}

function publicRoomImagesPlugin(): Plugin {
  const virtualModuleId = 'virtual:public-room-images';
  const resolvedVirtualModuleId = `\0${virtualModuleId}`;

  return {
    name: 'public-room-images-plugin',
    resolveId(id) {
      if (id === virtualModuleId) return resolvedVirtualModuleId;
    },
    load(id) {
      if (id !== resolvedVirtualModuleId) return;
      const coupleRoomImages = readPublicImageFolder('couple Rooms');
      const familyRoomImages = readPublicImageFolder('family');
      const commonRoomImages = readPublicImageFolder('common');

      return [
        `export const coupleRoomImages = ${JSON.stringify(coupleRoomImages)};`,
        `export const familyRoomImages = ${JSON.stringify(familyRoomImages)};`,
        `export const commonRoomImages = ${JSON.stringify(commonRoomImages)};`,
      ].join('\n');
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), publicRoomImagesPlugin(), prerenderBlogPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
    },
    build: {
      minify: 'esbuild',
      cssMinify: true,
      sourcemap: false,
      modulePreload: {
        resolveDependencies(_filename, deps) {
          // Exclude dynamically loaded PDF generator & its optional dependencies from eager modulepreload
          return deps.filter(
            (dep) =>
              !dep.includes('vendor-pdf') &&
              !dep.includes('jspdf') &&
              !dep.includes('html2canvas') &&
              !dep.includes('canvg') &&
              !dep.includes('purify')
          );
        },
      },
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('vite/preload-helper')) {
              return 'vendor-react';
            }
            if (id.includes('node_modules/motion') || id.includes('node_modules/framer-motion')) {
              return 'vendor-motion';
            }
            if (id.includes('node_modules/lucide-react')) {
              return 'vendor-lucide';
            }
            if (
              id.includes('node_modules/react/') ||
              id.includes('node_modules/react-dom/') ||
              id.includes('node_modules/react-router') ||
              id.includes('node_modules/scheduler/')
            ) {
              return 'vendor-react';
            }
          },
        },
      },
    },
  };
});
