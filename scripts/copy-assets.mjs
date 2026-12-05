import { copyFile, mkdir } from 'node:fs/promises';
await mkdir(new URL('../dist/',import.meta.url),{recursive:true});
for (const [from,to] of [['src/styles.css','styles.css'],['src/tokens.css','tokens.css'],['tokens/design.tokens.json','tokens.json']]) await copyFile(new URL('../'+from,import.meta.url),new URL('../dist/'+to,import.meta.url));
