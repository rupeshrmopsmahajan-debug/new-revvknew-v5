// Sample content for the Help, News and Messages tabs plus the simulated AI engine.
// Everything here is placeholder copy: replace it with your real help center / changelog,
// or swap `answerQuestion` for a call to your own backend.

export const AGENTS = {
  fin: { id: 'fin', role: 'AI Agent', ai: true },
  sarah: {
    id: 'sarah',
    name: 'Sarah Mehta',
    role: 'Customer Success',
    initials: 'SM',
    tone: 'bg-amber-100 text-amber-800',
  },
  dev: {
    id: 'dev',
    name: 'Dev Patel',
    role: 'Solutions Engineer',
    initials: 'DP',
    tone: 'bg-sky-100 text-sky-800',
  },
};

export const STATUS = { ok: true, label: 'All Systems Operational' };

export const SUGGESTIONS = [
  'How do I update my payment details?',
  'How do I connect my CRM?',
  'What is intent data?',
];

export const QUICK_ARTICLE_IDS = [
  'launch-first-campaign',
  'update-payment',
  'connect-crm',
  'data-privacy',
];

/* ------------------------------------------------------------------ */
/* Help center                                                         */
/* Block types: h (heading), p (paragraph), ul (bullet list)           */
/* ------------------------------------------------------------------ */

