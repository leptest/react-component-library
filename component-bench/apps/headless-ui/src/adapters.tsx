import React from 'react';
import {
  Button,
  Dialog,
  DialogPanel,
  DialogTitle,
  Listbox,
  ListboxButton,
  ListboxOptions,
  ListboxOption,
  Menu,
  MenuButton,
  MenuItems,
  MenuItem,
  TabGroup,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  Checkbox,
  Switch,
} from '@headlessui/react';

// @headlessui/react v2 is HEADLESS: every component ships behavior + a11y roles but no
// styling. Each adapter uses the library's real compound API; visual contrast lives in
// index.css keyed off the `data-*` state attributes Headless UI emits (data-checked,
// data-selected, data-active, data-focus, ...). No provider is required.

const ButtonScenario: React.FC = () => (
  <div style={{ display: 'flex', gap: 12 }}>
    <Button className="btn">Click me</Button>
  </div>
);

const DialogScenario: React.FC = () => {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button className="btn" data-testid="dialog-trigger" onClick={() => setOpen(true)}>
        Open dialog
      </Button>
      {/* Dialog root renders role="dialog" + aria-modal, traps focus, restores focus to
          the trigger on close, and calls onClose on Escape / outside click. */}
      <Dialog open={open} onClose={() => setOpen(false)} className="dialog-root">
        <div className="dialog-overlay" aria-hidden="true" />
        <div className="dialog-wrap">
          <DialogPanel className="dialog-panel">
            <DialogTitle className="dialog-title">Confirm action</DialogTitle>
            <p className="dialog-desc">
              This is a modal dialog. Press Escape or a button to dismiss it.
            </p>
            <div className="dialog-actions">
              <Button className="btn btn-secondary" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button className="btn" onClick={() => setOpen(false)}>
                Confirm
              </Button>
            </div>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
};

const frameworks = ['React', 'Vue', 'Svelte', 'Solid'];

const SelectScenario: React.FC = () => {
  const [value, setValue] = React.useState('React');
  return (
    <Listbox value={value} onChange={setValue}>
      <ListboxButton className="select-trigger" aria-label="Framework">
        {value}
        <span className="select-icon" aria-hidden="true">▾</span>
      </ListboxButton>
      {/* anchor portals + positions the popup; it renders role="listbox" of role="option". */}
      <ListboxOptions anchor="bottom start" className="select-options">
        {frameworks.map((f) => (
          <ListboxOption key={f} value={f} className="select-option">
            {f}
          </ListboxOption>
        ))}
      </ListboxOptions>
    </Listbox>
  );
};

const MenuScenario: React.FC = () => (
  <Menu>
    <MenuButton className="btn" data-testid="menu-trigger">
      Open menu
    </MenuButton>
    {/* MenuItems renders role="menu"; each MenuItem renders role="menuitem". Escape closes. */}
    <MenuItems anchor="bottom start" className="menu-items">
      <MenuItem as="button" className="menu-item">
        Profile
      </MenuItem>
      <MenuItem as="button" className="menu-item">
        Settings
      </MenuItem>
      <MenuItem as="button" className="menu-item">
        Log out
      </MenuItem>
    </MenuItems>
  </Menu>
);

const TabsScenario: React.FC = () => (
  <TabGroup className="tabs">
    <TabList className="tab-list" aria-label="Sections">
      <Tab className="tab">One</Tab>
      <Tab className="tab">Two</Tab>
      <Tab className="tab">Three</Tab>
    </TabList>
    <TabPanels className="tab-panels">
      <TabPanel className="tab-panel">Panel one</TabPanel>
      <TabPanel className="tab-panel">Panel two</TabPanel>
      <TabPanel className="tab-panel">Panel three</TabPanel>
    </TabPanels>
  </TabGroup>
);

const CheckboxScenario: React.FC = () => {
  const [checked, setChecked] = React.useState(true);
  const [enabled, setEnabled] = React.useState(true);
  return (
    <div className="control-stack">
      <div className="control-row">
        {/* Checkbox renders role="checkbox" + aria-checked. */}
        <Checkbox
          checked={checked}
          onChange={setChecked}
          aria-label="Accept terms"
          className="checkbox"
        >
          <svg className="checkbox-check" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M3 7.5L6 10.5L11 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Checkbox>
        <span>Accept terms (checkbox)</span>
      </div>
      <div className="control-row">
        {/* Switch renders role="switch" + aria-checked. */}
        <Switch
          checked={enabled}
          onChange={setEnabled}
          aria-label="Enable notifications"
          className="switch"
        >
          <span className="switch-thumb" />
        </Switch>
        <span>Enable notifications (switch)</span>
      </div>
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
