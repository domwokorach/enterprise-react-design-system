import { Typography, type TypographyVariant } from '@/index';
import { tokenList } from '@/tokens';
import { PageHeader, Section } from '../components';

const styles: { variant: TypographyVariant; sample: string }[] = [
  { variant: 'display', sample: 'Display XL' },
  { variant: 'heading-4xl', sample: 'Heading 4xL' },
  { variant: 'heading-3xl', sample: 'Heading 3xL' },
  { variant: 'heading-2xl', sample: 'Heading 2xL' },
  { variant: 'heading-xl', sample: 'Heading xl' },
  { variant: 'body-lg', sample: 'Body lg San Francisco 12345' },
  { variant: 'body-md', sample: 'Body md San Francisco 12345' },
  { variant: 'body-sm', sample: 'Body sm San Francisco 12345' },
  { variant: 'caption', sample: 'Caption text 12345' },
];

export function TypographyPage() {
  const rec = (v: string) => tokenList.find((t) => t.path === `type.${v}`);
  return (
    <>
      <PageHeader title="Typography" description="Type styles come from the type.* tokens; sizes, weights and line heights are all aliases of primitive tokens." />
      <Section title="Type scale" id="scale">
        <dl className="type-table">
          {styles.map(({ variant, sample }) => (
            <div key={variant} className="type-row">
              <dt>
                <code>{variant}</code>
                <span>{rec(variant)?.light}</span>
              </dt>
              <dd>
                <Typography as="div" variant={variant}>
                  {sample}
                </Typography>
              </dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section title="Tones" id="tones" description="Each tone maps to a semantic text colour that passes 4.5:1 on the surface in both themes.">
        <div className="demo-stack">
          {(['default', 'muted', 'info', 'positive', 'negative', 'warning'] as const).map((tone) => (
            <Typography key={tone} tone={tone}>
              The {tone} tone: pack my box with five dozen liquor jugs.
            </Typography>
          ))}
        </div>
      </Section>
      <Section title="Reading text" id="reading">
        <Typography variant="body-lg" className="reading">
          Good body text is set between 45 and 75 characters per line with a line height of at least 1.45. Typography respects the user's browser font settings, so avoid fixing heights on containers
          that hold text. Resize this page to 200% to check that nothing is clipped.
        </Typography>
      </Section>
      <Section title="Font families" id="families">
        <Typography as="div" variant="body-lg">
          Sans: {tokenList.find((t) => t.path === 'font.family.sans')?.light}
        </Typography>
        <Typography as="div" variant="body-md" style={{ fontFamily: 'var(--eds-font-family-mono)' }}>
          Mono: {tokenList.find((t) => t.path === 'font.family.mono')?.light}
        </Typography>
      </Section>
    </>
  );
}
