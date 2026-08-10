import React from 'react';
import {
  Button, Dialog, DialogTitle, DialogContent, DialogActions,
  Select, MenuItem, InputLabel, FormControl,
  Menu, Tabs, Tab, Checkbox, Switch, FormControlLabel, Box, Stack,
} from '@mui/material';

function DialogDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button variant="contained" data-testid="dialog-trigger" onClick={() => setOpen(true)}>Open dialog</Button>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Dialog title</DialogTitle>
        <DialogContent>This is the modal body. Focus should be trapped here.</DialogContent>
        <DialogActions>
          <Button data-testid="dialog-action" onClick={() => setOpen(false)}>Confirm</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

function MenuDemo() {
  const [anchor, setAnchor] = React.useState<null | HTMLElement>(null);
  return (
    <>
      <Button variant="contained" data-testid="menu-trigger" aria-haspopup="true"
        onClick={(e) => setAnchor(e.currentTarget)}>Open menu</Button>
      <Menu anchorEl={anchor} open={!!anchor} onClose={() => setAnchor(null)}>
        <MenuItem onClick={() => setAnchor(null)}>Profile</MenuItem>
        <MenuItem onClick={() => setAnchor(null)}>Settings</MenuItem>
        <MenuItem onClick={() => setAnchor(null)}>Log out</MenuItem>
      </Menu>
    </>
  );
}

function TabsDemo() {
  const [value, setValue] = React.useState(0);
  return (
    <Box>
      <Tabs value={value} onChange={(_, v) => setValue(v)} aria-label="demo tabs">
        <Tab label="One" />
        <Tab label="Two" />
        <Tab label="Three" />
      </Tabs>
    </Box>
  );
}

export const ADAPTERS: Record<string, React.FC> = {
  button: () => (
    <Stack direction="row" spacing={2}>
      <Button variant="contained">Primary</Button>
      <Button variant="outlined">Outline</Button>
      <Button variant="text">Text</Button>
    </Stack>
  ),
  dialog: DialogDemo,
  select: () => (
    <FormControl sx={{ minWidth: 220 }}>
      <InputLabel id="fw-label">Framework</InputLabel>
      <Select labelId="fw-label" label="Framework" defaultValue="react">
        <MenuItem value="react">React</MenuItem>
        <MenuItem value="vue">Vue</MenuItem>
        <MenuItem value="svelte">Svelte</MenuItem>
        <MenuItem value="solid">Solid</MenuItem>
      </Select>
    </FormControl>
  ),
  menu: MenuDemo,
  tabs: TabsDemo,
  checkbox: () => (
    <Stack>
      <FormControlLabel control={<Checkbox defaultChecked />} label="Accept terms" />
      <FormControlLabel control={<Switch defaultChecked />} label="Enable notifications" />
    </Stack>
  ),
};
