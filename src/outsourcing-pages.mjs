import { company } from './data.mjs';
import { layout, pageHero, ctaBand, checks, icon, esc } from './lib.mjs';
import { services, priorityIndustries, plans, delivery, questions, audienceRoutes } from './content/outsourcing.mjs';
import { quoteForm } from './quote-form.mjs';
import { comparisonTable, deliverablesPath, engagementAssets, planFinder, sampleWorkspace } from './engagement.mjs';

const btn = (label, path, variant = 'navy') => `<a class="btn btn--${variant}" href="${esc(path)}">${esc(label)} ${icon('arrow-right')}</a>`;
const section = (body, alt = false, id = '') => `<section data-nx-section class="section nx-section${alt ? ' section--alt' : ''}"${id ? ` id="${id}"` : ''}><div class="container">${body}</div></section>`;
const heading = (title, copy = '', label = '') => `<div class="section-head">${label ? `<span class="eyebrow">${esc(label)}</span>` : ''}<h2>${esc(title)}</h2>${copy ? `<p class="lead">${esc(copy)}</p>` : ''}</div>`;
const cards = (items, columns = 3) => `<div class="grid g${columns} nx-grid">${items.map(({ icon: i, title, description, path }) => path ?
  `<a href="${esc(path)}" class="card nx-card"><span class="ico">${icon(i)}</span><h3>${esc(title)}</h3><p>${esc(description)}</p><span class="link-arrow">Explore ${icon('arrow-right')}</span></a>` :
  `<div class="panel nx-card"><span class="ico">${icon(i)}</span><h3>${esc(title)}</h3><p>${esc(description)}</p></div>`).join('')}</div>`;
const steps = () => `<ol class="nx-steps">${delivery.map(([title, copy]) => `<li><h3>${esc(title)}</h3><p>${esc(copy)}</p></li>`).join('')}</ol>`;
const faqs = () => `<div class="acc">${questions.map(([q, a]) => `<details><summary>${esc(q)}</summary><div class="ans">${esc(a)}</div></details>`).join('')}</div>`;
const request = (heading = 'Tell us what you want to hand over', copy = 'Share your workload, systems and deadlines. We’ll propose a starting scope and quote in USD.', route = '/request-a-quote') =>
  ctaBand(heading, copy, ['Request a Quote', route], ['View Pricing', '/pricing']);

const companyProfile = '/company-profile.pdf';
function responsiveImage({ name, widths, sizes, alt, priority = false }) {
  const base = '/assets/img/' + name + '-';
  const largest = widths.at(-1);
  const srcset = widths.map(width => `${base}${width}.webp ${width}w`).join(', ');
  const src = `${base}${largest}.webp`;
  return `<img src="${src}" srcset="${srcset}" sizes="${esc(sizes)}" alt="${esc(alt)}" width="${largest}" height="${Math.round(largest * 2 / 3)}"${priority ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>`;
}
const examples = [
  { name: 'practice-support', alt: 'Accounting team reviewing documents at a meeting' },
  { name: 'business-operations', alt: 'Financial reports, a calculator and a tablet on a desk' },
];
const audiences = [
  { title: 'For accounting firms', icon: 'briefcase', description: 'Add white-label capacity for bookkeeping, month-end work and client-file preparation.', path: audienceRoutes.firms },
  { title: 'For businesses', icon: 'building', description: 'Hand over recurring finance tasks and get reconciled books and reporting you can use.', path: audienceRoutes.businesses },
];

const pricingCards = () => `<div class="grid g3 nx-grid nx-plans">${plans.map((plan, index) => `<article class="panel nx-plan${index === 1 ? ' nx-plan--highlight' : ''}"><h3>${plan.name}</h3><p>${plan.description}</p><p class="nx-rate"><span>From USD</span><strong>${plan.price}</strong><span>per month</span></p>${checks(plan.services)}${btn('Request this plan', '/request-a-quote?plan=' + plan.slug, index === 1 ? 'gold' : 'ghost')}</article>`).join('')}</div>`;

