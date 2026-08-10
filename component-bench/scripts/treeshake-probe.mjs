// Tree-shaking probe. For each Vite kitchen-sink app:
//  - USED:  esbuild-bundle the app's REAL imports (src/adapters.tsx or main.tsx),
//           React externalized, minified + gzipped. This is what the app actually ships
//           of the library (its scenario subset), measured with a single bundler.
//  - FULL:  esbuild-bundle the whole library barrel (`import * as _ from '<pkg>'`), same
//           settings. This is the entire library if tree-shaking did nothing.
//  - ratio = USED/FULL. A tiny ratio => tree-shaking works (app pays for a slice).
//            ratio ~1 for an app that uses only a handful of components => the barrel is
//            NOT shakeable and the app is dragging the whole library in (a real failure).
//  - metafile => the exact set of packages/files that landed in USED, ranked by bytes,
//            so leakage of unused components is visible directly.
//  React is externalized on both sides so the comparison is library-only.
import esbuild from 'esbuild';
import zlib from 'zlib';
import fs from 'fs';
import path from 'path';

const EXTERNAL = ['react', 'react-dom', 'react-dom/client', 'react-dom/server',
  'react/jsx-runtime', 'react/jsx-dev-runtime'];
const ASSET_LOADERS = Object.fromEntries(
  ['.css', '.scss', '.sass', '.less', '.svg', '.png', '.jpg', '.jpeg', '.gif',
   '.webp', '.woff', '.woff2', '.ttf', '.eot', '.otf'].map((e) => [e, 'empty']));

// Primary library barrel per app for the FULL comparison. null => no single barrel
// (copy-in kits / baselines / pure deep-import libs where a barrel isn't the API).
const BARREL = {
  ant: 'antd',
  ariakit: '@ariakit/react',
  ark: '@ark-ui/react',
  'base-ui': '@base-ui/react',
  'base-web': 'baseui',
  blueprint: '@blueprintjs/core',
  carbon: '@carbon/react',
  chakra: '@chakra-ui/react',
  evergreen: 'evergreen-ui',
  flowbite: 'flowbite-react',
  fluent: '@fluentui/react-components',
  grommet: 'grommet',
  'headless-ui': '@headlessui/react',
  heroui: '@heroui/react',
  mantine: '@mantine/core',
  mui: '@mui/material',
  primer: '@primer/react',
  primereact: null, // primereact has no root barrel; API is per-component subpaths
  radix: 'radix-ui',
  'radix-themes': '@radix-ui/themes',
  'react-aria': 'react-aria-components',
  'react-bootstrap': 'react-bootstrap',
  'react-spectrum': '@adobe/react-spectrum',
  semantic: 'semantic-ui-react',
  // baselines & copy-in kits: no external library barrel
  'baseline-react': null,
  'native-html': null,
  shadcn: null,
};

const gz = (s) => zlib.gzipSync(typeof s === 'string' ? Buffer.from(s) : s).length;

function resolvePkgJson(pkg, resolveDir) {
  // walk up node_modules from the app dir to find <pkg>/package.json (handles scoped)
  let dir = path.resolve(resolveDir);
  while (true) {
    const cand = path.join(dir, 'node_modules', ...pkg.split('/'), 'package.json');
    if (fs.existsSync(cand)) return cand;
    const parent = path.dirname(dir);
    if (parent === dir) return null;
    dir = parent;
  }
}

async function bundleEntry(appDir, entryNames) {
  const src = path.join(appDir, 'src');
  const entry = entryNames.map((f) => path.resolve(src, f)).find((f) => fs.existsSync(f));
  if (!entry) return { error: 'no entry' };
  const r = await esbuild.build({
    entryPoints: [entry], bundle: true, minify: true, format: 'esm',
    write: false, metafile: true, treeShaking: true, jsx: 'automatic',
    external: EXTERNAL, loader: ASSET_LOADERS, logLevel: 'silent',
    absWorkingDir: path.resolve(appDir),
  });
  const js = r.outputFiles[0].text;
  return { entry: path.basename(entry), minBytes: js.length, gzip: gz(js), metafile: r.metafile };
}

async function bundleFull(pkg, appDir) {
  const r = await esbuild.build({
    stdin: {
      contents: `import * as _ns from ${JSON.stringify(pkg)};\nglobalThis.__k = _ns;`,
      resolveDir: path.resolve(appDir), loader: 'tsx', sourcefile: 'full.tsx',
    },
    bundle: true, minify: true, format: 'esm', write: false, treeShaking: true,
    jsx: 'automatic', external: EXTERNAL, loader: ASSET_LOADERS, logLevel: 'silent',
    absWorkingDir: path.resolve(appDir),
  });
  const js = r.outputFiles[0].text;
  return { minBytes: js.length, gzip: gz(js) };
}

