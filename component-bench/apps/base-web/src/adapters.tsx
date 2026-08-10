import React from 'react';
import { Button, KIND } from 'baseui/button';
import { Modal, ModalHeader, ModalBody, ModalFooter, ModalButton, ROLE } from 'baseui/modal';
import { Select, type Value } from 'baseui/select';
import { StatefulMenu } from 'baseui/menu';
import { StatefulPopover, TRIGGER_TYPE, PLACEMENT } from 'baseui/popover';
import { Tabs, Tab } from 'baseui/tabs';
import { Checkbox, STYLE_TYPE } from 'baseui/checkbox';

// Base Web (baseui) real API. Components are styled via Styletron (see main.tsx);
// there is no separate stylesheet. Where the library's native ARIA role differs from
// the scenario contract, we retarget it through baseui's `overrides` prop.

const ButtonScenario: React.FC = () => (
  <div style={{ display: 'flex', gap: 12 }}>
    <Button>Primary</Button>
    <Button kind={KIND.secondary}>Secondary</Button>
    <Button kind={KIND.tertiary}>Tertiary</Button>
  </div>
);

// Modal: role="dialog" + aria-modal by default; closeable => Escape calls onClose;
// returnFocus (default true) restores focus to the trigger; autoFocus moves focus in.
const DialogScenario: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  return (
    <>
      <Button data-testid="dialog-trigger" onClick={() => setIsOpen(true)}>
        Open dialog
      </Button>
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        closeable
        autoFocus
        role={ROLE.dialog}
      >
        <ModalHeader>Dialog title</ModalHeader>
        <ModalBody>
          This is the modal body. Focus is trapped here and Escape closes the dialog.
        </ModalBody>
        <ModalFooter>
          <ModalButton kind={KIND.tertiary} onClick={() => setIsOpen(false)}>
            Cancel
          </ModalButton>
          <ModalButton onClick={() => setIsOpen(false)}>Confirm</ModalButton>
        </ModalFooter>
      </Modal>
    </>
  );
};

// Select: baseui renders its dropdown options with role="option" natively.
const SELECT_OPTIONS = [
  { id: 'react', label: 'React' },
  { id: 'vue', label: 'Vue' },
  { id: 'svelte', label: 'Svelte' },
  { id: 'solid', label: 'Solid' },
];

const SelectScenario: React.FC = () => {
  const [value, setValue] = React.useState<Value>([SELECT_OPTIONS[0]]);
  return (
    <div style={{ maxWidth: 260 }}>
      <Select
        aria-label="Framework"
        options={SELECT_OPTIONS}
        labelKey="label"
        valueKey="id"
        value={value}
        searchable={false}
        clearable={false}
        onChange={(params) => setValue(params.value)}
      />
    </div>
  );
};

// Menu: a StatefulMenu inside a StatefulPopover (dismissOnEsc + click trigger by default).
// baseui's Menu natively uses role="listbox"/role="option"; override both to
// role="menu"/role="menuitem" (override props win — they spread after the hardcoded role).
const MENU_ITEMS = [{ label: 'Profile' }, { label: 'Settings' }, { label: 'Log out' }];

const MenuScenario: React.FC = () => (
  <StatefulPopover
    placement={PLACEMENT.bottomLeft}
    triggerType={TRIGGER_TYPE.click}
    content={({ close }) => (
      <StatefulMenu
        items={MENU_ITEMS}
        onItemSelect={() => close()}
        overrides={{
          List: { props: { role: 'menu', 'aria-label': 'Actions' } },
          Option: { props: { role: 'menuitem', 'aria-selected': undefined } },
        }}
      />
    )}
  >
    <Button data-testid="menu-trigger">Open menu</Button>
  </StatefulPopover>
);

// Tabs: baseui Tab renders role="tab" + aria-selected; tab keys are index strings.
const TabsScenario: React.FC = () => {
  const [activeKey, setActiveKey] = React.useState<React.Key>('0');
  return (
    <Tabs activeKey={activeKey} onChange={({ activeKey }) => setActiveKey(activeKey)}>
      <Tab title="One">Panel one</Tab>
      <Tab title="Two">Panel two</Tab>
      <Tab title="Three">Panel three</Tab>
    </Tabs>
  );
};

// Checkbox scenario: a real Checkbox (role="checkbox") plus a toggle-styled Checkbox
// retargeted to role="switch" (baseui has no dedicated Switch; the native input's
// checked state supplies aria-checked).
const CheckboxScenario: React.FC = () => {
  const [checked, setChecked] = React.useState(true);
  const [on, setOn] = React.useState(true);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}>
      <Checkbox checked={checked} onChange={(e) => setChecked(e.currentTarget.checked)}>
        Accept terms
      </Checkbox>
      <Checkbox
        checked={on}
        onChange={(e) => setOn(e.currentTarget.checked)}
        checkmarkType={STYLE_TYPE.toggle_round}
        overrides={{ Input: { props: { role: 'switch' } } }}
      >
        Enable notifications
      </Checkbox>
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
