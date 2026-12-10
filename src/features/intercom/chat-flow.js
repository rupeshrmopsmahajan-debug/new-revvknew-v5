// All chatbot content lives here. Add, remove, or edit steps without changing the UI.
// Node fields:
//   text1 / text2      assistant headline and body
//   answers            quick-reply buttons
//   next               node key | answer-to-node map | (answer) => node key
//   input              'text' | 'email'
//   field              key used to store the answer in the lead object
//   inputPlaceholder   composer placeholder
//   type: 'calendly'   shows the Calendly embed
//   links              resource links shown below the message
//   isFinal            shows the Start over action

export const START = 'initial';

export const TALK_TO_PERSON = 'Talk to a person';

const MENU = '← Back to main menu';
const PREV = '← Previous question';

const REGIONS = ['AMER', 'APAC', 'EMEA', 'Multiple / Global'];
const GOALS = [
  'Generate qualified leads',
  'Improve campaign ROI',
  'Expand into new markets',
  'Explore ABM strategies',
];

export const RESOURCE_LINKS = [
  { label: 'Content Distribution', href: '/en/expertise/content-distribution' },
  { label: 'Our Verticals', href: '/en/verticals' },
  { label: 'ABM Solutions', href: '/en/expertise/abm' },
];

const toMenuOr = (key) => (answer) => (answer === MENU ? START : key);
const toPrevOr = (previous, next) => (answer) => (answer === PREV ? previous : next);

export const HOME = {
  greeting: 'Hi there 👋',
  title: 'How can we help?',
  cta: {
    title: 'Ask a question',
    hint: 'AI Agent and team can help',
  },
  topicsTitle: 'Popular topics',
  topics: [
    { label: 'Book a meeting', answer: 'Book a Meeting', icon: 'calendar' },
    { label: 'Talk to an expert', answer: 'Talk to an Expert', icon: 'expert' },
    { label: 'Explore solutions', answer: 'Explore Solutions', icon: 'explore' },
    { label: 'Customer support', answer: 'Customer Support', icon: 'support' },
  ],
};

export const FLOWS = {
  initial: {
    text1: '👋 Looking to improve your B2B pipeline?',
    text2:
      'We help teams with:\n• Targeted lead generation\n• Intent-driven outreach\n• ABM & campaign execution\n\nPick an option below, or just type your question.',
    answers: ['Book a Meeting', 'Talk to an Expert', 'Explore Solutions', 'Customer Support'],
    next: {
      'Book a Meeting': 'book_region',
      'Talk to an Expert': 'expert_interest',
      'Explore Solutions': 'explore_options',
      'Customer Support': 'support_issue',
    },
  },

  // Book a meeting: region → goal → name → email → calendar.
  book_region: {
    text1: "Great, let's get you in front of the right specialist.",
    text2:
      'Two quick questions to make the call relevant 👇\n\nWhich region are you primarily targeting?',
    answers: [...REGIONS, MENU],
    field: 'region',
    next: toMenuOr('book_goal'),
  },
  book_goal: {
    text1: "What's your main goal right now?",
    answers: [...GOALS, PREV],
    field: 'goal',
    next: toPrevOr('book_region', 'collect_name_book'),
  },
  collect_name_book: {
    text1: 'Nice, almost there 👍',
    text2: "What's your name?",
    input: 'text',
    field: 'name',
    inputPlaceholder: 'Your full name',
    next: 'collect_email_book',
  },
  collect_email_book: {
    text1: 'Thanks! One last thing.',
    text2: "What's your work email? We'll use it to confirm your booking.",
    input: 'email',
    field: 'email',
    inputPlaceholder: 'you@company.com',
    next: 'slotbooking',
  },
  slotbooking: {
    text1: "Perfect, we'll tailor the conversation to your answers.",
    text2: 'Pick a date and time that works best for you 📅',
    type: 'calendly',
  },
  booking_confirmed: {
    text1: '🎉 Meeting confirmed!',
    text2:
      "We'll send a calendar invite to your email shortly.\n\nLooking forward to speaking with you!",
    isFinal: true,
  },

  // Talk to an expert: interest → region → name → email.
  expert_interest: {
    text1: 'Happy to connect you with the right person.',
    text2: 'What are you primarily interested in?',
    answers: [
      'Lead generation',
      'ABM campaigns',
      'Intent data',
      'Email marketing',
      'Not sure yet',
      MENU,
    ],
    field: 'interest',
    next: toMenuOr('expert_region'),
  },
  expert_region: {
    text1: 'Which region are you targeting?',
    answers: [...REGIONS, PREV],
    field: 'region',
    next: toPrevOr('expert_interest', 'collect_name_rep'),
  },
  collect_name_rep: {
    text1: "Thanks, you're a strong fit for what we offer.",
    text2: "What's your name?",
    input: 'text',
    field: 'name',
    inputPlaceholder: 'Your full name',
    next: 'collect_email_rep',
  },

  // Explore solutions.
  explore_options: {
    text1: 'Sure, what would you like to explore?',
    answers: ['Lead Generation', 'ABM', 'Intent Data', 'Campaign Execution', MENU],
    field: 'solution',
    next: toMenuOr('solution_details'),
  },
  solution_details: {
    text1: "Here's how we typically help:",
    text2:
      '✔ Verified B2B contacts\n✔ Multi-channel outreach\n✔ Performance tracking\n\nWant a tailored recommendation?',
    answers: ['Yes, personalize for me', 'Not now, maybe later'],
    next: {
      'Yes, personalize for me': 'collect_email_explore',
      'Not now, maybe later': 'final_goodbye',
    },
  },
  collect_email_explore: {
    text1: 'Great choice 👍',
    text2: "Drop your work email and we'll send a personalised recommendation.",
    input: 'email',
    field: 'email',
    inputPlaceholder: 'you@company.com',
    next: 'explore_links',
  },
  explore_links: {
    text1: '📚 Here are some resources to explore:',
    text2: 'Take a look at what we offer across our key areas.',
    links: RESOURCE_LINKS,
    isFinal: true,
  },

  // Customer support.
  support_issue: {
    text1: "I'll help you get this sorted.",
    text2: 'We aim to respond within 4 hours. What type of issue are you facing?',
    answers: ['Campaign update', 'Technical issue', 'Billing question', 'Other', MENU],
    field: 'supportType',
    next: toMenuOr('support_describe'),
  },
  support_describe: {
    text1: 'Please briefly describe your issue:',
    input: 'text',
    field: 'message',
    inputPlaceholder: 'Tell us what happened…',
    next: 'collect_email_rep',
  },

  // Human hand-off (from "Talk to a person"): name → email → thank you.
  handoff_name: {
    text1: "Let's get you to the right person.",
    text2: "What's your name?",
    input: 'text',
    field: 'name',
    inputPlaceholder: 'Your full name',
    next: 'collect_email_rep',
  },

  // Shared steps.
  collect_email_rep: {
    text1: 'Perfect 👍',
    text2: "What's your work email? Our team will reach out shortly.",
    input: 'email',
    field: 'email',
    inputPlaceholder: 'you@company.com',
    next: 'thankyou_rep',
  },
  thankyou_rep: {
    text1: '🎉 Thank you!',
    text2:
      'Our team will get in touch with you shortly.\n\nIn the meantime, feel free to explore our resources.',
    links: RESOURCE_LINKS,
    isFinal: true,
  },
  final_goodbye: {
    text1: "You're all set 🎉",
    text2: "Thanks for reaching out! If you need anything later, we're always here.",
    isFinal: true,
  },
};
