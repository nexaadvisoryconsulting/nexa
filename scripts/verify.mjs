// Offline QA over ./dist : links/assets resolve, SEO basics, public and staff forms wired, JSON-LD parses, no placeholder text.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
const DIST = 'dist';
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const html = walk(DIST).filter((f) => f.endsWith('.html'));
const exists = (u) => { const p = u.split('#')[0].split('?')[0]; if (!p || p === '/') return true; const b = join(DIST, p); return (existsSync(b) && statSync(b).isFile()) || existsSync(join(b, 'index.html')); };
const errs = [], warns = [];
for (const f of html) {
  const s = readFileSync(f, 'utf8'); const rel = '/' + relative(DIST, f); const idx = !/noindex/.test(s);
  for (const m of s.matchAll(/(?:href|src)="(\/[^"]*)"/g)) if (!m[1].startsWith('//') && !exists(m[1])) errs.push(`${rel}: broken ${m[1]}`);
  if (idx) {
    if (!/<title>[^<]{10,}<\/title>/.test(s)) errs.push(`${rel}: title`);
    if (!/<meta name="description" content="[^"]{30,}/.test(s)) errs.push(`${rel}: description`);
    if (!/<link rel="canonical"/.test(s)) errs.push(`${rel}: canonical`);
  }
  if ((s.match(/<h1[ >]/g) || []).length !== 1) errs.push(`${rel}: h1 count`);
  if (/lorem ipsum|TODO|undefined|\[object/i.test(s) || /\bNaN\b/.test(s)) errs.push(`${rel}: placeholder text`);
  for (const m of s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { JSON.parse(m[1]); } catch { errs.push(`${rel}: bad JSON-LD`); } }
  for (const [tag] of s.matchAll(/<form [^>]*>/g)) {
    if (tag.includes('class="sx__form"')) continue;
    if (tag.includes('id="staff-login"')) {
      if (!(tag.includes('method="post"') && tag.includes('action="/api/staff-enquiries?action=login"'))) errs.push(`${rel}: staff credential form must POST`);
    } else if (tag.includes('data-enquiry')) {
      if (!(tag.includes('method="post"') && tag.includes('action="/api/enquiry"'))) errs.push(`${rel}: missing enquiry endpoint`);
    } else if (!(rel.startsWith('/careers/apply/') && tag.includes('data-formspree') && tag.includes('action="https://formspree.io/f/mpqvnlnb"'))) {
      errs.push(`${rel}: unexpected form endpoint`);
    }
  }
  /* content guards: no address, one phone number, one email, only our Calendly links */
  if (/Saptari|Saptakoshi|Madhesh|streetAddress|postalCode/i.test(s)) errs.push(`${rel}: postal address text found (addresses must not appear anywhere)`);
  for (const m of s.matchAll(/(?:\+|%2B)?977[\s-]?\d[\d\s-]{8,12}\d/g)) if (m[0].replace(/\D/g, '') !== '9779768553322') errs.push(`${rel}: unexpected phone number ${m[0]}`);
  for (const m of s.matchAll(/tel:([^"'\s>]+)/g)) if (m[1].replace(/\D/g, '') !== '9779768553322') errs.push(`${rel}: unexpected tel: link ${m[1]}`);
  for (const m of s.matchAll(/wa\.me\/(\d+)/g)) if (m[1] !== '9779768553322') errs.push(`${rel}: unexpected WhatsApp number ${m[1]}`);
  for (const m of s.matchAll(/[\w.+-]+@nexa\.com\.np/g)) if (m[0].toLowerCase() !== 'info@nexa.com.np') errs.push(`${rel}: unexpected email ${m[0]}`);
  for (const m of s.matchAll(/https:\/\/calendly\.com\/[^"'\s<>)]+/g)) if (!/^https:\/\/calendly\.com\/(nexaadvisoryconsulting\/(physical-meeting|group|30min)|privacy)$/.test(m[0])) errs.push(`${rel}: unexpected Calendly link ${m[0]}`);
  if (/\/blog\/index\.html$/.test(rel) && !/http-equiv="refresh"[^>]*blog\.nexa\.com\.np/.test(s)) errs.push(`${rel}: blog redirect page does not point to blog.nexa.com.np`);
  if (/href="\/blog(\/|")/.test(s) && !/\/blog\/index\.html$/.test(rel)) errs.push(`${rel}: internal /blog link (use the external blog URL)`);
  if (/data-netlify|netlify-honeypot/.test(s)) errs.push(`${rel}: leftover Netlify form attributes`);
  const hero = s.match(/<section class="(phero(?: [^"]*)?)"/);
  if (hero && !hero[1].split(/\s+/).includes('phero--text') && !/class="phero__media/.test(s)) {
    errs.push(`${rel}: page hero has no image slot`);
  }
  if (!/data-open-search/.test(s) || !/id="sx"/.test(s)) errs.push(`${rel}: site search missing`);
  for (const [, t] of s.matchAll(/data-filter="#([^"]+)"/g)) if (!new RegExp(`id="${t}"`).test(s)) errs.push(`${rel}: filter target #${t} missing`);
  for (const u of ['instagram.com/nexa.advisory.consulting', 'facebook.com/nexaadvisoryandconsulting', 'linkedin.com/company/nexa-advisory-and-consulting', 'x.com/nexaadvisory_np', 'wa.me/9779768553322']) if (!s.includes(u)) errs.push(`${rel}: footer/social link missing: ${u}`);
  if (/<form class="form"(?=[^>]*(?:data-formspree|data-enquiry))/.test(s) && !/name="form_name"/.test(s)) errs.push(`${rel}: missing form_name`);
  if (/<form class="form"(?=[^>]*(?:data-formspree|data-enquiry))/.test(s) && !/name="_gotcha"/.test(s)) errs.push(`${rel}: missing spam honeypot`);
  if (/supabase\.co|service_role|sb_secret_/i.test(s)) errs.push(`${rel}: backend reference`);
  if (!/<footer class="nf">/.test(s)) errs.push(`${rel}: footer missing`);
  if (!/class="hx-ctaw"/.test(s) && !/careers\/apply\/|staff\/enquiries\//.test(rel)) errs.push(`${rel}: CTA band missing`);
  if (/Ltd\.\./.test(s) || /\.\.\s*All rights/.test(s)) errs.push(`${rel}: double period in footer`);
  if (/<a [^>]*href="\/\/?"[^>]*><\/a>/.test(s)) errs.push(`${rel}: empty link`);
  if (/stored securely in our database|private bucket/i.test(s)) errs.push(`${rel}: outdated storage wording`);
  const ids = [...s.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]); const dup = ids.filter((x, i) => ids.indexOf(x) !== i); if (dup.length) warns.push(`${rel}: duplicate ids ${[...new Set(dup)]}`);
}
const sm = readFileSync(join(DIST, 'sitemap.xml'), 'utf8'); const locs = [...sm.matchAll(/<loc>([^<]+)/g)].map((m) => m[1].replace('https://www.nexa.com.np', '') || '/');
for (const l of locs) if (!exists(l)) errs.push(`sitemap: ${l} missing`);
for (const r of ['/', '/services', '/industries', '/why-nexa', '/about', '/outsourcing', '/book', '/careers', '/faqs', '/contact', '/privacy-policy', '/terms-of-use', '/disclaimer', '/cookie-policy', '/pricing', '/request-a-quote', '/for-accounting-firms', '/for-businesses', '/australia']) if (!locs.includes(r)) errs.push(`required route missing: ${r}`);
const book = readFileSync(join(DIST, 'book', 'index.html'), 'utf8');
for (const u of ['physical-meeting', 'group', '30min']) if (!book.includes(`https://calendly.com/nexaadvisoryconsulting/${u}`)) errs.push(`book: Calendly link missing: ${u}`);
if (!/id="cal-frame"/.test(book) || !/data-meet="one-on-one"/.test(book)) errs.push('book: calendar panel or meeting picker missing');
if (/<iframe/.test(book)) errs.push('book: iframe must be created on demand, not rendered up front');
const home = readFileSync(join(DIST, 'index.html'), 'utf8');
for (const route of ['/for-accounting-firms', '/for-businesses', '/pricing', '/request-a-quote']) {
  if (!home.includes(`href="${route}"`)) errs.push(`home: missing journey to ${route}`);
}
try {
  const index = JSON.parse(readFileSync(join(DIST, 'assets', 'search-index.json'), 'utf8'));
  for (const entry of index) if (!exists(entry.u)) errs.push(`search index: broken target ${entry.u}`);
  for (const route of ['/services', '/pricing', '/australia']) {
    if (!index.some(entry => entry.u === route)) errs.push(`search index: missing ${route}`);
  }
} catch (error) { errs.push('search index missing or invalid: ' + error.message); }
const redirects = readFileSync(join(DIST, '_redirects'), 'utf8').trim().split('\n');
for (const redirect of redirects) {
  const [old, next] = redirect.split(' ');
  if (old === next || !exists(next)) errs.push(`redirect target is invalid: ${redirect}`);
  if (locs.includes(old)) errs.push(`retired route still indexed: ${old}`);
}
const vercelRedirects = JSON.parse(readFileSync('vercel.json', 'utf8')).redirects;
for (const redirect of redirects) {
  const [source, destination] = redirect.split(' ');
  if (!vercelRedirects.some(rule => rule.source === source && rule.destination === destination && rule.statusCode === 301)) errs.push(`Vercel redirect differs: ${redirect}`);
}
if (locs.includes('/staff/enquiries')) errs.push('staff dashboard must be excluded from the sitemap');
if (/sample feedback|hx-tcard/.test(home)) errs.push('home: unverified testimonials');
console.log(`Checked ${html.length} HTML files, ${locs.length} sitemap URLs.`); warns.forEach((w) => console.log('WARN', w)); errs.forEach((e) => console.log('FAIL', e));
if (errs.length) { console.log(`\n${errs.length} problem(s).`); process.exit(1); } else console.log('All checks passed.');
