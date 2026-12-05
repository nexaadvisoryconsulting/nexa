import { existsSync } from 'node:fs';
import { company } from './data.mjs';
import { icon, WA_PATH } from './icons.mjs';
import { brand, BRAND_LABEL } from './brands.mjs';
import { media } from './content/media.mjs';
import { esc } from './lib-util.mjs';
export { esc, icon };
export const ico = (n) => `<span class="hx-ico">${icon(n)}</span>`;
const wa = (t = '') => `https://wa.me/${company.whatsapp}${t ? '?text=' + encodeURIComponent(t) : ''}`;

const svcGroups = [
  ['Bookkeeping & Reconciliations', ['accounting-bookkeeping']],
  ['Month-end & Reporting', ['financial-reporting']],
  ['Payroll Administration', ['payroll-hr']],
  ['White-label Delivery', ['outsourced-accounting']],
];

const markSvg = `<svg class="mk" viewBox="0 0 40 40" aria-hidden="true"><rect class="mk-bg" x="1" y="1" width="38" height="38" rx="7"/><path d="M12 29V11l16 18V11" fill="none" stroke="#C9A24D" stroke-width="3.400" stroke-linejoin="miter"/></svg>`;
// Logo slot: set media.logo (src/content/media.mjs) to show your own logo image; otherwise the default "N" mark is used.
const safeUrl = (u) => (/^(https:\/\/|\/)[^\s"'<>]+$/.test(u || '') ? u : '');
const mark = safeUrl(media.logo) ? `<img class="mk-img" src="${esc(safeUrl(media.logo))}" alt="" width="42" height="42" decoding="async">` : markSvg;
export const logo = (cls = '') => `<a class="logo ${cls}" href="/" aria-label="NEXA Advisory &amp; Consulting – home">${mark}<span class="lt"><b>NEXA</b><small>Advisory &amp; Consulting</small></span></a>`;

/* social + messaging links (official brand glyphs, see brands.mjs) */
const SOC_KEY = { Instagram: 'instagram', Facebook: 'facebook', LinkedIn: 'linkedin', X: 'x' };
export const socLinks = () => Object.entries(company.social || {}).filter(([k, u]) => SOC_KEY[k] && /^https:\/\//.test(u))
  .map(([k, u]) => `<a href="${esc(u)}" rel="noopener noreferrer" target="_blank" aria-label="NEXA on ${esc(BRAND_LABEL[SOC_KEY[k]])}" title="${esc(BRAND_LABEL[SOC_KEY[k]])}" data-b="${SOC_KEY[k]}">${brand(SOC_KEY[k])}</a>`).join('')
  + `<a href="${wa('Hello NEXA, I would like to discuss my requirements.')}" rel="noopener noreferrer" target="_blank" aria-label="Chat with NEXA on WhatsApp" title="WhatsApp" data-b="whatsapp">${brand('whatsapp')}</a>`;
export const icoB = (k) => `<span class="hx-ico">${brand(k)}</span>`;
const searchBtnSvg = icon('search');

function header(path, overlay) {
  const links = [['Services', '/services'], ['Industries', '/industries'], ['Why NEXA', '/why-nexa'], ['Pricing', '/pricing'], ['About', '/about']];
  const current = (href) => path === href || path.startsWith(href + '/') ? ' aria-current="page"' : '';
  return `<header class="hdr${overlay ? ' hdr--over' : ''}" id="hdr">
<div class="topbar"><div class="container"><span>${icon('mail')}<a href="mailto:${company.email}">${company.email}</a></span><span class="tb-m">${icon('globe')}${esc(company.coverage)}</span><span class="tb-r"><a class="tb-wa" href="${wa()}" rel="noopener">WhatsApp ${company.phone}</a><span class="tb-soc">${socLinks()}</span></span></div></div>
<div class="hdr__bar"><div class="container hdr__in">${logo()}
<nav aria-label="Primary"><ul class="nav" id="nav">
<li class="m-only"><a class="nl" href="/">Home</a></li>
${links.map(([label, href]) => `<li><a class="nl" href="${href}"${current(href)}>${label}</a></li>`).join('')}
<li class="m-only"><a class="nl" href="/careers">Careers</a></li>
<li class="m-only m-cta"><a class="btn btn--gold" href="/request-a-quote">Request a Quote</a><div class="m-soc">${socLinks()}</div><p><a href="mailto:${company.email}">${company.email}</a><br><a href="tel:${company.phone.replace(/\s/g, '')}">${company.phone}</a><br>${esc(company.coverage)}</p></li>
</ul></nav>
<button class="hdr-search" type="button" data-open-search aria-label="Search the site" aria-haspopup="dialog" aria-controls="sx">${searchBtnSvg}<span class="hdr-search__t">Search</span><kbd aria-hidden="true">/</kbd></button>
<a class="btn btn--gold btn--hdr" href="/request-a-quote">Request a Quote</a>
<button class="burger" id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="nav"><span></span><span></span><span></span></button></div>
<div class="progress" id="progress" aria-hidden="true"></div></div></header>`;
}

function footer() {
  const y = new Date().getFullYear();
  const li = (h, t) => `<li><a href="${h}">${t}</a></li>`;
  const fs = [['accounting-bookkeeping', 'Bookkeeping & Reconciliations'], ['ap-ar', 'Payables & Receivables'], ['payroll-hr', 'Payroll Administration'], ['financial-reporting', 'Month-end & Reporting'], ['virtual-cfo', 'Virtual CFO'], ['reporting-automation', 'Reporting Automation']];
  const fi = [['accounting-firms', 'Accounting Firms'], ['sme', 'Growing Businesses'], ['ecommerce', 'E-commerce'], ['professional-firms', 'Professional Services'], ['manufacturing', 'Manufacturing'], ['ngo-ingo', 'Nonprofits']];
  return `<footer class="nf"><div class="container nf__grid">
<div class="nf__brand">${logo('logo--light')}<p>Outsourced bookkeeping, reporting and finance operations for businesses and accounting practices.</p>
<div class="nf__ct"><a href="mailto:${company.email}">${ico('mail')}${company.email}</a><a href="tel:${company.phone.replace(/\s/g, '')}">${ico('phone')}${company.phone}</a><a href="${wa()}" rel="noopener noreferrer" target="_blank">${icoB('whatsapp')}Chat on WhatsApp</a><span>${ico('globe')}${esc(company.coverage)}</span></div>
<p class="nf__follow">Follow NEXA</p><div class="nf__soc">${socLinks()}<a href="mailto:${company.email}" aria-label="Email NEXA" title="Email" data-b="mail">${icon('mail')}</a></div>
<a class="btn btn--gold nf__btn" href="/request-a-quote">Request a Quote ${icon('arrow-right')}</a></div>
<div><h4>Company</h4><ul>${li('/about', 'About NEXA')}${li('/why-nexa', 'Why NEXA')}${li('/for-accounting-firms', 'For Accounting Firms')}${li('/for-businesses', 'For Businesses')}${li('/australia', 'Australia')}${li('/pricing', 'Pricing')}${li(company.blog, 'Blog &amp; Insights')}${li('/careers', 'Careers')}${li('/faqs', 'FAQs')}${li('/contact', 'Contact')}</ul></div>
<div><h4>Services</h4><ul>${fs.map(([s, t]) => li('/services/' + s, esc(t))).join('')}${li('/services', '<strong>All services →</strong>')}</ul></div>
<div><h4>Industries</h4><ul>${fi.map(([s, t]) => li('/industries/' + s, esc(t))).join('')}${li('/industries', '<strong>All industries →</strong>')}</ul></div></div>
<div class="container nf__strip"><span>Clear scope before work begins</span><span>Structured workflows</span><span>Transparent communication</span><span>Remote-ready across time zones</span></div>
<div class="container nf__bar"><span>&copy; <span id="yr">${y}</span> ${esc(company.name.replace(/\.+$/, ''))}. All rights reserved.</span><ul><li><a href="/privacy-policy">Privacy Policy</a></li><li><a href="/terms-of-use">Terms of Use</a></li><li><a href="/disclaimer">Disclaimer</a></li><li><a href="/cookie-policy">Cookie Policy</a></li></ul><a class="nf__top totop" href="#top" id="totop" aria-label="Back to top">${icon('arrow-up')}</a><p class="nf__note">Content on this website is general information and does not replace professional advice for your specific situation.</p></div></footer>
<div class="hx-wa"><a href="${wa('Hello NEXA, I would like to discuss my requirements.')}" target="_blank" rel="noopener" aria-label="Chat with NEXA on WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${WA_PATH}"/></svg></a><span>Chat on WhatsApp</span></div>`;
}

/* site search dialog (populated from /assets/search-index.json by site.js) */
const searchDialog = `<div class="sx" id="sx" role="dialog" aria-modal="true" aria-label="Search NEXA" hidden><div class="sx__bg" data-sx-close></div><div class="sx__box"><form class="sx__form" role="search" action="/services" onsubmit="return false">${icon('search')}<input id="sxq" type="search" placeholder="Search services, industries, FAQs…" autocomplete="off" spellcheck="false" aria-controls="sxr" enterkeyhint="search"><button type="button" class="sx__x" data-sx-close aria-label="Close search">Esc</button></form><div class="sx__chips" id="sxc" role="group" aria-label="Filter results"></div><div class="sx__res" id="sxr" role="listbox" aria-label="Search results"></div><p class="sx__hint" aria-hidden="true"><span><kbd>↑</kbd><kbd>↓</kbd> navigate</span><span><kbd>Enter</kbd> open</span><span><kbd>Esc</kbd> close</span></p></div></div>`;

/* page-hero image slot: pageHero() emits %%HEROIMG%%, layout() swaps in the configured image (or the reserved empty space) */
const heroUrl = (path) => { const h = media.heroImages || {}; const sect = '/' + path.split('/')[1]; return safeUrl(h[path] || h[sect + '/*'] || h.default || ''); };
const heroSlot = (path) => { const u = heroUrl(path); return u ? `<figure class="phero__media"><img src="${esc(u)}" alt="" width="1200" height="800" decoding="async" fetchpriority="high"></figure>` : `<div class="phero__media phero__media--empty" aria-hidden="true"><!-- Hero image slot: set a link in src/content/media.mjs -->${icon('image')}<span>Hero image</span></div>`; };
export const homeHeroImage = () => safeUrl((media.heroImages || {})['/']) || '/assets/img/hero-mountain.jpg';

export function layout({ title, desc, path, body: rawBody, overlay = true, preload = '', noindex = false, home = false, ld = [], bc = [], ogType = 'website', head = '' }) {
  const body = rawBody.split('%%HEROIMG%%').join(heroSlot(path));
  const url = `${company.site}${path === '/' ? '/' : path}`;
  const og = existsSync('public/assets/img/og.png') ? `<meta property="og:image" content="${company.site}/assets/img/og.png"><meta name="twitter:image" content="${company.site}/assets/img/og.png">` : '';
  const bcLd = bc.length ? [{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ...bc].map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, ...(p ? { item: company.site + p } : {}) })) }] : [];
  const lds = [...ld, ...bcLd].map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('');
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
${noindex ? '<meta name="robots" content="noindex,nofollow">' : `<link rel="canonical" href="${url}">`}
<meta property="og:site_name" content="${esc(company.name)}"><meta property="og:type" content="${ogType}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}">${og}<meta name="twitter:card" content="${og ? 'summary_large_image' : 'summary'}"><meta name="theme-color" content="#0B1F3B">
${safeUrl(media.favicon) ? `<link rel="icon" href="${esc(safeUrl(media.favicon))}">` : '<link rel="icon" href="/favicon.svg" type="image/svg+xml">'}${safeUrl(media.appleTouchIcon) ? `<link rel="apple-touch-icon" href="${esc(safeUrl(media.appleTouchIcon))}">` : ''}${head}${preload ? `<link rel="preload" as="image" href="${preload}" fetchpriority="high">` : ''}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Source+Serif+4:opsz,wght@8..60,500;8..60,600;8..60,700&display=swap">
<link rel="stylesheet" href="/assets/css/site.css"><script>document.documentElement.classList.add('js')</script>${lds}</head>
<body id="top"><a class="skip" href="#main">Skip to content</a>${header(path, overlay)}<main id="main" class="${home ? 'home ' : ''}${body.includes('hx-ctaw') ? 'has-cta' : ''}">${body}</main>${footer()}${searchDialog}
<script src="/assets/js/site.js" defer></script></body></html>`;
}

export const crumbs = (items) => `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a>${items.map(([l, h]) => `<span aria-hidden="true">/</span>${h ? `<a href="${h}">${esc(l)}</a>` : `<span aria-current="page">${esc(l)}</span>`}`).join('')}</nav>`;
const ridge = `<svg class="phero__ridge" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true"><path d="M0 300V180l120-70 90 50 140-110 130 100 110-60 150 90 120-80 140 100 100-60v260z" fill="#1c3d60"/><path d="M0 300V230l150-60 120 40 160-80 140 90 150-50 130 70 150-60 200 60v120z" fill="#14304F"/></svg>`;
export const pageHero = (eyebrow, h1, lead, crumbItems, extra = '', cls = '') => `<section class="phero${cls ? ' ' + cls : ''}">${ridge}<div class="container phero__in"><div class="phero__t">${crumbs(crumbItems)}<span class="eyebrow">${esc(eyebrow)}</span><h1>${esc(h1)}</h1>${lead ? `<p class="lead">${esc(lead)}</p>` : ''}${extra}</div>%%HEROIMG%%</div></section>`;
export const checks = (arr, two = false) => `<ul class="checks${two ? ' checks--2' : ''}">${arr.map((x) => `<li>${icon('check')}<span>${esc(x)}</span></li>`).join('')}</ul>`;
const ctaPoints = [['check', 'Scope agreed in writing'], ['lock', 'Confidential handling'], ['globe', 'Remote-ready support']];
const ext = (h) => (/^https?:/.test(h) ? ' target="_blank" rel="noopener"' : '');
export const ctaBand = (h = 'Ready to Move Your Business Forward?', p = 'Tell us about your business and the support you need. Our team will work with you to understand your requirements and discuss a suitable way forward.', a = ['Request a Quote', '/request-a-quote'], b = ['Explore Our Services', '/services'], o = {}) => {
  const msg = o.wa || 'Hello NEXA, I would like to discuss my requirements.';
  const pts = o.points === false ? [] : o.points || ctaPoints;
  return `<section class="hx-ctaw" aria-labelledby="cta-h"><div class="container"><div class="hx-cta2 reveal"><div class="hx-cta2__c"><span class="eyebrow">${esc(o.eyebrow || 'GET IN TOUCH')}</span><h2 id="cta-h">${esc(h)}</h2><p>${esc(p)}</p><div class="btn-row"><a class="btn btn--gold" href="${a[1]}"${ext(a[1])}>${esc(a[0])} ${icon('arrow-right')}</a><a class="btn btn--ghost-light" href="${b[1]}"${ext(b[1])}>${esc(b[0])}</a></div>${pts.length ? `<ul class="hx-pts">${pts.map(([i, t]) => `<li>${icon(i)}${esc(t)}</li>`).join('')}</ul>` : ''}</div><div class="hx-cc hx-cta2__c"><a href="mailto:${company.email}">${ico('mail')}<span><small>EMAIL</small>${company.email}</span></a><a href="${wa(msg)}" target="_blank" rel="noopener">${icoB('whatsapp')}<span><small>WHATSAPP</small>${company.phone}</span></a><div>${ico('globe')}<span><small>COVERAGE</small>${esc(company.coverage)}</span></div></div></div></div></section>`;
};
export { svcGroups };
