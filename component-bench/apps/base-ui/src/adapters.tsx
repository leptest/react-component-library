import React from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { Select } from '@base-ui/react/select';
import { Menu } from '@base-ui/react/menu';
import { Tabs } from '@base-ui/react/tabs';
import { Checkbox } from '@base-ui/react/checkbox';
import { Switch } from '@base-ui/react/switch';

// Base UI is a headless ("unstyled") library. Each adapter uses the library's real
// compound API (Root/Trigger/Portal/Popup/...) imported from its subpath entry points.
// Extra props (e.g. data-testid) are forwarded to the underlying element, so the
// Dialog/Menu triggers — which render a native <button> — get the test id directly.
// Styling for contrast lives in index.css (for a fair axe run).

// Base UI has no styled "button" scenario primitive — render a plain <button>.
const ButtonScenario: React.FC = () => (
  <button className="btn" type="button">Click me</button>
);

const DialogScenario: React.FC = () => (
  <Dialog.Root>
    <Dialog.Trigger className="btn" data-testid="dialog-trigger">
      Open dialog
    </Dialog.Trigger>
    <Dialog.Portal>
      <Dialog.Backdrop className="dialog-backdrop" />
      <Dialog.Popup className="dialog-popup">
        <Dialog.Title className="dialog-title">Confirm action</Dialog.Title>
        <Dialog.Description className="dialog-desc">
          This is a modal dialog. Press Escape or a button to dismiss it.
        </Dialog.Description>
        <div className="dialog-actions">
          <Dialog.Close className="btn btn-secondary">Cancel</Dialog.Close>
          <Dialog.Close className="btn">Confirm</Dialog.Close>
        </div>
      </Dialog.Popup>
    </Dialog.Portal>
  </Dialog.Root>
);

const FRUITS = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
  { value: 'grape', label: 'Grape' },
];

const SelectScenario: React.FC = () => (
  <Select.Root defaultValue="apple">
    <Select.Trigger className="select-trigger" aria-label="Fruit">
      <Select.Value>
        {(value: string) => FRUITS.find((f) => f.value === value)?.label ?? 'Pick a fruit…'}
      </Select.Value>
      <Select.Icon className="select-icon">▾</Select.Icon>
    </Select.Trigger>
    <Select.Portal>
      <Select.Positioner className="select-positioner" sideOffset={4}>
        <Select.Popup className="select-popup">
          {FRUITS.map((f) => (
            <Select.Item key={f.value} value={f.value} className="select-item">
              <Select.ItemText>{f.label}</Select.ItemText>
              <Select.ItemIndicator className="select-item-indicator">✓</Select.ItemIndicator>
            </Select.Item>
          ))}
        </Select.Popup>
      </Select.Positioner>
    </Select.Portal>
  </Select.Root>
);

const MenuScenario: React.FC = () => (
  <Menu.Root>
    <Menu.Trigger className="btn" data-testid="menu-trigger">
      Open menu
    </Menu.Trigger>
    <Menu.Portal>
      <Menu.Positioner className="menu-positioner" sideOffset={4}>
        <Menu.Popup className="menu-popup">
          <Menu.Item className="menu-item">New file</Menu.Item>
          <Menu.Item className="menu-item">Open…</Menu.Item>
          <Menu.Item className="menu-item">Save</Menu.Item>
        </Menu.Popup>
      </Menu.Positioner>
    </Menu.Portal>
  </Menu.Root>
);

const TabsScenario: React.FC = () => (
  <Tabs.Root defaultValue="tab1" className="tabs-root">
    <Tabs.List className="tabs-list" aria-label="Sections">
      <Tabs.Tab className="tab" value="tab1">Account</Tabs.Tab>
      <Tabs.Tab className="tab" value="tab2">Password</Tabs.Tab>
      <Tabs.Tab className="tab" value="tab3">Settings</Tabs.Tab>
    </Tabs.List>
    <Tabs.Panel className="tab-panel" value="tab1">Account panel content.</Tabs.Panel>
    <Tabs.Panel className="tab-panel" value="tab2">Password panel content.</Tabs.Panel>
    <Tabs.Panel className="tab-panel" value="tab3">Settings panel content.</Tabs.Panel>
  </Tabs.Root>
);

const CheckboxScenario: React.FC = () => (
  <div className="control-stack">
    <label className="control-row">
      <Checkbox.Root className="checkbox-root" defaultChecked>
        <Checkbox.Indicator className="checkbox-indicator">✓</Checkbox.Indicator>
      </Checkbox.Root>
      <span>Accept terms (checkbox)</span>
    </label>
    <label className="control-row">
      <Switch.Root className="switch-root" defaultChecked>
        <Switch.Thumb className="switch-thumb" />
      </Switch.Root>
      <span>Enable notifications (switch)</span>
    </label>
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
