import React from 'react';
import {
  Button,
  Dialog,
  DialogTrigger,
  DialogSurface,
  DialogBody,
  DialogTitle,
  DialogContent,
  DialogActions,
  Dropdown,
  Option,
  Menu,
  MenuTrigger,
  MenuPopover,
  MenuList,
  MenuItem,
  TabList,
  Tab,
  Checkbox,
  Switch,
} from '@fluentui/react-components';

// Fluent UI v9 (@fluentui/react-components) is a styled kit. Styles are injected at
// runtime by Griffel via <FluentProvider theme={webLightTheme}> (see main.tsx), so no
// stylesheet import is required. Each adapter uses the library's real compound API.

const ButtonScenario: React.FC = () => (
  <div style={{ display: 'flex', gap: 12 }}>
    <Button appearance="primary">Primary</Button>
    <Button>Default</Button>
    <Button appearance="subtle">Subtle</Button>
  </div>
);

// Dialog: modal DialogSurface renders role="dialog" + aria-modal, traps focus, closes
// on Escape and returns focus to the trigger. DialogTrigger clones the Button and needs
// disableButtonEnhancement so our data-testid stays on the rendered <button>.
const DialogScenario: React.FC = () => (
  <Dialog>
    <DialogTrigger disableButtonEnhancement>
      <Button appearance="primary" data-testid="dialog-trigger">Open dialog</Button>
    </DialogTrigger>
    <DialogSurface>
      <DialogBody>
        <DialogTitle>Confirm action</DialogTitle>
        <DialogContent>
          This is a modal dialog. Focus is trapped here; press Escape or Cancel to close it
          and focus returns to the trigger.
        </DialogContent>
        <DialogActions>
          <DialogTrigger disableButtonEnhancement action="close">
            <Button appearance="secondary">Cancel</Button>
          </DialogTrigger>
          <DialogTrigger disableButtonEnhancement action="close">
            <Button appearance="primary">Confirm</Button>
          </DialogTrigger>
        </DialogActions>
      </DialogBody>
    </DialogSurface>
  </Dialog>
);

// Dropdown: opens a listbox popup whose Option children render role="option".
const SelectScenario: React.FC = () => (
  <Dropdown
    aria-label="Framework"
    placeholder="Pick a framework"
    defaultValue="React"
    defaultSelectedOptions={['react']}
    style={{ minWidth: 220 }}
  >
    <Option value="react">React</Option>
    <Option value="vue">Vue</Option>
    <Option value="svelte">Svelte</Option>
    <Option value="solid">Solid</Option>
  </Dropdown>
);

// Menu: MenuList renders role="menu"; MenuItem renders role="menuitem". Escape closes.
const MenuScenario: React.FC = () => (
  <Menu>
    <MenuTrigger disableButtonEnhancement>
      <Button data-testid="menu-trigger">Open menu</Button>
    </MenuTrigger>
    <MenuPopover>
      <MenuList>
        <MenuItem>Profile</MenuItem>
        <MenuItem>Settings</MenuItem>
        <MenuItem>Log out</MenuItem>
      </MenuList>
    </MenuPopover>
  </Menu>
);

// TabList/Tab: each Tab renders role="tab" with aria-selected on the active one.
const TabsScenario: React.FC = () => {
  const [selected, setSelected] = React.useState('a');
  return (
    <div>
      <TabList selectedValue={selected} onTabSelect={(_e, d) => setSelected(String(d.value))}>
        <Tab value="a">One</Tab>
        <Tab value="b">Two</Tab>
        <Tab value="c">Three</Tab>
      </TabList>
      <div style={{ padding: '12px 4px' }}>
        {selected === 'a' && <p>Panel one</p>}
        {selected === 'b' && <p>Panel two</p>}
        {selected === 'c' && <p>Panel three</p>}
      </div>
    </div>
  );
};

// Checkbox renders role="checkbox"; Switch renders role="switch".
const CheckboxScenario: React.FC = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
    <Checkbox defaultChecked label="Accept terms" />
    <Switch defaultChecked label="Enable notifications" />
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
