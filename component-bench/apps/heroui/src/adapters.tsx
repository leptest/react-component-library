import React from 'react';
import {
  Button,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
  Select,
  SelectItem,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Tabs,
  Tab,
  Checkbox,
  Switch,
} from '@heroui/react';

/** button: renders a native <button> (role=button), keyboard-activatable. */
function ButtonAdapter() {
  const [count, setCount] = React.useState(0);
  return (
    <Button color="primary" onPress={() => setCount((c) => c + 1)}>
      Clicked {count} times
    </Button>
  );
}

/**
 * dialog: trigger carries data-testid="dialog-trigger"; Modal opens a
 * role="dialog" aria-modal="true" overlay; Escape closes; focus returns to
 * the trigger on close (handled by HeroUI's react-aria overlay).
 */
function DialogAdapter() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  return (
    <>
      <Button color="primary" data-testid="dialog-trigger" onPress={onOpen}>
        Open dialog
      </Button>
      <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>Example dialog</ModalHeader>
              <ModalBody>
                <p>This is a modal dialog. Press Escape to close it.</p>
              </ModalBody>
              <ModalFooter>
                <Button variant="light" onPress={onClose}>
                  Cancel
                </Button>
                <Button color="primary" onPress={onClose}>
                  Confirm
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}

/** select: a combobox trigger that expands a listbox with role="option" items. */
function SelectAdapter() {
  return (
    <Select label="Favorite animal" className="max-w-xs" placeholder="Pick one">
      <SelectItem key="cat">Cat</SelectItem>
      <SelectItem key="dog">Dog</SelectItem>
      <SelectItem key="fox">Fox</SelectItem>
      <SelectItem key="owl">Owl</SelectItem>
    </Select>
  );
}

/**
 * menu: trigger carries data-testid="menu-trigger"; opens a role="menu" with
 * role="menuitem" items; Escape closes.
 */
function MenuAdapter() {
  return (
    <Dropdown>
      <DropdownTrigger>
        <Button data-testid="menu-trigger" variant="bordered">
          Open menu
        </Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="Example actions">
        <DropdownItem key="new">New file</DropdownItem>
        <DropdownItem key="copy">Copy link</DropdownItem>
        <DropdownItem key="edit">Edit file</DropdownItem>
        <DropdownItem key="delete" className="text-danger" color="danger">
          Delete file
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  );
}

/** tabs: elements with role="tab" and aria-selected; panels role="tabpanel". */
function TabsAdapter() {
  return (
    <Tabs aria-label="Example tabs">
      <Tab key="photos" title="Photos">
        <div style={{ padding: 8 }}>Photos panel content.</div>
      </Tab>
      <Tab key="music" title="Music">
        <div style={{ padding: 8 }}>Music panel content.</div>
      </Tab>
      <Tab key="videos" title="Videos">
        <div style={{ padding: 8 }}>Videos panel content.</div>
      </Tab>
    </Tabs>
  );
}

/** checkbox: one role="checkbox" and one role="switch". */
function CheckboxAdapter() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Checkbox defaultSelected>Accept terms and conditions</Checkbox>
      <Switch defaultSelected>Enable notifications</Switch>
    </div>
  );
}

export const ADAPTERS: Record<string, React.FC> = {
  button: ButtonAdapter,
  dialog: DialogAdapter,
  select: SelectAdapter,
  menu: MenuAdapter,
  tabs: TabsAdapter,
  checkbox: CheckboxAdapter,
};