export const COLLECTIONS = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    description: 'Learn the basics and launch your first campaign.',
    icon: 'rocket',
    articles: [
      {
        id: 'what-is-revknew',
        title: 'What is RevKnew and how does it work?',
        minutes: 3,
        keywords: [
          'overview',
          'platform',
          'introduction',
          'about',
          'start',
          'services',
          'lead generation',
        ],
        answer:
          'RevKnew helps B2B teams build pipeline with verified contacts, intent-driven outreach and ABM campaign execution. You share your ideal customer profile, we build and run the campaign, and you get qualified leads and performance reports.',
        body: [
          {
            t: 'p',
            text: 'RevKnew is a B2B demand generation partner. We combine verified contact data, buyer-intent signals and multi-channel outreach so your sales team talks to the right accounts at the right time.',
          },
          { t: 'h', text: 'How it works' },
          {
            t: 'ul',
            items: [
              'Share your ideal customer profile (industry, region, role, company size).',
              'We build a verified target list and plan the outreach sequence.',
              'Campaigns run across email, content syndication and ABM touchpoints.',
              'Qualified leads are delivered to you and tracked in your lead reports.',
            ],
          },
          { t: 'h', text: 'What you need to get started' },
          {
            t: 'p',
            text: 'A short onboarding call, your target account criteria and any existing content you would like us to use. Most campaigns launch within a week of onboarding.',
          },
        ],
      },
      {
        id: 'launch-first-campaign',
        title: 'Launching your first campaign',
        minutes: 4,
        keywords: [
          'campaign',
          'launch',
          'setup',
          'set up',
          'create',
          'onboarding',
          'first',
          'begin',
        ],
        answer:
          'To launch your first campaign, book an onboarding call, share your target audience and goals, approve the target list and messaging, then give the go-ahead. Most campaigns go live within about a week.',
        body: [
          {
            t: 'p',
            text: 'Launching a campaign takes four steps. Your customer success manager guides you through each one.',
          },
          {
            t: 'ul',
            items: [
              'Book your onboarding call from the Home tab or your welcome email.',
              'Define your audience: regions, industries, job titles and company size.',
              'Review and approve the target list and messaging.',
              'Give the go-ahead and we schedule the first sends.',
            ],
          },
          { t: 'h', text: 'Tips for a strong start' },
          {
            t: 'ul',
            items: [
              'Be specific about job titles. Narrow audiences convert better.',
              'Share one or two case studies we can reference.',
              'Nominate one person who can approve copy quickly.',
            ],
          },
        ],
      },
      {
        id: 'reading-lead-reports',
        title: 'Understanding your lead reports',
        minutes: 3,
        keywords: [
          'report',
          'reports',
          'leads',
          'dashboard',
          'metrics',
          'results',
          'performance',
          'roi',
          'analytics',
        ],
        answer:
          'Your lead report shows delivered leads, engagement (opens, clicks, replies), qualification status and cost per lead for each campaign. Reports refresh weekly and you can request a custom view from your success manager.',
        body: [
          {
            t: 'p',
            text: 'Every campaign has a weekly lead report. It is designed to answer one question: is this campaign producing pipeline?',
          },
          { t: 'h', text: 'What is in the report' },
          {
            t: 'ul',
            items: [
              'Delivered leads and their qualification status.',
              'Engagement: opens, clicks, replies and content downloads.',
              'Cost per lead and progress against your monthly target.',
              'Top-performing messages, titles and regions.',
            ],
          },
          {
            t: 'p',
            text: 'Need a different cut of the data, such as by region or by account tier? Ask your success manager and we will set up a custom view.',
          },
        ],
      },
    ],
  },
  {
    id: 'billing',
    title: 'Billing & Account',
    description: 'Invoices, payment methods and plan changes.',
    icon: 'billing',
    articles: [
      {
        id: 'understand-invoice',
        title: 'Understanding your invoice',
        minutes: 2,
        keywords: [
          'invoice',
          'invoices',
          'bill',
          'billing',
          'charge',
          'charges',
          'receipt',
          'vat',
          'tax',
        ],
        answer:
          'Invoices are issued on the 1st of each month and list your campaign fees, any add-ons and applicable tax. You can download PDF copies from the Billing section of your account or ask us to resend one.',
        body: [
          {
            t: 'p',
            text: 'Invoices are issued on the 1st of each month and are due within 30 days.',
          },
          { t: 'h', text: 'What you will see' },
          {
            t: 'ul',
            items: [
              'Campaign fees for the previous month.',
              'Add-ons such as extra data credits or ABM programs.',
              'Tax or VAT where it applies to your region.',
            ],
          },
          {
            t: 'p',
            text: 'Missing an invoice or need a copy with a different billing name? Contact our team and we will reissue it the same day.',
          },
        ],
      },
      {
        id: 'update-payment',
        title: 'Updating your payment details',
        minutes: 2,
        keywords: [
          'payment',
          'card',
          'credit',
          'update',
          'change',
          'bank',
          'billing details',
          'method',
          'pay',
        ],
        answer:
          'Open Account → Billing → Payment method, choose "Update", and enter the new card or bank details. Changes apply from your next invoice. If you pay by bank transfer, contact our team to update the remittance details.',
        body: [
          {
            t: 'p',
            text: 'You can change your payment method at any time. The new details apply from your next invoice.',
          },
          {
            t: 'ul',
            items: [
              'Go to Account → Billing.',
              'Select Payment method, then Update.',
              'Enter the new card or bank details and save.',
            ],
          },
          {
            t: 'p',
            text: 'If you pay by bank transfer or purchase order, contact our team so we can update the remittance information on your account.',
          },
        ],
      },
      {
        id: 'change-or-cancel-plan',
        title: 'Changing or cancelling your plan',
        minutes: 3,
        keywords: [
          'cancel',
          'cancelling',
          'plan',
          'upgrade',
          'downgrade',
          'subscription',
          'pricing',
          'renewal',
          'contract',
          'terminate',
        ],
        answer:
          'You can upgrade or downgrade at any time by contacting your success manager. Changes take effect at the start of the next billing cycle. To cancel, give 30 days written notice before your renewal date.',
        body: [
          { t: 'p', text: 'Plans can be adjusted as your pipeline needs change.' },
          { t: 'h', text: 'Upgrading or downgrading' },
          {
            t: 'p',
            text: 'Message your success manager or use "Talk to a person" in this chat. Changes take effect at the start of the next billing cycle.',
          },
          { t: 'h', text: 'Cancelling' },
          {
            t: 'ul',
            items: [
              'Give 30 days written notice before your renewal date.',
              'Active campaigns run to completion unless you ask us to pause them.',
              'You keep access to your lead reports for 90 days.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'data-integrations',
    title: 'Data & Integrations',
    description: 'CRM sync, intent data and privacy.',
    icon: 'plug',
    articles: [
      {
        id: 'connect-crm',
        title: 'Connecting your CRM',
        minutes: 4,
        keywords: [
          'crm',
          'salesforce',
          'hubspot',
          'integration',
          'integrate',
          'connect',
          'sync',
          'api',
          'webhook',
          'zapier',
        ],
        answer:
          'We can sync delivered leads straight into Salesforce or HubSpot. Share a CRM admin contact and we will set up the field mapping with you. For anything else, our API and webhooks can push leads to your own systems.',
        body: [
          {
            t: 'p',
            text: 'Leads can flow directly into your CRM so your reps never copy and paste.',
          },
          { t: 'h', text: 'Supported options' },
          {
            t: 'ul',
            items: [
              'Salesforce and HubSpot: native sync with field mapping.',
              'Webhooks: push new leads to any endpoint in real time.',
              'CSV export: download any report on demand.',
            ],
          },
          { t: 'h', text: 'Setup' },
          {
            t: 'p',
            text: 'Share a CRM admin contact with your success manager. A typical setup takes one 30-minute call and is live the same day.',
          },
        ],
      },
      {
        id: 'intent-data',
        title: 'How intent data works',
        minutes: 3,
        keywords: ['intent', 'signals', 'buyer', 'surge', 'topics', 'data', 'targeting', 'abm'],
        answer:
          'Intent data shows which companies are actively researching topics related to your product. We use it to prioritise accounts that are already in-market, so outreach reaches buyers while they are evaluating options.',
        body: [
          {
            t: 'p',
            text: 'Intent data is a set of behavioural signals showing which companies are researching topics related to what you sell.',
          },
          { t: 'h', text: 'How we use it' },
          {
            t: 'ul',
            items: [
              'Rank target accounts by how actively they are researching.',
              'Time outreach to when an account is in-market.',
              'Tailor messaging to the topics an account is reading about.',
            ],
          },
          { t: 'p', text: 'Signals are aggregated at company level and refreshed weekly.' },
        ],
      },
      {
        id: 'data-privacy',
        title: 'Data privacy and GDPR compliance',
        minutes: 3,
        keywords: [
          'gdpr',
          'privacy',
          'compliance',
          'consent',
          'opt out',
          'unsubscribe',
          'security',
          'ccpa',
          'data protection',
        ],
        answer:
          'All contact data is sourced and processed in line with GDPR and CCPA. Every email includes a one-click opt-out, opt-outs are honoured within 24 hours, and you can request a copy of our data processing agreement at any time.',
        body: [
          {
            t: 'p',
            text: 'We treat data protection as a core part of the service, not an add-on.',
          },
          {
            t: 'ul',
            items: [
              'Contact data is sourced and processed in line with GDPR and CCPA.',
              'Every message includes a one-click opt-out, honoured within 24 hours.',
              'Data is encrypted in transit and at rest.',
              'A data processing agreement (DPA) is available on request.',
            ],
          },
          {
            t: 'p',
            text: 'Need our security questionnaire answers or DPA? Ask in chat and our team will send them over.',
          },
        ],
      },
    ],
  },
];

export const ALL_ARTICLES = COLLECTIONS.flatMap((collection) =>
  collection.articles.map((article) => ({ article, collection })),
);

export function findArticle(id) {
  return ALL_ARTICLES.find((entry) => entry.article.id === id) ?? null;
}

/* ------------------------------------------------------------------ */
/* News                                                                */
/* ------------------------------------------------------------------ */

export const TAG_STYLES = {
  'NEW FEATURE': 'bg-emerald-100 text-emerald-800',
  IMPROVEMENT: 'bg-sky-100 text-sky-800',
  AI: 'bg-violet-100 text-violet-800',
};

const daysAgo = (n) => new Date(Date.now() - n * 86400000).toISOString();

export const NEWS = [
  {
    id: 'ai-lead-scoring',
    tag: 'AI',
    emoji: '🧠',
    gradient: 'from-violet-500 to-fuchsia-500',
    title: 'AI lead scoring is here',
    summary: 'Every delivered lead now gets a 0–100 fit score based on your best customers.',
    date: daysAgo(5),
    reactions: { '❤️': 24, '🎉': 41, '🔥': 33 },
    body: [
      {
        t: 'p',
        text: 'You asked for a faster way to know which leads to call first. Today we are launching AI lead scoring.',
      },
      { t: 'h', text: 'How it works' },
      {
        t: 'ul',
        items: [
          'We learn from the accounts that became your customers.',
          'Each new lead gets a fit score from 0 to 100.',
          'Scores appear in your lead reports and sync to your CRM.',
        ],
      },
      {
        t: 'p',
        text: 'Scoring is live for all customers. Ask your success manager for a walkthrough.',
      },
    ],
  },
  {
    id: 'live-abm-dashboard',
    tag: 'NEW FEATURE',
    emoji: '📊',
    gradient: 'from-rose-500 to-orange-400',
    title: 'Live ABM account dashboard',
    summary: 'See engagement across every target account in one place, updated daily.',
    date: daysAgo(19),
    reactions: { '❤️': 18, '🎉': 27, '🔥': 22 },
    body: [
      {
        t: 'p',
        text: 'The new ABM dashboard shows how each target account is engaging, so sales knows exactly who to follow up with.',
      },
      {
        t: 'ul',
        items: [
          'Account-level engagement timeline.',
          'Buying-committee coverage: who we have reached and who is missing.',
          'One-click export to your CRM.',
        ],
      },
      { t: 'p', text: 'Find it under Reports → Accounts.' },
    ],
  },
  {
    id: 'faster-crm-sync',
    tag: 'IMPROVEMENT',
    emoji: '⚡',
    gradient: 'from-sky-500 to-emerald-400',
    title: 'CRM sync is now 5x faster',
    summary: 'New leads reach Salesforce and HubSpot within a minute instead of hourly batches.',
    date: daysAgo(36),
    reactions: { '❤️': 12, '🎉': 19, '🔥': 15 },
    body: [
      { t: 'p', text: 'We rebuilt the CRM sync pipeline. Leads now arrive in near real time.' },
      {
        t: 'ul',
        items: [
          'New leads sync in under a minute.',
          'Better duplicate detection, so fewer merge headaches.',
          'Clearer error messages when a field mapping needs attention.',
        ],
      },
      {
        t: 'p',
        text: 'No action needed. The improvement is already live on all connected accounts.',
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Previous conversations (Messages tab)                               */
/* ------------------------------------------------------------------ */

export const PAST_THREADS = [
  {
    id: 'welcome',
    agent: 'sarah',
    unread: true,
    resolved: false,
    updatedAt: Date.now() - 5 * 60 * 1000,
    messages: [
      {
        role: 'assistant',
        agent: 'sarah',
        text: 'Welcome to RevKnew 👋 I am Sarah from the customer success team. If you have questions about campaigns, reports or billing, ask here any time and we will help.',
      },
    ],
  },
  {
    id: 'billing-1',
    agent: 'fin',
    unread: false,
    resolved: true,
    rating: 5,
    updatedAt: Date.now() - 3 * 86400000,
    messages: [
      { role: 'user', text: 'How do I update my payment details?' },
      {
        role: 'assistant',
        agent: 'fin',
        text: findArticleAnswer('update-payment'),
        sources: ['update-payment'],
      },
      { role: 'user', text: 'Thanks, that worked!' },
      {
        role: 'assistant',
        agent: 'fin',
        text: 'Great to hear! I have marked this conversation as resolved.',
      },
    ],
  },
];

function findArticleAnswer(id) {
  for (const collection of COLLECTIONS) {
    const hit = collection.articles.find((article) => article.id === id);
    if (hit) return hit.answer;
  }
  return '';
}

/* ------------------------------------------------------------------ */
/* Simulated AI engine                                                 */
/* ------------------------------------------------------------------ */

const STOP = new Set(
  'a an and are as at be by can do does for from how i if in is it me my of on or our so that the this to us we what when where which who why will with you your about get need want would could should please there their they them has have had was were been into than then not no yes'.split(
    ' ',
  ),
);

function stem(word) {
  let w = word;
  if (w.length > 4) w = w.replace(/(ing|ed|ly|es|s)$/, '');
  if (w.length > 4) w = w.replace(/e$/, '');
  return w.replace(/(.)\1$/, '$1');
}

const tokenize = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((word) => word.length > 1 && !STOP.has(word))
    .map(stem);

// token -> weight, per article (title / keywords 3, answer 2, body 1).
const INDEX = ALL_ARTICLES.map(({ article, collection }) => {
  const weights = new Map();
  const add = (text, weight) =>
    tokenize(text).forEach((token) => {
      if ((weights.get(token) ?? 0) < weight) weights.set(token, weight);
    });
  add(article.title, 3);
  add(article.keywords.join(' '), 3);
  add(article.answer, 2);
  add(article.body.map((block) => block.text ?? block.items.join(' ')).join(' '), 1);
  return { article, collection, weights };
});

/** Rank help articles for a query. Used by the AI engine and the Help search box. */
export function searchArticles(query, { minScore = 1, limit = 8 } = {}) {
  const tokens = [...new Set(tokenize(query))];
  if (!tokens.length) return [];
  const needle = query.trim().toLowerCase();
  return INDEX.map(({ article, collection, weights }) => {
    let score = tokens.reduce((sum, token) => sum + (weights.get(token) ?? 0), 0);
    if (article.title.toLowerCase().includes(needle)) score += 4;
    return { article, collection, score };
  })
    .filter((hit) => hit.score >= minScore)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

export const isHumanRequest = (text) =>
  /\b(human|real person|person|someone|somebody|representative|support team|your team|talk to (an? )?(agent|expert|rep)|speak (to|with)|call me)\b/i.test(
    text,
  );

/**
 * Returns { kind, text, sources } where kind is 'answer' | 'fallback' | 'greeting' | 'thanks'.
 * Swap this function for a real API call when you connect a backend.
 */
export function answerQuestion(rawText) {
  const text = rawText.trim();

  if (
    /^(hi|hello|hey|yo|good (morning|afternoon|evening))\b/i.test(text) &&
    text.split(/\s+/).length <= 4
  ) {
    return {
      kind: 'greeting',
      sources: [],
      text: 'Hi there! 👋 Ask me anything about campaigns, reports, billing or integrations, or pick an option below.',
    };
  }
  if (/\b(thanks|thank you|thx|cheers)\b/i.test(text)) {
    return {
      kind: 'thanks',
      sources: [],
      text: "You're welcome! Is there anything else I can help with?",
    };
  }

  const hits = searchArticles(text, { minScore: 3, limit: 2 });
  if (!hits.length) {
    return {
      kind: 'fallback',
      sources: [],
      text: "I couldn't find a confident answer to that in our help center. Try rephrasing, or I can bring in a person from our team.",
    };
  }

  const [top, second] = hits;
  const sources = [top.article.id];
  if (second && second.score >= top.score * 0.6) sources.push(second.article.id);
  return { kind: 'answer', sources, text: top.article.answer };
}
