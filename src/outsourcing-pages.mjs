import { company } from './data.mjs';
import { layout, pageHero, ctaBand, checks, icon, esc } from './lib.mjs';
import { services, priorityIndustries, plans, delivery, questions, audienceRoutes } from './content/outsourcing.mjs';
import { buyerGuides, serviceSamples, technologies } from './content/buyer-guides.mjs';
import { quoteForm } from './quote-form.mjs';
import { comparisonTable, deliverablesPath, engagementAssets, planFinder, sampleWorkspace } from './engagement.mjs';

const btn = (label, path, variant = 'navy') => `<a class="btn btn--${variant}" href="${esc(path)}">${esc(label)} ${icon('arrow-right')}</a>`;
const section = (body, alt = false, id = '') => `<section class="section nx-section${alt ? ' section--alt' : ''}"${id ? ` id="${id}"` : ''}><div class="container">${body}</div></section>`;
const heading = (title, copy = '', label = '') => `<div class="section-head">${label ? `<span class="eyebrow">${esc(label)}</span>` : ''}<h2>${esc(title)}</h2>${copy ? `<p class="lead">${esc(copy)}</p>` : ''}</div>`;
const cards = (items, columns = 3) => `<div class="grid g${columns} nx-grid">${items.map(({ icon: i, title, description, path }) => path ?
  `<a href="${esc(path)}" class="card nx-card"><span class="ico">${icon(i)}</span><h3>${esc(title)}</h3><p>${esc(description)}</p><span class="link-arrow">Explore ${icon('arrow-right')}</span></a>` :
  `<div class="panel nx-card"><span class="ico">${icon(i)}</span><h3>${esc(title)}</h3><p>${esc(description)}</p></div>`).join('')}</div>`;
const steps = (items = delivery) => `<ol class="nx-steps">${items.map(([title, copy]) => `<li><h3>${esc(title)}</h3><p>${esc(copy)}</p></li>`).join('')}</ol>`;
const faqs = (items = questions) => `<div class="acc">${items.map(([q, a]) => `<details><summary>${esc(q)}</summary><div class="ans">${esc(a)}</div></details>`).join('')}</div>`;
const request = (heading = 'Tell us what you want to hand over', copy = 'Share your workload, systems and deadlines. We’ll propose a starting scope and quote in USD.', route = '/request-a-quote') =>
  ctaBand(heading, copy, ['Request a Quote', route], ['View Pricing', '/pricing'], { points: false });

const directory = items => `<ul class="nx-directory">${items.map(({ title, description, path }) => `<li><a href="${path}">
  <h3>${esc(title)}</h3><p>${esc(description)}</p>${icon('arrow-right')}</a></li>`).join('')}</ul>`;

const serviceGroups = [
  { title: 'Keep the books current', icon: 'calculator', services: ['accounting-bookkeeping', 'cleanup-migration'] },
  { title: 'Run finance operations', icon: 'layers', services: ['ap-ar', 'payroll-hr'] },
  { title: 'Close, report and plan', icon: 'bar-chart', services: ['financial-reporting', 'virtual-cfo', 'reporting-automation'] },
];

function serviceOverview() {
  return `<div class="nx-service-overview">${serviceGroups.map(group => `<article>
    <span class="nx-audience__icon">${icon(group.icon)}</span><h3>${group.title}</h3>
    <ul>${group.services.map(slug => {
      const service = services.find(item => item.slug === slug);
      return `<li><a href="${service.path}">${esc(service.title)} ${icon('arrow-right')}</a></li>`;
    }).join('')}</ul>
  </article>`).join('')}</div>`;
}

const companyProfile = '/company-profile.pdf';
const audiences = [
  { key: 'firms', title: 'For accounting firms', icon: 'briefcase', description: 'Add white-label capacity for bookkeeping, month-end work and client-file preparation.', path: audienceRoutes.firms },
  { key: 'businesses', title: 'For businesses', icon: 'building', description: 'Hand over recurring bookkeeping, supplier and customer balances, and month-end reporting.', path: audienceRoutes.businesses },
];

function audienceCards() {
  return `<div class="nx-audiences">${audiences.map(audience => {
    const guide = buyerGuides[audience.key];
    const label = audience.key === 'firms' ? 'Explore white-label support' : 'Explore business finance support';
    return `<article class="nx-audience">
      <span class="nx-audience__icon">${icon(audience.icon)}</span><h3>${audience.title}</h3><p>${audience.description}</p>
      <p class="nx-audience__example">Example deliverable <strong>${guide.example}</strong></p>
      <a class="link-arrow" href="${audience.path}">${label} ${icon('arrow-right')}</a>
    </article>`;
  }).join('')}</div>`;
}

