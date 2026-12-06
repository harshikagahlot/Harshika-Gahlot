export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'curiosity', label: 'Curiosity in Practice' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const EXTERNAL_LINKS = {
  email: 'harshikagahlot01@gmail.com',
  github: 'https://github.com/harshikagahlot',
  productBlog: 'https://productandperspective.blogspot.com/',
  devCommunity: 'https://dev.to/harshika_gahlot_06a853c7e',
  // Resume image served from public/assets/aistudio
  resumeUrl: '/assets/aistudio/Harshika_Gahlot_Resume_Updated_67164bcd.png',
};

export interface HeroHighlight {
  value: string;
  description: string;
  compactValue?: boolean;
  sectionId?: string;
  href?: string;
}

export const HERO_HIGHLIGHTS: HeroHighlight[] = [
  {
    value: '01',
    description: 'Case Study',
    sectionId: 'work',
  },
  {
    value: '01',
    description: 'Interactive Prototype',
    href: 'https://ai-music-discovery-teal.vercel.app/',
  },
  {
    value: '04',
    description: 'User Interviews',
    href: 'https://app.notion.com/p/42d94bf2358281c0b663f894ac269194',
  },
  {
    value: '04',
    description: 'Prototype Testers',
    href: 'https://app.notion.com/p/42d94bf235828159bfd7d2d164bd7abd',
  },
];

export const SPOTIFY_CASE_TITLE = 'Spotify · AI-Assisted Music Discovery';

export const SPOTIFY_LEAD_STATEMENT =
  'What started as a discovery problem became a lesson in knowing when not to build.';

export const SPOTIFY_INTRO_PARAGRAPHS = [
  'I explored how people discover music for a particular mood through user interviews and competitive research across Spotify, YouTube Music, and Apple Music.',
  'The project moved from identifying a discovery problem to forming a hypothesis, designing an experience, building a prototype, and testing it with users.',
];

export const SPOTIFY_HYPOTHESIS =
  'An AI-assisted music discovery experience where listeners could describe what they wanted to hear, receive personalised song recommendations, and refine them through follow-up prompts.';

export const SPOTIFY_UNEXPECTED_TURN =
  'What began as an attempt to improve music discovery eventually raised a much bigger question: were we creating something meaningfully different from what already existed?';

export const SPOTIFY_PRIMARY_METRIC =
  'Percentage of assistant sessions in which at least one recommended song is played.';

export const SPOTIFY_PROJECT_LINKS = [
  {
    label: 'Live Prototype',
    url: 'https://ai-music-discovery-teal.vercel.app/',
  },
  {
    label: 'Figma Design',
    url: 'https://www.figma.com/design/IZGcDoc7lBcr0IierPPUgo/Spotify-%E2%80%94-Music-Discovery-Prototypetled?node-id=0-1&p=f&t=mkmGclVLQPR5dFLL-0',
  },
];

export interface SpotifyCardComparisonTable {
  leftHeader: string;
  rightHeader: string;
  rows: { left: string; right: string }[];
}

export interface SpotifyCardNumberedItem {
  label: string;
  text: string;
}

export interface SpotifyCardSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  comparisonTable?: SpotifyCardComparisonTable;
  numberedItems?: SpotifyCardNumberedItem[];
  trailingParagraphs?: string[];
  emphasisCallout?: string;
}

export interface SpotifyCardDetail {
  id: string;
  number: string;
  stageLabel: string;
  title: string;
  shortDescription: string;
  tone: 'pale' | 'light' | 'softPurple' | 'plum';
  sections: SpotifyCardSection[];
  notionNote: string;
  notionUrl?: string;
  notionLinkLabel?: string;
  resourceLinks?: { label: string; url: string }[];
}

