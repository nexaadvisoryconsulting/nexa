export const technologies = [
  { name: 'Xero', icon: 'calculator', group: 'Cloud accounting', tone: 'blue', use: 'Bank reconciliation, transaction coding, ledger review and month-end reporting.' },
  { name: 'QuickBooks Online', icon: 'book', group: 'Cloud accounting', tone: 'green', use: 'Bookkeeping, bills, invoices, closing schedules and management reports.' },
  { name: 'MYOB', icon: 'layers', group: 'Accounting', tone: 'purple', use: 'Ledger maintenance, reconciliations and month-end support for agreed Australian workflows.' },
  { name: 'Microsoft Excel', icon: 'file-text', group: 'Spreadsheets & modelling', tone: 'green', use: 'Working papers, ageing schedules, cash-flow forecasts and financial models.' },
  { name: 'Microsoft Power BI', icon: 'bar-chart', group: 'Dashboards & analytics', tone: 'gold', use: 'KPI dashboards, refresh instructions and reporting automation projects.' },
];

export const buyerGuides = {
  firms: {
    quote: 'Scope White-Label Support',
    benefit: 'Keep the client relationship and final sign-off with your practice.',
    example: 'Reconciliation workpaper',
    sample: 'accounting-bookkeeping',
    workflow: [
      ['Choose a pilot file', 'Agree the file, period, recurring tasks, turnaround and designated reviewer.'],
      ['Set up the handover', 'Share your templates and agree how to grant access, raise queries and handle exceptions.'],
      ['Review the first pack', 'Receive reconciliations, working schedules and a query list. Give feedback before adding files.'],
    ],
    questions: [
      ['Can we use our own templates?', 'Yes. Share your working papers, naming conventions and review checklist when we scope the pilot.'],
      ['Who communicates with the client?', 'Your practice remains the point of contact. We send open queries and completed schedules to your designated reviewer.'],
    ],
  },
  businesses: {
    quote: 'Scope My Finance Support',
    benefit: 'See what’s been reconciled, what’s overdue and what needs your attention.',
    example: 'Monthly management pack',
    sample: 'financial-reporting',
    workflow: [
      ['Agree the starting scope', 'Tell us what you want covered, how many accounts you use and when you need reports.'],
      ['Set up access and cutoffs', 'Confirm who provides documents, who approves payments and when records are due.'],
      ['Review the first close', 'Receive the agreed financial reports and open-items list. Decide together what to adjust for the next cycle.'],
    ],
    questions: [
      ['What if our books are behind?', 'We can quote the cleanup separately and agree when recurring bookkeeping should begin.'],
      ['Do we retain control of payments?', 'Yes. We can prepare proposed payment lists. Your team approves and releases payments.'],
    ],
  },
};

export const serviceSamples = {
  'accounting-bookkeeping': {
    title: 'Bank reconciliation workpaper',
    rows: [['Closing bank statement balance', 'USD 24,800'], ['Deposit in transit', '+ USD 1,200'], ['Outstanding payments', '− USD 450'], ['Reconciled ledger balance', 'USD 25,550']],
    note: 'Confirm that the deposit cleared after month-end and check the outstanding payment against the next statement.',
  },
  'ap-ar': {
    title: 'Receivables ageing snapshot',
    rows: [['Current', 'USD 12,500'], ['1–30 days overdue', 'USD 4,200'], ['31–60 days overdue', 'USD 1,800'], ['Total open receivables', 'USD 18,500']],
    note: 'Ask the account owner to confirm whether the oldest invoice is disputed before following up.',
  },
  'payroll-hr': {
    title: 'Payroll input checklist',
    rows: [['Approved timesheets', '8 of 9 received'], ['Employee changes', '1 pending review'], ['Payroll inputs', 'Ready after approval'], ['Payroll journal', 'Reconcile after processing']],
    note: 'The client confirms outstanding changes and approves the payroll run.',
  },
  'financial-reporting': {
    title: 'Monthly management pack',
    rows: [['Revenue', 'USD 84,200'], ['Operating profit', 'USD 19,000'], ['Closing cash', 'USD 36,200'], ['Items for review', '3 open']],
    note: 'Provide supporting documents for two unmatched receipts before the next close.',
  },
  'virtual-cfo': {
    title: '13-week cash-flow forecast',
    rows: [['Opening cash', 'USD 36,200'], ['Expected receipts', '+ USD 95,000'], ['Planned payments', '− USD 108,500'], ['Forecast closing cash', 'USD 22,700']],
    note: 'Confirm the expected date of large customer receipts and review a downside collection scenario.',
  },
  'reporting-automation': {
    title: 'KPI dashboard and refresh checks',
    rows: [['Source', 'Monthly ledger export'], ['Metrics', 'Revenue, margin, overdue invoices'], ['Refresh cadence', 'Monthly after close'], ['Validation', 'Tie dashboard totals to ledger']],
    note: 'Agree who owns the monthly refresh and how to flag missing source data.',
  },
  'cleanup-migration': {
    title: 'Migration handover checklist',
    rows: [['Accounts mapped', '42 of 42'], ['Opening cash balances', 'Tied to prior close'], ['Outstanding items', '2 for review'], ['Go-live', 'After client acceptance']],
    note: 'Clear unresolved opening-balance differences before switching the live file.',
  },
};