export function writeOutsourcingPages(write) {
  function page(path, title, desc, body, options = {}) {
    const { eyebrow = '', trail = [[title]], action = '', ...meta } = options;
    write(path, layout({ title: `${title} | NEXA`, desc, path, body: `${pageHero(eyebrow, title, desc, trail, action)}${body}`, ...meta }), { index: !meta.noindex });
  }

  const homeDesc = 'NEXA provides outsourced bookkeeping, month-end reporting and finance operations for businesses across Nepal and accounting firms abroad.';
  write('/', layout({ title: 'Outsourced Accounting & Finance for Businesses and Firms | NEXA', desc: homeDesc, path: '/', home: true, body: `
  <section class="nx-home-hero"><div class="container nx-home-hero__inner"><div class="nx-hero-copy">
    <span class="eyebrow">ACCOUNTING &amp; FINANCE OUTSOURCING</span>
    <h1>Your outsourced <em>finance team.</em></h1>
    <p class="lead">Bookkeeping, month-end reporting and finance operations for businesses across Nepal. White-label delivery for accounting firms abroad.</p>
    <div class="btn-row">${btn('Request a Quote', '/request-a-quote', 'navy')}<a class="nx-hero-link" href="/services">Explore Services ${icon('arrow-right')}</a></div>
    <ul class="nx-hero-points"><li>${icon('check')} Defined deliverables</li><li>${icon('check')} Work in your systems</li></ul>
  </div><figure class="nx-home-visual">
    ${responsiveImage({ name: 'hero-review', widths: [480, 768, 1100], sizes: '(max-width: 680px) calc(100vw - 40px), (max-width: 1260px) 45vw, 575px', alt: 'Reviewing financial statements and working schedules', priority: true })}
    <figcaption><span>${icon('clipboard-check')}</span><div><strong>Month-end reporting</strong><small>Reconciled balances and a clear list of open items</small></div></figcaption>
  </figure></div></section>
  <section class="nx-platforms" aria-label="Accounting platforms"><div class="container"><span>Work in your existing systems</span><ul><li>Xero</li><li>QuickBooks Online</li><li>MYOB</li><li>Microsoft Excel</li></ul></div></section>
  ${section(heading('Choose the support your team needs', 'Start with one workflow or bring several finance tasks into an ongoing engagement.', 'WAYS TO WORK WITH NEXA') +
    `<div class="nx-audiences">${audiences.map((x, i) => `<a href="${x.path}" class="nx-audience nx-audience--${i}">
    <div class="nx-audience__photo">${responsiveImage({ ...examples[i], widths: [480, 800], sizes: '(max-width: 680px) calc(100vw - 40px), 40vw' })}</div>
    <div class="nx-audience__body"><span class="ico">${icon(x.icon)}</span><h3>${x.title}</h3><p>${x.description}</p><span class="link-arrow">Explore this option ${icon('arrow-right')}</span></div></a>`).join('')}</div>`)}
  ${section(heading('What you can outsource', 'From the day-to-day ledger to forward-looking reports, every service starts with agreed outputs.', 'SERVICES') + cards(services) + `<p class="nx-more">${btn('All Outsourcing Services', '/services', 'ghost')}</p>`, true, 'outsourcing-services')}
  ${section(`<div class="nx-delivery"><div>${heading('Know what comes back to you', 'We agree the scope, reporting calendar and responsibilities before work begins. Each handover gives your team a clear view of completed work and open decisions.', 'HOW WE WORK')}${btn('Visit Why NEXA', '/why-nexa', 'ghost')}</div>
  <div class="nx-workpack"><div class="nx-workpack__top"><span class="ico">${icon('file-text')}</span><div><h3>An example month-end pack</h3><p>Illustrative deliverables</p></div></div><ul>
  <li>${icon('check')} Reconciliation schedules</li><li>${icon('check')} Monthly profit and loss and balance sheet</li><li>${icon('check')} Aged receivables and payables</li><li>${icon('check')} Open items and questions for review</li></ul><a class="link-arrow" href="${deliverablesPath}">Open the sample month-end pack ${icon('arrow-right')}</a></div></div>` + steps(), false, 'deliverables')}
  ${section(heading('Finance support by industry', 'See what outsourcing could look like in your sector.', 'INDUSTRIES') + cards(priorityIndustries.slice(0, 6)) + `<p class="nx-more">${btn('View Industry Coverage', '/industries', 'ghost')}</p>`, true, 'industry-coverage')}
  ${section(heading('Monthly packages', 'Starting prices for one entity. White-label capacity and project work are quoted by scope.', 'PRICING') + pricingCards() + `<p class="nx-more"><a class="link-arrow" href="/pricing">Compare full plans and project fees ${icon('arrow-right')}</a></p>`)}
  ${request()}` }));

  page('/services', 'Accounting & finance outsourcing services', 'Choose recurring bookkeeping, month-end reporting, finance operations or a defined project.',
    section(heading('Services you can hand over') + cards(services)) + section(heading('Engagement options') + cards(audiences, 2), true) + request());
  for (const s of services) {
    page(s.path, s.title, s.description, section(heading('What your scope can include') + checks(s.outputs)) +
      section(heading('How we work with your team') + steps(), true) + request(`Discuss ${s.title.toLowerCase()}`, 'Tell us how you currently handle the work and what you need back.', '/request-a-quote?service=' + s.slug),
      { trail: [['Services', '/services'], [s.title]], action: btn('Request a Quote', '/request-a-quote?service=' + s.slug, 'gold') });
  }

  page('/industries', 'Finance outsourcing by industry', 'Outsource the processes that match the way your business operates and reports.',
    section(cards(priorityIndustries)) + request());
  for (const industry of priorityIndustries) {
    page(industry.path, industry.title, industry.description,
      section(heading('Illustrative deliverables', industry.output) + cards(services.slice(0, 4))) +
      section(heading('We agree the handover around your workflow') + steps(), true) + request(),
      { trail: [['Industries', '/industries'], [industry.title]] });
  }

  page('/outsourcing', 'Outsourced accounting and finance', 'From one workflow to recurring finance operations, choose the support that fits your team.',
    section(cards(audiences, 2)) + section(heading('What we support') + cards(services), true) +
    section(heading('How delivery works') + steps()) + request(),
    { action: btn('Request a Quote', '/request-a-quote', 'gold') });

  page(audienceRoutes.firms, 'White-label accounting for firms', 'Add back-office bookkeeping and month-end capacity while your practice keeps the client relationship and final sign-off.',
    section(heading('Where we fit into your practice') + checks(['Bookkeeping and reconciliations in your client files', 'Month-end schedules and review-ready workpapers', 'Client queries routed through your nominated contact', 'Recurring capacity, defined projects or a trial file'])) +
    section(heading('Your templates, approvals and quality review') + steps(), true) +
    request('Scope white-label capacity', 'Share your file volume, turnaround and review process. We can start with one representative file.', '/request-a-quote?audience=firms'));
  page(audienceRoutes.businesses, 'Outsourced finance for businesses', 'Stay on top of your books, supplier balances, customer collections and month-end reporting.',
    section(heading('Build the scope around your finance team') + cards(services)) +
    section(heading('Compare monthly options') + pricingCards(), true) +
    request('Scope your finance workflow', 'Tell us what you want to hand over, your software and how often you need the outputs.', '/request-a-quote?audience=businesses'));
  page('/australia', 'Accounting outsourcing for Australia', 'Remote bookkeeping and finance support for Australian businesses and white-label capacity for accounting practices.',
    section(heading('Work with a team that fits your workflow') + cards(audiences, 2)) +
    section(heading('Scope and responsibilities') + checks(['Xero, MYOB or other agreed accounting tools', 'Handover times aligned with your team', 'Reconciliations and review schedules scoped in writing', 'Final sign-off, BAS lodgement and regulated advice remain with the client or appointed practitioner']), true) +
    request('Discuss your Australian engagement', 'Share your workflow, software and reporting needs to get a USD quote.', '/request-a-quote?market=australia'));

  page('/why-nexa', 'Why work with NEXA', 'Know what work we own, when you’ll receive it, and how we handle exceptions.',
    section(heading('How delivery works') + steps()) +
    section(heading('What you can expect') + cards([
      { title: 'Defined scope', icon: 'clipboard-check', description: 'A written list of deliverables, deadlines and decisions your team retains.' },
      { title: 'Review trail', icon: 'layers', description: 'Working schedules and an open-items list that shows what still needs your input.' },
      { title: 'Access and handover', icon: 'shield', description: 'Agreed access, communication channels and procedures for handing work back.' },
    ]), true) +
    section(heading('Illustrative month-end pack', 'A typical pack can contain a reconciliation summary, aged balances, a P&L and balance sheet, and an exceptions list.') + btn('View the Sample Pack', deliverablesPath, 'ghost')) +
    request());

  page(deliverablesPath, 'Sample finance deliverables', 'See how monthly financial reporting, cash movements and follow-up items can look in an outsourced finance engagement.',
    section(sampleWorkspace()) +
    section(heading('What we tailor for your team') + cards([
      { title: 'Business owners', icon: 'bar-chart', description: 'Agree which numbers, exceptions and actions belong in your monthly management pack.', path: '/for-businesses' },
      { title: 'Accounting practices', icon: 'briefcase', description: 'Agree the schedules, review notes and handover format for white-label work.', path: '/for-accounting-firms' },
    ], 2), true) +
    request('Discuss your reporting requirements', 'Tell us the reports you need and who reviews them.', '/request-a-quote?service=financial-reporting'),
    { head: engagementAssets });

  page('/pricing', 'Outsourcing pricing', 'Indicative USD starting rates. Choose a monthly package or request a quote for dedicated capacity or a project.',
    section(pricingCards() + '<p class="muted nx-more">Monthly plans cover one entity. Transaction limits refer to bank and card lines. Setup, backlog, software and applicable taxes are quoted separately. Payroll covers input preparation.</p>') +
    section(heading('Compare monthly plans') + comparisonTable() + planFinder(), true, 'compare') +
    section(heading('Projects & specialist support') +
      '<dl class="nx-prices"><div><dt>Hourly bookkeeping support</dt><dd>From USD 15/hour</dd></div><div><dt>KPI dashboard setup</dt><dd>From USD 450/project</dd></div><div><dt>Financial modelling</dt><dd>From USD 650/project</dd></div><div><dt>Automated reporting setup</dt><dd>From USD 550/project</dd></div><div><dt>Virtual CFO support</dt><dd>From USD 950/month</dd></div><div><dt>White-label or dedicated capacity</dt><dd>Custom quote</dd></div></dl>', true) +
    section(heading('Pricing questions') + faqs()) + request(), { head: engagementAssets });

  page('/about', 'About NEXA', 'NEXA Advisory & Consulting is a Nepal-based accounting and finance outsourcing partner for businesses and accounting firms.',
    section(heading('Mission & vision') + cards([
      { title: 'Our mission', icon: 'target', description: 'Give businesses and practices dependable finance support through reconciled records, clear responsibilities and practical reporting.' },
      { title: 'Our vision', icon: 'globe', description: 'Become a trusted Nepal-based outsourcing partner for businesses and practices in Australia and other markets.' },
    ], 2)) +
    section(heading('How we’re building NEXA') + checks(['Focus on bookkeeping, reconciliations, reporting and repeatable finance operations', 'Start with Australia and support other markets by scope', 'Use documented review steps and grow engagements as client needs develop']) + btn('Download the Company Profile', companyProfile, 'ghost'), true) + request());

  page('/faqs', 'Outsourcing FAQs', 'Find answers about pricing, onboarding, white-label work and client approval responsibilities.',
    section(faqs()) + request());
  page('/request-a-quote', 'Request a quote', 'Tell us about your business or practice and the finance work you want to outsource.',
    section(`<div class="detail"><div class="form-card"><p class="nx-request-summary" data-quote-summary aria-live="polite" hidden></p>${quoteForm()}</div><aside><div class="panel"><h2>What happens next</h2><p>We review your workflows and estimated workload, then follow up to confirm scope, turnaround and pricing.</p></div><div class="panel"><h3>Prefer email?</h3><a href="mailto:${company.email}">${company.email}</a></div></aside></div>`) +
    ctaBand('See the available plans', 'Compare indicative starting prices for one entity.', ['View Pricing', '/pricing'], ['Explore Services', '/services']), { head: engagementAssets });
  page('/staff/enquiries', 'Staff enquiries', 'Sign in to view and update enquiries from the NEXA website.',
    section(`<div class="form-card nx-staff"><form class="form" id="staff-login" method="post" action="/api/staff-enquiries?action=login"><label>Email<input name="email" type="email" autocomplete="username" required></label><label>Password<input name="password" type="password" autocomplete="current-password" required></label><button class="btn btn--navy">Sign in</button></form><button class="btn btn--ghost" id="staff-logout" type="button" hidden>Sign out</button><p id="staff-status" role="status"></p><div id="staff-list" class="grid"></div><noscript>Enable JavaScript to use the staff dashboard.</noscript></div><script src="/assets/js/staff-enquiries.js" defer></script>`),
    { noindex: true, eyebrow: 'STAFF ACCESS' });
  page('/contact', 'Contact NEXA', 'Reach our Nepal-based team for outsourcing enquiries, partnerships or general questions.',
    section(`<div class="detail"><div class="form-card">${quoteForm('contact')}</div><aside><div class="panel"><h2>Email or phone</h2><p><a href="mailto:${company.email}">${company.email}</a></p><p><a href="tel:${company.phone.replaceAll(' ', '')}">${company.phone}</a></p></div></aside></div>`) + request());
}