export const SPOTIFY_CASE_CARDS: SpotifyCardDetail[] = [
  {
    id: 'user-research',
    number: '01',
    stageLabel: 'EXPLORE',
    title: 'What does music discovery look like for different listeners?',
    shortDescription:
      'Understanding how people find music, what frustrates them, and what they expect from their platforms.',
    tone: 'pale',
    sections: [
      {
        heading: 'WHAT HAPPENED',
        paragraphs: [
          "The project started with a personal observation: discovering music on Spotify wasn't always as effortless as I wanted it to be. I often found myself relying more on Search and Library than the Home page, which made me curious about how other listeners discovered music.",
        ],
      },
      {
        heading: 'WHY IT MATTERED',
        paragraphs: [
          'My personal experience was a starting point, not proof of a universal problem. I needed to understand whether other listeners experienced similar friction or approached music discovery differently.',
        ],
      },
      {
        heading: 'WHAT WE TOOK FORWARD',
        paragraphs: [
          'I began exploring different discovery habits, user expectations, and the ways people find music that matches a particular mood.',
        ],
      },
    ],
    notionNote: 'Detailed research and Notion documentation in progress.',
    notionUrl: 'https://app.notion.com/p/42d94bf2358281c0b663f894ac269194',
    notionLinkLabel: 'Explore the detailed research →',
  },
  {
    id: 'understanding-problem',
    number: '02',
    stageLabel: 'DEFINE',
    title: 'Was there a problem worth solving, or was it just my experience?',
    shortDescription:
      'Turning personal observations and interview findings into a problem worth exploring.',
    tone: 'pale',
    sections: [
      {
        heading: 'WHAT HAPPENED',
        paragraphs: [
          'Through user conversations and competitive research, I explored how people discovered music and what they expected from platforms. I looked at Spotify, YouTube Music, and Apple Music, observing differences in mood-based discovery, playlists, mixes, and search behaviour.',
        ],
      },
      {
        heading: 'WHY IT MATTERED',
        paragraphs: [
          "The findings showed that listeners have different discovery habits. The opportunity wasn't necessarily to replace Search or Library, but to explore whether discovering music for a particular mood could feel more intuitive.",
        ],
      },
      {
        heading: 'WHAT WE TOOK FORWARD',
        paragraphs: [
          'I framed the problem around music discovery and formed a hypothesis: an AI-assisted experience where listeners could describe what they wanted to hear, receive personalised recommendations, and refine them through follow-up prompts.',
        ],
      },
    ],
    notionNote: 'Detailed research and Notion documentation in progress.',
    notionUrl: 'https://app.notion.com/p/42d94bf2358281a6bee3e83273b5dcfe',
    notionLinkLabel: 'Explore the problem framing →',
  },
  {
    id: 'competitive-investigation',
    number: '03',
    stageLabel: 'BUILD',
    title: 'Could AI make music discovery feel more personal?',
    shortDescription:
      'Exploring the hypothesis through product flows, interface design, and a working prototype.',
    tone: 'light',
    resourceLinks: [
      {
        label: 'View Figma Design ↗',
        url: 'https://www.figma.com/design/IZGcDoc7lBcr0IierPPUgo/Spotify-%E2%80%94-Music-Discovery-Prototypetled?node-id=0-1&p=f&t=mkmGclVLQPR5dFLL-0',
      },
      {
        label: 'Try Live Prototype ↗',
        url: 'https://ai-music-discovery-teal.vercel.app/',
      },
    ],
    sections: [
      {
        heading: 'WHAT HAPPENED',
        paragraphs: [
          'I translated the hypothesis into a guided product flow: Discover, Preferences, Recommendations, Refine, Updated Recommendations, and Now Playing. I designed the experience in Figma and developed a functional AI-assisted prototype using Google AI Studio.',
        ],
      },
      {
        heading: 'WHY IT MATTERED',
        paragraphs: [
          'The idea was no longer just a concept. Having an interactive prototype allowed people to experience the proposed journey and gave me something tangible to test.',
        ],
      },
      {
        heading: 'WHAT WE TOOK FORWARD',
        paragraphs: [
          'I prepared the Figma design and working prototype for user testing. The prototype explored the discovery experience but did not support actual music playback.',
        ],
      },
    ],
    notionNote: 'Detailed research and Notion documentation in progress.',
    notionUrl: 'https://app.notion.com/p/42d94bf235828116a2d3d863ae878dc8',
    notionLinkLabel: 'Explore the product design →',
  },
  {
    id: 'opportunity-definition',
    number: '04',
    stageLabel: 'TEST',
    title: 'Would people actually want to use this?',
    shortDescription:
      'Putting the prototype in front of users and collecting reactions, friction points, and suggestions.',
    tone: 'softPurple',
    sections: [
      {
        heading: 'WHAT HAPPENED',
        paragraphs: [
          'I shared the prototype with users and collected feedback on the interaction, recommendations, and interface. Suggestions included more direct mood and genre choices, a smaller initial set of song recommendations, better visual hierarchy, and further exploration of similar artists.',
        ],
      },
      {
        heading: 'WHY IT MATTERED',
        paragraphs: [
          "The feedback revealed that the experience needed more flexibility and a clearer interface. More importantly, a participant raised an unexpected question about Spotify's existing AI features.",
        ],
      },
      {
        heading: 'WHAT WE TOOK FORWARD',
        paragraphs: [
          "Instead of focusing only on interface improvements, I decided to revisit Spotify's existing capabilities and examine whether our product proposition offered a meaningful difference.",
        ],
      },
    ],
    notionNote: 'Detailed research and Notion documentation in progress.',
    notionUrl: 'https://app.notion.com/p/42d94bf235828159bfd7d2d164bd7abd',
    notionLinkLabel: 'Explore the testing and findings →',
  },
  {
    id: 'solution-thinking',
    number: '05',
    stageLabel: 'REASSESS',
    title: "Wait. Doesn't Spotify already do this?",
    shortDescription:
      "A tester's observation led to a deeper look at Spotify's existing AI discovery features and our competitive position.",
    tone: 'softPurple',
    sections: [
      {
        heading: 'WHAT HAPPENED',
        paragraphs: [
          "That observation led me to investigate Spotify's AI Playlist, AI DJ, and other AI-powered music discovery capabilities more closely. The research revealed considerable overlap between Spotify's direction and the broad idea behind our proposed experience.",
        ],
      },
      {
        heading: 'WHY IT MATTERED',
        paragraphs: [
          "Natural-language prompts, personalised music discovery, and recommendation refinement were already part of Spotify's product landscape. Our original proposition needed a stronger reason to exist separately.",
        ],
      },
      {
        heading: 'WHAT WE TOOK FORWARD',
        paragraphs: [
          "I compared the proposed experience with Spotify's existing capabilities and examined whether there were meaningful differences worth exploring before committing to further development.",
        ],
      },
    ],
    notionNote: 'Detailed research and Notion documentation in progress.',
    notionUrl: 'https://app.notion.com/p/42d94bf2358281cb8587e9ebc3de31fd',
    notionLinkLabel: 'Explore the competitive analysis →',
  },
  {
    id: 'prototype-evaluation',
    number: '06',
    stageLabel: 'DECIDE',
    title: 'So… should we even build this?',
    shortDescription:
      'Reassessing the differentiation and deciding to pause rather than force a product direction without enough evidence.',
    tone: 'plum',
    sections: [
      {
        heading: 'WHAT HAPPENED',
        paragraphs: [
          "After reassessing the competitive landscape, I decided to pause further development. The broad product proposition overlapped with existing Spotify capabilities, and I didn't have enough evidence to establish a meaningful competitive advantage.",
        ],
      },
      {
        heading: 'WHY IT MATTERED',
        paragraphs: [
          "Continuing to build without a clear reason for users to choose this experience would not have been a sound product decision. However, pausing the project did not mean every aspect of the proposed experience was identical to Spotify's.",
        ],
      },
      {
        heading: 'WHAT WE TOOK FORWARD',
        paragraphs: [
          'I identified potential directions worth investigating further: more explicit preference control, a structured discovery journey, and a focused set of initial recommendations. These remained hypotheses, not validated competitive advantages.',
        ],
      },
      {
        heading: 'WHAT WAS DIFFERENT?',
        paragraphs: [
          "Our proposed experience and Spotify's existing capabilities had some overlap, but there were also aspects of the proposed experience worth examining.",
        ],
        comparisonTable: {
          leftHeader: 'Our proposed experience',
          rightHeader: "Spotify's existing capabilities",
          rows: [
            {
              left: 'A guided discovery flow beginning with user preferences',
              right: 'AI Playlist uses natural-language prompts to create personalised playlists',
            },
            {
              left: 'An explicit preferences step before recommendations',
              right: "Spotify's AI features support personalised music discovery through prompts and listening context",
            },
            {
              left: 'A refinement flow to adjust recommendations',
              right: 'AI Playlist supports refining playlist results',
            },
            {
              left: 'A focused sequence of recommendations and further exploration',
              right: 'Spotify offers multiple AI-powered discovery experiences, including AI DJ',
            },
          ],
        },
      },
      {
        heading: 'WHAT MIGHT HAVE BEEN DIFFERENT?',
        numberedItems: [
          {
            label: 'More explicit preference control:',
            text: 'letting listeners confirm their mood and preferences through a guided step before recommendations.',
          },
          {
            label: 'A more structured discovery journey:',
            text: 'moving through preferences, recommendations, refinement, and further exploration rather than treating discovery as a single prompt.',
          },
          {
            label: 'A focused recommendation experience:',
            text: 'exploring a smaller initial set of songs before expanding into similar artists or music.',
          },
        ],
        trailingParagraphs: [
          'These were potential experience differences, not proven competitive advantages. Some were also ideas suggested during prototype feedback, rather than fully implemented or validated features.',
        ],
      },
      {
        heading: 'THE FINAL TAKEAWAY',
        emphasisCallout:
          "We didn't prove that the idea couldn't work. We realised we hadn't yet proved why it needed to exist separately.",
      },
    ],
    notionNote: 'Further explanation and an interactive prototype are currently in progress.',
    notionUrl: 'https://app.notion.com/p/42d94bf23582818f95d7f01c6c8ebf25',
    notionLinkLabel: 'Explore the final decision →',
  },
];

