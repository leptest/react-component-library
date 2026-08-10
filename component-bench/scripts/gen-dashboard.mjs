import fs from 'fs';

const SCENARIOS = [
  { id: 'button', title: 'Button' }, { id: 'dialog', title: 'Dialog / Modal' },
  { id: 'select', title: 'Select' }, { id: 'menu', title: 'Menu' },
  { id: 'tabs', title: 'Tabs' }, { id: 'checkbox', title: 'Checkbox & Switch' },
];
const read = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const scorecard = read('results/scorecard.json');
const ARCH = {
  mantine: 'CSS Modules · zero-runtime', mui: 'Emotion · runtime CSS-in-JS', 'react-aria': 'Headless · BYO styles',
  radix: 'Headless primitives · BYO styles', ark: 'Headless · Zag machines', chakra: 'Emotion runtime · recipes',
  heroui: 'Tailwind · React Aria', ant: 'cssinjs runtime · rc-*', shadcn: 'Tailwind · copy-in (Radix/Base)',
  'baseline-react': 'No library · hand-rolled React', 'native-html': 'No framework · native HTML',
  'base-ui': 'Headless primitives', 'headless-ui': 'Headless · Tailwind-pair', 'ariakit': 'Headless · stores',
  'radix-themes': 'Styled · compiled CSS', 'react-spectrum': 'Styled · Adobe Spectrum', 'primereact': 'Styled · theme CSS',
  'fluent': 'Griffel · atomic CSS-in-JS', 'carbon': 'Sass tokens · IBM', 'blueprint': 'Sass/CSS · Palantir',
  'react-bootstrap': 'Bootstrap CSS', 'grommet': 'styled-components', 'base-web': 'Styletron · Uber',
  'primer': 'CSS Modules · GitHub', 'evergreen': 'ui-box CSS-in-JS', 'semantic': 'Semantic UI CSS', 'flowbite': 'Tailwind',
};

const detail = {};
for (const c of scorecard) {
  const r = read(`results/${c.lib}.json`);
  detail[c.lib] = {};
  for (const [id, sc] of Object.entries(r.scenarios)) {
    detail[c.lib][id] = {
      axe: sc.axe.violations,
      axeRules: sc.axe.rules.map((x) => x.id),
      axeOpen: sc.axeOpen?.violations || 0,
      axeOpenRules: (sc.axeOpen?.rules || []).map((x) => x.id),
      checks: sc.checks.filter((c) => !c.name.startsWith('axe:')),
      interactMs: sc.perf?.interactionScriptMs ?? null,
      heapMB: sc.perf?.heapMB ?? null,
      nodes: sc.perf?.nodes ?? null,
      mountMs: sc.mountMs,
    };
  }
}
let hydration = [];
try { hydration = read('results/hydration.json'); } catch {}
const data = { scorecard, arch: ARCH, scenarios: SCENARIOS.map((s) => ({ id: s.id, title: s.title })), detail, hydration };

let html = fs.readFileSync('scripts/dashboard.template.html', 'utf8');
html = html.replace('/*__DATA__*/{}', JSON.stringify(data));
fs.mkdirSync('results', { recursive: true });
fs.writeFileSync('results/dashboard.html', html);
console.log('wrote results/dashboard.html', html.length, 'bytes');
