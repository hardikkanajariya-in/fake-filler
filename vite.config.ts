import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import { copyFileSync, mkdirSync, existsSync, cpSync, readFileSync, writeFileSync, rmSync } from 'fs';

const outDir = resolve(__dirname, 'dist');

function fixHtmlPaths(html: string): string {
  return html
    .replace(/(src|href)="(\.\.\/)+assets\//g, '$1="../assets/')
    .replace(/(src|href)="\/assets\//g, '$1="../assets/');
}

function buildExtensionScripts() {
  return {
    name: 'build-extension-scripts',
    async closeBundle() {
      const { build } = await import('vite');
      const entries = ['background', 'content'] as const;

      for (const entry of entries) {
        await build({
          configFile: false,
          resolve: {
            alias: {
              '@': resolve(__dirname, 'src'),
            },
          },
          build: {
            outDir,
            emptyOutDir: false,
            lib: {
              entry: resolve(__dirname, `src/${entry}/index.ts`),
              formats: ['iife'],
              name: `sff_${entry}`,
              fileName: () => `${entry}/index.js`,
            },
            rollupOptions: {
              output: {
                inlineDynamicImports: true,
              },
            },
          },
        });
      }
    },
  };
}

function copyManifest() {
  return {
    name: 'copy-manifest',
    closeBundle() {
      const manifestSrc = resolve(__dirname, 'manifest.json');
      const manifestDest = resolve(outDir, 'manifest.json');
      if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
      copyFileSync(manifestSrc, manifestDest);

      const assetsSrc = resolve(__dirname, 'public/assets');
      const assetsDest = resolve(outDir, 'assets');
      if (existsSync(assetsSrc)) {
        if (!existsSync(assetsDest)) mkdirSync(assetsDest, { recursive: true });
        cpSync(assetsSrc, assetsDest, { recursive: true });
      }

      const pages = [
        { src: resolve(outDir, 'src/popup/index.html'), dest: resolve(outDir, 'popup/index.html') },
        { src: resolve(outDir, 'src/options/index.html'), dest: resolve(outDir, 'options/index.html') },
      ];

      for (const page of pages) {
        if (existsSync(page.src)) {
          mkdirSync(resolve(page.dest, '..'), { recursive: true });
          const html = fixHtmlPaths(readFileSync(page.src, 'utf-8'));
          writeFileSync(page.dest, html);
        }
      }

      const srcDir = resolve(outDir, 'src');
      if (existsSync(srcDir)) rmSync(srcDir, { recursive: true, force: true });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), buildExtensionScripts(), copyManifest()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        popup: resolve(__dirname, 'src/popup/index.html'),
        options: resolve(__dirname, 'src/options/index.html'),
      },
      output: {
        entryFileNames: 'assets/[name]-[hash].js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]',
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
  },
});