function technologyList() {
  return `<dl class="nx-tech-list">${technologies.map(tool => `<div><dt><strong>${tool.name}</strong><span>${tool.group}</span></dt><dd>${tool.use}</dd></div>`).join('')}</dl>`;
}

function samplePanel(slug, { reviewNote = true } = {}) {
  const sample = serviceSamples[slug];
  return `<article class="nx-output" id="sample-${slug}"><div class="nx-output__heading"><span class="ico">${icon('file-text')}</span>
    <div><span class="eyebrow">Illustrative sample</span><h3>${sample.title}</h3></div></div>
    <dl>${sample.rows.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>
    ${reviewNote ? `<p><strong>Review note</strong> ${sample.note}</p>` : ''}</article>`;
}

function buyerIntro(key) {
  const guide = buyerGuides[key];
  return section(`<div class="nx-buyer-split"><div>${heading('What you receive', guide.benefit)}
    ${checks(key === 'firms'
      ? ['Bookkeeping and reconciliations in your client files', 'Month-end schedules and review-ready workpapers', 'Client queries routed through your nominated contact']
      : ['Reconciled bank and card balances', 'A schedule of supplier bills and customer invoices by scope', 'A monthly report and follow-up list shaped around your decisions'])}
    <p class="nx-more">${btn(guide.quote, '/request-a-quote?audience=' + key)}</p></div>${samplePanel(guide.sample)}</div>`);
}

const firstMonth = key => section(heading('Your first month with NEXA', 'We confirm the schedule and review process before the first handover.') + steps(buyerGuides[key].workflow), true);
const buyerFaqs = key => section(heading('Questions about getting started') + faqs(buyerGuides[key].questions));

const pricingCards = () => `<div class="grid g3 nx-grid nx-plans">${plans.map((plan, index) => `<article class="panel nx-plan${index === 1 ? ' nx-plan--highlight' : ''}"><h3>${plan.name}</h3><p>${plan.description}</p><p class="nx-rate"><span>From USD</span><strong>${plan.price}</strong><span>per month</span></p>${checks(plan.services)}${btn('Request this plan', '/request-a-quote?plan=' + plan.slug, index === 1 ? 'gold' : 'ghost')}</article>`).join('')}</div>`;

