import React from 'react';
import {
  Button,
  Dialog,
  Select,
  DropdownMenu,
  Tabs,
  Checkbox,
  Switch,
  Flex,
  Text,
} from '@radix-ui/themes';

// Radix Themes is a styled kit built on Radix Primitives. Each adapter uses the
// library's real compound API. The global stylesheet + <Theme> wrapper live in
// main.tsx, so no local index.css is needed.

// Dialog.Trigger applies `asChild` internally and requires a single element child,
// so data-testid goes on the <Button> that becomes the actual trigger button.
const DialogScenario: React.FC = () => (
  <Dialog.Root>
    <Dialog.Trigger>
      <Button data-testid="dialog-trigger">Open dialog</Button>
    </Dialog.Trigger>
    <Dialog.Content>
      <Dialog.Title>Confirm action</Dialog.Title>
      <Dialog.Description>
        This is a modal dialog. Press Escape or a button below to dismiss it.
      </Dialog.Description>
      <Flex gap="3" mt="4" justify="end">
        <Dialog.Close>
          <Button variant="soft" color="gray">Cancel</Button>
        </Dialog.Close>
        <Dialog.Close>
          <Button>Confirm</Button>
        </Dialog.Close>
      </Flex>
    </Dialog.Content>
  </Dialog.Root>
);

const SelectScenario: React.FC = () => (
  <Select.Root defaultValue="apple">
    <Select.Trigger aria-label="Fruit" placeholder="Pick a fruit…" />
    <Select.Content position="popper">
      <Select.Item value="apple">Apple</Select.Item>
      <Select.Item value="banana">Banana</Select.Item>
      <Select.Item value="cherry">Cherry</Select.Item>
      <Select.Item value="grape">Grape</Select.Item>
    </Select.Content>
  </Select.Root>
);

// DropdownMenu.Trigger also applies `asChild` internally and requires a single
// element child, so data-testid goes on the <Button>.
const MenuScenario: React.FC = () => (
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      <Button data-testid="menu-trigger">Open menu</Button>
    </DropdownMenu.Trigger>
    <DropdownMenu.Content>
      <DropdownMenu.Item>New file</DropdownMenu.Item>
      <DropdownMenu.Item>Open…</DropdownMenu.Item>
      <DropdownMenu.Separator />
      <DropdownMenu.Item>Save</DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
);

const TabsScenario: React.FC = () => (
  <Tabs.Root defaultValue="tab1">
    <Tabs.List aria-label="Sections">
      <Tabs.Trigger value="tab1">Account</Tabs.Trigger>
      <Tabs.Trigger value="tab2">Password</Tabs.Trigger>
      <Tabs.Trigger value="tab3">Settings</Tabs.Trigger>
    </Tabs.List>
    <Tabs.Content value="tab1"><Text as="p" mt="3">Account panel content.</Text></Tabs.Content>
    <Tabs.Content value="tab2"><Text as="p" mt="3">Password panel content.</Text></Tabs.Content>
    <Tabs.Content value="tab3"><Text as="p" mt="3">Settings panel content.</Text></Tabs.Content>
  </Tabs.Root>
);

const CheckboxScenario: React.FC = () => (
  <Flex direction="column" gap="3" align="start">
    <Text as="label" size="2">
      <Flex gap="2" align="center">
        <Checkbox defaultChecked />
        Accept terms (checkbox)
      </Flex>
    </Text>
    <Text as="label" size="2">
      <Flex gap="2" align="center">
        <Switch defaultChecked />
        Enable notifications (switch)
      </Flex>
    </Text>
  </Flex>
);

export const ADAPTERS: Record<string, React.FC> = {
  button: () => (
    <Flex gap="3">
      <Button>Primary</Button>
      <Button variant="soft">Soft</Button>
      <Button variant="outline">Outline</Button>
    </Flex>
  ),
  dialog: DialogScenario,
  select: SelectScenario,
  menu: MenuScenario,
  tabs: TabsScenario,
  checkbox: CheckboxScenario,
};
