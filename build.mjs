// Zero-dependency static site generator. Run npm run build to publish ./dist.
import { mkdirSync, writeFileSync, cpSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { company, services as legacyServices, industries as legacyIndustries, DISCLAIMER } from './src/data.mjs';
import { esc, icon, layout, pageHero, ctaBand } from './src/lib.mjs';
import { meetPicker, calendarPanel, checklistTool, bookingFaq } from './src/booking.mjs';
import { jobs as allJobs } from './src/content/jobs.mjs';
import { sec, head, iconCards, stepsBlock, faqBlock, chipNav, banner } from './src/blocks.mjs';
import { writeOutsourcingPages } from './src/outsourcing-pages.mjs';
import { services, priorityIndustries } from './src/content/outsourcing.mjs';

const OUT = 'dist';
rmSync(OUT, { recursive: true, force: true }); mkdirSync(OUT, { recursive: true }); cpSync('public', OUT, { recursive: true });
const urls = []; const today = new Date().toISOString().slice(0, 10);
const write = (route, html, { index = true, file } = {}) => {
  const p = join(OUT, file || (route === '/' ? 'index.html' : join(route.replace(/^\//, ''), 'index.html')));
  mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, html); if (index) urls.push(route);
};
const faqLd = (qs) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: qs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const fitem = (html, cat, text) => html.replace(/^<(a|div|details)(?=[\s>])/, (m, t) => `<${t} data-fitem data-cat="${esc(cat)}" data-text="${esc(text.toLowerCase())}" `);
const toolbar = ({ id, target, label, ph, chips = [], noun, extra = '' }) => `<div class="toolbar toolbar--f" data-filter="#${target}"><div class="search-field"><label class="sr-only" for="${id}">${esc(label)}</label>${icon('search')}<input id="${id}" type="search" data-fsearch placeholder="${esc(ph)}" autocomplete="off" enterkeyhint="search"></div>${chips.length ? `<div class="chips" role="group" aria-label="${esc(label)}: filter by category"><button type="button" class="chip" data-fcat="" aria-pressed="true">All</button>${chips.map((c) => `<button type="button" class="chip" data-fcat="${esc(c)}" aria-pressed="false">${esc(c)}</button>`).join('')}</div>` : ''}<p class="fcount" data-fcount data-noun="${esc(noun)}" aria-live="polite"></p>${extra}</div>`;
const noMatch = '<div class="empty" data-fnone hidden><h3>No matching vacancies</h3><p>Try different words or clear the filter.</p></div>';

/* ---------- Careers forms ---------- */
const FORMSPREE = 'https://formspree.io/f/mpqvnlnb';
const field = (id, label, { type = 'text', req = true, ph = '', ac = '' } = {}) => `<div><label for="${id}">${label}${req ? ' <span class="req" aria-hidden="true">*</span>' : ''}</label><input id="${id}" name="${id}" type="${type}" ${req ? 'required' : ''} ${ac ? `autocomplete="${ac}"` : ''} placeholder="${esc(ph)}"></div>`;
const formOpen = (name, success, extra = '') => `<form class="form" name="${name}" method="POST" action="${FORMSPREE}" ${extra} data-formspree data-success="${esc(success)}"><input type="hidden" name="form_name" value="${name}"><input type="hidden" name="_subject" value="NEXA website: Job application"><input type="hidden" name="_next" value="${company.site}/thank-you"><p class="hp" aria-hidden="true"><label>Do not fill this out <input name="_gotcha" tabindex="-1" autocomplete="off"></label></p>`;
const formClose = (label) => `<div class="form-status" role="status" aria-live="polite"></div><button class="btn btn--navy" type="submit"><span class="lbl">${label}</span></button></form>`;

writeOutsourcingPages(write);

/* ---------- Blog: lives on Blogger (blog.nexa.com.np). /blog is only a redirect page (Netlify also 301-redirects it, see netlify.toml) ---------- */
write('/blog', layout({ title: 'NEXA Blog | blog.nexa.com.np', desc: 'Our blog is published at blog.nexa.com.np.', path: '/blog', noindex: true, head: `<meta http-equiv="refresh" content="0; url=${company.blog}">`, body: `${pageHero('BLOG & INSIGHTS', 'Taking you to our blog…', 'Our articles are published at blog.nexa.com.np.', [['Blog & Insights']], `<div class="btn-row"><a class="btn btn--gold" href="${company.blog}">Open the blog ${icon('arrow-right')}</a></div><script>location.replace(${JSON.stringify(company.blog)});</script>`)}
${ctaBand('Have a Question We Haven’t Covered?', 'Send us a message and we will respond. You can also browse our FAQs for quick answers.', ['Ask a Question', '/contact'], ['Read the FAQs', '/faqs'], { wa: 'Hello NEXA, I have a question about accounting or compliance.' })}` }), { index: false });

/* ---------- Book a meeting (Calendly) ---------- */
write('/book', layout({ title: 'Book a Meeting | Physical, Group or One-on-One | NEXA', desc: 'Book a physical, group or one-on-one meeting with NEXA Advisory & Consulting. Choose a time that suits you and get an email confirmation.', path: '/book', bc: [['Book a Meeting', '/book']], ld: [faqLd(bookingFaq)], body: `${pageHero('BOOK A MEETING', 'Book a Meeting With NEXA.', 'Choose a physical, group or one-on-one meeting, then pick a date and time that suits you.', [['Book a Meeting']], `<ul class="phero__chips"><li>${icon('check')}Confirmation by email</li><li>${icon('check')}Easy rescheduling</li><li>${icon('check')}Works across time zones</li></ul>`)}
${sec(head('STEP 1', 'Choose your meeting type', 'Not sure? A One-on-One meeting is a good place to start.') + meetPicker(), { id: 'meeting' })}
${sec(head('STEP 2', 'Pick a date and time', 'Available times appear here after you choose a meeting type.') + calendarPanel(), { alt: true, id: 'calendar' })}
${sec(head('HOW IT WORKS', 'What happens after you book') + stepsBlock([['Choose a meeting', 'Pick Physical, Group or One-on-One to match who needs to be there.'], ['Select a time', 'Choose from the available slots in your own time zone.'], ['Get your confirmation', 'You receive an email confirmation with the details and options to reschedule.'], ['Meet and agree scope', 'We discuss your needs and, if we proceed, agree scope in writing before work starts.']]))}
${sec(head('PREPARE', 'Get your meeting checklist', 'Choose what you would like to discuss to see the information that usually helps.') + checklistTool(), { alt: true })}
${sec(head('QUESTIONS', 'About booking a meeting') + faqBlock(bookingFaq))}
${ctaBand('Prefer to Write First?', 'Send an enquiry or message us on WhatsApp and we will arrange a time that works for you.', ['Send an Enquiry', '/contact'], ['Chat on WhatsApp', `https://wa.me/${company.whatsapp}?text=${encodeURIComponent('Hello NEXA, I would like to arrange a meeting.')}`], { eyebrow: 'ANOTHER WAY TO REACH US', wa: 'Hello NEXA, I would like to arrange a meeting.' })}` }));

/* ---------- Careers ---------- */
const jobsLive = allJobs.filter((j) => j.published && (!j.deadline || j.deadline >= today));
const metaLine = (j) => [j.department, j.location, j.type].filter(Boolean).map(esc).join(' · ') + (j.deadline ? ` · Apply by ${fmtDate(j.deadline)}` : '');
write('/careers', layout({ title: 'Careers at NEXA | Join Our Team', desc: 'Explore accounting and finance outsourcing careers at NEXA Advisory & Consulting.', path: '/careers', bc: [['Careers', '/careers']], body: `${pageHero('CAREERS', 'Build your career with NEXA', 'Build practical skills in bookkeeping, reporting and outsourced finance operations.', [['Careers']])}
<section class="section"><div class="container grid g3">${[['shield', 'Professional values', 'Integrity, accuracy and responsibility in every task.'], ['book', 'Learning', 'Work that develops practical accounting and outsourcing skills.'], ['users', 'Teamwork', 'Clear communication and respect for each colleague’s role.']].map(([i, h, p], k) => `<div class="panel reveal" data-d="${k}"><span class="ico">${icon(i)}</span><h3>${h}</h3><p class="muted" style="margin:0">${p}</p></div>`).join('')}</div></section>
<section class="section section--alt"><div class="container"><h2>Current vacancies</h2>${jobsLive.length > 1 ? toolbar({ id: 'jobq', target: 'jobs', label: 'Search vacancies', ph: 'Search roles, departments or locations…', chips: [...new Set(jobsLive.map((j) => j.department).filter(Boolean))], noun: 'vacancies' }) : ''}<div id="jobs" class="grid" style="gap:1rem">${jobsLive.map((j) => fitem(`<div class="job" data-deadline="${esc(j.deadline || '')}"><div><h3 style="margin-bottom:.3rem">${esc(j.title)}</h3><div class="meta" style="margin:0">${metaLine(j)}</div>${j.summary ? `<p class="muted" style="margin:.5rem 0 0">${esc(j.summary)}</p>` : ''}</div><a class="btn btn--navy" href="/careers/${j.slug}">View &amp; Apply ${icon('arrow-right')}</a></div>`, j.department || '', `${j.title} ${j.department || ''} ${j.location || ''} ${j.type || ''} ${j.summary || ''}`)).join('')}${noMatch}<div class="empty" id="no-jobs" ${jobsLive.length ? 'hidden' : ''}><h3>No current openings</h3><p>We have no vacancies at the moment. Please revisit this page from time to time; any new roles will be published here.</p></div></div></div></section>
${sec(head('HIRING PROCESS', 'What to expect when you apply', 'A straightforward process, so you always know where you stand.') + stepsBlock([['Apply online', 'Submit your details and CV through the form on the vacancy page.'], ['We review applications', 'Applications are read by the team, and we may ask follow-up questions.'], ['Conversation', 'Shortlisted candidates meet the team to discuss the role.'], ['Decision', 'Successful candidates are contacted by email with next steps.']]))}
${sec(head('WHAT WE LOOK FOR', 'The qualities that matter here') + iconCards([['check', 'Accuracy', 'Care with detail and a habit of checking your own work.'], ['chat', 'Clear communication', 'Explaining numbers and issues in plain language.'], ['book', 'Willingness to learn', 'Curiosity about accounting, tax and how businesses run.'], ['lock', 'Integrity and discretion', 'Respect for client confidentiality and professional standards.']], 'g4'), { alt: true })}
${sec(banner('No suitable vacancy right now?', `Email ${company.email} with a short introduction and your CV. We will get in touch if a suitable role opens.`, 'Email Your CV', `mailto:${company.email}?subject=${encodeURIComponent('General application')}`), { cls: 'section--tight' })}
${ctaBand('Interested in Joining NEXA?', 'Learn more about how we work, or get in touch with a question about careers.', ['Learn About NEXA', '/about'], ['Contact Us', '/contact'], { eyebrow: 'CAREERS', points: false, wa: 'Hello NEXA, I would like to ask about careers.' })}` }));
for (const j of jobsLive) {
  const list = (a) => `<ul>${(a || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  write(`/careers/${j.slug}`, layout({ title: `${j.title} | NEXA Careers`, desc: `${j.title} at NEXA Advisory & Consulting. ${j.summary || j.description || ''}`.trim().slice(0, 155), path: `/careers/${j.slug}`, bc: [['Careers', '/careers'], [j.title, `/careers/${j.slug}`]], ld: [{ '@context': 'https://schema.org', '@type': 'JobPosting', title: j.title, description: j.description, datePosted: today, ...(j.deadline ? { validThrough: j.deadline } : {}), employmentType: (j.type || '').toUpperCase().replace('-', '_'), hiringOrganization: { '@type': 'Organization', name: company.name, sameAs: company.site }, jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', ...(j.location ? { addressLocality: j.location } : {}), addressCountry: 'NP' } } }], body: `${pageHero('VACANCY', j.title, '', [['Careers', '/careers'], [j.title]], `<div class="meta">${metaLine(j)}</div>`)}<section class="section"><div class="container detail"><div class="prose"><h2 style="margin-top:0">About the role</h2><p>${esc(j.description)}</p>${j.responsibilities?.length ? `<h2>Responsibilities</h2>${list(j.responsibilities)}` : ''}${j.requirements?.length ? `<h2>Requirements</h2>${list(j.requirements)}` : ''}</div><aside><div class="panel panel--navy"><h3>Interested?</h3><p>Submit your details and CV through our application form.</p><a class="btn btn--gold" href="/careers/apply/${j.slug}">Apply for this position ${icon('arrow-right')}</a></div></aside></div></section>
${ctaBand('Questions About This Role?', 'Write to us and we will respond. You can also view all current vacancies.', ['Contact NEXA', '/contact'], ['All Vacancies', '/careers'], { eyebrow: 'CAREERS', points: false, wa: `Hello NEXA, I have a question about the ${j.title} role.` })}` }));
  write(`/careers/apply/${j.slug}`, layout({ title: `Apply: ${j.title} | NEXA Careers`, desc: `Apply for ${j.title} at NEXA.`, path: `/careers/apply/${j.slug}`, noindex: true, body: `${pageHero('APPLY', `Apply: ${j.title}`, 'We collect only what we need to consider your application.', [['Careers', '/careers'], ['Apply']])}<section class="section"><div class="container" style="max-width:780px"><div class="form-card">${formOpen('job-application', 'Thank you. Your application has been received. If your profile matches the role, we will contact you by email.', 'enctype="multipart/form-data"')}<input type="hidden" name="position" value="${esc(j.title)}">
<div class="row">${field('full_name', 'Full name', { ac: 'name' })}${field('email', 'Email', { type: 'email', ac: 'email' })}</div>${field('phone', 'Phone (optional)', { type: 'tel', req: false, ac: 'tel' })}
<div><label for="cover">Cover letter or message</label><textarea id="cover" name="cover_letter" maxlength="5000"></textarea></div>
<div><label for="cv">CV / resume (PDF, DOC or DOCX, max 5 MB) <span class="req" aria-hidden="true">*</span></label><input id="cv" name="resume" type="file" accept=".pdf,.doc,.docx" required></div>
<label class="check"><input type="checkbox" name="consent" value="yes" required><span>I agree to NEXA storing my application and CV for recruitment purposes, as described in the <a href="/privacy-policy">Privacy Policy</a>.</span></label>${formClose('Submit Application')}</div></div></section>` }), { index: false });
  urls.push(`/careers/${j.slug}`);
}

write('/thank-you', layout({ title: 'Thank you | NEXA', desc: 'Your message has been received.', path: '/thank-you', noindex: true, body: `${pageHero('THANK YOU', 'Your message has been received', 'Our team will respond by email.', [['Thank you']], `<div class="btn-row"><a class="btn btn--navy" href="/">Back to homepage</a></div>`)}
${sec(head('WHAT HAPPENS NEXT', 'Here’s what to expect') + stepsBlock([['We read your message', 'Your enquiry or application is received by our team.'], ['We respond by email', 'If we need more detail, or to suggest a time to talk, we will write to you.'], ['We discuss your needs', 'We review your situation and answer your questions.'], ['Scope is agreed in writing', 'For client enquiries, nothing starts until scope and deliverables are agreed.']]))}
${ctaBand('While You Wait, Explore NEXA.', 'Learn more about our services, the sectors we support and how an engagement works.', ['Explore Our Services', '/services'], ['Read the FAQs', '/faqs'], { eyebrow: 'IN THE MEANTIME', points: false })}` }), { index: false });

/* ---------- Legal ---------- */
const review = `<p class="notice"><strong>Legal review recommended.</strong> This page describes how this website currently operates. NEXA should have it reviewed by a qualified legal adviser to confirm it meets applicable Nepalese and other relevant requirements before relying on it.</p>`;
const mail = `<a href="mailto:${company.email}">${company.email}</a>`;
const legal = {
  'privacy-policy': ['Privacy Policy', `<p>Last updated: ${today}</p><h2>Information we collect</h2><ul><li><strong>Contact enquiries:</strong> name, work email, company, country, service of interest and message.</li><li><strong>Outsourcing enquiries:</strong> name, business email, company, country, engagement model, service, optional volume and plan, consent, and message.</li><li><strong>Job applications:</strong> name, email, optional phone, cover letter or message, and your uploaded CV.</li><li><strong>Meeting bookings:</strong> the name, email and details you enter in the booking calendar, which is provided by Calendly.</li></ul><h2>Why we use it</h2><p>To respond to your enquiry, assess an engagement or application, and keep records of our communications.</p><h2>Storage and processing</h2><p>Contact and quote enquiries are processed by our website and stored in Supabase for authorised NEXA staff. Job applications are processed separately by Formspree and forwarded to NEXA. Meeting bookings are handled by Calendly, which loads only after you choose a meeting type and processes your booking details under its own privacy notice. Our blog is published separately at blog.nexa.com.np on Google’s Blogger platform, which has its own privacy practices. Our website is hosted by Netlify,.</p><h2>Access</h2><p>Enquiries and applications are accessible only to authorised NEXA personnel. We do not publish them.</p><h2>Retention</h2><p>We keep enquiries and applications only as long as needed for the purpose collected. NEXA should state its exact retention periods here after review.</p><h2>Your requests</h2><p>You may ask us to access, correct or delete your information by emailing ${mail}.</p><h2>Cookies</h2><p>See our <a href="/cookie-policy">Cookie Policy</a>.</p><h2>Contact for privacy enquiries</h2><p>${mail}</p>${review}`],
  'terms-of-use': ['Terms of Use', `<h2>Use of this website</h2><p>This website provides general information about NEXA’s services. By using it you agree to these terms.</p><h2>No professional advice</h2><p>Content is general in nature and is not tax, legal, accounting or investment advice for your circumstances. Engagements are governed by a separate written scope.</p><h2>Accuracy</h2><p>We aim for accuracy but do not warrant that content is complete or current. Verify regulatory information with the relevant authority.</p><h2>Intellectual property</h2><p>Website content is owned by or licensed to NEXA. Do not reproduce it without permission.</p><h2>Limitation</h2><p>To the extent permitted by law, NEXA is not liable for loss arising from reliance on website content.</p><h2>Contact</h2><p>${mail}</p>${review}`],
  disclaimer: ['Disclaimer', `<p>${esc(DISCLAIMER)}</p><p>Nothing on this website guarantees tax outcomes, government approvals, loan approvals, investment returns or any other result. Information is general and should not replace professional advice specific to your situation.</p>${review}`],
  'cookie-policy': ['Cookie Policy', `<h2>What this site stores</h2><p>This website does not set advertising or analytics cookies. Our hosting provider may process technical request data (such as IP address) for delivery and security.</p><p>The booking calendar on the Book a Meeting page is provided by Calendly. It loads only after you choose a meeting type and may set its own cookies, governed by Calendly’s cookie policy. Our blog at blog.nexa.com.np is hosted on Blogger and may set cookies under Google’s policies.</p><h2>Changes</h2><p>If analytics or other cookies are added, this policy will be updated and a consent mechanism provided where required.</p><h2>Contact</h2><p>${mail}</p>${review}`],
};
for (const [slug0, [t, html]] of Object.entries(legal)) write(`/${slug0}`, layout({ title: `${t} | NEXA Advisory & Consulting`, desc: `${t} for NEXA Advisory & Consulting Pvt. Ltd.`, path: `/${slug0}`, body: `${pageHero('LEGAL', t, '', [[t]])}<section class="section"><div class="container prose">${html}</div></section>
<section class="section section--alt"><div class="container"><h2 style="font-size:1.4rem">Other policies</h2>${chipNav(Object.entries(legal).filter(([k]) => k !== slug0).map(([k, [n]]) => [`/${k}`, n]), 'Related policies')}</div></section>
${ctaBand('Questions About This Policy?', 'If anything here is unclear, or you would like to make a request about your information, write to us.', ['Contact NEXA', '/contact'], ['Back to Home', '/'], { eyebrow: 'NEED CLARIFICATION', points: false, wa: 'Hello NEXA, I have a question about your website policies.' })}` }));

/* ---------- 404, sitemap, robots ---------- */
write('/404', layout({ title: 'Page not found | NEXA', desc: 'Page not found.', path: '/404', noindex: true, body: `${pageHero('404', 'We couldn’t find that page', 'The page may have moved or the address may be mistyped.', [['Page not found']], `<div class="btn-row"><a class="btn btn--navy" href="/">Go to homepage</a><a class="btn btn--ghost" href="/contact">Contact us</a></div>`)}
${sec(head('POPULAR PAGES', 'Perhaps one of these will help') + `<div class="ind-grid">${[['calculator', 'Services', '/services'], ['building', 'Industries', '/industries'], ['globe', 'Outsourcing', '/outsourcing'], ['shield', 'Why NEXA', '/why-nexa'], ['users', 'About NEXA', '/about'], ['book', 'Blog & Insights', company.blog], ['calendar', 'Book a Meeting', '/book'], ['chat', 'FAQs', '/faqs'], ['mail', 'Contact', '/contact']].map(([i, t, h]) => `<a class="ind" href="${h}">${icon(i)}<span>${esc(t)}</span></a>`).join('')}</div>`)}
${ctaBand('Can’t Find What You Need?', 'Tell us what you were looking for and we will point you in the right direction.', ['Contact NEXA', '/contact'], ['Explore Our Services', '/services'], { eyebrow: 'NEED A HAND?', points: false })}` }), { index: false, file: '404.html' });

const serviceMoves = new Map([
  ['outsourced-accounting', '/outsourcing'],
  ['business-advisory', '/services/virtual-cfo'],
  ['internal-controls-risk', '/why-nexa'],
  ['ngo-ingo', '/industries/ngo-ingo'],
]);
const sectorMoves = new Map([
  ['startups', '/industries/sme'],
  ['retail-wholesale', '/industries/ecommerce'],
  ['real-estate', '/industries/construction'],
  ['consulting-practices', '/industries/professional-firms'],
  ['donor-funded', '/industries/ngo-ingo'],
  ['international-remote', '/outsourcing'],
  ['importers-exporters', '/industries/manufacturing'],
]);
const moves = [];
for (const { slug } of legacyServices) {
  if (!services.some(s => s.slug === slug)) {
    moves.push(['/services/' + slug, serviceMoves.get(slug) || '/services']);
  }
}
for (const { slug } of legacyIndustries) {
  if (!priorityIndustries.some(i => i.slug === slug)) {
    moves.push(['/industries/' + slug, sectorMoves.get(slug) || '/industries']);
  }
}
moves.push(['/become-a-client', '/request-a-quote'], ['/outsourcing.html', '/outsourcing'], ['/services.html', '/services'], ['/about.html', '/about']);
writeFileSync(join(OUT, '_redirects'), moves.map(([from, to]) => `${from} ${to} 301!`).join('\n') + '\n');

const pages = [
  ['Home', '/', 'Outsourced accounting and finance for businesses and firms.'],
  ['Services', '/services', 'Browse the workflows you can outsource.'],
  ['Industries', '/industries', 'See finance outsourcing by sector.'],
  ['White-label Accounting', '/for-accounting-firms', 'Extra bookkeeping and review-ready workpaper capacity.'],
  ['For Businesses', '/for-businesses', 'Managed bookkeeping, accounting and reporting.'],
  ['Australia', '/australia', 'Accounting outsourcing for Australian businesses and practices.'],
  ['Why NEXA', '/why-nexa', 'Scope, approvals, quality review and handovers.'],
  ['Pricing', '/pricing', 'Compare USD packages and find a starting plan.'],
  ['Technologies', '/technologies', 'Work with Xero, QuickBooks Online, MYOB, Microsoft Excel and Power BI.'],
  ['Sample Deliverables', '/sample-deliverables', 'See an example month-end pack, cash movements, and items for review.'],
  ['About', '/about', 'Learn about NEXA and download the company profile.'],
  ['Contact', '/contact', 'Reach our team by email, phone or enquiry form.'],
  ['Request a Quote', '/request-a-quote', 'Tell us about your workload and ask for a proposal.'],
  ['Careers', '/careers', 'Find current finance outsourcing vacancies.'],
  ['FAQs', '/faqs', 'Answers about outsourcing delivery, pricing and responsibilities.'],
  ['Book a Meeting', '/book', 'Find a time to speak with NEXA.'],
];
const searchIndex = [
  ...pages.map(([t, u, d]) => ({ t, u, c: 'Page', d, k: '', p: 1 })),
  ...services.map(s => ({ t: s.title, u: s.path, c: 'Service', d: s.description, k: s.outputs.join(' '), p: 1 })),
  ...priorityIndustries.map(s => ({ t: s.title, u: s.path, c: 'Industry', d: s.description, k: s.output, p: 0 })),
  ...jobsLive.map(j => ({ t: j.title, u: `/careers/${j.slug}`, c: 'Career', d: j.summary || '', k: j.department || '', p: 0 })),
];
writeFileSync(join(OUT, 'assets', 'search-index.json'), JSON.stringify(searchIndex));
writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${company.site}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /thank-you\nDisallow: /careers/apply/\nDisallow: /staff/\n\nSitemap: ${company.site}/sitemap.xml\n`);
console.log(`Built ${urls.length} indexable pages and ${moves.length} redirects -> ${OUT}/`);
