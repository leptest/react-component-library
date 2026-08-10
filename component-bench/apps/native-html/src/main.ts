import './index.css';

// Vanilla, framework-free app. Each scenario builder returns real DOM using native
// platform elements — no library, no React. Ids mirror packages/scenarios/scenarios.ts.
type Builder = () => HTMLElement;
interface Scen { id: string; title: string; build: Builder; }

// --- button --------------------------------------------------------------
function buildButton(): HTMLElement {
  const wrap = document.createElement('div');
  const btn = document.createElement('button');
  btn.className = 'nh-button';
  btn.type = 'button';
  btn.textContent = 'Click me';
  btn.addEventListener('click', () => { btn.textContent = 'Clicked!'; });
  wrap.appendChild(btn);
  return wrap;
}

// --- dialog --------------------------------------------------------------
// Native <dialog> opened with showModal() provides role=dialog, modal semantics,
// Esc-to-close and focus-return for free. aria-modal is set explicitly so DOM-based
// audits see it too (it is accurate: the dialog is only ever opened modally).
function buildDialog(): HTMLElement {
  const wrap = document.createElement('div');

  const trigger = document.createElement('button');
  trigger.className = 'nh-button';
  trigger.type = 'button';
  trigger.dataset.testid = 'dialog-trigger';
  trigger.textContent = 'Open dialog';

  const dialog = document.createElement('dialog');
  dialog.className = 'nh-dialog';
  dialog.setAttribute('aria-modal', 'true');
  dialog.setAttribute('aria-labelledby', 'nh-dialog-title');

  const title = document.createElement('h2');
  title.id = 'nh-dialog-title';
  title.className = 'nh-dialog-title';
  title.textContent = 'Dialog title';

  const body = document.createElement('p');
  body.textContent = 'This is a native modal dialog. Press Escape to close.';

  const close = document.createElement('button');
  close.className = 'nh-button';
  close.type = 'button';
  close.textContent = 'Close';
  close.addEventListener('click', () => dialog.close());

  dialog.append(title, body, close);
  trigger.addEventListener('click', () => dialog.showModal());

  wrap.append(trigger, dialog);
  return wrap;
}

// --- select --------------------------------------------------------------
// Native <select> maps to role=combobox. NOTE: its <option>s do not surface as
// queryable role=option nodes in the DOM — see risks. Kept native on purpose.
function buildSelect(): HTMLElement {
  const wrap = document.createElement('div');

  const label = document.createElement('label');
  label.className = 'nh-label';
  label.htmlFor = 'nh-select';
  label.textContent = 'Choose a fruit';

  const select = document.createElement('select');
  select.id = 'nh-select';
  select.className = 'nh-select';
  ['Apple', 'Banana', 'Cherry', 'Date'].forEach((name, i) => {
    const opt = document.createElement('option');
    opt.value = name.toLowerCase();
    opt.textContent = name;
    if (i === 0) opt.selected = true;
    select.appendChild(opt);
  });

  wrap.append(label, select);
  return wrap;
}

// --- menu ----------------------------------------------------------------
function buildMenu(): HTMLElement {
  const wrap = document.createElement('div');
  wrap.className = 'nh-menu-wrap';

  const trigger = document.createElement('button');
  trigger.className = 'nh-button';
  trigger.type = 'button';
  trigger.dataset.testid = 'menu-trigger';
  trigger.setAttribute('aria-haspopup', 'menu');
  trigger.setAttribute('aria-expanded', 'false');
  trigger.textContent = 'Open menu';

  const menu = document.createElement('div');
  menu.setAttribute('role', 'menu');
  menu.className = 'nh-menu';
  menu.hidden = true;

  const itemEls: HTMLButtonElement[] = [];
  ['Profile', 'Settings', 'Sign out'].forEach((text) => {
    const item = document.createElement('button');
    item.setAttribute('role', 'menuitem');
    item.className = 'nh-menuitem';
    item.type = 'button';
    item.tabIndex = -1;
    item.textContent = text;
    item.addEventListener('click', () => close());
    itemEls.push(item);
    menu.appendChild(item);
  });

  function onDocClick(e: MouseEvent) {
    if (!wrap.contains(e.target as Node)) close();
  }
  function onKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape') { e.preventDefault(); close(); }
  }
  function open() {
    menu.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    itemEls[0]?.focus();
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKeydown);
  }
  function close() {
    if (menu.hidden) return;
    menu.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    document.removeEventListener('click', onDocClick);
    document.removeEventListener('keydown', onKeydown);
    trigger.focus();
  }

  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    if (menu.hidden) open(); else close();
  });

  wrap.append(trigger, menu);
  return wrap;
}

