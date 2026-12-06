import { existsSync } from 'node:fs';
import { company } from './data.mjs';
import { services } from './content/outsourcing.mjs';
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

const safeUrl = (u) => (/^(https:\/\/|\/)[^\s"'<>]+$/.test(u || '') ? u : '');
export const logo = (cls = '') => `<a class="logo ${cls}" href="/" aria-label="NEXA Advisory &amp; Consulting – home"><img src="/assets/img/nexa-wordmark.webp" alt="" width="600" height="126" decoding="async"></a>`;

/* social + messaging links (official brand glyphs, see brands.mjs) */
const SOC_KEY = { Instagram: 'instagram', Facebook: 'facebook', LinkedIn: 'linkedin', X: 'x' };
export const socLinks = () => Object.entries(company.social || {}).filter(([k, u]) => SOC_KEY[k] && /^https:\/\//.test(u))
  .map(([k, u]) => `<a href="${esc(u)}" rel="noopener noreferrer" target="_blank" aria-label="NEXA on ${esc(BRAND_LABEL[SOC_KEY[k]])}" title="${esc(BRAND_LABEL[SOC_KEY[k]])}" data-b="${SOC_KEY[k]}">${brand(SOC_KEY[k])}</a>`).join('')
  + `<a href="${wa('Hello NEXA, I would like to discuss my requirements.')}" rel="noopener noreferrer" target="_blank" aria-label="Chat with NEXA on WhatsApp" title="WhatsApp" data-b="whatsapp">${brand('whatsapp')}</a>`;
export const icoB = (k) => `<span class="hx-ico">${brand(k)}</span>`;
const searchBtnSvg = icon('search');

function header(path) {
  const current = (href) => path === href || (href !== '/' && path.startsWith(href + '/')) ? ' aria-current="page"' : '';
  const link = (name, href) => `<li><a class="nl" href="${href}"${current(href)}>${name}</a></li>`;
  const menu = (id, label, href, items, title, copy, footerLink, footerLabel) => `<li class="has-mega"><div class="nl-wrap"><a class="nl" href="${href}"${current(href)}>${label}</a><button class="nl nl-t" type="button" aria-expanded="false" aria-controls="${id}" aria-label="Show ${label} menu">${icon('chevron')}</button></div>
    <div class="mega nx-mega" id="${id}"><div class="container nx-mega__inner"><div class="nx-mega__intro"><h2>${title}</h2><p>${copy}</p><a class="link-arrow" href="${footerLink}">${footerLabel} ${icon('arrow-right')}</a></div><ul>${items.map(([text, route, itemIcon, detail]) => `<li><a class="mi nx-mi" href="${route}"${current(route)}><span class="mi__ic">${icon(itemIcon)}</span><span><b>${esc(text)}</b>${detail ? `<small>${esc(detail)}</small>` : ''}</span>${icon('arrow-right')}</a></li>`).join('')}</ul></div></div></li>`;
  const serviceLinks = [...services.map(s => [s.title, s.path, s.icon]), ['Technologies we work with', '/technologies', 'laptop']];
  const peopleLinks = [
    ['Businesses', '/for-businesses', 'building', 'Recurring accounting and finance operations.'],
    ['Accounting firms', '/for-accounting-firms', 'briefcase', 'White-label delivery and review-ready files.'],
    ['Industry coverage', '/industries', 'layers', 'See how we scope work by sector.'],
    ['Australian clients', '/australia', 'globe', 'Remote support for firms and businesses.'],
  ];
  return `<header class="hdr nx-header" id="hdr">
    <div class="topbar"><div class="container">
      <span>${icon('globe')} Kathmandu, Nepal · Supporting businesses across Nepal</span>
      <div class="nx-utility"><a href="/company-profile.pdf">${icon('file-text')} Company Profile</a><a href="mailto:${company.email}">${icon('mail')} ${company.email}</a></div>
    </div></div>
    <div class="hdr__bar"><div class="container hdr__in">${logo()}
      <nav aria-label="Primary"><ul class="nav" id="nav">
        ${menu('nx-services', 'Services', '/services', serviceLinks, 'Outsourcing services', 'Choose a recurring finance workflow or scope a specialist project.', '/services', 'View all services')}
        ${menu('nx-industries', 'Industries', '/industries', peopleLinks, 'Who we support', 'A delivery model for your business or accounting practice.', '/industries', 'View industries')}
        ${link('Why NEXA', '/why-nexa')}${link('Pricing', '/pricing')}${link('About', '/about')}
        <li class="m-only"><a class="nl" href="/careers">Careers</a></li>
        <li class="m-only m-cta"><a class="btn btn--navy" href="/request-a-quote">Request a Quote</a><a class="nx-mobile-profile" href="/company-profile.pdf">Company Profile</a><div class="m-soc">${socLinks()}</div><p><a href="mailto:${company.email}">${company.email}</a></p></li>
      </ul></nav>
      <div class="nx-header__actions"><button class="hdr-search" type="button" data-open-search aria-label="Search the site" aria-haspopup="dialog" aria-controls="sx">${searchBtnSvg}</button><a class="btn btn--navy btn--hdr" href="/request-a-quote">Request a Quote ${icon('arrow-right')}</a></div>
      <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="nav"><span></span><span></span><span></span></button>
    </div><div class="progress" id="progress" aria-hidden="true"></div></div>
  </header>`;
}

function footer() {
  const list = (links) => `<ul>${links.map(([label, href]) => `<li><a href="${href}">${esc(label)}</a></li>`).join('')}</ul>`;
  const focus = services.slice(0, 5).map(s => [s.title, s.path]);
  return `<footer class="nf"><div class="container nx-footer">
    <div class="nx-footer__main">
      <div class="nx-footer__brand">${logo('logo--light')}<p>Accounting and finance outsourcing for businesses across Nepal and accounting firms abroad.</p>
      <p class="nx-footer__location">${icon('globe')} Kathmandu, Nepal, 44600</p><div class="nf__soc">${socLinks()}</div></div>
      <div><h2>Services</h2>${list([...focus, ['All services', '/services']])}</div>
      <div><h2>Work with us</h2>${list([['For businesses', '/for-businesses'], ['For accounting firms', '/for-accounting-firms'], ['Industries', '/industries'], ['Australia', '/australia'], ['Pricing', '/pricing'], ['Technologies', '/technologies'], ['Company profile', '/company-profile.pdf']])}</div>
      <div><h2>Contact NEXA</h2><a class="nx-footer__contact" href="mailto:${company.email}">${company.email}</a><a class="nx-footer__contact" href="tel:${company.phone.replaceAll(' ', '')}">${company.phone}</a>${list([['About us', '/about'], ['Careers', '/careers'], ['Insights', company.blog], ['FAQs', '/faqs']])}</div>
    </div>
    <div class="nx-footer__legal"><span>&copy; <span id="yr">${new Date().getFullYear()}</span> ${esc(company.name)}</span>${list([['Privacy', '/privacy-policy'], ['Terms', '/terms-of-use'], ['Disclaimer', '/disclaimer'], ['Cookies', '/cookie-policy']])}<a href="#top" id="totop">Back to top</a></div>
  </div></footer>
  <div class="hx-wa"><a href="${wa('Hello NEXA, I would like to discuss outsourcing.')}" target="_blank" rel="noopener" aria-label="Chat with NEXA on WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${WA_PATH}"/></svg></a><span>Chat on WhatsApp</span></div>`;
}

/* site search dialog (populated from /assets/search-index.json by site.js) */
const searchDialog = `<div class="sx" id="sx" role="dialog" aria-modal="true" aria-label="Search NEXA" hidden><div class="sx__bg" data-sx-close></div><div class="sx__box"><form class="sx__form" role="search" action="/services" onsubmit="return false">${icon('search')}<input id="sxq" type="search" placeholder="Search services, industries, FAQs…" autocomplete="off" spellcheck="false" aria-controls="sxr" enterkeyhint="search"><button type="button" class="sx__x" data-sx-close aria-label="Close search">Esc</button></form><div class="sx__chips" id="sxc" role="group" aria-label="Filter results"></div><div class="sx__res" id="sxr" role="listbox" aria-label="Search results"></div><p class="sx__hint" aria-hidden="true"><span><kbd>↑</kbd><kbd>↓</kbd> navigate</span><span><kbd>Enter</kbd> open</span><span><kbd>Esc</kbd> close</span></p></div></div>`;

/* page-hero image slot: pageHero() emits %%HEROIMG%%, layout() swaps in the configured image (or the reserved empty space) */
const heroUrl = (path) => { const h = media.heroImages || {}; const sect = '/' + path.split('/')[1]; return safeUrl(h[path] || h[sect + '/*'] || h.default || ''); };
const heroSlot = (path) => { const u = heroUrl(path); return u ? `<figure class="phero__media"><img src="${esc(u)}" alt="" width="1200" height="800" decoding="async"></figure>` : `<div class="phero__media phero__media--empty" aria-hidden="true"><!-- Hero image slot: set a link in src/content/media.mjs -->${icon('image')}<span>Hero image</span></div>`; };
export const homeHeroImage = () => safeUrl((media.heroImages || {})['/']) || '/assets/img/hero-mountain.jpg';

export function layout({ title, desc, path, body: rawBody, preload = '', noindex = false, home = false, ld = [], bc = [], ogType = 'website', head = '' }) {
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
<link rel="preload" href="/assets/fonts/source-serif-4-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/site.css"><link rel="stylesheet" href="/assets/css/corporate.css"><script>document.documentElement.classList.add('js')</script>${lds}</head>
<body id="top"><a class="skip" href="#main">Skip to content</a>${header(path)}<main id="main" tabindex="-1" class="${home ? 'home ' : ''}${body.includes('hx-ctaw') ? 'has-cta' : ''}">${body}</main>${footer()}${searchDialog}
<script src="/assets/js/site.js" defer></script></body></html>`;
}

export const crumbs = (items) => `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a>${items.map(([l, h]) => `<span aria-hidden="true">/</span>${h ? `<a href="${h}">${esc(l)}</a>` : `<span aria-current="page">${esc(l)}</span>`}`).join('')}</nav>`;
const ridge = `<svg class="phero__ridge" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true"><path d="M0 300V180l120-70 90 50 140-110 130 100 110-60 150 90 120-80 140 100 100-60v260z" fill="#1c3d60"/><path d="M0 300V230l150-60 120 40 160-80 140 90 150-50 130 70 150-60 200 60v120z" fill="#14304F"/></svg>`;
export const pageHero = (eyebrow, h1, lead, crumbItems, extra = '', cls = '', photo = true) => `<section class="phero${cls ? ' ' + cls : ''}">${ridge}<div class="container phero__in"><div class="phero__t">${crumbs(crumbItems)}${eyebrow ? `<span class="eyebrow">${esc(eyebrow)}</span>` : ''}<h1>${esc(h1)}</h1>${lead ? `<p class="lead">${esc(lead)}</p>` : ''}${extra}</div>${photo ? '%%HEROIMG%%' : ''}</div></section>`;
export const checks = (arr, two = false) => `<ul class="checks${two ? ' checks--2' : ''}">${arr.map((x) => `<li>${icon('check')}<span>${esc(x)}</span></li>`).join('')}</ul>`;
const ctaPoints = [['check', 'Scope agreed in writing'], ['lock', 'Confidential handling'], ['globe', 'Remote-ready support']];
const ext = (h) => (/^https?:/.test(h) ? ' target="_blank" rel="noopener"' : '');
export const ctaBand = (h = 'Ready to Move Your Business Forward?', p = 'Tell us about your business and the support you need. Our team will work with you to understand your requirements and discuss a suitable way forward.', a = ['Request a Quote', '/request-a-quote'], b = ['Explore Our Services', '/services'], o = {}) => {
  const msg = o.wa || 'Hello NEXA, I would like to discuss my requirements.';
  const pts = o.points === false ? [] : o.points || ctaPoints;
  return `<section class="hx-ctaw" aria-labelledby="cta-h"><div class="container"><div class="hx-cta2 reveal"><div class="hx-cta2__c"><span class="eyebrow">${esc(o.eyebrow || 'GET IN TOUCH')}</span><h2 id="cta-h">${esc(h)}</h2><p>${esc(p)}</p><div class="btn-row"><a class="btn btn--gold" href="${a[1]}"${ext(a[1])}>${esc(a[0])} ${icon('arrow-right')}</a><a class="btn btn--ghost-light" href="${b[1]}"${ext(b[1])}>${esc(b[0])}</a></div>${pts.length ? `<ul class="hx-pts">${pts.map(([i, t]) => `<li>${icon(i)}${esc(t)}</li>`).join('')}</ul>` : ''}</div><div class="hx-cc hx-cta2__c"><a href="mailto:${company.email}">${ico('mail')}<span><small>EMAIL</small>${company.email}</span></a><a href="${wa(msg)}" target="_blank" rel="noopener">${icoB('whatsapp')}<span><small>WHATSAPP</small>${company.phone}</span></a><div>${ico('globe')}<span><small>COVERAGE</small>${esc(company.coverage)}</span></div></div></div></div></section>`;
};
export { svcGroups };
