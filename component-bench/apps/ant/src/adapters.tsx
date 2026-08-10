import React from 'react';
import { Button, Modal, Select, Dropdown, Tabs, Checkbox, Switch } from 'antd';
import type { MenuProps } from 'antd';

function DialogDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button type="primary" data-testid="dialog-trigger" onClick={() => setOpen(true)}>
        Open dialog
      </Button>
      <Modal
        title="Dialog title"
        open={open}
        onOk={() => setOpen(false)}
        onCancel={() => setOpen(false)}
        okText="Confirm"
        cancelText="Cancel"
      >
        <p>This is the modal body. Focus should be trapped here and Escape should close it.</p>
      </Modal>
    </>
  );
}

const menuItems: MenuProps['items'] = [
  { key: 'profile', label: 'Profile' },
  { key: 'settings', label: 'Settings' },
  { key: 'logout', label: 'Log out' },
];

export const ADAPTERS: Record<string, React.FC> = {
  button: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      <Button type="primary">Primary</Button>
      <Button>Default</Button>
      <Button type="text">Text</Button>
    </div>
  ),
  dialog: () => <DialogDemo />,
  select: () => (
    <Select
      defaultValue="react"
      style={{ width: 220 }}
      aria-label="Framework"
      options={[
        { value: 'react', label: 'React' },
        { value: 'vue', label: 'Vue' },
        { value: 'svelte', label: 'Svelte' },
        { value: 'solid', label: 'Solid' },
      ]}
    />
  ),
  menu: () => (
    <Dropdown menu={{ items: menuItems }} trigger={['click']}>
      <Button data-testid="menu-trigger">Open menu</Button>
    </Dropdown>
  ),
  tabs: () => (
    <Tabs
      defaultActiveKey="a"
      items={[
        { key: 'a', label: 'One', children: 'Panel one' },
        { key: 'b', label: 'Two', children: 'Panel two' },
        { key: 'c', label: 'Three', children: 'Panel three' },
      ]}
    />
  ),
  checkbox: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
      <Checkbox defaultChecked>Accept terms</Checkbox>
      <Switch defaultChecked aria-label="Enable notifications" />
    </div>
  ),
};
