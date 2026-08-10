// node scripts/graph-of.mjs <app> [--all]
// Bundles the app's REAL entry (src/main.tsx) exactly as vite would see the module graph
// (React externalized), emits an esbuild metafile, and prints every LIBRARY module file
// that lands in the graph — grouped by package, with per-file KB. This is the
// minification-proof way to see whether an unused component leaked into the shipped bundle:
// a component's module file simply won't appear here if tree-shaking dropped it.
import esbuild from 'esbuild';
import fs from 'fs';
import path from 'path';

const app = process.argv[2];
const showAll = process.argv.includes('--all');
if (!app) { console.error('usage: node scripts/graph-of.mjs <app> [--all]'); process.exit(1); }

const EXTERNAL = ['react', 'react-dom', 'react-dom/client', 'react-dom/server',
  'react/jsx-runtime', 'react/jsx-dev-runtime'];
const ASSET_LOADERS = Object.fromEntries(
  ['.css', '.scss', '.sass', '.less', '.svg', '.png', '.jpg', '.jpeg', '.gif',
   '.webp', '.woff', '.woff2', '.ttf', '.eot', '.otf'].map((e) => [e, 'empty']));

const appDir = path.resolve('apps', app);
const entry = ['main.tsx', 'main.ts', 'adapters.tsx']
  .map((f) => path.resolve(appDir, 'src', f)).find((f) => fs.existsSync(f));

const r = await esbuild.build({
  entryPoints: [entry], bundle: true, minify: true, format: 'esm', write: false,
  metafile: true, treeShaking: true, jsx: 'automatic', external: EXTERNAL,
  loader: ASSET_LOADERS, logLevel: 'silent', absWorkingDir: appDir,
});

const pkgOf = (f) => {
  const re = /node_modules\/(@[^/]+\/[^/]+|[^/]+)\//g; let m, last = null;
  while ((m = re.exec(f))) if (m[1] !== '.pnpm') last = m[1];
  return last;
};
const short = (f) => f.replace(/.*node_modules\/(\.pnpm\/[^/]+\/node_modules\/)?/, '');

// bytesInOutput = what each input ACTUALLY contributed after tree-shaking (the real shipped size).
// A module parsed but shaken out contributes 0 and won't appear here — that's proof it didn't ship.
const contrib = {};
for (const out of Object.values(r.metafile.outputs)) {
  for (const [file, info] of Object.entries(out.inputs || {})) {
    contrib[file] = (contrib[file] || 0) + info.bytesInOutput;
  }
}
const byPkg = {};
for (const [file, bytes] of Object.entries(contrib)) {
  if (!bytes) continue;
  const p = pkgOf(file); if (!p) continue; // skip app src
  (byPkg[p] ||= []).push({ file: short(file), kb: +(bytes / 1024).toFixed(1) });
}
const pkgs = Object.entries(byPkg)
  .map(([name, files]) => ({ name, kb: +(files.reduce((a, b) => a + b.kb, 0)).toFixed(1), files: files.sort((a, b) => b.kb - a.kb) }))
  .sort((a, b) => b.kb - a.kb);

console.log(`# ${app}  (${entry.split(/[\\/]/).pop()})  — ${pkgs.length} library packages actually in the SHIPPED output (bytesInOutput, minified)`);
for (const p of pkgs) {
  console.log(`\n${p.name}  ${p.kb}KB  (${p.files.length} files)`);
  const files = showAll ? p.files : p.files.slice(0, 12);
  for (const f of files) console.log(`   ${String(f.kb).padStart(6)}KB  ${f.file}`);
  if (!showAll && p.files.length > 12) console.log(`   … +${p.files.length - 12} more (use --all)`);
}
