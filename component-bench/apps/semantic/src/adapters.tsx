import React from 'react';
import { Button, Modal, Dropdown, Checkbox } from 'semantic-ui-react';

// Semantic UI React is a styled kit (global CSS from 'semantic-ui-css'). Each adapter
// below uses the library's real API. Two scenarios are built by hand because the
// library's components don't expose the ARIA roles the audit requires:
//   - menu: Dropdown/Menu emit role="listbox"/"option" (great for Select), never
//     role="menu"/"menuitem", so the menu is a custom popup off a real <Button>.
//   - tabs: Tab/MenuItem emit no role="tab"/aria-selected, so tabs are hand-rolled.
// The blue accent (#2185d0) matches Semantic UI's primary color.

// ---------------------------------------------------------------------------
// Button — Semantic <Button> renders a native <button> (implicit role=button).
// ---------------------------------------------------------------------------
const ButtonScenario: React.FC = () => (
  <div style={{ display: 'flex', gap: 12 }}>
    <Button primary>Primary</Button>
    <Button>Default</Button>
    <Button secondary>Secondary</Button>
  </div>
);

// ---------------------------------------------------------------------------
// Dialog / Modal — controlled open. Semantic's Modal does NOT emit role="dialog"
// or aria-modal, so we pass them explicitly (they land on the modal element via
// getUnhandledProps). Escape-to-close comes from the wrapping Portal by default;
// autoFocus on Confirm moves focus in; onClose returns focus to the trigger.
// ---------------------------------------------------------------------------
const DialogScenario: React.FC = () => {
  const [open, setOpen] = React.useState(false);
  const triggerRef = React.useRef<HTMLElement | null>(null);

  const openDialog = (e: React.MouseEvent<HTMLButtonElement>) => {
    triggerRef.current = e.currentTarget;
    setOpen(true);
  };
  const close = () => {
    setOpen(false);
    const el = triggerRef.current;
    requestAnimationFrame(() => el?.focus());
  };

  return (
    <>
      <Button primary data-testid="dialog-trigger" onClick={openDialog}>
        Open dialog
      </Button>
      <Modal
        open={open}
        onClose={close}
        role="dialog"
        aria-modal="true"
        aria-labelledby="semantic-dialog-title"
      >
        <Modal.Header id="semantic-dialog-title">Dialog title</Modal.Header>
        <Modal.Content>
          <p>This is the modal body. Focus moves in, Escape closes it, and focus returns to the trigger.</p>
        </Modal.Content>
        <Modal.Actions>
          <Button onClick={close}>Cancel</Button>
          <Button primary autoFocus onClick={close}>Confirm</Button>
        </Modal.Actions>
      </Modal>
    </>
  );
};

// ---------------------------------------------------------------------------
// Select — Semantic selection Dropdown. Items are hardcoded role="option".
// ---------------------------------------------------------------------------
const frameworkOptions = [
  { key: 'react', text: 'React', value: 'react' },
  { key: 'vue', text: 'Vue', value: 'vue' },
  { key: 'svelte', text: 'Svelte', value: 'svelte' },
  { key: 'solid', text: 'Solid', value: 'solid' },
];

const SelectScenario: React.FC = () => (
  <Dropdown
    selection
    defaultValue="react"
    options={frameworkOptions}
    aria-label="Framework"
    style={{ minWidth: 220 }}
  />
);

// ---------------------------------------------------------------------------
// Menu — custom popup (role="menu" / role="menuitem") off a real Semantic Button.
// Escape closes and returns focus; outside click dismisses.
// ---------------------------------------------------------------------------
const menuLabels = ['Profile', 'Settings', 'Log out'];

