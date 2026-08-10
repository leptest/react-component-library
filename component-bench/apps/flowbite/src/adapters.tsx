import React from 'react';
import { Button, Modal, Select, Dropdown, Tabs, Checkbox, ToggleSwitch, Label } from 'flowbite-react';

// Flowbite React (Tailwind-styled). Each adapter uses the library's real component API.
// Notes on the two structural constraints of this kit:
//  - <Select> is a NATIVE <select> styled by Flowbite; its <option>s expose the implicit
//    role="option" and native arrow-key selection, but "opening" is an OS-level popup.
//  - <ToggleSwitch> renders a <button role="switch" aria-checked>, satisfying the switch
//    half of the checkbox scenario (Flowbite has no separate Switch primitive).

const ButtonScenario: React.FC = () => (
  <div style={{ display: 'flex', gap: 12 }}>
    <Button>Primary</Button>
    <Button color="gray">Secondary</Button>
    <Button color="light">Light</Button>
  </div>
);

const DialogScenario: React.FC = () => {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button data-testid="dialog-trigger" onClick={() => setOpen(true)}>
        Open dialog
      </Button>
      <Modal show={open} onClose={() => setOpen(false)}>
        <Modal.Header>Dialog title</Modal.Header>
        <Modal.Body>
          <p>
            This is the modal body. Focus is trapped here, Escape closes the dialog, and focus
            returns to the trigger button.
          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button onClick={() => setOpen(false)}>Confirm</Button>
          <Button color="gray" onClick={() => setOpen(false)}>Cancel</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

const SelectScenario: React.FC = () => (
  <div style={{ maxWidth: 260 }}>
    <Label htmlFor="framework">Framework</Label>
    <Select id="framework" defaultValue="react" aria-label="Framework">
      <option value="react">React</option>
      <option value="vue">Vue</option>
      <option value="svelte">Svelte</option>
      <option value="solid">Solid</option>
    </Select>
  </div>
);

const MenuScenario: React.FC = () => (
  // DropdownProps extends the trigger ButtonProps, so data-testid is forwarded to the
  // trigger <button>. The floating content renders role="menu" with role="menuitem" items.
  <Dropdown label="Open menu" data-testid="menu-trigger">
    <Dropdown.Item>Profile</Dropdown.Item>
    <Dropdown.Item>Settings</Dropdown.Item>
    <Dropdown.Item>Log out</Dropdown.Item>
  </Dropdown>
);

const TabsScenario: React.FC = () => (
  // Flowbite Tabs render role="tablist" > role="tab" (aria-selected) with panels.
  <Tabs aria-label="Sections">
    <Tabs.Item active title="One">Panel one</Tabs.Item>
    <Tabs.Item title="Two">Panel two</Tabs.Item>
    <Tabs.Item title="Three">Panel three</Tabs.Item>
  </Tabs>
);

const CheckboxScenario: React.FC = () => {
  const [checked, setChecked] = React.useState(true);
  const [enabled, setEnabled] = React.useState(true);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <Checkbox id="terms" checked={checked} onChange={(e) => setChecked(e.target.checked)} />
        <Label htmlFor="terms">Accept terms</Label>
      </div>
      <ToggleSwitch checked={enabled} label="Enable notifications" onChange={setEnabled} />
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
