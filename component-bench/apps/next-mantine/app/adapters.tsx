'use client';

import React from 'react';
import { Button, Modal, Select, Menu, Tabs, Checkbox, Switch, Stack, Group } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';

function DialogDemo() {
  const [opened, { open, close }] = useDisclosure(false);
  return (
    <>
      <Button data-testid="dialog-trigger" onClick={open}>Open dialog</Button>
      <Modal opened={opened} onClose={close} title="Dialog title">
        <p>This is the modal body. Focus should be trapped here.</p>
        <Button data-testid="dialog-action">Confirm</Button>
      </Modal>
    </>
  );
}

export const ADAPTERS: Record<string, React.FC> = {
  button: () => (
    <Group>
      <Button>Primary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="subtle">Subtle</Button>
    </Group>
  ),
  dialog: DialogDemo,
  select: () => (
    <Select label="Framework" placeholder="Pick one" data={['React', 'Vue', 'Svelte', 'Solid']} />
  ),
  menu: () => (
    <Menu>
      <Menu.Target>
        <Button data-testid="menu-trigger">Open menu</Button>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Item>Profile</Menu.Item>
        <Menu.Item>Settings</Menu.Item>
        <Menu.Item>Log out</Menu.Item>
      </Menu.Dropdown>
    </Menu>
  ),
  tabs: () => (
    <Tabs defaultValue="a">
      <Tabs.List>
        <Tabs.Tab value="a">One</Tabs.Tab>
        <Tabs.Tab value="b">Two</Tabs.Tab>
        <Tabs.Tab value="c">Three</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="a">Panel one</Tabs.Panel>
      <Tabs.Panel value="b">Panel two</Tabs.Panel>
      <Tabs.Panel value="c">Panel three</Tabs.Panel>
    </Tabs>
  ),
  checkbox: () => (
    <Stack>
      <Checkbox label="Accept terms" defaultChecked />
      <Switch label="Enable notifications" defaultChecked />
    </Stack>
  ),
};
