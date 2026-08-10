'use client';
import React from 'react';
import { ADAPTERS } from './adapters';

const ids = ['button', 'dialog', 'select', 'menu', 'tabs', 'checkbox'];

export default function Page() {
  return (
    <main>
      {ids.map((id) => (
        <section key={id} data-scenario={id} style={{ padding: 24 }}>
          {React.createElement(ADAPTERS[id])}
        </section>
      ))}
    </main>
  );
}
