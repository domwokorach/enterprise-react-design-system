import { useState } from 'react';
import { tokenList, type TokenRecord } from '@/tokens';
import { PageHeader, Section, copyText } from '../components';
import { useTheme } from '../theme';

const palettes = ['neutral', 'blue', 'green', 'red', 'yellow', 'purple'];

function hexToRgb(hex: string): [number, number, number] {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as [number, number, number];
}
function luminance(hex: string) {
  const [r, g, b] = hexToRgb(hex).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const contrast = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p) as [number, number];
  return (x + 0.05) / (y + 0.05);
};

function Swatch({ token, value, onCopy }: { token: TokenRecord; value: string; onCopy: (msg: string) => void }) {
  const isHex = value.startsWith('#');
  const white = isHex ? contrast(value, '#ffffff') : 0;
  const black = isHex ? contrast(value, '#000000') : 0;
  const best = white >= black ? 'white' : 'black';
  const ratio = Math.max(white, black);
  const name = token.path.replace('color.', '');
  return (
    <li>
      <button type="button" className="swatch" onClick={async () => onCopy((await copyText(value)) ? `Copied ${value}` : `Copy failed for ${value}`)}>
        <span className="swatch-chip" style={{ background: `var(${token.cssVar})` }} aria-hidden="true" />
        <span className="swatch-name">{name.split('.').at(-1)}</span>
        <span className="swatch-value">{value}</span>
        <span className="eds-sr-only">Copy {value}</span>
        {isHex && (
          <span className="swatch-contrast">
            {ratio.toFixed(1)}:1 with {best}
          </span>
        )}
      </button>
    </li>
  );
}

export function ColorsPage() {
  const { resolved } = useTheme();
  const [msg, setMsg] = useState('');
  const semantic = tokenList.filter((t) => t.path.startsWith('color.semantic.'));
  return (
    <>
      <PageHeader title="Colors" description={`Primitive palettes and the semantic colours for the ${resolved} theme. Select a swatch to copy its value.`} />
      <p role="status" className="demo-note">
        {msg}
      </p>
      {palettes.map((p) => (
        <Section key={p} title={`${p[0]!.toUpperCase()}${p.slice(1)}`} id={`palette-${p}`}>
          <ul className="swatch-grid" aria-label={`${p} palette`}>
            {tokenList
              .filter((t) => t.path.startsWith(`color.${p}.`))
              .map((t) => (
                <Swatch key={t.path} token={t} value={t.light} onCopy={setMsg} />
              ))}
          </ul>
        </Section>
      ))}
      <Section title="Semantic" id="semantic" description="These change with the theme. Components use these, not primitives.">
        <ul className="swatch-grid" aria-label="Semantic colours">
          {semantic.map((t) => (
            <Swatch key={t.path} token={t} value={resolved === 'dark' ? t.dark : t.light} onCopy={setMsg} />
          ))}
        </ul>
      </Section>
    </>
  );
}
