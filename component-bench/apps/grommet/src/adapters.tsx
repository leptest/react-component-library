import React from 'react';
import { Box, Button, Layer, Heading, Select, Menu, Tabs, Tab, CheckBox } from 'grommet';

// Grommet is a styled kit (styled-components v6), so styling ships with the
// components — no separate stylesheet import and no index.css needed. Each adapter
// uses Grommet's real API; the interaction roles are provided natively except for
// two spots the audit requires and Grommet does not emit on its own:
//   1. <Layer> has no role/aria-modal — we forward role="dialog" aria-modal="true"
//      as props; Grommet spreads unknown props onto the Layer's content container
//      (StyledContainer), which is also where it moves focus on open, so the dialog
//      gets a single role="dialog" that contains the focused element.
//   2. Grommet has no Switch primitive (CheckBox `toggle` stays role="checkbox"),
//      so the switch is a plain <button role="switch" aria-checked>.

const ButtonScenario: React.FC = () => (
  <Box direction="row" gap="small">
    <Button label="Primary" primary />
    <Button label="Secondary" secondary />
    <Button label="Default" />
  </Box>
);

const DialogScenario: React.FC = () => {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button
        label="Open dialog"
        primary
        data-testid="dialog-trigger"
        onClick={() => setOpen(true)}
      />
      {open && (
        <Layer
          onEsc={() => setOpen(false)}
          onClickOutside={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Dialog title"
        >
          <Box pad="medium" gap="small" width="medium">
            <Heading level={2} margin="none">Dialog title</Heading>
            <p style={{ margin: 0 }}>
              This is the modal body. Focus is trapped here and Escape should close it.
            </p>
            <Button label="Close" primary alignSelf="start" onClick={() => setOpen(false)} />
          </Box>
        </Layer>
      )}
    </>
  );
};

const SelectScenario: React.FC = () => {
  const [value, setValue] = React.useState('React');
  return (
    <Box width="medium">
      <Select
        a11yTitle="Framework"
        options={['React', 'Vue', 'Svelte', 'Solid']}
        value={value}
        onChange={({ option }) => setValue(option)}
      />
    </Box>
  );
};

const MenuScenario: React.FC = () => (
  <Menu
    data-testid="menu-trigger"
    label="Open menu"
    items={[
      { label: 'Profile', onClick: () => {} },
      { label: 'Settings', onClick: () => {} },
      { label: 'Log out', onClick: () => {} },
    ]}
  />
);

const TabsScenario: React.FC = () => (
  <Tabs>
    <Tab title="One"><Box pad="small">Panel one</Box></Tab>
    <Tab title="Two"><Box pad="small">Panel two</Box></Tab>
    <Tab title="Three"><Box pad="small">Panel three</Box></Tab>
  </Tabs>
);

const CheckboxScenario: React.FC = () => {
  const [checked, setChecked] = React.useState(true);
  const [on, setOn] = React.useState(true);
  return (
    <Box gap="medium" align="start">
      <CheckBox
        label="Accept terms"
        checked={checked}
        onChange={(e) => setChecked(e.target.checked)}
      />
      {/* Grommet has no Switch; render an accessible role="switch" button. */}
      <button
        type="button"
        role="switch"
        aria-checked={on}
        onClick={() => setOn((v) => !v)}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          font: 'inherit',
          color: '#111827',
          background: '#ffffff',
          border: '1px solid #6b7280',
          borderRadius: 6,
          padding: '6px 12px',
          cursor: 'pointer',
        }}
      >
        <span
          aria-hidden="true"
          style={{
            width: 34,
            height: 20,
            borderRadius: 999,
            background: on ? '#1f5fd0' : '#cbd5e1',
            position: 'relative',
            transition: 'background .15s',
          }}
        >
          <span
            style={{
              position: 'absolute',
              top: 2,
              left: on ? 16 : 2,
              width: 16,
              height: 16,
              borderRadius: '50%',
              background: '#ffffff',
              transition: 'left .15s',
            }}
          />
        </span>
        Enable notifications
      </button>
    </Box>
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
