import path from 'path';
import { build } from 'esbuild';

const root = process.cwd();
const srcBase = path.join(root, 'api', '_src');
const outBase = path.join(root, 'api');

const ENDPOINTS = [
  'card-page',
  'cards',
  'cards/[slug]',
  'og',
  'share',
  'share/[id]',
  'site-config',
  'analytics/track',
  'weddings/admin/login',
  'weddings/admin/me',
  'weddings/admin/logout',
  'weddings/admin/weddings',
  'weddings/by-slug',
  'weddings/rsvp',
];

// Re-export default handler directly as module.exports while preserving .default / __esModule
// so both @vercel/node CommonJS loaders and standard require() work identically.
const CJS_EXPORT_FOOTER =
  "if(module.exports&&typeof module.exports.default==='function'){const _d=module.exports.default;Object.assign(_d,module.exports);module.exports=_d;}";

async function buildAllApiRoutes() {
  const t0 = Date.now();
  await Promise.all(
    ENDPOINTS.map((entry) =>
      build({
        entryPoints: [path.join(srcBase, `${entry}.ts`)],
        outfile: path.join(outBase, `${entry}.js`),
        bundle: true,
        platform: 'node',
        target: 'node20',
        format: 'cjs',
        packages: 'external',
        sourcemap: false,
        footer: { js: CJS_EXPORT_FOOTER },
      })
    )
  );
  console.log(`Built ${ENDPOINTS.length} CommonJS Vercel API functions in ${Date.now() - t0}ms`);
}

buildAllApiRoutes().catch((err) => {
  console.error('Failed to build API routes:', err);
  process.exit(1);
});
