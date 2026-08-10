import React from 'react';
import { Button, Modal, Form, Dropdown, Tabs, Tab } from 'react-bootstrap';

// React-Bootstrap v2 is a styled kit (Bootstrap 5 CSS is imported in main.tsx).
// Each adapter uses the library's real component API. Native form controls
// (Form.Select) intentionally rely on the browser's built-in semantics.

const DialogDemo: React.FC = () => {
  const [show, setShow] = React.useState(false);
  return (
    <>
      <Button variant="primary" data-testid="dialog-trigger" onClick={() => setShow(true)}>
        Open dialog
      </Button>
      {/* Modal renders role="dialog" + aria-modal; Escape (keyboard) calls onHide,
          and focus is restored to the trigger on close. */}
      <Modal show={show} onHide={() => setShow(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Dialog title</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>This is the modal body. Focus is trapped here and Escape closes it.</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShow(false)}>Cancel</Button>
          <Button variant="primary" onClick={() => setShow(false)}>Confirm</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export const ADAPTERS: Record<string, React.FC> = {
  button: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="link">Link</Button>
    </div>
  ),
  dialog: () => <DialogDemo />,
  // Form.Select is a native <select>, so options do NOT expose DOM role="option"
  // (that is expected for a native control).
  select: () => (
    <Form.Select aria-label="Framework" defaultValue="react" style={{ maxWidth: 220 }}>
      <option value="react">React</option>
      <option value="vue">Vue</option>
      <option value="svelte">Svelte</option>
      <option value="solid">Solid</option>
    </Form.Select>
  ),
  // Explicit role="menu"/role="menuitem" so the opened menu exposes ARIA menu semantics.
  menu: () => (
    <Dropdown>
      <Dropdown.Toggle variant="primary" id="menu-dropdown" data-testid="menu-trigger">
        Open menu
      </Dropdown.Toggle>
      <Dropdown.Menu role="menu">
        <Dropdown.Item role="menuitem">Profile</Dropdown.Item>
        <Dropdown.Item role="menuitem">Settings</Dropdown.Item>
        <Dropdown.Item role="menuitem">Log out</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  ),
  tabs: () => (
    <Tabs defaultActiveKey="a" id="tabs-demo">
      <Tab eventKey="a" title="One">Panel one</Tab>
      <Tab eventKey="b" title="Two">Panel two</Tab>
      <Tab eventKey="c" title="Three">Panel three</Tab>
    </Tabs>
  ),
  checkbox: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
      <Form.Check type="checkbox" id="cb-terms" label="Accept terms" defaultChecked />
      {/* type="switch" adds the switch styling; role="switch" on the input exposes the
          switch role (an <input type="checkbox"> alone would only report role="checkbox"). */}
      <Form.Check type="switch" id="sw-notifications">
        <Form.Check.Input type="checkbox" role="switch" defaultChecked />
        <Form.Check.Label>Enable notifications</Form.Check.Label>
      </Form.Check>
    </div>
  ),
};
