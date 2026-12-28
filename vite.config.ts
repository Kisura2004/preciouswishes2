import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';

/**
 * Converts Vite's extracted stylesheet link into a non-render-blocking preload + stylesheet swap
 * so FCP and LCP are never blocked by the full Tailwind bundle.
 */
function nonBlockingCssPlugin(): Plugin {
  return {
    name: 'non-blocking-css',
    enforce: 'post',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        const extractedLinks: string[] = [];
        const cssLinkRegex =
          /<link\b(?=[^>]*\brel=["']stylesheet["'])(?=[^>]*\bhref=["']([^"']*\/assets\/[^"']+\.css)["'])[^>]*>\s*/gi;

        const withoutCssLinks = html.replace(cssLinkRegex, (tag, href: string) => {
          const crossAttr = /\bcrossorigin\b/i.test(tag) ? ' crossorigin' : '';
          extractedLinks.push(
            `<link rel="preload" as="style"${crossAttr} href="${href}" onload="this.onload=null;this.rel='stylesheet'">\n` +
            `    <noscript><link rel="stylesheet"${crossAttr} href="${href}"></noscript>`
          );
          return '';
        });

        if (extractedLinks.length === 0) return html;

        const preloadAnchor = /(<link[^>]+href="\/logo\.webp"[^>]*>\s*)/i;
        if (preloadAnchor.test(withoutCssLinks)) {
          return withoutCssLinks.replace(preloadAnchor, `$1    ${extractedLinks.join('\n    ')}\n`);
        }
        return withoutCssLinks.replace('</head>', `    ${extractedLinks.join('\n    ')}\n  </head>`);
      },
    },
  };
}

export default defineConfig(() => {
  return {
    base: '/',
    plugins: [react(), tailwindcss(), nonBlockingCssPlugin()],
    resolve: {
      dedupe: ['three'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      target: 'es2020',
      minify: 'esbuild',
      cssMinify: true,
      sourcemap: false,
      chunkSizeWarningLimit: 1000,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/three')) {
              return 'vendor-three';
            }
            if (id.includes('node_modules/firebase')) {
              return 'vendor-firebase';
            }
            if (id.includes('node_modules/motion')) {
              return 'vendor-motion';
            }
            if (id.includes('node_modules/html2canvas')) {
              return 'vendor-html2canvas';
            }
            if (id.includes('node_modules/lucide-react')) {
              return 'vendor-icons';
            }
            if (id.includes('node_modules/react') || id.includes('node_modules/react-dom') || id.includes('node_modules/react-router-dom')) {
              return 'vendor-react';
            }
          }
        }
      }
    },
    esbuild: {
      legalComments: 'none',
      minifyIdentifiers: true,
      minifySyntax: true,
      minifyWhitespace: true,
    },
    server: {
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
