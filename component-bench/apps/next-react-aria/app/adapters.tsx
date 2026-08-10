'use client';
import React from 'react';
import {
  Button, DialogTrigger, Modal, ModalOverlay, Dialog, Heading,
  Select, SelectValue, Popover, ListBox, ListBoxItem, Label,
  MenuTrigger, Menu, MenuItem,
  Tabs, TabList, Tab, TabPanel,
  Checkbox, Switch,
} from 'react-aria-components';

export const ADAPTERS: Record<string, React.FC> = {
  button: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      <Button>Primary</Button>
      <Button>Outline</Button>
      <Button>Text</Button>
    </div>
  ),
  dialog: () => (
    <DialogTrigger>
      <Button data-testid="dialog-trigger">Open dialog</Button>
      <ModalOverlay className="react-aria-ModalOverlay">
        <Modal className="react-aria-Modal">
          <Dialog>
            <Heading slot="title" className="react-aria-Heading">Dialog title</Heading>
            <p>This is the modal body. Focus should be trapped here.</p>
            <Button data-testid="dialog-action" slot="close">Confirm</Button>
          </Dialog>
        </Modal>
      </ModalOverlay>
    </DialogTrigger>
  ),
  select: () => (
    <Select defaultSelectedKey="react">
      <Label>Framework</Label>
      <Button><SelectValue /></Button>
      <Popover>
        <ListBox>
          <ListBoxItem id="react">React</ListBoxItem>
          <ListBoxItem id="vue">Vue</ListBoxItem>
          <ListBoxItem id="svelte">Svelte</ListBoxItem>
          <ListBoxItem id="solid">Solid</ListBoxItem>
        </ListBox>
      </Popover>
    </Select>
  ),
  menu: () => (
    <MenuTrigger>
      <Button data-testid="menu-trigger">Open menu</Button>
      <Popover>
        <Menu>
          <MenuItem>Profile</MenuItem>
          <MenuItem>Settings</MenuItem>
          <MenuItem>Log out</MenuItem>
        </Menu>
      </Popover>
    </MenuTrigger>
  ),
  tabs: () => (
    <Tabs>
      <TabList aria-label="Demo tabs">
        <Tab id="a">One</Tab>
        <Tab id="b">Two</Tab>
        <Tab id="c">Three</Tab>
      </TabList>
      <TabPanel id="a">Panel one</TabPanel>
      <TabPanel id="b">Panel two</TabPanel>
      <TabPanel id="c">Panel three</TabPanel>
    </Tabs>
  ),
  checkbox: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Checkbox defaultSelected><span className="box" aria-hidden="true" /> Accept terms</Checkbox>
      <Switch defaultSelected><span className="indicator" aria-hidden="true" /> Enable notifications</Switch>
    </div>
  ),
};