// pnpm-aware: take the LAST `node_modules/<pkg>/` in the path (real package, not `.pnpm`).
function pkgOf(file) {
  const re = /node_modules\/(@[^/]+\/[^/]+|[^/]+)\//g;
  let m, last = null;
  while ((m = re.exec(file))) { if (m[1] !== '.pnpm') last = m[1]; }
  return last || '(app src)';
}
// From a metafile, roll per-input bytes up to their real npm package name.
function pkgBreakdown(metafile) {
  const byPkg = {};
  for (const [file, info] of Object.entries(metafile.inputs)) {
    const name = pkgOf(file);
    byPkg[name] = (byPkg[name] || 0) + info.bytes;
  }
  return Object.entries(byPkg).sort((a, b) => b[1] - a[1])
    .map(([name, bytes]) => ({ name, kb: +(bytes / 1024).toFixed(1) }));
}
// Top input FILES by bytes (component-level leakage visibility).
function topFiles(metafile, n = 20) {
  return Object.entries(metafile.inputs)
    .map(([file, info]) => ({ file: file.replace(/.*node_modules\/(\.pnpm\/[^/]+\/node_modules\/)?/, ''), kb: +(info.bytes / 1024).toFixed(1) }))
    .sort((a, b) => b.kb - a.kb).slice(0, n);
}

const appsDir = 'apps';
const apps = fs.readdirSync(appsDir).filter((a) => {
  const d = path.join(appsDir, a);
  return fs.statSync(d).isDirectory() && fs.existsSync(path.join(d, 'src')) &&
    !a.startsWith('next-'); // next apps measured separately (hydration)
});

const rows = [];
for (const lib of apps) {
  const appDir = path.join(appsDir, lib);
  const rec = { lib };
  try {
    // REAL app graph (what vite ships): main entry incl. providers.
    const app = await bundleEntry(appDir, ['main.tsx', 'main.ts']);
    // COMPONENTS-only graph: adapters (no provider) — isolates per-component cost.
    const comp = await bundleEntry(appDir, ['adapters.tsx']);
    if (app.error) { rec.error = app.error; rows.push(rec); continue; }
    rec.appEntry = app.entry;
    rec.appGzKB = +(app.gzip / 1024).toFixed(1);      // real graph, React external
    rec.compGzKB = comp.error ? null : +(comp.gzip / 1024).toFixed(1);
    const used = app; // use the real graph for pkg/file breakdown + full-ratio
    rec.usedGzKB = rec.appGzKB;
    rec.pkgs = pkgBreakdown(used.metafile);
    rec.nPkgs = rec.pkgs.filter((p) => p.name !== '(app src)').length;
    rec.topFiles = topFiles(used.metafile);

    const pkg = BARREL[lib];
    if (pkg) {
      const pj = resolvePkgJson(pkg, appDir);
      rec.barrel = pkg;
      rec.sideEffects = pj ? (JSON.parse(fs.readFileSync(pj, 'utf8')).sideEffects ?? '(unset)') : '(pkg not found)';
      try {
        const full = await bundleFull(pkg, appDir);
        rec.fullGzKB = +(full.gzip / 1024).toFixed(1);
        rec.ratio = +(used.gzip / full.gzip).toFixed(3);
      } catch (e) {
        rec.fullError = String(e.message || e).split('\n')[0].slice(0, 160);
      }
    } else {
      rec.barrel = null;
    }
  } catch (e) {
    rec.error = String(e.message || e).split('\n')[0].slice(0, 200);
  }
  rows.push(rec);
  const r = rec.ratio != null ? ` ratio=${rec.ratio} (full ${rec.fullGzKB}KB)` : '';
  console.log(`${lib.padEnd(16)} used ${String(rec.usedGzKB ?? '—').padStart(6)}KB gz  pkgs=${String(rec.nPkgs ?? '—').padStart(2)}  sideEffects=${String(rec.sideEffects ?? '—')}${r}${rec.error ? '  ERROR: ' + rec.error : ''}`);
}

fs.mkdirSync('measure', { recursive: true });
fs.writeFileSync('measure/treeshake.json', JSON.stringify(rows, null, 2));
console.log('\nwrote measure/treeshake.json');
