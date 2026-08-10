import React from 'react';
import { createRoot } from 'react-dom/client';
import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { BaseProvider, LightTheme } from 'baseui';
import { SCENARIOS } from '../../../packages/scenarios/scenarios';
import { ADAPTERS } from './adapters';

// Base Web is a STYLED kit: Styletron injects CSS at runtime, so there is no
// stylesheet import. LightTheme already provides dark-on-light contrast.
const engine = new Styletron();

function useRoute() {
  const [path, setPath] = React.useState(location.pathname);
  React.useEffect(() => {
    const h = () => setPath(location.pathname);
    window.addEventListener('popstate', h);
    return () => window.removeEventListener('popstate', h);
  }, []);
  return path;
}

function Scenario({ id }: { id: string }) {
  const A = ADAPTERS[id];
  if (!A) return <div style={{ padding: 24 }}>Unknown scenario: {id}</div>;
  return (
    <section data-scenario={id} style={{ padding: 24 }}>
      <A />
    </section>
  );
}

function App() {
  const path = useRoute();
  React.useEffect(() => {
    requestAnimationFrame(() => {
      (window as any).__mountMs = Math.round(performance.now());
      document.body.setAttribute('data-ready', '1');
    });
  }, []);

  if (path.startsWith('/s/')) return <Scenario id={path.slice(3)} />;
  if (path === '/all') return <div>{SCENARIOS.map((s) => <Scenario key={s.id} id={s.id} />)}</div>;
  return (
    <main style={{ padding: 24, fontFamily: 'system-ui' }}>
      <h1>Base Web — kitchen sink</h1>
      <ul>
        {SCENARIOS.map((s) => (
          <li key={s.id}><a href={`/s/${s.id}`}>{s.title}</a></li>
        ))}
      </ul>
      <a href="/all">All scenarios on one page →</a>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(
  <StyletronProvider value={engine}>
    <BaseProvider theme={LightTheme}>
      <App />
    </BaseProvider>
  </StyletronProvider>
);
