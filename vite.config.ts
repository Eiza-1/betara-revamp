import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type Plugin } from 'vite';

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

/**
 * GitHub Pages cannot send security headers, so the policy travels in the page: only
 * the site's own files, YouTube thumbnails and the YouTube player may load. Build only,
 * because the dev server injects inline scripts and styles.
 */
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data: https://i.ytimg.com",
  "media-src 'self' blob:",
  "connect-src 'self'",
  'frame-src https://www.youtube-nocookie.com',
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ');

function contentSecurityPolicy(): Plugin {
  return {
    name: 'content-security-policy',
    apply: 'build',
    transformIndexHtml: () => [
      { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP }, injectTo: 'head-prepend' },
    ],
  };
}

/** The live address, for a checkout with no .env: without it share previews break. */
const SITE_URL = 'https://eiza-1.github.io/betara-revamp/';

export default defineConfig(({ mode }) => {
  if (!loadEnv(mode, process.cwd(), 'VITE_').VITE_SITE_URL) process.env.VITE_SITE_URL = SITE_URL;
  return {
    base,
    plugins: [publicAssetsUnderBase(), contentSecurityPolicy(), react()],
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
  };
});
