import React from 'react';

/* Hand-rolled "roll your own" baseline: plain elements + ARIA written by hand.
   No component library — this is the control the other kits are measured against. */

function ButtonScenario() {
  const [count, setCount] = React.useState(0);
  return (
    <div>
      <button className="bench-btn" onClick={() => setCount((c) => c + 1)}>
        Clicked {count} times
      </button>
    </div>
  );
}

function DialogScenario() {
  const [open, setOpen] = React.useState(false);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const closeRef = React.useRef<HTMLButtonElement>(null);
  const titleId = 'dialog-title';

  React.useEffect(() => {
    if (open) {
      // Move focus into the dialog on open.
      closeRef.current?.focus();
    }
  }, [open]);

  const close = React.useCallback(() => {
    setOpen(false);
    // Return focus to the trigger on close.
    triggerRef.current?.focus();
  }, []);

  return (
    <div>
      <button
        ref={triggerRef}
        className="bench-btn"
        data-testid="dialog-trigger"
        onClick={() => setOpen(true)}
      >
        Open dialog
      </button>
      {open && (
        <div
          className="bench-overlay"
          onKeyDown={(e) => {
            if (e.key === 'Escape') close();
          }}
        >
          <div
            className="bench-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
          >
            <h2 id={titleId}>Confirm action</h2>
            <p>This is a hand-rolled modal dialog. Press Escape or use a button to close.</p>
            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
              <button ref={closeRef} className="bench-btn" onClick={close}>
                Close
              </button>
              <button className="bench-btn" onClick={close}>
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const SELECT_OPTIONS = ['Apple', 'Banana', 'Cherry', 'Durian', 'Elderberry'];

function SelectScenario() {
  const [open, setOpen] = React.useState(false);
  const [selected, setSelected] = React.useState(SELECT_OPTIONS[0]);
  const [active, setActive] = React.useState(0);
  const btnRef = React.useRef<HTMLButtonElement>(null);

  const commit = (i: number) => {
    setSelected(SELECT_OPTIONS[i]);
    setOpen(false);
    btnRef.current?.focus();
  };

  return (
    <div>
      <span id="select-label" className="bench-label">Favorite fruit</span>
      <button
        ref={btnRef}
        className="bench-combobox"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby="select-label"
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (!open && (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            setOpen(true);
            return;
          }
          if (open) {
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              setActive((a) => Math.min(a + 1, SELECT_OPTIONS.length - 1));
            } else if (e.key === 'ArrowUp') {
              e.preventDefault();
              setActive((a) => Math.max(a - 1, 0));
            } else if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              commit(active);
            } else if (e.key === 'Escape') {
              setOpen(false);
            }
          }
        }}
      >
        {selected}
      </button>
      {open && (
        <ul className="bench-listbox" role="listbox" aria-labelledby="select-label">
          {SELECT_OPTIONS.map((opt, i) => (
            <li
              key={opt}
              role="option"
              aria-selected={opt === selected}
              data-active={i === active}
              className="bench-option"
              onMouseEnter={() => setActive(i)}
              onClick={() => commit(i)}
            >
              {opt}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const MENU_ITEMS = ['Profile', 'Settings', 'Sign out'];

function MenuScenario() {
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState(0);
  const btnRef = React.useRef<HTMLButtonElement>(null);
  const menuRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (open) menuRef.current?.focus();
  }, [open]);

  const close = () => {
    setOpen(false);
    btnRef.current?.focus();
  };

  return (
    <div>
      <button
        ref={btnRef}
        className="bench-btn"
        data-testid="menu-trigger"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        Open menu
      </button>
      {open && (
        <div
          ref={menuRef}
          className="bench-menu"
          role="menu"
          tabIndex={-1}
          aria-label="Account"
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              close();
            } else if (e.key === 'ArrowDown') {
              e.preventDefault();
              setActive((a) => Math.min(a + 1, MENU_ITEMS.length - 1));
            } else if (e.key === 'ArrowUp') {
              e.preventDefault();
              setActive((a) => Math.max(a - 1, 0));
            }
          }}
        >
          {MENU_ITEMS.map((item, i) => (
            <div
              key={item}
              role="menuitem"
              tabIndex={-1}
              data-active={i === active}
              className="bench-menuitem"
              onMouseEnter={() => setActive(i)}
              onClick={close}
            >
              {item}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const TABS = [
  { id: 'tab-overview', label: 'Overview', body: 'Overview panel content.' },
  { id: 'tab-details', label: 'Details', body: 'Details panel content.' },
  { id: 'tab-reviews', label: 'Reviews', body: 'Reviews panel content.' },
];

function TabsScenario() {
  const [index, setIndex] = React.useState(0);
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const focusTab = (i: number) => {
    setIndex(i);
    tabRefs.current[i]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Product info" className="bench-tablist">
        {TABS.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            id={t.id}
            role="tab"
            className="bench-tab"
            aria-selected={i === index}
            aria-controls={`${t.id}-panel`}
            tabIndex={i === index ? 0 : -1}
            onClick={() => setIndex(i)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') {
                e.preventDefault();
                focusTab((index + 1) % TABS.length);
              } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                focusTab((index - 1 + TABS.length) % TABS.length);
              }
            }}
          >
            {t.label}
          </button>
        ))}
      </div>
      {TABS.map((t, i) =>
        i === index ? (
          <div
            key={t.id}
            id={`${t.id}-panel`}
            role="tabpanel"
            aria-labelledby={t.id}
            tabIndex={0}
            className="bench-tabpanel"
          >
            {t.body}
          </div>
        ) : null
      )}
    </div>
  );
}

function CheckboxScenario() {
  const [checked, setChecked] = React.useState(false);
  const [on, setOn] = React.useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <label className="bench-check">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => setChecked(e.target.checked)}
        />
        Subscribe to newsletter
      </label>

      <button
        type="button"
        className="bench-switch"
        role="switch"
        aria-checked={on}
        onClick={() => setOn((v) => !v)}
      >
        <span className="indicator" aria-hidden="true" />
        Enable notifications
      </button>
    </div>
  );
}

export const ADAPTERS: Record<string, React.FC> = {
  button: ButtonScenario,
  dialog: DialogScenario,
  select: SelectScenario,
  menu: MenuScenario,
  tabs: TabsScenario,
  checkbox: CheckboxScenario,
};
