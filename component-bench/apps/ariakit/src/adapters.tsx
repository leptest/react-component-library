import React from 'react';
import {
  Button,
  useDialogStore,
  Dialog,
  DialogDisclosure,
  DialogHeading,
  DialogDismiss,
  useSelectStore,
  Select,
  SelectPopover,
  SelectItem,
  useMenuStore,
  MenuButton,
  Menu,
  MenuItem,
  useTabStore,
  TabList,
  Tab,
  TabPanel,
  Checkbox,
} from '@ariakit/react';

// Ariakit is headless (no provider, ships no CSS). Each adapter uses the real
// store-hook API; contrast styling lives in index.css, targeting the ARIA roles
// and state data-attributes Ariakit applies to native elements.

const ButtonScenario: React.FC = () => (
  <div style={{ display: 'flex', gap: 12 }}>
    <Button className="ak-button">Primary</Button>
    <Button className="ak-button ak-button-secondary">Secondary</Button>
  </div>
);

const DialogScenario: React.FC = () => {
  const dialog = useDialogStore();
  return (
    <>
      {/* DialogDisclosure is the opener button; it registers itself as the
          disclosure element so focus returns here when the dialog closes. */}
      <DialogDisclosure store={dialog} className="ak-button" data-testid="dialog-trigger">
        Open dialog
      </DialogDisclosure>
      {/* modal (default) => aria-modal="true" + backdrop; hideOnEscape default true. */}
      <Dialog store={dialog}>
        <DialogHeading className="ak-heading">Confirm action</DialogHeading>
        <p>This is a modal dialog. Focus is trapped; press Escape or a button to dismiss it.</p>
        <div className="ak-dialog-actions">
          <DialogDismiss className="ak-button ak-button-secondary">Cancel</DialogDismiss>
          <DialogDismiss className="ak-button">Confirm</DialogDismiss>
        </div>
      </Dialog>
    </>
  );
};

const FRAMEWORKS = ['React', 'Vue', 'Svelte', 'Solid'];

const SelectScenario: React.FC = () => {
  const select = useSelectStore({ defaultValue: 'React' });
  return (
    <>
      <Select store={select} className="ak-select" aria-label="Framework" />
      {/* SelectPopover renders role="listbox"; SelectItem renders role="option". */}
      <SelectPopover store={select} gutter={4} sameWidth>
        {FRAMEWORKS.map((v) => (
          <SelectItem key={v} value={v} />
        ))}
      </SelectPopover>
    </>
  );
};

const MenuScenario: React.FC = () => {
  const menu = useMenuStore();
  return (
    <>
      {/* MenuButton is the disclosure; focus returns to it on close. */}
      <MenuButton store={menu} className="ak-button" data-testid="menu-trigger">
        Open menu
      </MenuButton>
      {/* Menu renders role="menu"; MenuItem renders role="menuitem". */}
      <Menu store={menu} gutter={4}>
        <MenuItem>Profile</MenuItem>
        <MenuItem>Settings</MenuItem>
        <MenuItem>Log out</MenuItem>
      </Menu>
    </>
  );
};

const TabsScenario: React.FC = () => {
  const tabs = useTabStore({ defaultSelectedId: 'tab-one' });
  return (
    <div>
      {/* TabList => role="tablist"; Tab => role="tab" + aria-selected. */}
      <TabList store={tabs} aria-label="Sections">
        <Tab id="tab-one">One</Tab>
        <Tab id="tab-two">Two</Tab>
        <Tab id="tab-three">Three</Tab>
      </TabList>
      <TabPanel store={tabs} tabId="tab-one">Panel one</TabPanel>
      <TabPanel store={tabs} tabId="tab-two">Panel two</TabPanel>
      <TabPanel store={tabs} tabId="tab-three">Panel three</TabPanel>
    </div>
  );
};

// Ariakit has no Switch component — render a native button with role="switch".
const SwitchButton: React.FC = () => {
  const [on, setOn] = React.useState(true);
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label="Enable notifications"
      className="ak-switch"
      onClick={() => setOn((v) => !v)}
    />
  );
};

const CheckboxScenario: React.FC = () => (
  <div className="ak-stack">
    <label className="ak-field">
      {/* Ariakit Checkbox renders <input type="checkbox"> => role="checkbox". */}
      <Checkbox className="ak-checkbox" defaultChecked />
      <span>Accept terms (checkbox)</span>
    </label>
    <label className="ak-field">
      <SwitchButton />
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
