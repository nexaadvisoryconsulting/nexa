import { cpSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
const output = 'site-output';
const exclude = new Set(['api', 'netlify', 'src', 'package.json', 'publish-static.mjs', 'vercel.json', output, 'node_modules', 'package-lock.json', '_redirects', '.vercel']);
rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });
for (const entry of readdirSync('.', { withFileTypes: true })) {
  if (!exclude.has(entry.name)) cpSync(entry.name, output + '/' + entry.name, { recursive: true });
}
