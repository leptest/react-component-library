import React from 'react';
import {
  Button,
  Checkbox,
  Classes,
  Dialog,
  HTMLSelect,
  Menu,
  MenuItem,
  Popover,
  Tab,
  Tabs,
} from '@blueprintjs/core';

// Blueprint is a styled kit. blueprint.css (+ normalize.css) is imported in main.tsx.
// Each adapter uses Blueprint's real public API.

function DialogDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      {/* data-testid is spread onto the underlying <button> by Blueprint's Button. */}
      <Button intent="primary" data-testid="dialog-trigger" onClick={() => setOpen(true)}>
        Open dialog
      </Button>
      {/* Dialog renders role="dialog" + aria-modal (enforceFocus default true);
          Escape closes and focus returns to the trigger automatically. */}
      <Dialog isOpen={open} onClose={() => setOpen(false)} title="Dialog title">
        <div className={Classes.DIALOG_BODY}>
          <p>This is the modal body. Focus is trapped here and Escape closes it.</p>
        </div>
        <div className={Classes.DIALOG_FOOTER}>
          <div className={Classes.DIALOG_FOOTER_ACTIONS}>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button intent="primary" onClick={() => setOpen(false)}>
              Confirm
            </Button>
          </div>
        </div>
      </Dialog>
    </>
  );
}

function MenuDemo() {
  // Popover renders the Menu (role="menu") of MenuItems (role="menuitem").
  // Escape closes the popover by default.
  return (
    <Popover
      placement="bottom-start"
      content={
        <Menu>
          <MenuItem text="Profile" />
          <MenuItem text="Settings" />
          <MenuItem text="Log out" />
        </Menu>
      }
    >
      <Button data-testid="menu-trigger" text="Open menu" />
    </Popover>
  );
}

function TabsDemo() {
  return (
    <Tabs id="demo-tabs" defaultSelectedTabId="one">
      <Tab id="one" title="One" panel={<div>Panel one</div>} />
      <Tab id="two" title="Two" panel={<div>Panel two</div>} />
      <Tab id="three" title="Three" panel={<div>Panel three</div>} />
    </Tabs>
  );
}

// Blueprint's <Switch> renders a plain <input type="checkbox"> without role="switch",
// so per the spec fallback we ship a real <button role="switch" aria-checked>.
function SwitchControl() {
  const [on, setOn] = React.useState(true);
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => setOn((v) => !v)}
      className={Classes.BUTTON}
    >
      Enable notifications
    </button>
  );
}

export const ADAPTERS: Record<string, React.FC> = {
  button: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      <Button intent="primary" text="Primary" />
      <Button text="Default" />
      <Button minimal text="Minimal" />
    </div>
  ),
  dialog: DialogDemo,
  // Native styled <select> — its <option> elements expose role="option".
  select: () => (
    <HTMLSelect
      aria-label="Framework"
      defaultValue="react"
      options={[
        { value: 'react', label: 'React' },
        { value: 'vue', label: 'Vue' },
        { value: 'svelte', label: 'Svelte' },
        { value: 'solid', label: 'Solid' },
      ]}
    />
  ),
  menu: MenuDemo,
  tabs: TabsDemo,
  checkbox: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
      <Checkbox defaultChecked label="Accept terms" />
      <SwitchControl />
    </div>
  ),
};
