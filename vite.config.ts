import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { CONTENT_SECURITY_POLICY } from './src/lib/csp.ts';

/**
 * Podział bundla (sesja 4): dane wzorów i procedur oraz biblioteki trafiają do osobnych chunków,
 * żeby główny plik zawierał tylko powłokę aplikacji i bramkę zastrzeżenia.
 */
function chunkFor(id: string): string | undefined {
  const p = id.split('\\').join('/');
  if (p.includes('/node_modules/docx/')) return 'vendor-docx';
  if (/\/node_modules\/(react|react-dom|react-router|react-router-dom|scheduler)\//.test(p)) return 'vendor-react';
  if (p.includes('/src/data/template-helpers')) return 'data-template-helpers';
  if (p.includes('/src/data/case-anchors.ts')) return 'data-case-anchors';
  if (p.includes('/src/data/templates/batch5-')) return 'data-templates-batch5';
  if (p.includes('/src/data/templates/batch6-')) return 'data-templates-batch6';
  if (p.includes('/src/data/templates/batch7-')) return 'data-templates-batch7';
  if (p.includes('/src/data/templates/batch8-')) return 'data-templates-batch8';
  if (p.includes('/src/data/templates/batch9-')) return 'data-templates-batch9';
  if (p.includes('/src/data/templates/batch10-')) return 'data-templates-batch10';
  if (p.includes('/src/data/templates/batch11-')) return 'data-templates-batch11';
  if (p.includes('/src/data/templates')) return 'data-templates';
  if (p.includes('/src/data/guides')) return 'data-guides';
  return undefined;
}

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, strictPort: true },
  preview: {
    port: 4173,
    strictPort: true,
    headers: { 'Content-Security-Policy': CONTENT_SECURITY_POLICY },
  },
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 500,
    rollupOptions: { output: { manualChunks: chunkFor } }
  }
});
