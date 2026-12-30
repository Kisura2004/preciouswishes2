import fs from 'fs';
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
  'analytics/track',
  'rewards/init',
  'rewards/complete',
  'weddings/admin',
  'weddings/rsvp',
  'bellevue/admin',
  'bellevue/cards',
];

function pruneStaleApiFunctions(dir: string, allowedFiles: Set<string>) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('_') || entry.name === 'node_modules') continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      pruneStaleApiFunctions(fullPath, allowedFiles);
      if (fs.readdirSync(fullPath).length === 0) {
        fs.rmdirSync(fullPath);
      }
    } else if (entry.isFile() && entry.name.endsWith('.js') && !allowedFiles.has(fullPath)) {
      fs.unlinkSync(fullPath);
    }
  }
}

// Re-export default handler directly as module.exports while preserving .default / __esModule
// so both @vercel/node CommonJS loaders and standard require() work identically.
const CJS_EXPORT_FOOTER =
  "if(module.exports&&typeof module.exports.default==='function'){const _d=module.exports.default;Object.assign(_d,module.exports);module.exports=_d;}";

async function buildAllApiRoutes() {
  const t0 = Date.now();
  const allowedFiles = new Set(ENDPOINTS.map((entry) => path.join(outBase, `${entry}.js`)));
  pruneStaleApiFunctions(outBase, allowedFiles);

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
