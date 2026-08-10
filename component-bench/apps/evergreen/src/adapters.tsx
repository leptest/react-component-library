import React from 'react';
import { Button, Dialog, Popover, Menu, Pane, Tab, Tablist, Checkbox, Position } from 'evergreen-ui';

// Evergreen UI is a styled kit (CSS-in-JS via ui-box) with no provider. Each adapter
// uses Evergreen's real API. Two spots need explicit ARIA to meet the bench's hard
// requirements that Evergreen does not satisfy out of the box:
//   * Dialog: role="dialog" is built in, but aria-modal is not — we add it via containerProps.
//   * Select: Evergreen's <SelectMenu> renders its options as TableRow <div>s WITHOUT
//     role="option", so we compose a listbox from <Popover> + role="option" panes instead.
//   * Switch: Evergreen's <Switch> renders <input type="checkbox"> (role=checkbox), not
//     role="switch", so we render a native switch button per the requirement.

const ButtonScenario: React.FC = () => (
  <div style={{ display: 'flex', gap: 12 }}>
    <Button appearance="primary">Primary</Button>
    <Button>Default</Button>
    <Button appearance="minimal">Minimal</Button>
  </div>
);

const DialogScenario: React.FC = () => {
  const [isShown, setIsShown] = React.useState(false);
  return (
    <>
      <Button appearance="primary" data-testid="dialog-trigger" onClick={() => setIsShown(true)}>
        Open dialog
      </Button>
      <Dialog
        isShown={isShown}
        title="Dialog title"
        confirmLabel="Confirm"
        onCloseComplete={() => setIsShown(false)}
        // Evergreen sets role="dialog" on this container; spread aria-modal onto it too.
        containerProps={{ 'aria-modal': true }}
      >
        This is the modal body. Focus is moved inside, Escape closes it, and focus
        returns to the trigger.
      </Dialog>
    </>
  );
};

const FRUITS = ['Apple', 'Banana', 'Cherry', 'Grape'];

const SelectScenario: React.FC = () => {
  const [selected, setSelected] = React.useState('Apple');
  return (
    <Popover
      position={Position.BOTTOM_LEFT}
      content={({ close }) => (
        <Pane role="listbox" aria-label="Fruit" minWidth={200} padding={4}>
          {FRUITS.map((fruit) => (
            <Pane
              key={fruit}
              role="option"
              aria-selected={fruit === selected}
              tabIndex={0}
              paddingX={12}
              paddingY={8}
              cursor="pointer"
              color="#101840"
              background={fruit === selected ? 'tint2' : undefined}
              onClick={() => {
                setSelected(fruit);
                close();
              }}
              onKeyDown={(e: React.KeyboardEvent) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelected(fruit);
                  close();
                }
              }}
            >
              {fruit}
            </Pane>
          ))}
        </Pane>
      )}
    >
      {/* Popover clones this button with aria-haspopup + aria-expanded and toggles it. */}
      <Button>{selected}</Button>
    </Popover>
  );
};

const MenuScenario: React.FC = () => (
  <Popover
    position={Position.BOTTOM_LEFT}
    content={({ close }) => (
      <Menu>
        <Menu.Item onSelect={close}>Profile</Menu.Item>
        <Menu.Item onSelect={close}>Settings</Menu.Item>
        <Menu.Divider />
        <Menu.Item onSelect={close} intent="danger">
          Log out
        </Menu.Item>
      </Menu>
    )}
  >
    <Button data-testid="menu-trigger">Open menu</Button>
  </Popover>
);

const TAB_ITEMS = ['One', 'Two', 'Three'];

const TabsScenario: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  return (
    <Pane>
      <Tablist marginBottom={16}>
        {TAB_ITEMS.map((tab, index) => (
          <Tab
            key={tab}
            id={tab}
            isSelected={index === selectedIndex}
            onSelect={() => setSelectedIndex(index)}
            aria-controls={`panel-${tab}`}
          >
            {tab}
          </Tab>
        ))}
      </Tablist>
      <Pane padding={16} background="tint1">
        {TAB_ITEMS.map((tab, index) => (
          <Pane
            key={tab}
            id={`panel-${tab}`}
            role="tabpanel"
            aria-labelledby={tab}
            aria-hidden={index !== selectedIndex}
            display={index === selectedIndex ? 'block' : 'none'}
          >
            Panel {tab} content.
          </Pane>
        ))}
      </Pane>
    </Pane>
  );
};

const CheckboxScenario: React.FC = () => {
  const [checked, setChecked] = React.useState(true);
  const [on, setOn] = React.useState(true);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
      <Checkbox
        label="Accept terms"
        checked={checked}
        onChange={(e) => setChecked(e.target.checked)}
      />
      {/* Evergreen's <Switch> exposes role=checkbox, not role=switch, so render a
          native switch button to satisfy the role="switch" requirement. */}
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label="Enable notifications"
        onClick={() => setOn((v) => !v)}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          border: '1px solid #c1c4d6',
          borderRadius: 999,
          padding: '4px 10px',
          background: on ? '#3366ff' : '#ffffff',
          color: on ? '#ffffff' : '#101840',
          font: 'inherit',
          cursor: 'pointer',
        }}
      >
        <span
          aria-hidden="true"
          style={{
            width: 16,
            height: 16,
            borderRadius: '50%',
            background: on ? '#ffffff' : '#8f95b2',
            display: 'inline-block',
          }}
        />
        Enable notifications
      </button>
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
