import React from 'react';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { Dropdown } from 'primereact/dropdown';
import { Menu } from 'primereact/menu';
import { TabView, TabPanel } from 'primereact/tabview';
import { Checkbox } from 'primereact/checkbox';
import { InputSwitch } from 'primereact/inputswitch';

// PrimeReact is a styled enterprise kit. Each adapter uses the library's real API;
// theme + core stylesheets are imported in main.tsx (no index.css needed).

function DialogDemo() {
  const [visible, setVisible] = React.useState(false);
  return (
    <>
      <Button label="Open dialog" data-testid="dialog-trigger" onClick={() => setVisible(true)} />
      <Dialog
        header="Dialog title"
        visible={visible}
        onHide={() => setVisible(false)}
        style={{ width: '30rem' }}
      >
        <p>This is the modal body. Focus is trapped here and Escape closes it, returning focus to the trigger.</p>
      </Dialog>
    </>
  );
}

function MenuDemo() {
  const menu = React.useRef<Menu>(null);
  const items = [
    { label: 'Profile' },
    { label: 'Settings' },
    { label: 'Log out' },
  ];
  return (
    <>
      <Button label="Open menu" data-testid="menu-trigger" onClick={(e) => menu.current?.toggle(e)} />
      <Menu model={items} popup ref={menu} />
    </>
  );
}

function SelectDemo() {
  const [value, setValue] = React.useState('react');
  const options = [
    { label: 'React', value: 'react' },
    { label: 'Vue', value: 'vue' },
    { label: 'Svelte', value: 'svelte' },
    { label: 'Solid', value: 'solid' },
  ];
  return (
    <Dropdown
      value={value}
      onChange={(e) => setValue(e.value)}
      options={options}
      optionLabel="label"
      placeholder="Select a framework"
      aria-label="Framework"
      style={{ width: 220 }}
    />
  );
}

function TabsDemo() {
  return (
    <TabView>
      <TabPanel header="One">Panel one</TabPanel>
      <TabPanel header="Two">Panel two</TabPanel>
      <TabPanel header="Three">Panel three</TabPanel>
    </TabView>
  );
}

function CheckboxDemo() {
  const [checked, setChecked] = React.useState(true);
  const [on, setOn] = React.useState(true);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
      <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
        <Checkbox inputId="cb1" checked={checked} onChange={(e) => setChecked(!!e.checked)} />
        <span>Accept terms</span>
      </label>
      <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
        <InputSwitch inputId="sw1" checked={on} onChange={(e) => setOn(e.value)} />
        <span>Enable notifications</span>
      </label>
    </div>
  );
}

export const ADAPTERS: Record<string, React.FC> = {
  button: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      <Button label="Primary" />
      <Button label="Secondary" severity="secondary" />
      <Button label="Text" text />
    </div>
  ),
  dialog: DialogDemo,
  select: SelectDemo,
  menu: MenuDemo,
  tabs: TabsDemo,
  checkbox: CheckboxDemo,
};
