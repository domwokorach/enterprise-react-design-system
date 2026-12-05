import figma from '@figma/code-connect';
import { Badge } from '../../src';

// Component set "Badge" (node 1:253).
figma.connect(Badge, 'https://www.figma.com/design/p10mbhdLv4HQcwVhKM7yfF/Enterprise-React-Design-System?node-id=1-253', {
  props: {
    children: figma.string('Label'),
    tone: figma.enum('Tone', { Neutral: 'neutral', Info: 'info', Positive: 'positive', Negative: 'negative', Warning: 'warning', Purple: 'purple' }),
  },
  example: ({ children, tone }) => <Badge tone={tone}>{children}</Badge>,
});
