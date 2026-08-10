import React from 'react';
import {
  Button,
  Dialog,
  Select,
  ActionMenu,
  ActionList,
  Checkbox,
  ToggleSwitch,
} from '@primer/react';

// GitHub Primer (@primer/react) is a STYLED kit built on styled-components. The app is
// wrapped in <ThemeProvider><BaseStyles> (see main.tsx), so components carry their own
// styling and contrast — no local index.css is needed.
//
// Notes on scenarios that deviate from the "obvious" Primer component:
//  - select: Primer's <Select> is a wrapper around a native <select>, so its <option>
//    elements have implicit role="option" (what the audit checks). This is preferred over
//    ActionMenu's selectionVariant="single", which would render role="menuitemradio".
//  - tabs: Primer's UnderlineNav / TabNav are *navigation* components (they mark the active
//    item with aria-current, not role="tab"/aria-selected). To satisfy the tab semantics
//    requirement, the tabs scenario is a minimal hand-rolled ARIA tablist with arrow-key
//    roving focus. BaseStyles supplies the dark-on-light base colors.

const ButtonScenario: React.FC = () => (
  <div style={{ display: 'flex', gap: 12 }}>
    <Button variant="primary">Primary</Button>
    <Button>Default</Button>
    <Button variant="invisible">Invisible</Button>
  </div>
);

const DialogScenario: React.FC = () => {
  const [open, setOpen] = React.useState(false);
  const close = React.useCallback(() => setOpen(false), []);
  return (
    <>
      <Button variant="primary" data-testid="dialog-trigger" onClick={() => setOpen(true)}>
        Open dialog
      </Button>
      {open && (
        <Dialog
          title="Dialog title"
          onClose={close}
          footerButtons={[{ buttonType: 'primary', content: 'Confirm', onClick: close }]}
        >
          This is the modal body. Focus is trapped here; Escape closes the dialog and
          returns focus to the trigger.
        </Dialog>
      )}
    </>
  );
};

const SelectScenario: React.FC = () => (
  <Select defaultValue="react" aria-label="Framework" style={{ minWidth: 220 }}>
    <Select.Option value="react">React</Select.Option>
    <Select.Option value="vue">Vue</Select.Option>
    <Select.Option value="svelte">Svelte</Select.Option>
    <Select.Option value="solid">Solid</Select.Option>
  </Select>
);

const MenuScenario: React.FC = () => (
  <ActionMenu>
    <ActionMenu.Button data-testid="menu-trigger">Open menu</ActionMenu.Button>
    <ActionMenu.Overlay width="medium">
      <ActionList>
        <ActionList.Item onSelect={() => {}}>Profile</ActionList.Item>
        <ActionList.Item onSelect={() => {}}>Settings</ActionList.Item>
        <ActionList.Divider />
        <ActionList.Item variant="danger" onSelect={() => {}}>Log out</ActionList.Item>
      </ActionList>
    </ActionMenu.Overlay>
  </ActionMenu>
);

const TABS = ['Account', 'Password', 'Settings'];

const TabsScenario: React.FC = () => {
  const [selected, setSelected] = React.useState(0);
  const refs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const dir = e.key === 'ArrowRight' ? 1 : -1;
    const next = (selected + dir + TABS.length) % TABS.length;
    setSelected(next);
    refs.current[next]?.focus();
  };

  return (
    <div style={{ color: '#1f2328' }}>
      <div
        role="tablist"
        aria-label="Sections"
        onKeyDown={onKeyDown}
        style={{ display: 'flex', gap: 4, borderBottom: '2px solid #d0d7de' }}
      >
        {TABS.map((label, i) => {
          const isSelected = selected === i;
          return (
            <button
              key={label}
              ref={(el) => { refs.current[i] = el; }}
              role="tab"
              id={`primer-tab-${i}`}
              aria-selected={isSelected}
              aria-controls={`primer-panel-${i}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setSelected(i)}
              style={{
                font: 'inherit',
                fontWeight: 600,
                cursor: 'pointer',
                padding: '8px 14px',
                background: 'transparent',
                border: 'none',
                color: isSelected ? '#0969da' : '#57606a',
                borderBottom: isSelected ? '2px solid #fd8c73' : '2px solid transparent',
                marginBottom: -2,
              }}
            >
              {label}
            </button>
          );
        })}
      </div>
      {TABS.map((label, i) =>
        selected === i ? (
          <div
            key={label}
            role="tabpanel"
            id={`primer-panel-${i}`}
            aria-labelledby={`primer-tab-${i}`}
            tabIndex={0}
            style={{ padding: '12px 0' }}
          >
            {label} panel content.
          </div>
        ) : null,
      )}
    </div>
  );
};

const CheckboxScenario: React.FC = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start', color: '#1f2328' }}>
    <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
      <Checkbox defaultChecked />
      <span>Accept terms</span>
    </label>
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
      <span id="primer-switch-label">Enable notifications</span>
      <ToggleSwitch defaultChecked aria-labelledby="primer-switch-label" />
    </div>
  </div>
);

export const ADAPTERS: Record<string, React.FC> = {
  button: ButtonScenario,
  dialog: DialogScenario,
  select: SelectScenario,
  menu: MenuScenario,
  tabs: TabsScenario,
  checkbox: CheckboxScenario,
};
