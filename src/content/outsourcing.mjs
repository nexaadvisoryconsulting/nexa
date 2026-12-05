export const services = [
  ['accounting-bookkeeping', 'Bookkeeping & reconciliations', 'calculator', 'Agreed transaction coding, bank and card reconciliations, and a list of items that need your input.', ['Transaction classification and ledger maintenance', 'Bank, card and clearing-account reconciliations', 'Month-end queries and supporting schedules']],
  ['ap-ar', 'Accounts payable & receivable', 'coins', 'Keep supplier balances and customer collections visible and prepare payment schedules for your approval.', ['Bill entry and supplier reconciliations', 'Invoicing and receipt allocation by scope', 'Payables, receivables and draft follow-up lists']],
  ['payroll-hr', 'Payroll administration support', 'users', 'Organise payroll inputs and reconcile approved payroll records.', ['Timesheet and employee-change collation', 'Payroll input schedules', 'Approved payroll journal reconciliation']],
  ['financial-reporting', 'Month-end close & reporting', 'bar-chart', 'Receive a close checklist, reconciled schedules and a management pack shaped around your decisions.', ['Balance-sheet working papers and exception lists', 'Management P&L, balance sheet and variance commentary', 'Year-end schedules for your appointed accountant']],
  ['virtual-cfo', 'Virtual CFO & forecasting', 'compass', 'Bring cash-flow forecasts, budgets and practical performance reviews into your monthly finance rhythm.', ['Rolling cash-flow forecasts and scenarios', 'Budgets and budget-to-actual reviews', 'Management discussions and action priorities']],
  ['reporting-automation', 'Dashboards & reporting automation', 'laptop', 'Build a repeatable reporting workflow with an agreed set of metrics and refresh checks.', ['KPI dashboards in Excel or Power BI by scope', 'Data preparation and recurring report templates', 'Documented refresh steps and handover']],
  ['cleanup-migration', 'Cleanup, setup & migration', 'layers', 'Bring historical records up to date or move into a new accounting platform with a documented handover.', ['Backlog review and reconciliation', 'Chart mapping and opening balance checks', 'File handover and unresolved-items list']],
].map(([slug, title, icon, description, outputs]) => ({ slug, title, icon, description, outputs, path: '/services/' + slug }));

export const priorityIndustries = [
  ['accounting-firms', 'Accounting & bookkeeping firms', 'briefcase', 'White-label processing and review-ready workpapers within your own engagement workflow.', 'Reconciliation schedules, client-file queries and a reviewer handover.'],
  ['sme', 'Small and growing businesses', 'building', 'An organised ledger and regular reporting for owners who need a clear view of cash and balances.', 'Monthly management pack and receivables ageing.'],
  ['ecommerce', 'E-commerce & retail', 'cart', 'Reconcile marketplace and processor payouts to orders, fees, refunds and bank deposits.', 'Payout reconciliation and clearing-account schedules.'],
  ['professional-firms', 'Professional services', 'briefcase', 'Track billing, receivables and project costs against the work your team delivers.', 'Client billing and project-margin schedules.'],
  ['it-software', 'Technology & software', 'laptop', 'Keep recurring revenue, operating costs and cash runway visible as the business grows.', 'Revenue schedules and rolling cash-flow forecasts.'],
  ['construction', 'Construction & trades', 'hard-hat', 'Organise job costs, subcontractor bills and progress billing for management review.', 'Job-cost and work-in-progress schedules.'],
  ['manufacturing', 'Manufacturing & distribution', 'factory', 'Document inventory movements, production costs and monthly variances.', 'Inventory, costing and supplier balance schedules.'],
  ['hospitality', 'Hospitality', 'utensils', 'Match POS sales, payment settlements and supplier bills to the ledger.', 'Settlement reconciliation and operating-cost reports.'],
  ['ngo-ingo', 'Nonprofits & development organisations', 'heart', 'Track restricted funds, project budgets and grant expenditure by agreed categories.', 'Grant expense schedules and budget monitoring reports.'],
].map(([slug, title, icon, description, output]) => ({ slug, title, icon, description, output, path: '/industries/' + slug }));

export const plans = [
  { name: 'Essentials', slug: 'essentials', price: 249, description: 'Monthly bookkeeping and basic reports.', services: ['Up to 60 transactions and 2 bank or card accounts', 'Monthly bookkeeping and reconciliations', 'Profit and loss, balance sheet and ledger ageing'] },
  { name: 'Growth', slug: 'growth', price: 449, description: 'A fuller close with more frequent processing.', services: ['Up to 180 transactions and 4 bank or card accounts', 'Fortnightly bookkeeping and monthly reporting pack', 'Bill entry, ageing and payroll inputs for up to 5 employees'] },
  { name: 'Finance Plus', slug: 'finance-plus', price: 749, description: 'Weekly processing and forward-looking reporting.', services: ['Up to 350 transactions and 6 bank or card accounts', 'Weekly bookkeeping, monthly reporting and KPI review', 'Payroll inputs for up to 10 employees and a rolling 13-week forecast', 'Draft payment and follow-up lists'] },
];

export const delivery = [
  ['Scope the work', 'Agree entities, transaction volumes, deliverables and ownership in writing.'],
  ['Set up access', 'Confirm reporting templates, permissions and handover dates.'],
  ['Process and review', 'Reconcile accounts, document exceptions and send open queries.'],
  ['Report and follow up', 'Deliver the agreed files and confirm next actions with your team.'],
];

export const questions = [
  ['Can we start with one workflow?', 'Yes. A pilot can cover one file, process or period. We agree the output and review steps before work begins.'],
  ['Can you work in our existing accounting system?', 'We scope work in Xero, QuickBooks Online, MYOB, Excel and other agreed platforms. You retain control of access.'],
  ['How does white-label support work?', 'Your practice sets the client instructions, templates and reviewer. NEXA prepares the agreed files and returns them to your team for review and sign-off.'],
  ['Who handles filings and payment approvals?', 'Your team or appointed adviser handles payment approval, regulated advice and statutory filing. NEXA provides back-office accounting support.'],
  ['Are prices fixed?', 'Published prices are starting rates in USD. We confirm scope, limits, subscriptions, setup, relevant taxes and any additional work in writing.'],
  ['How do we share records?', 'We agree access and file-sharing arrangements during onboarding. Please keep bank records, payroll files and credentials out of the enquiry form.'],
];

export const audienceRoutes = {
  firms: '/for-accounting-firms',
  businesses: '/for-businesses',
};
