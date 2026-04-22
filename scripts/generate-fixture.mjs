import { mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const dir = join(__dirname, '../public/data')
const out = join(dir, 'review-items.json')
mkdirSync(dir, { recursive: true })

const sources = ['Slack', 'Email', 'Support', 'Monitoring', 'User Report']

const items = []
let id = 1

function add(partial) {
  items.push({
    id: `sig-${String(id++).padStart(3, '0')}`,
    ...partial,
  })
}

// 2 very long titles
add({
  title:
    '[P1] Checkout — payment intent succeeded but order stuck in "processing" for 14+ minutes; customers refreshing and duplicate charges feared (prod, EU region)',
  summary:
    'Stripe shows success webhook fired twice; our order service never transitioned to confirmed.',
  description:
    'Observed on prod. Stripe dashboard shows payment_intent.succeeded. OMS still shows processing. No DLQ errors visible. Need correlation on checkout-orders-worker.',
  status: 'pending',
  priority: 'high',
  source: 'Monitoring',
  owner: 'Jordan Lee',
  tags: ['checkout', 'payments', 'checkout', 'prod'],
  createdAt: '2026-04-18T11:22:00.000Z',
  score: 94,
})

add({
  title:
    'RE: RE: RE: FW: Legal hold — export all comms tagged "acme-renewal" including threads where subject line changed (need before Friday COB; sorry for long thread)',
  summary: 'Legal requested a comprehensive export; scope keeps expanding.',
  description:
    'Thread is messy. Need structured export with message IDs. Some messages only in Slack.',
  status: 'reviewed',
  priority: 'medium',
  source: 'Email',
  owner: 'Priya Shah',
  tags: ['legal', 'export', 'legal'],
  createdAt: '2026-04-17T09:10:00.000Z',
  score: 71,
})

// 3 null owners + variety
const templates = [
  {
    t: 'Auth: spike in 401s after deploy',
    s: '401 rate tripled on /api/v2/*',
    d: 'Correlates with auth middleware rollout. Rollback candidate.',
    st: 'pending',
    pr: 'high',
    src: 'Monitoring',
    own: null,
    tg: ['auth', 'deploy'],
    dt: '2026-04-16T14:00:00.000Z',
    sc: 88,
  },
  {
    t: 'Slack bot missed @mentions in #incidents',
    s: 'Pager did not fire for two threads.',
    d: 'Bot rate limited; needs backoff tuning.',
    st: 'pending',
    pr: 'medium',
    src: 'Slack',
    own: null,
    tg: ['slack', 'bot'],
    dt: '2026-04-16T08:30:00.000Z',
    sc: 42,
  },
  {
    t: 'User report: CSV export empty',
    s: 'Export file has headers only.',
    d: 'Repro on Windows Excel only.',
    st: 'pending',
    pr: 'medium',
    src: 'User Report',
    own: null,
    tg: ['export', 'csv', 'csv'],
    dt: '2026-04-15T19:45:00.000Z',
    sc: 55,
  },
]

templates.forEach((x) =>
  add({
    title: x.t,
    summary: x.s,
    description: x.d,
    status: x.st,
    priority: x.pr,
    source: x.src,
    owner: x.own,
    tags: x.tg,
    createdAt: x.dt,
    score: x.sc,
  }),
)

// Low scores (<10) and high (>90)
add({
  title: 'Typo in tooltip',
  summary: 'Settings tooltip says "clik".',
  description: 'Minor copy fix.',
  status: 'reviewed',
  priority: 'low',
  source: 'User Report',
  owner: 'Alex Kim',
  tags: ['copy', 'settings'],
  createdAt: '2026-04-10T12:00:00.000Z',
  score: 3,
})

add({
  title: 'Dark mode: low contrast on tertiary text',
  summary: 'WCAG audit follow-up.',
  description: 'Token tweak for text-tertiary in dark theme.',
  status: 'reviewed',
  priority: 'low',
  source: 'Support',
  owner: 'Morgan Wu',
  tags: ['a11y', 'design'],
  createdAt: '2026-04-09T10:00:00.000Z',
  score: 7,
})

add({
  title: 'Webhook signature mismatch partner X',
  summary: 'Partner rotated secret; our staging still old.',
  description: 'Coordinate secret rotation across envs.',
  status: 'pending',
  priority: 'high',
  source: 'Email',
  owner: 'Sam Rivera',
  tags: ['webhooks', 'partner'],
  createdAt: '2026-04-18T06:00:00.000Z',
  score: 96,
})

add({
  title: 'Latency SLO breach: search API',
  summary: 'p99 > 800ms for 20m window.',
  description: 'Index warm-up issue after deploy.',
  status: 'pending',
  priority: 'high',
  source: 'Monitoring',
  owner: 'Casey Nguyen',
  tags: ['search', 'slo', 'search'],
  createdAt: '2026-04-18T07:15:00.000Z',
  score: 92,
})

// Fill to 35 with mixed data
const filler = [
  ['Email queue backlog', 'Support inbox SLA risk', 'Need staffing triage.', 'pending', 'high', 'Email', 'Riley Chen', ['support', 'sla'], '2026-04-14T16:20:00.000Z', 68],
  ['Mobile: keyboard covers CTA', 'Bottom sheet forms', 'iOS Safari focus scroll bug.', 'pending', 'medium', 'Support', 'Jamie Ortiz', ['mobile', 'forms'], '2026-04-13T11:00:00.000Z', 49],
  ['Feature flag cleanup', 'Remove post-launch flags', 'Tech debt sweep.', 'reviewed', 'low', 'Slack', 'Taylor Brooks', ['flags', 'debt'], '2026-04-12T09:00:00.000Z', 22],
  ['DB replica lag alert', '5s replication delay', 'Investigate network path.', 'pending', 'high', 'Monitoring', 'Devon Patel', ['db', 'replica'], '2026-04-18T05:40:00.000Z', 90],
  ['Invoice PDF address overflow', 'Long billing addresses clip.', 'PDF layout engine.', 'pending', 'medium', 'Support', 'Morgan Wu', ['billing', 'pdf'], '2026-04-11T13:30:00.000Z', 38],
  ['SSO redirect loop edge case', 'IdP metadata stale', 'SAML attribute mismatch.', 'pending', 'high', 'User Report', 'Avery Quinn', ['sso', 'saml'], '2026-04-08T15:10:00.000Z', 77],
  ['Cron job skipped run', 'Scheduler drift', 'Clock skew on worker pod.', 'reviewed', 'medium', 'Monitoring', 'Riley Chen', ['cron', 'ops'], '2026-04-07T07:00:00.000Z', 44],
  ['Analytics: funnel drop', 'Step 3 abandonment up', 'Possibly loading spinner.', 'pending', 'medium', 'Email', 'Priya Shah', ['analytics', 'funnel'], '2026-04-06T18:00:00.000Z', 51],
  ['API 429 from partner batch', 'Rate limit during sync', 'Document burst limits.', 'pending', 'medium', 'Email', 'Sam Rivera', ['api', 'partner'], '2026-04-05T10:20:00.000Z', 62],
  ['Cache stampede on hot key', 'Thundering herd after TTL', 'Add jitter / singleflight.', 'pending', 'high', 'Monitoring', 'Casey Nguyen', ['cache', 'redis'], '2026-04-18T04:00:00.000Z', 89],
  ['Email: delayed transactional', '15m delay SMTP relay', 'Third-party incident.', 'reviewed', 'medium', 'Support', 'Morgan Wu', ['email', 'deliverability'], '2026-04-04T14:00:00.000Z', 33],
  ['Upload fails PNG > 8MB', 'Unclear validation message', 'Better client error.', 'pending', 'low', 'User Report', 'Alex Kim', ['upload', 'validation'], '2026-04-03T16:45:00.000Z', 19],
  ['GDPR export late', 'Manual process bottleneck', 'Automation proposal.', 'reviewed', 'high', 'Email', 'Priya Shah', ['compliance', 'gdpr'], '2026-04-02T12:00:00.000Z', 73],
  ['Chart blank on Safari', 'WebGL context lost', 'SVG fallback.', 'pending', 'medium', 'User Report', 'Jamie Ortiz', ['charts', 'safari'], '2026-04-01T09:30:00.000Z', 46],
  ['Inventory mismatch SKU-12', 'Warehouse vs storefront', 'Sync job mapping.', 'pending', 'high', 'Support', 'Taylor Brooks', ['inventory', 'sync'], '2026-03-31T08:00:00.000Z', 81],
  ['Password reset session bug', 'Session not rotated', 'Auth team investigating.', 'pending', 'high', 'Monitoring', 'Jordan Lee', ['auth', 'security'], '2026-03-30T17:00:00.000Z', 85],
  ['Marketing pixel error', 'Script throws in strict mode', 'Defensive load.', 'reviewed', 'low', 'Slack', 'Avery Quinn', ['scripts', 'marketing'], '2026-03-29T11:11:00.000Z', 12],
  ['ETL job finished late', 'Upstream delay', 'Stakeholder comms.', 'pending', 'medium', 'Email', 'Devon Patel', ['etl', 'data'], '2026-03-28T06:30:00.000Z', 58],
  ['Calendar timezone bug CET', 'DST edge', 'ICal export fix.', 'pending', 'medium', 'User Report', 'Riley Chen', ['calendar', 'timezone'], '2026-03-27T14:20:00.000Z', 47],
  ['NPS dip after pricing', 'Survey results', 'Messaging review.', 'reviewed', 'low', 'Support', 'Morgan Wu', ['nps', 'pricing'], '2026-03-26T13:00:00.000Z', 28],
  ['Flaky CI test', 'Order-dependent spec', 'Isolate test data.', 'reviewed', 'medium', 'Slack', 'Casey Nguyen', ['ci', 'testing'], '2026-03-25T07:45:00.000Z', 39],
  ['Search index lag', '1h delay new docs', 'Near-real-time backlog.', 'pending', 'low', 'Monitoring', 'Sam Rivera', ['search', 'indexing'], '2026-03-24T10:00:00.000Z', 24],
  ['Refund spike post-promo', 'Finance review', 'Rules check.', 'reviewed', 'high', 'Email', 'Priya Shah', ['finance', 'promo'], '2026-03-23T15:00:00.000Z', 76],
  ['Video chunk upload slow', 'Small chunk size', 'Tune uploader.', 'pending', 'medium', 'User Report', 'Jamie Ortiz', ['upload', 'media'], '2026-03-22T12:30:00.000Z', 41],
  ['Docs screenshots outdated', 'SSO article', 'Update media.', 'reviewed', 'low', 'Support', 'Alex Kim', ['docs', 'sso'], '2026-03-21T09:00:00.000Z', 15],
  ['Partner API deprecation notice', 'v1 sunset in 90d', 'Communicate to integrations.', 'pending', 'medium', 'Email', 'Taylor Brooks', ['api', 'partner', 'api'], '2026-03-20T11:00:00.000Z', 56],
]

filler.forEach(([title, summary, description, status, priority, source, owner, tags, createdAt, score]) =>
  add({
    title,
    summary,
    description,
    status,
    priority,
    source,
    owner,
    tags,
    createdAt,
    score,
  }),
)

if (items.length !== 35) {
  console.error('Expected 35 items, got', items.length)
  process.exit(1)
}

writeFileSync(out, JSON.stringify(items, null, 2), 'utf8')
console.log('Wrote', out, items.length, 'items')
