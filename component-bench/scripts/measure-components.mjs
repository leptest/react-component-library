// Real per-component bundle cost: bundle a SINGLE component import (React externalized),
// minify + gzip. This is the honest tree-shaking number — not the kitchen-sink total.
import esbuild from 'esbuild';
import zlib from 'zlib';
import fs from 'fs';
import path from 'path';

// representative component per library, using its documented import path
const COMPONENTS = {
  mantine: { from: '@mantine/core', name: 'Button' },
  mui: { from: '@mui/material/Button', name: 'default' },
  'react-aria': { from: 'react-aria-components', name: 'Button' },
  chakra: { from: '@chakra-ui/react', name: 'Button' },
  heroui: { from: '@heroui/react', name: 'Button' },
  ant: { from: 'antd', name: 'Button' },
  'headless-ui': { from: '@headlessui/react', name: 'Button' },
  ariakit: { from: '@ariakit/react', name: 'Button' },
  'radix-themes': { from: '@radix-ui/themes', name: 'Button' },
  'react-spectrum': { from: '@adobe/react-spectrum', name: 'Button' },
  primereact: { from: 'primereact/button', name: 'Button' },
  fluent: { from: '@fluentui/react-components', name: 'Button' },
  carbon: { from: '@carbon/react', name: 'Button' },
  blueprint: { from: '@blueprintjs/core', name: 'Button' },
  'react-bootstrap': { from: 'react-bootstrap/Button', name: 'default' },
  grommet: { from: 'grommet', name: 'Button' },
  'base-web': { from: 'baseui/button', name: 'Button' },
  primer: { from: '@primer/react', name: 'Button' },
  evergreen: { from: 'evergreen-ui', name: 'Button' },
  semantic: { from: 'semantic-ui-react', name: 'Button' },
  flowbite: { from: 'flowbite-react', name: 'Button' },
  // radix/ark/base-ui ship no styled Button; shadcn is copy-in; baselines have no library.
};

const out = [];
for (const [lib, c] of Object.entries(COMPONENTS)) {
  const resolveDir = path.resolve('apps', lib);
  const contents = c.name === 'default'
    ? `import C from ${JSON.stringify(c.from)}; export { C };`
    : `import { ${c.name} as C } from ${JSON.stringify(c.from)}; export { C };`;
  try {
    const r = await esbuild.build({
      stdin: { contents, resolveDir, loader: 'tsx', sourcefile: 'probe.tsx' },
      bundle: true, minify: true, format: 'esm', write: false, treeShaking: true,
      external: ['react', 'react-dom', 'react/jsx-runtime', 'react/jsx-dev-runtime'],
      logLevel: 'silent',
    });
    const js = r.outputFiles[0].text;
    const gz = zlib.gzipSync(js).length;
    out.push({ lib, component: 'Button', minBytes: js.length, gzip: gz });
    console.log(`component ${lib} Button: ${(js.length / 1024).toFixed(1)}KB min → ${(gz / 1024).toFixed(1)}KB gz`);
  } catch (e) {
    console.error(`component measure failed for ${lib}: ${String(e.message || e).slice(0, 140)}`);
    out.push({ lib, component: 'Button', error: true });
  }
}
fs.mkdirSync('measure', { recursive: true });
fs.writeFileSync('measure/components.json', JSON.stringify(out, null, 2));
