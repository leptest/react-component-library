import React from 'react';
import {
  Button,
  Dialog,
  Select,
  Menu,
  Tabs,
  Checkbox,
  Switch,
  Portal,
  createListCollection,
} from '@chakra-ui/react';

/* button */
const ButtonAdapter: React.FC = () => (
  <Button onClick={() => { /* no-op */ }}>Click me</Button>
);

/* dialog */
const DialogAdapter: React.FC = () => (
  <Dialog.Root>
    <Dialog.Trigger asChild>
      <Button data-testid="dialog-trigger" variant="outline">
        Open Dialog
      </Button>
    </Dialog.Trigger>
    <Portal>
      <Dialog.Backdrop />
      <Dialog.Positioner>
        <Dialog.Content>
          <Dialog.Header>
            <Dialog.Title>Dialog Title</Dialog.Title>
          </Dialog.Header>
          <Dialog.Body>
            <p>This is a modal dialog. Press Escape to close it.</p>
          </Dialog.Body>
          <Dialog.Footer>
            <Dialog.CloseTrigger asChild>
              <Button variant="outline">Close</Button>
            </Dialog.CloseTrigger>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog.Positioner>
    </Portal>
  </Dialog.Root>
);

/* select */
const frameworks = createListCollection({
  items: [
    { label: 'React.js', value: 'react' },
    { label: 'Vue.js', value: 'vue' },
    { label: 'Angular', value: 'angular' },
    { label: 'Svelte', value: 'svelte' },
  ],
});

const SelectAdapter: React.FC = () => (
  <Select.Root collection={frameworks} width="320px">
    <Select.HiddenSelect />
    <Select.Label>Select framework</Select.Label>
    <Select.Control>
      <Select.Trigger>
        <Select.ValueText placeholder="Select framework" />
      </Select.Trigger>
      <Select.IndicatorGroup>
        <Select.Indicator />
      </Select.IndicatorGroup>
    </Select.Control>
    <Portal>
      <Select.Positioner>
        <Select.Content>
          {frameworks.items.map((framework) => (
            <Select.Item item={framework} key={framework.value}>
              {framework.label}
              <Select.ItemIndicator />
            </Select.Item>
          ))}
        </Select.Content>
      </Select.Positioner>
    </Portal>
  </Select.Root>
);

/* menu */
const MenuAdapter: React.FC = () => (
  <Menu.Root>
    <Menu.Trigger asChild>
      <Button data-testid="menu-trigger" variant="outline">
        Open Menu
      </Button>
    </Menu.Trigger>
    <Portal>
      <Menu.Positioner>
        <Menu.Content>
          <Menu.Item value="new-txt">New Text File</Menu.Item>
          <Menu.Item value="new-file">New File...</Menu.Item>
          <Menu.Item value="new-win">New Window</Menu.Item>
          <Menu.Item value="export">Export</Menu.Item>
        </Menu.Content>
      </Menu.Positioner>
    </Portal>
  </Menu.Root>
);

/* tabs */
const TabsAdapter: React.FC = () => (
  <Tabs.Root defaultValue="members">
    <Tabs.List>
      <Tabs.Trigger value="members">Members</Tabs.Trigger>
      <Tabs.Trigger value="projects">Projects</Tabs.Trigger>
      <Tabs.Trigger value="tasks">Tasks</Tabs.Trigger>
    </Tabs.List>
    <Tabs.Content value="members">Manage your team members</Tabs.Content>
    <Tabs.Content value="projects">Manage your projects</Tabs.Content>
    <Tabs.Content value="tasks">Manage your tasks</Tabs.Content>
  </Tabs.Root>
);

/* checkbox & switch */
const CheckboxAdapter: React.FC = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
    <Checkbox.Root defaultChecked>
      <Checkbox.HiddenInput />
      <Checkbox.Control />
      <Checkbox.Label>Accept terms and conditions</Checkbox.Label>
    </Checkbox.Root>
    <Switch.Root>
      <Switch.HiddenInput />
      <Switch.Control>
        <Switch.Thumb />
      </Switch.Control>
      <Switch.Label>Enable notifications</Switch.Label>
    </Switch.Root>
  </div>
);

export const ADAPTERS: Record<string, React.FC> = {
  button: ButtonAdapter,
  dialog: DialogAdapter,
  select: SelectAdapter,
  menu: MenuAdapter,
  tabs: TabsAdapter,
  checkbox: CheckboxAdapter,
};