export function writeOutsourcingPages(write) {
  function page(path, title, desc, body, options = {}) {
    const { eyebrow = '', trail = [[title]], action = '', photo = false, ...meta } = options;
    write(path, layout({ title: `${title} | NEXA`, desc, path, body: `${pageHero(eyebrow, title, desc, trail, action, photo ? '' : 'phero--text', photo)}${body}`, ...meta }), { index: !meta.noindex });
  }

  const homeDesc = 'NEXA provides outsourced bookkeeping, month-end reporting and finance operations for businesses across Nepal and accounting firms abroad.';
  write('/', layout({ title: 'Outsourced Accounting & Finance for Businesses and Firms | NEXA', desc: homeDesc, path: '/', home: true, body: `
  <section class="nx-home-hero"><div class="container nx-home-hero__inner">
    <div class="nx-hero-copy">
      <span class="eyebrow">Accounting &amp; finance outsourcing</span>
      <h1>Reliable books. <span>A smoother close.</span></h1>
      <p class="lead">Outsourced bookkeeping, reconciliations and management reporting for businesses in Nepal and accounting practices abroad.</p>
      <div class="btn-row">${btn('Request a Quote', '/request-a-quote')}<a class="btn btn--ghost" href="/services">Explore Services</a></div>
    </div>
    <figure class="nx-hero-photo">
      <img src="/assets/img/hero-review-1100.webp"
        srcset="/assets/img/hero-review-480.webp 480w, /assets/img/hero-review-768.webp 768w, /assets/img/hero-review-1100.webp 1100w"
        sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1280px) 46vw, 550px"
        alt="Financial reports and working schedules being reviewed" width="1100" height="733" fetchpriority="high">
      <figcaption><span>What a month-end handover can include</span><a class="link-arrow" href="${deliverablesPath}">View sample reports ${icon('arrow-right')}</a></figcaption>
    </figure>
  </div></section>
  ${section(heading('Two ways to work with NEXA') + audienceCards(), false, 'work-with-nexa')}
  ${section(heading('What you can outsource', 'Start with one workflow or put the full month-end cycle on an agreed schedule.') + serviceOverview(), true, 'outsourcing-services')}
  ${section(`<div class="nx-home-tools"><div>${heading('Technologies we work with', 'Keep your accounting and reporting workflows in the tools your team already uses.')}<a class="link-arrow" href="/technologies">How we work in your systems ${icon('arrow-right')}</a></div>
    <ul aria-label="Supported accounting and reporting tools">${technologies.map(tool => `<li>${esc(tool.name)}</li>`).join('')}</ul></div>`, false, 'technologies')}
  ${section(`<div class="nx-home-proof"><div>${heading('What you get at month-end', 'Review the agreed schedules, a management pack and the questions that still need your input.')}
    <a class="link-arrow" href="${deliverablesPath}">Explore the sample pack ${icon('arrow-right')}</a></div>${samplePanel('financial-reporting', { reviewNote: false })}</div>
    <div class="nx-home-process">${steps()}<a class="link-arrow" href="/why-nexa">See how delivery works ${icon('arrow-right')}</a></div>`, false, 'deliverables')}
  ${section(`<div class="nx-home-collection"><div>${heading('Industries', 'Finance support shaped around your transactions, reporting deadlines and operating model.')}<a class="link-arrow" href="/industries">View all industries ${icon('arrow-right')}</a></div>${directory(priorityIndustries.slice(0, 6))}</div>`, false, 'industry-coverage')}
  ${section(heading('Monthly packages', 'Starting prices for one entity. White-label capacity and project work are quoted by scope.') + pricingCards() + `<p class="nx-more"><a class="link-arrow" href="/pricing">Compare full plans and project fees ${icon('arrow-right')}</a></p>`, true)}
  ${request()}` }));

  page('/services', 'Accounting & finance outsourcing services', 'Choose recurring bookkeeping, month-end reporting, finance operations or a defined project.',
    section(heading('Services you can hand over') + directory(services)) + section(heading('Engagement options') + audienceCards(), true) + section(heading('Work in your existing tools', 'See the accounting and reporting platforms we use and what we deliver with each.') + btn('See Technologies', '/technologies', 'ghost')) + request());
  for (const s of services) {
    page(s.path, s.title, s.description, section(`<div class="nx-buyer-split"><div>${heading('What your scope can include')}${checks(s.outputs)}</div>${samplePanel(s.slug)}</div>`) +
      section(heading('How we work with your team') + steps(), true) + request(`Discuss ${s.title.toLowerCase()}`, 'Tell us how you currently handle the work and what you need back.', '/request-a-quote?service=' + s.slug),
      { trail: [['Services', '/services'], [s.title]], action: btn('Request a Quote', '/request-a-quote?service=' + s.slug, 'gold') });
  }

  page('/industries', 'Finance outsourcing by industry', 'Outsource the processes that match the way your business operates and reports.',
    section(directory(priorityIndustries)) + request());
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
    buyerIntro('firms') + firstMonth('firms') +
    section(heading('Choose how to start') + cards([
      { title: 'Pilot file', icon: 'file-text', description: 'Start with one representative file, agreed workpapers and a named reviewer.' },
      { title: 'Recurring capacity', icon: 'calendar', description: 'Set a recurring schedule for the files and workflows your practice wants to hand over.' },
      { title: 'Defined project', icon: 'layers', description: 'Scope a cleanup, reconciliation backlog or reporting project with a clear handover.' },
    ])) + buyerFaqs('firms') +
    request('Scope white-label capacity', 'Share your file volume, turnaround and review process. We can start with one representative file.', '/request-a-quote?audience=firms'),
    { eyebrow: 'FOR ACCOUNTING FIRMS', action: btn(buyerGuides.firms.quote, '/request-a-quote?audience=firms') });
  page(audienceRoutes.businesses, 'Outsourced finance for businesses', 'Stay on top of your books, supplier balances, customer collections and month-end reporting.',
    buyerIntro('businesses') + firstMonth('businesses') +
    section(heading('Build the scope around your finance team') + cards(services)) +
    section(heading('Compare monthly options', 'Starting prices in USD for one entity.') + pricingCards(), true) + buyerFaqs('businesses') +
    request('Scope your finance workflow', 'Tell us what you want to hand over, your software and how often you need the outputs.', '/request-a-quote?audience=businesses'),
    { eyebrow: 'FOR BUSINESS OWNERS', action: btn(buyerGuides.businesses.quote, '/request-a-quote?audience=businesses') });

  page('/technologies', 'Accounting & reporting technologies', 'See the accounting platforms, spreadsheets and reporting tools we use in outsourced finance engagements.',
    section(heading('Tools we work with', 'Tell us which platform you use and what you need back each month.') + technologyList()) +
    section(heading('How we work in your systems') + cards([
      { title: 'Keep control of access', icon: 'lock', description: 'Agree which accounts and files NEXA needs and who approves access changes.' },
      { title: 'Agree what gets delivered', icon: 'clipboard-check', description: 'Decide which work belongs in your accounting platform and which schedules or dashboards you want delivered separately.' },
      { title: 'Plan migrations by scope', icon: 'layers', description: 'If you’re changing platforms, we can agree the chart mapping, opening balances and handover checks before work starts.', path: '/services/cleanup-migration' },
    ]), true) + request('Tell us what you already use', 'Include your accounting platform, reporting tools and any planned migration in your enquiry.'),
    { eyebrow: 'TECHNOLOGIES', action: btn('Request a Quote', '/request-a-quote') });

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
    section(heading('Explore individual examples', 'These illustrative outputs show what each workflow can produce.') + `<div class="nx-output-grid">${services.map(service => samplePanel(service.slug)).join('')}</div>`, true) +
    section(heading('What we tailor for your team') + cards([
      { title: 'Business owners', icon: 'bar-chart', description: 'Agree which numbers, exceptions and actions belong in your monthly management pack.', path: '/for-businesses' },
      { title: 'Accounting practices', icon: 'briefcase', description: 'Agree the schedules, review notes and handover format for white-label work.', path: '/for-accounting-firms' },
    ], 2), true) +
    request('Discuss your reporting requirements', 'Tell us the reports you need and who reviews them.', '/request-a-quote?service=financial-reporting'),
    { head: engagementAssets });

  page('/pricing', 'Outsourcing pricing', 'Indicative USD starting rates. Choose a monthly package or request a quote for dedicated capacity or a project.',
    section(pricingCards() + '<p class="muted nx-more">Monthly plans cover one entity. Transaction limits refer to bank and card lines. Setup, backlog, software and applicable taxes are quoted separately. Payroll covers input preparation.</p>') +
    section(heading('Compare monthly plans') + comparisonTable() + planFinder(), true, 'compare') +
    section(heading('What changes your quote?') + cards([
      { title: 'Volume and entities', icon: 'layers', description: 'More transactions, accounts or legal entities can change the time needed for processing and review.' },
      { title: 'Frequency and outputs', icon: 'calendar', description: 'Weekly bookkeeping, forecasts, payroll inputs and custom dashboards can change the scope.' },
      { title: 'Setup and backlog', icon: 'clipboard-check', description: 'We scope historical cleanup, software subscriptions, migration and setup separately where needed.' },
    ])) +
    section(heading('Projects & specialist support') +
      '<dl class="nx-prices"><div><dt>Hourly bookkeeping support</dt><dd>From USD 15/hour</dd></div><div><dt>KPI dashboard setup</dt><dd>From USD 450/project</dd></div><div><dt>Financial modelling</dt><dd>From USD 650/project</dd></div><div><dt>Automated reporting setup</dt><dd>From USD 550/project</dd></div><div><dt>Virtual CFO support</dt><dd>From USD 950/month</dd></div><div><dt>White-label or dedicated capacity</dt><dd>Custom quote</dd></div></dl>', true) +
    section(heading('Pricing questions') + faqs()) + request(), { head: engagementAssets });

  page('/about', 'About NEXA', 'NEXA Advisory & Consulting is a Nepal-based accounting and finance outsourcing partner for businesses and accounting firms.',
    section(heading('Mission & vision') + cards([
      { title: 'Our mission', icon: 'target', description: 'Give businesses and practices dependable finance support through reconciled records, clear responsibilities and practical reporting.' },
      { title: 'Our vision', icon: 'globe', description: 'Become a trusted Nepal-based outsourcing partner for businesses and practices in Australia and other markets.' },
    ], 2)) +
    section(heading('How we’re building NEXA') + checks(['Focus on bookkeeping, reconciliations, reporting and repeatable finance operations', 'Start with Australia and support other markets by scope', 'Use documented review steps and grow engagements as client needs develop']) + btn('Download the Company Profile', companyProfile, 'ghost'), true) + request(), { photo: true });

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
