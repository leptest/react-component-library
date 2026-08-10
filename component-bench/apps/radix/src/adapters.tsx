import React from 'react';
import { Dialog, Select, DropdownMenu, Tabs, Checkbox, Switch } from 'radix-ui';

// Radix Primitives are unstyled and headless. Each adapter uses the library's real
// compound API (Root/Trigger/Portal/Content/...) imported from the single "radix-ui"
// package. Styling lives in index.css (contrast for a fair axe run).

// Radix has no Button primitive — render a plain styled <button>.
const ButtonScenario: React.FC = () => (
  <button className="btn" type="button">Click me</button>
);

const DialogScenario: React.FC = () => (
  <Dialog.Root>
    <Dialog.Trigger asChild>
      <button className="btn" type="button" data-testid="dialog-trigger">Open dialog</button>
    </Dialog.Trigger>
    <Dialog.Portal>
      <Dialog.Overlay className="dialog-overlay" />
      {/* Radix hides siblings via aria-hidden; we also set aria-modal for explicit modality. */}
      <Dialog.Content className="dialog-content" aria-modal="true">
        <Dialog.Title className="dialog-title">Confirm action</Dialog.Title>
        <Dialog.Description className="dialog-desc">
          This is a modal dialog. Press Escape or the close button to dismiss it.
        </Dialog.Description>
        <div className="dialog-actions">
          <Dialog.Close asChild>
            <button className="btn btn-secondary" type="button">Cancel</button>
          </Dialog.Close>
          <Dialog.Close asChild>
            <button className="btn" type="button">Confirm</button>
          </Dialog.Close>
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>
);

const SelectScenario: React.FC = () => (
  <Select.Root defaultValue="apple">
    <Select.Trigger className="select-trigger" aria-label="Fruit">
      <Select.Value placeholder="Pick a fruit…" />
      <Select.Icon className="select-icon">▾</Select.Icon>
    </Select.Trigger>
    <Select.Portal>
      <Select.Content className="select-content" position="popper" sideOffset={4}>
        <Select.Viewport className="select-viewport">
          {['apple', 'banana', 'cherry', 'grape'].map((v) => (
            <Select.Item key={v} value={v} className="select-item">
              <Select.ItemText>{v[0].toUpperCase() + v.slice(1)}</Select.ItemText>
              <Select.ItemIndicator className="select-item-indicator">✓</Select.ItemIndicator>
            </Select.Item>
          ))}
        </Select.Viewport>
      </Select.Content>
    </Select.Portal>
  </Select.Root>
);

const MenuScenario: React.FC = () => (
  <DropdownMenu.Root>
    <DropdownMenu.Trigger asChild>
      <button className="btn" type="button" data-testid="menu-trigger">Open menu</button>
    </DropdownMenu.Trigger>
    <DropdownMenu.Portal>
      <DropdownMenu.Content className="menu-content" sideOffset={4}>
        <DropdownMenu.Item className="menu-item">New file</DropdownMenu.Item>
        <DropdownMenu.Item className="menu-item">Open…</DropdownMenu.Item>
        <DropdownMenu.Separator className="menu-separator" />
        <DropdownMenu.Item className="menu-item">Save</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Portal>
  </DropdownMenu.Root>
);

const TabsScenario: React.FC = () => (
  <Tabs.Root defaultValue="tab1" className="tabs-root">
    <Tabs.List className="tabs-list" aria-label="Sections">
      <Tabs.Trigger className="tab" value="tab1">Account</Tabs.Trigger>
      <Tabs.Trigger className="tab" value="tab2">Password</Tabs.Trigger>
      <Tabs.Trigger className="tab" value="tab3">Settings</Tabs.Trigger>
    </Tabs.List>
    <Tabs.Content className="tab-panel" value="tab1">Account panel content.</Tabs.Content>
    <Tabs.Content className="tab-panel" value="tab2">Password panel content.</Tabs.Content>
    <Tabs.Content className="tab-panel" value="tab3">Settings panel content.</Tabs.Content>
  </Tabs.Root>
);

const CheckboxScenario: React.FC = () => (
  <div className="control-stack">
    <label className="control-row">
      <Checkbox.Root className="checkbox-root" defaultChecked id="cb1">
        <Checkbox.Indicator className="checkbox-indicator">✓</Checkbox.Indicator>
      </Checkbox.Root>
      <span>Accept terms (checkbox)</span>
    </label>
    <label className="control-row">
      <Switch.Root className="switch-root" defaultChecked id="sw1">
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
