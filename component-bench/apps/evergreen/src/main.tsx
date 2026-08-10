import React from 'react';
import { createRoot } from 'react-dom/client';
import { SCENARIOS } from '../../../packages/scenarios/scenarios';
import { ADAPTERS } from './adapters';

// Evergreen is a styled kit that ships its own CSS-in-JS (ui-box/glamor) — there is
// no provider to mount and no separate stylesheet to import.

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
      <h1>Evergreen — kitchen sink</h1>
      <ul>
        {SCENARIOS.map((s) => (
          <li key={s.id}><a href={`/s/${s.id}`}>{s.title}</a></li>
        ))}
      </ul>
      <a href="/all">All scenarios on one page →</a>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