const MenuScenario: React.FC = () => {
  const [open, setOpen] = React.useState(false);
  const triggerRef = React.useRef<HTMLElement | null>(null);
  const menuRef = React.useRef<HTMLDivElement>(null);

  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    triggerRef.current = e.currentTarget;
    setOpen((o) => !o);
  };
  const closeAndFocus = () => {
    setOpen(false);
    const el = triggerRef.current;
    requestAnimationFrame(() => el?.focus());
  };

  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        ev.stopPropagation();
        closeAndFocus();
      }
    };
    const onPointerDown = (ev: MouseEvent) => {
      const t = ev.target as Node;
      if (
        menuRef.current && !menuRef.current.contains(t) &&
        triggerRef.current && !triggerRef.current.contains(t)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    requestAnimationFrame(() => {
      menuRef.current?.querySelector<HTMLButtonElement>('[role="menuitem"]')?.focus();
    });
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [open]);

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <Button
        data-testid="menu-trigger"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={toggle}
      >
        Open menu
      </Button>
      {open && (
        <div
          ref={menuRef}
          role="menu"
          aria-label="Actions"
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            marginTop: 4,
            minWidth: 180,
            background: '#ffffff',
            color: '#1b1c1d',
            border: '1px solid rgba(34,36,38,.15)',
            borderRadius: 4,
            boxShadow: '0 2px 8px rgba(34,36,38,.15)',
            padding: 4,
            zIndex: 1000,
          }}
        >
          {menuLabels.map((label) => (
            <button
              key={label}
              type="button"
              role="menuitem"
              onClick={closeAndFocus}
              style={{
                display: 'block',
                width: '100%',
                textAlign: 'left',
                padding: '8px 12px',
                font: 'inherit',
                color: '#1b1c1d',
                background: 'none',
                border: 'none',
                borderRadius: 3,
                cursor: 'pointer',
              }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// ---------------------------------------------------------------------------
// Tabs — hand-rolled with real ARIA (role=tablist/tab/tabpanel, aria-selected,
// roving tabindex + arrow-key navigation).
// ---------------------------------------------------------------------------
const tabData = [
  { id: 'one', label: 'One', content: 'Panel one content.' },
  { id: 'two', label: 'Two', content: 'Panel two content.' },
  { id: 'three', label: 'Three', content: 'Panel three content.' },
];

const TabsScenario: React.FC = () => {
  const [active, setActive] = React.useState(0);
  const tabRefs = React.useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const dir = e.key === 'ArrowRight' ? 1 : -1;
    const next = (active + dir + tabData.length) % tabData.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Sections"
        style={{ display: 'flex', gap: 4, borderBottom: '2px solid rgba(34,36,38,.15)' }}
      >
        {tabData.map((t, i) => {
          const selected = i === active;
          return (
            <button
              key={t.id}
              ref={(el) => { tabRefs.current[i] = el; }}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={selected}
              aria-controls={`panel-${t.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={onKeyDown}
              style={{
                padding: '8px 14px',
                font: 'inherit',
                fontWeight: 600,
                cursor: 'pointer',
                background: 'none',
                border: 'none',
                marginBottom: -2,
                borderBottom: selected ? '2px solid #2185d0' : '2px solid transparent',
                color: selected ? '#2185d0' : '#4b5563',
              }}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      {tabData.map((t, i) => (
        <div
          key={t.id}
          role="tabpanel"
          id={`panel-${t.id}`}
          aria-labelledby={`tab-${t.id}`}
          hidden={i !== active}
          tabIndex={0}
          style={{ padding: '14px 4px', color: '#1b1c1d' }}
        >
          {t.content}
        </div>
      ))}
    </div>
  );
};

// ---------------------------------------------------------------------------
// Checkbox & Switch — Semantic Checkbox renders input[type=checkbox]
// (role=checkbox). Its "toggle" variant is still a checkbox, so the switch is a
// plain <button role="switch" aria-checked> per spec.
// ---------------------------------------------------------------------------
const CheckboxScenario: React.FC = () => {
  const [switchOn, setSwitchOn] = React.useState(true);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start' }}>
      <Checkbox label="Accept terms" defaultChecked />
      <button
        type="button"
        role="switch"
        aria-checked={switchOn}
        onClick={() => setSwitchOn((s) => !s)}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 10,
          background: 'none',
          border: 'none',
          padding: 0,
          font: 'inherit',
          color: '#1b1c1d',
          cursor: 'pointer',
        }}
      >
        <span
          aria-hidden="true"
          style={{
            width: 40,
            height: 22,
            borderRadius: 999,
            position: 'relative',
            background: switchOn ? '#2185d0' : '#c9ccce',
            transition: 'background .15s',
          }}
        >
          <span
            style={{
              position: 'absolute',
              top: 2,
              left: switchOn ? 20 : 2,
              width: 18,
              height: 18,
              borderRadius: '50%',
              background: '#fff',
              transition: 'left .15s',
            }}
          />
        </span>
        Enable notifications
      </button>
    </div>
  );
};

export const ADAPTERS: Record<string, React.FC> = {
  button: ButtonScenario,
  dialog: DialogScenario,
  select: SelectScenario,
  menu: MenuScenario,
  tabs: TabsScenario,
  checkbox: CheckboxScenario,
};
