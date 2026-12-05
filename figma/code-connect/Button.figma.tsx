import figma from '@figma/code-connect';
import { Button } from '../../src';

// Component set "Button" (node 1:208). Hover, Pressed and Focus are CSS interaction states in code,
// so only Disabled is mapped to a React property.
figma.connect(Button, 'https://www.figma.com/design/p10mbhdLv4HQcwVhKM7yfF/Enterprise-React-Design-System?node-id=1-208', {
  props: {
    children: figma.string('Label'),
    variant: figma.enum('Variant', { Primary: 'primary', Secondary: 'secondary', Subtle: 'subtle', Danger: 'danger', Ghost: 'ghost' }),
    disabled: figma.enum('State', { Disabled: true }),
  },
  example: ({ children, variant, disabled }) => (
    <Button variant={variant} disabled={disabled}>{children}</Button>
  ),
});
