import { Card, CardBody, CardHeader } from '@/index';
import { tokenList } from '@/tokens';
import { PageHeader, Section } from '../components';
import { publicComponents } from '../inventory.generated';

const tier = (t: string) => tokenList.filter((x) => x.tier === t).length;

const areas = [
  {
    href: '#/tokens',
    title: 'Design tokens',
    text: `${tokenList.length} tokens in three tiers (${tier('primitive')} primitive, ${tier('semantic')} semantic, ${tier('component')} component), generated from one source into CSS, TypeScript, JSON and Figma variables.`,
  },
  { href: '#/typography', title: 'Typography', text: 'A type scale from display to caption on the system font stack, driven by typography tokens.' },
  { href: '#/colors', title: 'Colours', text: 'Primitive palettes and the semantic roles components use. Contrast is checked in both themes at build time.' },
  { href: '#/icons', title: 'Icons', text: 'Line icons on a 24 px grid that inherit colour, with tree-shakable named components.' },
  { href: '#/theming', title: 'Themes', text: 'Light and dark themes, three brands and two densities, all switched with data attributes.' },
  { href: '#/motion', title: 'Motion', text: 'Duration, easing, spring, distance and stagger tokens, each with a reduced-motion value.' },
];

export function FoundationsPage() {
  return (
    <>
      <PageHeader title="Foundations" description="The decisions every component is built from. Change a token and every component, theme and Figma variable follows." />
      <div className="demo-grid-2">
        {areas.map((a) => (
          <Card key={a.href}>
            <CardHeader title={<a href={a.href}>{a.title}</a>} />
            <CardBody>{a.text}</CardBody>
          </Card>
        ))}
      </div>
      <Section id="principles" title="Principles">
        <ul className="reading">
          <li>
            <strong>Tokens, not values.</strong> Components read <code>--eds-*</code> custom properties. They never contain raw colours or spacing.
          </li>
          <li>
            <strong>Accessible by default.</strong> Native elements first, ARIA only where a native element cannot express the pattern, and a WCAG 2.2 AA target.
          </li>
          <li>
            <strong>Motion that can be turned off.</strong> Every animation has a reduced value, and essential functionality never depends on motion.
          </li>
          <li>
            <strong>A controlled public API.</strong> {publicComponents.length} component folders are exported. Anything not exported from the package is not production-ready and is not listed as such
            here.
          </li>
        </ul>
      </Section>
    </>
  );
}
