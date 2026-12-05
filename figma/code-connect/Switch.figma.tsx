import figma from '@figma/code-connect';
import { Switch } from '../../src';

// Component set "Switch" (node 1:238). The Figma set has no label text property, so the label is a placeholder.
figma.connect(Switch, 'https://www.figma.com/design/p10mbhdLv4HQcwVhKM7yfF/Enterprise-React-Design-System?node-id=1-238', {
  props: {
    checked: figma.enum('Checked', { On: true, Off: false }),
    disabled: figma.enum('State', { Disabled: true }),
  },
  example: ({ checked, disabled }) => (
    <Switch label="Setting" defaultChecked={checked} disabled={disabled} />
  ),
});
