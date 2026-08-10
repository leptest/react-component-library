import React from 'react';
import {
  Dialog,
  Select,
  Menu,
  Tabs,
  Checkbox,
  Switch,
  createListCollection,
} from '@ark-ui/react';

/* button — Ark has no Button primitive; use a plain button (role=button, keyboard-activatable). */
function ButtonAdapter() {
  const [count, setCount] = React.useState(0);
  return (
    <button className="btn" onClick={() => setCount((c) => c + 1)}>
      Clicked {count} times
    </button>
  );
}

/* dialog — modal with role=dialog + aria-modal (from zag), Escape closes, focus returns to trigger. */
function DialogAdapter() {
  return (
    <Dialog.Root>
      <Dialog.Trigger data-testid="dialog-trigger" className="btn">
        Open dialog
      </Dialog.Trigger>
      <Dialog.Backdrop />
      <Dialog.Positioner>
        <Dialog.Content>
          <Dialog.Title>Terms of service</Dialog.Title>
          <Dialog.Description>
            Please read and accept the terms before continuing.
          </Dialog.Description>
          <Dialog.CloseTrigger className="btn">Close</Dialog.CloseTrigger>
        </Dialog.Content>
      </Dialog.Positioner>
    </Dialog.Root>
  );
}

/* select — combobox trigger that opens a listbox of role=option items. */
const selectCollection = createListCollection({
  items: [
    { label: 'Apple', value: 'apple' },
    { label: 'Banana', value: 'banana' },
    { label: 'Cherry', value: 'cherry' },
    { label: 'Durian', value: 'durian' },
  ],
});

function SelectAdapter() {
  return (
    <Select.Root collection={selectCollection}>
      <Select.Label>Favorite fruit</Select.Label>
      <Select.Control>
        <Select.Trigger>
          <Select.ValueText placeholder="Pick a fruit" />
          <Select.Indicator>▾</Select.Indicator>
        </Select.Trigger>
      </Select.Control>
      <Select.Positioner>
        <Select.Content>
          {selectCollection.items.map((item) => (
            <Select.Item key={item.value} item={item}>
              <Select.ItemText>{item.label}</Select.ItemText>
              <Select.ItemIndicator>✓</Select.ItemIndicator>
            </Select.Item>
          ))}
        </Select.Content>
      </Select.Positioner>
    </Select.Root>
  );
}

/* menu — opens role=menu with role=menuitem items; Escape closes. */
function MenuAdapter() {
  return (
    <Menu.Root>
      <Menu.Trigger data-testid="menu-trigger" className="btn">
        Open menu
      </Menu.Trigger>
      <Menu.Positioner>
        <Menu.Content>
          <Menu.Item value="new">New file</Menu.Item>
          <Menu.Item value="open">Open…</Menu.Item>
          <Menu.Item value="save">Save</Menu.Item>
          <Menu.Item value="export">Export as PDF</Menu.Item>
        </Menu.Content>
      </Menu.Positioner>
    </Menu.Root>
  );
}

/* tabs — role=tab triggers with aria-selected, arrow-key navigation. */
function TabsAdapter() {
  return (
    <Tabs.Root defaultValue="overview">
      <Tabs.List>
        <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
        <Tabs.Trigger value="specs">Specs</Tabs.Trigger>
        <Tabs.Trigger value="reviews">Reviews</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="overview">Overview panel content.</Tabs.Content>
      <Tabs.Content value="specs">Specs panel content.</Tabs.Content>
      <Tabs.Content value="reviews">Reviews panel content.</Tabs.Content>
    </Tabs.Root>
  );
}

/* checkbox — one role=checkbox (native input) AND one role=switch.
   zag 1.43 does not add role="switch" to the switch input, so we set it explicitly. */
function CheckboxAdapter() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}>
      <Checkbox.Root defaultChecked>
        <Checkbox.Control>
          <Checkbox.Indicator>✓</Checkbox.Indicator>
        </Checkbox.Control>
        <Checkbox.Label>Subscribe to newsletter</Checkbox.Label>
        <Checkbox.HiddenInput />
      </Checkbox.Root>

      <Switch.Root defaultChecked>
        <Switch.Control>
          <Switch.Thumb />
        </Switch.Control>
        <Switch.Label>Enable notifications</Switch.Label>
        <Switch.HiddenInput role="switch" />
      </Switch.Root>
    </div>
  );
}

export const ADAPTERS: Record<string, React.FC> = {
  button: ButtonAdapter,
  dialog: DialogAdapter,
  select: SelectAdapter,
  menu: MenuAdapter,
  tabs: TabsAdapter,
  checkbox: CheckboxAdapter,
};
