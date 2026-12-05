// Style Dictionary 5 configuration over the canonical DTCG source (tokens/design.tokens.json).
// Output goes to tokens/generated/style-dictionary/. scripts/verify-style-dictionary.mjs proves
// parity with the repo's own generator, so there is still exactly one token source.
export default {
  source: ['tokens/design.tokens.json'],
  usesDtcg: true,
  log: { warnings: 'warn', verbosity: 'silent' },
  platforms: {
    css: {
      transformGroup: 'css',
      prefix: 'eds',
      buildPath: 'tokens/generated/style-dictionary/',
      files: [{ destination: 'tokens.css', format: 'css/variables', options: { outputReferences: false, selector: ':root' } }],
    },
    json: {
      transformGroup: 'css',
      prefix: 'eds',
      buildPath: 'tokens/generated/style-dictionary/',
      files: [{ destination: 'tokens.flat.json', format: 'json/flat' }],
    },
    js: {
      transformGroup: 'js',
      buildPath: 'tokens/generated/style-dictionary/',
      files: [{ destination: 'tokens.mjs', format: 'javascript/es6' }, { destination: 'tokens.d.ts', format: 'typescript/es6-declarations' }],
    },
  },
};
