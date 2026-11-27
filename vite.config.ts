import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

/**
 * Where the site is served from. Vercel and a custom domain serve it from the root
 * ("/"); GitHub Pages serves a project site from "/<repo>/". The deploy workflow sets
 * BASE_PATH, so the same code works in both places.
 */
const base = process.env.BASE_PATH ?? '/';

/**
 * The code refers to files in public/ as "/assets/...". Under a sub-path those
 * links would point outside the site, so at build time every such link in the
 * source is given the base path.
 */
function publicAssetsUnderBase(): Plugin {
  return {
    name: 'public-assets-under-base',
    enforce: 'pre',
    transform(code, id) {
      if (base === '/' || !/[\\/]src[\\/].*\.(ts|tsx)$/.test(id)) return null;
      const out = code.replace(/(['"`])\/assets\//g, `$1${base}assets/`);
      return out === code ? null : { code: out, map: null };
    },
  };
}

export default defineConfig({
  base,
  plugins: [publicAssetsUnderBase(), react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (/node_modules[\/](react|react-dom|scheduler)[\/]/.test(id)) return 'vendor-react';
          if (/node_modules[\/]lucide-react[\/]/.test(id)) return 'vendor-icons';
        },
      },
    },
  },
});
