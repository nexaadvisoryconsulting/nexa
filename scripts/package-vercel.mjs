import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

// The existing Vercel project has dist as its root. Ship the generated site and
// everything the two function entrypoints import inside that directory.
const files = [
  'api/enquiry.mjs', 'api/staff-enquiries.mjs',
  'netlify/functions/enquiry.mjs', 'netlify/functions/staff-enquiries.mjs', 'netlify/shared/supabase.mjs',
  'src/content/outsourcing.mjs', 'src/quote-form.mjs', 'src/lib-util.mjs',
];
for (const file of files) {
  const out = join('dist', file);
  mkdirSync(dirname(out), { recursive: true });
  cpSync(file, out);
}
const config = JSON.parse(readFileSync('vercel.json', 'utf8'));
delete config.$schema;
config.framework = null;
config.buildCommand = 'node publish-static.mjs';
config.outputDirectory = 'site-output';
writeFileSync('dist/vercel.json', JSON.stringify(config, null, 2) + '\n');
writeFileSync('dist/package.json', JSON.stringify({ name: 'nexa-deployment', private: true, type: 'module', engines: { node: '22.x' } }, null, 2) + '\n');
writeFileSync('dist/publish-static.mjs', `import { cpSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
const output = 'site-output';
const exclude = new Set(['api', 'netlify', 'src', 'package.json', 'publish-static.mjs', 'vercel.json', output, 'node_modules', 'package-lock.json', '_redirects', '.vercel']);
rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });
for (const entry of readdirSync('.', { withFileTypes: true })) {
  if (!exclude.has(entry.name)) cpSync(entry.name, output + '/' + entry.name, { recursive: true });
}
`);
