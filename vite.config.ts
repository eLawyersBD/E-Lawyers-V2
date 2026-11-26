import { cloudflare } from '@cloudflare/vite-plugin';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss(), cloudflare()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
        'react': path.resolve(__dirname, 'node_modules/react'),
        'react-dom': path.resolve(__dirname, 'node_modules/react-dom'),
        'react-router-dom': path.resolve(__dirname, 'node_modules/react-router-dom'),
      },
      dedupe: ['react', 'react-dom', 'react-router-dom'],
    },
    build: {
      // Target modern browsers for smaller bundles
      target: 'es2020',
      // Enable CSS code splitting
      cssCodeSplit: true,
      // Source maps for production debugging (external = separate .map files, don't affect bundle size)
      sourcemap: false,
      // Minification
      minify: 'esbuild',
      // Chunk size warning at 600KB (less noisy)
      chunkSizeWarningLimit: 600,
      rollupOptions: {
        output: {
          // Asset hashing for cache busting
          assetFileNames: 'assets/[name]-[hash].[ext]',
          chunkFileNames: 'assets/[name]-[hash].js',
          entryFileNames: 'assets/[name]-[hash].js',
          manualChunks(id) {
            if (id.includes('node_modules')) {
              // React core — load first
              if (id.includes('react/') || id.includes('react-dom/') || id.includes('react-router')) {
                return 'vendor-react';
              }
              // Heavy animations
              if (id.includes('motion') || id.includes('framer')) {
                return 'vendor-motion';
              }
              // Charts
              if (id.includes('recharts') || id.includes('d3-')) {
                return 'vendor-charts';
              }
              // Firebase
              if (id.includes('firebase')) {
                return 'vendor-firebase';
              }
              // Lucide icons
              if (id.includes('lucide-react')) {
                return 'vendor-lucide';
              }
              // Jitsi video (very heavy)
              if (id.includes('@jitsi')) {
                return 'vendor-jitsi';
              }
              // Genai
              if (id.includes('@google/genai')) {
                return 'vendor-genai';
              }
              // Misc utils
              if (id.includes('fuse.js') || id.includes('qrcode.react') || id.includes('react-helmet-async')) {
                return 'vendor-utils';
              }
            }
          }
        }
      }
    },
    server: {
      port: 3080,
      strictPort: true,
      allowedHosts: ["new.elawyersbd.com", "localhost", "127.0.0.1"],
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: {
        // Ignore Google Drive sync temp folders and other system folders
        // that trigger false hot-reloads
        ignored: [
          '**/.tmp.driveupload/**',
          '**/.tmp.drivedownload/**',
          '**/node_modules/**',
          '**/.git/**',
          '**/dist/**',
        ],
      },
    },
  };
});