export type CuriosityCategory = 'Exploration' | 'Build' | 'Writing';

export interface FeaturedArticle {
  title: string;
  badge: string;
  ctaLabel: string;
  url: string;
}

export interface CardStat {
  value: string;
  label: string;
}

export interface CuriosityItem {
  id: string;
  category: CuriosityCategory;
  filterCategories: CuriosityCategory[];
  title: string;
  subtitle: string;
  summary: string;
  cardStat?: CardStat;
  featuredArticles?: FeaturedArticle[];
  details?: {
    whatItDoes: string;
    whatILearned: string;
    considerations: string[];
  };
  links: { label: string; url: string }[];
}

export const CURIOSITY_ITEMS: CuriosityItem[] = [
  {
    id: 'lead-gen',
    category: 'Build',
    filterCategories: ['Build'],
    title: 'AI Lead Generation & Outreach Automation Platform',
    subtitle: 'Google Apps Script · Google Sheets · Places API · Gmail API',
    summary:
      'Discovers local prospects by industry and location, extracts public website contact info, qualifies leads with AI, and creates Gmail drafts for human review.',
    details: {
      whatItDoes:
        'Automates lead discovery via the Google Places API, parses target websites for publicly available contact information inside Google Sheets, and uses AI for qualification and outreach draft generation.',
      whatILearned:
        'Learned where human judgement must stay in the loop: enforcing manual draft review before sending, duplicate-draft checks, email validation, and resumable batch execution within Apps Script limits.',
      considerations: [
        'Human review gate in Gmail rather than blind auto-sending.',
        'Resumable batch processing to stay reliable across API and runtime quotas.',
      ],
    },
    links: [
      { label: 'GitHub', url: 'https://github.com/harshikagahlot/ai-lead-generation-outreach-platform' },
      { label: 'Demo', url: 'https://youtu.be/Qqnz0f8JtKs' },
    ],
  },
  {
    id: 'product-perspective',
    category: 'Exploration',
    filterCategories: ['Exploration', 'Writing'],
    title: 'Product & Perspective — Teardowns & Analyses',
    subtitle: 'Spotify · Airbnb · boAt / Boult / Noise',
    summary:
      'Independent product teardowns examining marketplace trust, freemium unit economics, consumer audio positioning, and strategic trade-offs.',
    cardStat: {
      value: '291+',
      label: 'total blog views',
    },
    featuredArticles: [
      {
        title: 'boAt vs Noise vs Boult comparison',
        badge: '53+ article views',
        ctaLabel: 'Read this article',
        url: 'https://productandperspective.blogspot.com/2026/06/what-comparing-boat-noise-and-boult.html',
      },
    ],
    details: {
      whatItDoes:
        'My product blog exploring how companies balance customer value, competitive positioning, monetisation, and operational trade-offs—covering products including Spotify, Airbnb, boAt, Boult, and Noise.',
      whatILearned:
        'Writing structured teardowns trains me to look past surface UI and trace how business models and distribution channels constrain product choices.',
      considerations: [
        'Published on Product & Perspective.',
      ],
    },
    links: [
      { label: 'Product Blog', url: 'https://productandperspective.blogspot.com/' },
    ],
  },
  {
    id: 'dev-community',
    category: 'Writing',
    filterCategories: ['Writing'],
    title: 'DEV Community — Technical & Build Writing',
    subtitle: 'Learning and writing in public',
    summary:
      'Technical notes and build reflections documenting API workflows, architecture decisions, and implementation lessons.',
    cardStat: {
      value: '400+',
      label: 'total views',
    },
    featuredArticles: [
      {
        title: 'Mindspace logo exploration',
        badge: '200+ views',
        ctaLabel: 'Read this article',
        url: 'https://dev.to/harshika_gahlot_06a853c7e/mindspace-part-2-turning-confusion-to-clarity-into-a-logo-concep-2km8',
      },
      {
        title: 'AI auto-reply workflow using n8n',
        badge: '50+ views',
        ctaLabel: 'Read this article',
        url: 'https://dev.to/harshika_gahlot_06a853c7e/i-built-an-auto-reply-workflow-in-n8n-without-paying-for-an-ai-api-39cg',
      },
    ],
    details: {
      whatItDoes:
        'Shares practical engineering and build notes from developing automation pipelines and full-stack web projects.',
      whatILearned:
        'Documenting technical trade-offs publicly sharpens how I communicate constraints and decisions with both engineers and non-technical stakeholders.',
      considerations: [
        'Profile live on DEV Community.',
      ],
    },
    links: [
      { label: 'DEV Profile', url: 'https://dev.to/harshika_gahlot_06a853c7e' },
    ],
  },
  {
    id: 'susword',
    category: 'Build',
    filterCategories: ['Build'],
    title: 'SusWord',
    subtitle: 'React · TypeScript · Socket.IO · Node.js (3–8 Players)',
    summary:
      'A real-time multiplayer word game supporting 3 to 8 players across synchronised game rooms.',
    details: {
      whatItDoes:
        'Lets 3–8 participants join shared multiplayer word-game rooms in real time with synchronised rounds and turn state.',
      whatILearned:
        'Explored server-authoritative WebSocket room state across 3–8 concurrent players, edge-case handling on disconnects, and fast room-entry UX.',
      considerations: [
        'Socket.IO room synchronisation keeping all 3–8 clients consistent.',
        'Low-friction room join flow designed for quick group sessions.',
      ],
    },
    links: [
      { label: 'GitHub', url: 'https://github.com/harshikagahlot/SusWord' },
      { label: 'Live Game', url: 'https://sus-word.vercel.app/' },
    ],
  },
  {
    id: 'habitmetric',
    category: 'Build',
    filterCategories: ['Build'],
    title: 'HabitMetric',
    subtitle: 'Web Application · GitHub Pages',
    summary:
      'A clean habit-tracking project focused on straightforward daily check-ins and legible routine consistency without clutter.',
    details: {
      whatItDoes:
        'Provides a lightweight browser-based habit tracker focused on low-friction daily logging and clear visibility over routine consistency.',
      whatILearned:
        'Practised scoping down to the essential daily check-in flow—keeping progress immediately readable without heavy onboarding or distracting gamification.',
      considerations: [
        'Zero-friction static deployment with direct browser access.',
        'Focused interface prioritising daily clarity over feature bloat.',
      ],
    },
    links: [
      { label: 'GitHub', url: 'https://github.com/harshikagahlot/HabitMetric' },
      { label: 'Live Site', url: 'https://harshikagahlot.github.io/HabitMetric/' },
    ],
  },
];
