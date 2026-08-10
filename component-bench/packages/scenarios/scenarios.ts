// Framework-agnostic scenario manifest. Every app renders these ids at /s/<id>,
// and the audit reads the same list to know routes + which interaction checks to run.
export type Interaction = 'none' | 'dialog' | 'listbox' | 'menu' | 'tabs';

export interface Scenario {
  id: string;
  title: string;
  interaction: Interaction;
  // human-readable acceptance criteria the audit asserts (beyond generic axe rules)
  criteria: string[];
}

export const SCENARIOS: Scenario[] = [
  { id: 'button',   title: 'Button',              interaction: 'none',    criteria: ['role=button', 'keyboard-activate'] },
  { id: 'dialog',   title: 'Dialog / Modal',      interaction: 'dialog',  criteria: ['aria-modal', 'focus-moves-in', 'esc-closes', 'focus-returns'] },
  { id: 'select',   title: 'Select',              interaction: 'listbox', criteria: ['expands', 'role-option', 'arrow-keys'] },
  { id: 'menu',     title: 'Menu',                interaction: 'menu',    criteria: ['role-menu', 'menuitems', 'esc-closes'] },
  { id: 'tabs',     title: 'Tabs',                interaction: 'tabs',    criteria: ['role-tab', 'aria-selected', 'arrow-keys'] },
  { id: 'checkbox', title: 'Checkbox & Switch',   interaction: 'none',    criteria: ['role-checkbox', 'role-switch'] },
];
