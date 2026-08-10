import React from 'react';
import {
  Button,
  Modal,
  Dropdown,
  OverflowMenu,
  OverflowMenuItem,
  Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  Checkbox,
  Toggle,
} from '@carbon/react';

// Carbon (IBM) is a fully-styled enterprise kit. Global styles come from
// '@carbon/styles/css/styles.css' (imported in main.tsx); no provider is required.
// Each adapter uses Carbon's real component API and satisfies the interaction/role
// contract the audit asserts.

const ButtonScenario: React.FC = () => (
  <div style={{ display: 'flex', gap: 12 }}>
    <Button kind="primary">Primary</Button>
    <Button kind="secondary">Secondary</Button>
    <Button kind="tertiary">Tertiary</Button>
  </div>
);

const DialogScenario: React.FC = () => {
  const [open, setOpen] = React.useState(false);
  // launcherButtonRef returns focus to the trigger when the Modal closes.
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button
        ref={triggerRef}
        data-testid="dialog-trigger"
        onClick={() => setOpen(true)}
      >
        Open dialog
      </Button>
      <Modal
        open={open}
        onRequestClose={() => setOpen(false)}
        onRequestSubmit={() => setOpen(false)}
        modalHeading="Confirm action"
        modalLabel="Account"
        primaryButtonText="Confirm"
        secondaryButtonText="Cancel"
        launcherButtonRef={triggerRef}
      >
        <p>
          This is a modal dialog. Focus is trapped here; press Escape or a footer
          button to dismiss it and focus returns to the trigger.
        </p>
      </Modal>
    </>
  );
};

const dropdownItems = [
  { id: 'react', label: 'React' },
  { id: 'vue', label: 'Vue' },
  { id: 'svelte', label: 'Svelte' },
  { id: 'solid', label: 'Solid' },
];

const SelectScenario: React.FC = () => (
  <div style={{ maxWidth: 320 }}>
    <Dropdown
      id="framework"
      titleText="Framework"
      label="Choose a framework"
      items={dropdownItems}
      itemToString={(item) => (item ? item.label : '')}
      initialSelectedItem={dropdownItems[0]}
    />
  </div>
);

const MenuScenario: React.FC = () => (
  <OverflowMenu aria-label="Open menu" data-testid="menu-trigger">
    <OverflowMenuItem itemText="Profile" />
    <OverflowMenuItem itemText="Settings" />
    <OverflowMenuItem itemText="Log out" />
  </OverflowMenu>
);

const TabsScenario: React.FC = () => (
  <Tabs>
    <TabList aria-label="Sections">
      <Tab>One</Tab>
      <Tab>Two</Tab>
      <Tab>Three</Tab>
    </TabList>
    <TabPanels>
      <TabPanel>Panel one</TabPanel>
      <TabPanel>Panel two</TabPanel>
      <TabPanel>Panel three</TabPanel>
    </TabPanels>
  </Tabs>
);

const CheckboxScenario: React.FC = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}>
    <Checkbox id="accept-terms" labelText="Accept terms" defaultChecked />
    {/* Carbon's Toggle renders a <button role="switch"> with aria-checked. */}
    <Toggle id="notifications" aria-label="Enable notifications" labelText="Enable notifications" defaultToggled />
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
