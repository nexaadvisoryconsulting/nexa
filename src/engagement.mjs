import { checks, esc, icon } from './lib.mjs';
import { plans } from './content/outsourcing.mjs';
import { volumes } from './quote-form.mjs';

export const deliverablesPath = '/sample-deliverables';
export const engagementAssets = '<link rel="stylesheet" href="/assets/css/engagement.css"><script src="/assets/js/engagement.js" defer></script>';

const comparisonItems = [
  ['Monthly bank or card transactions', 'Up to 60', 'Up to 180', 'Up to 350'],
  ['Bank or card accounts', 'Up to 2', 'Up to 4', 'Up to 6'],
  ['Bookkeeping cadence', 'Monthly', 'Fortnightly', 'Weekly'],
  ['Reporting', 'Profit and loss, balance sheet, ledger ageing', 'Monthly reporting pack', 'Monthly reporting and KPI review'],
  ['Payroll inputs', 'Quoted separately', 'Up to 5 employees', 'Up to 10 employees'],
  ['Rolling 13-week cash forecast', 'Quoted separately', 'Quoted separately', 'Included'],
];
export function comparisonTable() {
  return `<p class="nx-swipe-hint">Swipe or scroll to compare all three plans.</p>
  <div class="nx-comparison" role="region" aria-label="Compare NEXA monthly plans" tabindex="0">
    <table><caption class="sr-only">NEXA monthly outsourcing package comparison</caption>
    <thead><tr><th scope="col">What you receive</th>${plans.map(p => `<th scope="col">${esc(p.name)}<small>From USD ${p.price}/month</small></th>`).join('')}</tr></thead>
    <tbody>${comparisonItems.map(([label, ...values]) => `<tr><th scope="row">${esc(label)}</th>${values.map(value => `<td>${esc(value)}</td>`).join('')}</tr>`).join('')}</tbody></table>
  </div>`;
}

export function planFinder() {
  const options = [...volumes.slice(0, 4).map((label, rank) => [label, rank]), [volumes.at(-1), 'unknown']];
  return `<div class="nx-finder" data-plan-finder hidden>
    <div><h3>Find a starting plan</h3><p>For one entity. Select your volume and the highest level of support you need.</p></div>
    <div class="nx-finder__controls">
      <label>Bank or card transactions<select data-finder-volume><option value="">Choose a range</option>${options.map(([label, rank]) => `<option value="${rank}" data-volume-label="${esc(label)}">${esc(label)}</option>`).join('')}</select></label>
      <label>What do you need?<select data-finder-support><option value="0">Monthly books and reports</option><option value="1">Fortnightly or payroll (up to 5)</option><option value="2">Weekly, forecasts or payroll (up to 10)</option><option value="3">Multiple entities or payroll over 10</option></select></label>
    </div>
    <div class="nx-finder__result" aria-live="polite"><p data-finder-recommendation>Select a transaction range to start.</p><a class="btn btn--navy" data-finder-link href="/request-a-quote" hidden>Request this plan</a></div>
    <script type="application/json" data-finder-plans>${JSON.stringify(plans.map(({ name, slug, price }) => ({ name, slug, price })))}</script>
  </div>`;
}

const usd = amount => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount);
const sampleTable = (caption, lines) => `<table><caption>${caption}</caption><thead><tr><th scope="col">Line item</th><th scope="col">USD</th></tr></thead><tbody>${lines.map(([label, value]) => `<tr><th scope="row">${label}</th><td>${usd(value)}</td></tr>`).join('')}</tbody></table>`;

export function sampleWorkspace() {
  const revenue = 84200;
  const costs = 31200;
  const overhead = 34000;
  const operatingProfit = revenue - costs - overhead;
  const openingCash = 28000;
  const receipts = 76600;
  const payments = 68400;
  const closingCash = openingCash + receipts - payments;
  return `<div class="nx-sample">
    <div class="nx-sample__intro"><span class="ico">${icon('file-text')}</span><div><h2>Sample month-end pack</h2><p>Fictional business · June close · USD</p></div></div>
    <dl class="nx-sample__metrics"><div><dt>Revenue</dt><dd>${usd(revenue)}</dd></div><div><dt>Operating profit</dt><dd>${usd(operatingProfit)}</dd></div><div><dt>Closing cash</dt><dd>${usd(closingCash)}</dd></div></dl>
    <div class="nx-sample__reports">
      ${sampleTable('Profit and loss snapshot', [['Revenue', revenue], ['Direct costs', costs], ['Gross profit', revenue - costs], ['Operating expenses', overhead], ['Operating profit', operatingProfit]])}
      ${sampleTable('Cash movement', [['Opening balance', openingCash], ['Cash received', receipts], ['Cash paid', payments], ['Net cash movement', receipts - payments], ['Closing balance', closingCash]])}
    </div>
    <div class="nx-sample__queries"><h3>Open items for client review</h3>
      ${checks(['Confirm the cost allocation for a software renewal.', 'Provide the source documents for two unmatched receipts.', 'Confirm whether the overdue customer invoice is disputed.'])}
      <p class="muted">This sample shows one possible reporting format. Your scope and outputs are agreed before work begins.</p></div>
  </div>`;
}