// --- tabs ----------------------------------------------------------------
function buildTabs(): HTMLElement {
  const wrap = document.createElement('div');
  wrap.className = 'nh-tabs';

  const tablist = document.createElement('div');
  tablist.setAttribute('role', 'tablist');
  tablist.setAttribute('aria-label', 'Sample tabs');
  tablist.className = 'nh-tablist';

  const data = [
    { id: 'one', label: 'First', content: 'First panel content.' },
    { id: 'two', label: 'Second', content: 'Second panel content.' },
    { id: 'three', label: 'Third', content: 'Third panel content.' },
  ];

  const tabEls: HTMLButtonElement[] = [];
  const panelEls: HTMLElement[] = [];

  function selectAt(idx: number, focus: boolean) {
    tabEls.forEach((te, j) => {
      const sel = j === idx;
      te.setAttribute('aria-selected', sel ? 'true' : 'false');
      te.tabIndex = sel ? 0 : -1;
      panelEls[j].hidden = !sel;
    });
    if (focus) tabEls[idx].focus();
  }

  data.forEach((t, i) => {
    const tab = document.createElement('button');
    tab.setAttribute('role', 'tab');
    tab.id = `nh-tab-${t.id}`;
    tab.className = 'nh-tab';
    tab.type = 'button';
    tab.textContent = t.label;
    tab.setAttribute('aria-controls', `nh-panel-${t.id}`);
    tab.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    tab.tabIndex = i === 0 ? 0 : -1;

    const panel = document.createElement('div');
    panel.setAttribute('role', 'tabpanel');
    panel.id = `nh-panel-${t.id}`;
    panel.className = 'nh-tabpanel';
    panel.setAttribute('aria-labelledby', `nh-tab-${t.id}`);
    panel.tabIndex = 0;
    panel.textContent = t.content;
    panel.hidden = i !== 0;

    tab.addEventListener('click', () => selectAt(tabEls.indexOf(tab), true));
    tab.addEventListener('keydown', (e) => {
      const idx = tabEls.indexOf(tab);
      let next = -1;
      if (e.key === 'ArrowRight') next = (idx + 1) % tabEls.length;
      else if (e.key === 'ArrowLeft') next = (idx - 1 + tabEls.length) % tabEls.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabEls.length - 1;
      if (next >= 0) { e.preventDefault(); selectAt(next, true); }
    });

    tabEls.push(tab);
    panelEls.push(panel);
    tablist.appendChild(tab);
  });

  wrap.appendChild(tablist);
  panelEls.forEach((p) => wrap.appendChild(p));
  return wrap;
}

// --- checkbox & switch ---------------------------------------------------
function buildCheckbox(): HTMLElement {
  const wrap = document.createElement('div');
  wrap.className = 'nh-check-wrap';

  // Native checkbox (role=checkbox) with an associated label.
  const cbLabel = document.createElement('label');
  cbLabel.className = 'nh-checkbox';
  const cb = document.createElement('input');
  cb.type = 'checkbox';
  cb.id = 'nh-checkbox';
  const cbText = document.createElement('span');
  cbText.textContent = 'Accept terms';
  cbLabel.append(cb, cbText);

  // Switch built from a button with role=switch + aria-checked.
  const sw = document.createElement('button');
  sw.type = 'button';
  sw.className = 'nh-switch';
  sw.setAttribute('role', 'switch');
  sw.setAttribute('aria-checked', 'true');
  const track = document.createElement('span');
  track.className = 'nh-switch-track';
  track.setAttribute('aria-hidden', 'true');
  const swText = document.createElement('span');
  swText.textContent = 'Notifications';
  sw.append(track, swText);
  sw.addEventListener('click', () => {
    const on = sw.getAttribute('aria-checked') === 'true';
    sw.setAttribute('aria-checked', on ? 'false' : 'true');
  });

  wrap.append(cbLabel, sw);
  return wrap;
}

// --- manifest + router ---------------------------------------------------
const SCENARIOS: Scen[] = [
  { id: 'button', title: 'Button', build: buildButton },
  { id: 'dialog', title: 'Dialog / Modal', build: buildDialog },
  { id: 'select', title: 'Select', build: buildSelect },
  { id: 'menu', title: 'Menu', build: buildMenu },
  { id: 'tabs', title: 'Tabs', build: buildTabs },
  { id: 'checkbox', title: 'Checkbox & Switch', build: buildCheckbox },
];

function renderScenario(s: Scen): HTMLElement {
  const section = document.createElement('section');
  section.setAttribute('data-scenario', s.id);
  section.style.padding = '24px';
  section.appendChild(s.build());
  return section;
}

function render() {
  const root = document.getElementById('root')!;
  root.replaceChildren();
  const path = location.pathname;

  if (path.startsWith('/s/')) {
    const id = path.slice(3);
    const s = SCENARIOS.find((x) => x.id === id);
    if (s) {
      root.appendChild(renderScenario(s));
    } else {
      const d = document.createElement('div');
      d.style.padding = '24px';
      d.textContent = `Unknown scenario: ${id}`;
      root.appendChild(d);
    }
  } else if (path === '/all') {
    SCENARIOS.forEach((s) => root.appendChild(renderScenario(s)));
  } else {
    const main = document.createElement('main');
    main.style.padding = '24px';
    main.style.fontFamily = 'system-ui';

    const h1 = document.createElement('h1');
    h1.textContent = 'Native HTML — kitchen sink';
    main.appendChild(h1);

    const ul = document.createElement('ul');
    SCENARIOS.forEach((s) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = `/s/${s.id}`;
      a.textContent = s.title;
      li.appendChild(a);
      ul.appendChild(li);
    });
    main.appendChild(ul);

    const allLink = document.createElement('a');
    allLink.href = '/all';
    allLink.textContent = 'All scenarios on one page →';
    main.appendChild(allLink);

    root.appendChild(main);
  }
}

render();
window.addEventListener('popstate', render);

requestAnimationFrame(() => {
  (window as any).__mountMs = Math.round(performance.now());
  document.body.setAttribute('data-ready', '1');
});
