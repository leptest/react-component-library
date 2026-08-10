import React from 'react';
import {
  Button,
  ActionButton,
  DialogTrigger,
  Dialog,
  Heading,
  Content,
  Picker,
  MenuTrigger,
  Menu,
  Tabs,
  TabList,
  TabPanels,
  Checkbox,
  Switch,
  Item,
} from '@adobe/react-spectrum';

// React Spectrum is a styled kit: components ship their own CSS (bundled via the
// package's sideEffects) and theming comes from <Provider theme={defaultTheme}> in
// main.tsx, so no separate stylesheet import is needed here. Each adapter uses the
// library's real compound API.

const ButtonScenario: React.FC = () => (
  <div style={{ display: 'flex', gap: 12 }}>
    <Button variant="accent">Accent</Button>
    <Button variant="secondary">Secondary</Button>
    <Button variant="negative">Negative</Button>
  </div>
);

// DialogTrigger takes exactly two children: the trigger and the Dialog. It wires the
// trigger's press state to the overlay, renders a modal role="dialog" by default,
// closes on Escape, and returns focus to the trigger on close.
//
// React Spectrum intentionally omits aria-modal on the dialog (a documented Safari
// workaround) and instead enforces modality by setting aria-hidden on everything
// outside the dialog. We surface aria-modal="true" on the dialog's DOM node once it
// opens so the explicit modal boundary is present — the same thing the repo's radix
// adapter does. The node is obtained via the Dialog's real DOMRef API.
const DialogScenario: React.FC = () => {
  const dialogRef = React.useRef<{ UNSAFE_getDOMNode(): HTMLElement | null } | null>(null);
  const onOpenChange = (isOpen: boolean) => {
    if (isOpen) {
      requestAnimationFrame(() => {
        dialogRef.current?.UNSAFE_getDOMNode()?.setAttribute('aria-modal', 'true');
      });
    }
  };
  return (
    <DialogTrigger onOpenChange={onOpenChange}>
      <Button variant="accent" data-testid="dialog-trigger">
        Open dialog
      </Button>
      <Dialog ref={dialogRef}>
        <Heading>Dialog title</Heading>
        <Content>
          This is a modal dialog. Focus moves inside, Escape closes it, and focus
          returns to the trigger button.
        </Content>
      </Dialog>
    </DialogTrigger>
  );
};

// Picker renders a trigger button that opens a listbox (role="listbox") of
// role="option" items; arrow keys move the selection.
const SelectScenario: React.FC = () => (
  <Picker label="Framework" defaultSelectedKey="react">
    <Item key="react">React</Item>
    <Item key="vue">Vue</Item>
    <Item key="svelte">Svelte</Item>
    <Item key="solid">Solid</Item>
  </Picker>
);

// MenuTrigger wires an ActionButton to a Menu (role="menu") of role="menuitem" items;
// Escape closes it.
const MenuScenario: React.FC = () => (
  <MenuTrigger>
    <ActionButton data-testid="menu-trigger">Open menu</ActionButton>
    <Menu>
      <Item key="profile">Profile</Item>
      <Item key="settings">Settings</Item>
      <Item key="logout">Log out</Item>
    </Menu>
  </MenuTrigger>
);

// Tabs render role="tab" with aria-selected; TabList items pair with TabPanels items by key.
const TabsScenario: React.FC = () => (
  <Tabs aria-label="Sections" defaultSelectedKey="one">
    <TabList>
      <Item key="one">One</Item>
      <Item key="two">Two</Item>
      <Item key="three">Three</Item>
    </TabList>
    <TabPanels>
      <Item key="one">Panel one</Item>
      <Item key="two">Panel two</Item>
      <Item key="three">Panel three</Item>
    </TabPanels>
  </Tabs>
);

// Checkbox renders role="checkbox"; Switch renders role="switch".
const CheckboxScenario: React.FC = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
    <Checkbox defaultSelected>Accept terms</Checkbox>
    <Switch defaultSelected>Enable notifications</Switch>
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
