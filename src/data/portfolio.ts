export type ProjectCategory = 'Web Apps' | 'Mobile Apps' | 'Websites' | 'AI Agents';

export interface PortfolioProject {
  id: string;
  index: string;
  category: ProjectCategory;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  client: string;
  role: string;
  year: string;
  timeline: string;
  summary: string;
  challenge: string;
  approach: string;
  keyFeatures: string[];
  stack: string[];
  deliverables: string[];
  outcomes: {
    value: string;
    label: string;
  }[];
  projectTypeLabel: string;
  featuredWide?: boolean;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  scopeLabel: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const PROFILE = {
  brandWordmark: 'Christy.',
  fullName: 'Christy Silas',
  role: 'AI Developer',
  heroKicker: 'I build products with AI.',
  heroSpecialties: ['Web Apps', 'Mobile Apps', 'Websites', 'AI Agents'],
  email: 'hello@christysilas.dev',
  socials: [
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'LinkedIn', href: 'https://linkedin.com/' },
    { label: 'X / Twitter', href: 'https://x.com/' },
  ],
  media: {
    idleVideo: '/assets/aistudio/idle_c57110b3.mp4',
    noticeVideo: '/assets/aistudio/notice_1fe540df.mp4',
    portrait: '/assets/aistudio/portrait_faa59b69.png',
  },
};

export const PORTFOLIO_FILTERS: Array<'All' | ProjectCategory> = [
  'All',
  'Web Apps',
  'Mobile Apps',
  'Websites',
  'AI Agents',
];

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'ledgerflow',
    index: '01',
    category: 'Web Apps',
    eyebrow: 'AI Web App · Fintech Ops',
    title: 'Ledgerflow',
    subtitle: 'AI cashflow and invoice reconciliation workspace for studios.',
    description:
      'A full-stack financial operations app that reads uploaded invoices and bank exports, categorizes spending automatically, flags unusual entries, and generates plain-English weekly cashflow briefings for founders.',
    image: '/src/assets/images/project_ledgerflow_app_1798217044261.jpg',
    imageAlt: 'Ledgerflow dark-mode fintech dashboard displayed on a laptop over a walnut desk',
    client: 'Northline Studio Group',
    role: 'Lead AI Developer',
    year: '2026',
    timeline: '4 Weeks',
    projectTypeLabel: 'AI Web App',
    featuredWide: true,
    summary:
      'Ledgerflow replaces scattered spreadsheets with a calm financial command center tailored for creative agencies and lean product teams. Founders see live runway, unpaid invoices, and recurring expenses without wrestling with complex accounting software.',
    challenge:
      'Studio leads spent over six hours every week downloading statements, matching client invoices by hand, and summarizing upcoming cashflow gaps before partner calls.',
    approach:
      'Designed and built a React and TypeScript dashboard backed by structured AI receipt extraction and deterministic validation rules. Every auto-categorized entry shows its confidence cue and remains editable in a single click.',
    keyFeatures: [
      'PDF and CSV invoice parsing with automatic category suggestions',
      'Weekly plain-English cashflow briefing delivered inside the workspace',
      'Anomaly alerts for duplicate bills or overdue retainer invoices',
      'Role-based views separating founder forecasting from bookkeeper review',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'AI Extraction API', 'Tailwind CSS'],
    deliverables: [
      'Responsive multi-view web application',
      'Validated document ingestion & categorization pipeline',
      'Interactive analytics charts and exportable summaries',
      'Authentication, deployment configuration & technical docs',
    ],
    outcomes: [
      { value: '68%', label: 'Less manual reconciliation time' },
      { value: '4 wks', label: 'Brief to live product' },
      { value: '99.4%', label: 'Verified field extraction accuracy' },
    ],
  },
  {
    id: 'pulsenote',
    index: '02',
    category: 'Mobile Apps',
    eyebrow: 'Mobile App · iOS & Android',
    title: 'PulseNote',
    subtitle: 'Voice-first journaling and task planning companion.',
    description:
      'A cross-platform mobile app built for capturing spoken ideas on the move, transcribing them cleanly even on spotty connections, and turning rambling voice memos into concise action lists and journal entries.',
    image: '/src/assets/images/project_pulsenote_mobile_1798217042903.jpg',
    imageAlt: 'PulseNote voice note mobile app displayed on a matte black smartphone on travertine stone',
    client: 'Independent Product Launch',
    role: 'Mobile & AI Engineer',
    year: '2026',
    timeline: '5 Weeks',
    projectTypeLabel: 'Mobile App',
    summary:
      'PulseNote was crafted for thinkers, founders, and creators who speak faster than they type. One tap begins recording immediately; seconds after stopping, the note is transcribed, titled, and split into clear takeaways.',
    challenge:
      'Traditional note apps buried quick recording behind multiple screens and left users with messy walls of transcribed text they never revisited.',
    approach:
      'Built an offline-first React Native app with tactile waveform feedback, background audio queueing, and a lightweight AI structuring pass that organizes spoken thoughts into summaries, tasks, and follow-up tags.',
    keyFeatures: [
      'Instant one-tap recording with real-time tactile waveform animation',
      'Offline capture queue that syncs and transcribes when back online',
      'Automatic conversion from raw speech to clean action items and summaries',
      'Fast semantic search across past voice recordings and transcripts',
    ],
    stack: ['React Native', 'Expo', 'TypeScript', 'Local Storage', 'Speech-to-Text AI'],
    deliverables: [
      'Shared iOS & Android production codebase',
      'Gesture-friendly audio player & timeline UI',
      'Structured transcription & summarization workflow',
      'TestFlight & Android release build configuration',
    ],
    outcomes: [
      { value: '1 tap', label: 'From app open to recording' },
      { value: '2 OS', label: 'iOS & Android from one build' },
      { value: '< 2s', label: 'Average summary turnaround' },
    ],
  },
  {
    id: 'kova-studio',
    index: '03',
    category: 'Websites',
    eyebrow: 'Website · Architecture & Editorial',
    title: 'Kova Studio',
    subtitle: 'Editorial portfolio and launch website for an architectural practice.',
    description:
      'A bespoke dark-mode website showcasing architectural interiors and lighting projects with oversized serif typography, smooth scroll choreography, filterable project archives, and a guided client inquiry experience.',
    image: '/src/assets/images/project_kova_website_1798217045615.jpg',
    imageAlt: 'Kova Studio editorial architecture website shown on a laptop inside a sunlit studio',
    client: 'Kova Architecture Collective',
    role: 'Design Engineer',
    year: '2026',
    timeline: '2 Weeks',
    projectTypeLabel: 'Website / Landing Page',
    summary:
      'Kova needed an online presence as calm and deliberate as their physical spaces. The new site frames full-bleed architectural photography with disciplined typography and guides prospective clients directly into project consultations.',
    challenge:
      'Their previous template site compressed photography poorly, felt indistinguishable from dozens of other firms, and converted very few visitors into consultation requests.',
    approach:
      'Directed a bespoke editorial layout anchored by Fraunces and clean sans body copy, pairing responsive image galleries with lightweight transitions and a focused inquiry drawer pre-populated by project type.',
    keyFeatures: [
      'Full-bleed responsive galleries tuned for desktop and mobile readers',
      'Smooth category filtering across residential, hospitality, and lighting work',
      'Guided project inquiry drawer with instant brief formatting',
      'Technical SEO metadata, OpenGraph cards, and fast static delivery',
    ],
    stack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Motion Design', 'SEO'],
    deliverables: [
      'Custom visual direction & component library',
      'Responsive home, archive, studio & inquiry flows',
      'Performance optimization for media-heavy layouts',
      'Deployment & metadata setup for social sharing',
    ],
    outcomes: [
      { value: '2 wks', label: 'Concept to live launch' },
      { value: '3.2×', label: 'Increase in qualified inquiries' },
      { value: '100%', label: 'Responsive across viewports' },
    ],
  },
  {
    id: 'deskpilot',
    index: '04',
    category: 'AI Agents',
    eyebrow: 'AI Agent · Support Automation',
    title: 'DeskPilot',
    subtitle: 'Automated intake triage and reply-drafting workflow engine.',
    description:
      'An AI agent pipeline that monitors incoming support emails and web forms, classifies intent and urgency, retrieves relevant policy answers, drafts accurate responses, and routes edge cases to a human review queue.',
    image: '/src/assets/images/project_deskpilot_ai_1798217043812.jpg',
    imageAlt: 'DeskPilot node-based workflow automation interface viewed overhead on a dark charcoal desk',
    client: 'Harbor Commerce Team',
    role: 'AI Systems Developer',
    year: '2026',
    timeline: '3 Weeks',
    projectTypeLabel: 'AI Integration / Agent',
    featuredWide: true,
    summary:
      'DeskPilot bridges incoming customer channels with internal documentation so support teams spend their energy resolving high-stakes issues instead of re-reading and re-typing repetitive status updates.',
    challenge:
      'Support requests arrived across three unlinked inboxes, creating slow first-response times and inconsistent answers during seasonal peaks.',
    approach:
      'Implemented a multi-step orchestration workflow with strict schema validation, source-grounded drafting against team playbooks, and a clean review console where agents approve, tweak, or escalate drafts in one click.',
    keyFeatures: [
      'Visual trigger-to-action routing with webhook and email connectors',
      'Source-grounded draft replies referencing approved knowledge docs',
      'Confidence scoring that escalates sensitive tickets to human reviewers',
      'Audit trail capturing every input, classification, and final sent reply',
    ],
    stack: ['TypeScript', 'Express', 'Webhooks', 'Structured AI Outputs', 'REST APIs'],
    deliverables: [
      'Validated orchestration backend & webhook endpoints',
      'Human-in-the-loop review queue dashboard',
      'Integration guides for email & helpdesk tools',
      'Error handling, retry safeguards & handoff docs',
    ],
    outcomes: [
      { value: '5×', label: 'Faster initial response speed' },
      { value: '24/7', label: 'Continuous intake sorting' },
      { value: '74%', label: 'Drafts approved without edits' },
    ],
  },
  {
    id: 'verbadocs',
    index: '05',
    category: 'Web Apps',
    eyebrow: 'AI Web App · Knowledge & Research',
    title: 'VerbaDocs',
    subtitle: 'Collaborative PDF reader with grounded inline citations.',
    description:
      'A calm split-pane workspace where research and legal teams upload long reports, highlight key clauses, ask plain-language questions grounded directly in the source text, and export clean executive briefs with page citations.',
    image: '/src/assets/images/project_verbadocs_app_1798217044663.jpg',
    imageAlt: 'VerbaDocs split-pane research web application displayed on a widescreen studio monitor',
    client: 'Meridian Advisory',
    role: 'Full-Stack AI Developer',
    year: '2025',
    timeline: '4 Weeks',
    projectTypeLabel: 'AI Web App',
    summary:
      'VerbaDocs helps analysts read dense technical documents and contracts far more accurately. Every generated note links back to the exact paragraph on the left pane so teams can verify claims in seconds.',
    challenge:
      'Analysts juggled PDF viewers alongside separate note docs and generic chat tools that frequently hallucinated details without pointing back to original source pages.',
    approach:
      'Built a split-pane document reader synchronized with chunk-indexed retrieval, exact citation anchors, and structured side-by-side note cards designed for comfortable long reading sessions.',
    keyFeatures: [
      'Synchronized PDF viewer with clickable warm-highlighted source citations',
      'Structured note cards grouped by topic, risk, or key date',
      'One-click export into clean executive summary briefs',
      'Workspace folders for organizing multi-document client engagements',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Vector Retrieval', 'Tailwind CSS'],
    deliverables: [
      'Split-pane reader & collaborative note interface',
      'Document chunking & citation-grounded Q&A API',
      'Exportable summary template generator',
      'Keyboard shortcuts & dark-mode reading ergonomics',
    ],
    outcomes: [
      { value: '3×', label: 'Faster document review cycles' },
      { value: '100%', label: 'Answers linked to source lines' },
      { value: '4 wks', label: 'From prototype to team pilot' },
    ],
  },
  {
    id: 'fieldkit',
    index: '06',
    category: 'Mobile Apps',
    eyebrow: 'Mobile App · Field Operations',
    title: 'FieldKit',
    subtitle: 'On-site inspection checklist and instant PDF report builder.',
    description:
      'A durable mobile field app enabling project engineers to capture timestamped site photos, dictate inspection notes hands-free, complete safety checklists offline, and generate formatted client reports before leaving the site.',
    image: '/src/assets/images/project_fieldkit_mobile_1798217044438.jpg',
    imageAlt: 'FieldKit mobile inspection app held on a contemporary architectural construction site',
    client: 'Castlerock Build Co.',
    role: 'Mobile & Product Developer',
    year: '2025',
    timeline: '5 Weeks',
    projectTypeLabel: 'Mobile App',
    summary:
      'FieldKit removes late-night report writing for site supervisors. Every photo and dictated observation is automatically paired with the right checklist section and compiled into a clean PDF summary ready to send.',
    challenge:
      'Engineers photographed defects on personal phones, scribbled notes on clipboards, and spent hours each evening assembling client-ready status reports back at the office.',
    approach:
      'Created a high-contrast, glare-friendly mobile interface built to work reliably in basements and concrete structures without signal, with AI cleanup turning brief dictated notes into polished report prose.',
    keyFeatures: [
      'Offline-first checklist engine with background photo compression',
      'Photo-to-item tagging with automatic date and phase stamps',
      'Voice dictation polished into clear, professional inspection notes',
      'Instant branded PDF report export straight from the device',
    ],
    stack: ['React Native', 'TypeScript', 'Offline SQLite', 'PDF Engine', 'AI Editing'],
    deliverables: [
      'High-contrast mobile field app for iOS & Android',
      'Offline sync & local photo storage layer',
      'Automated PDF layout & client sharing workflow',
      'Supervisor onboarding guide & handover repo',
    ],
    outcomes: [
      { value: '90 min', label: 'Saved per engineer daily' },
      { value: 'Offline', label: 'Works with zero site signal' },
      { value: '1 click', label: 'Client-ready PDF export' },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'AI Web App Development',
    description:
      'End-to-end SaaS platforms, client portals, and internal dashboards engineered with clean TypeScript and practical AI capabilities.',
    scopeLabel: 'AI Web App',
  },
  {
    number: '02',
    title: 'Mobile App Development',
    description:
      'Polished cross-platform iOS and Android apps built for smooth daily use, fast iteration, and reliable offline-ready flows.',
    scopeLabel: 'Mobile App',
  },
  {
    number: '03',
    title: 'Websites & Launch Pages',
    description:
      'Editorial websites, interactive portfolios, and high-converting product pages tailored to stand out from cookie-cutter templates.',
    scopeLabel: 'Website / Landing Page',
  },
  {
    number: '04',
    title: 'AI Workflow Automation',
    description:
      'Smart assistants, document parsing, intake routing, and custom integrations that remove repetitive work from your team.',
    scopeLabel: 'AI Integration / Agent',
  },
  {
    number: '05',
    title: 'Rapid MVP Prototyping',
    description:
      'Turn an early concept into a clickable, working product fast so you can validate with real users and pitch with confidence.',
    scopeLabel: 'AI Web App',
  },
  {
    number: '06',
    title: 'UI Systems & Frontend Polish',
    description:
      'Elevate existing apps with refined typography, responsive layouts, accessible components, and fluid micro-interactions.',
    scopeLabel: 'Website / Landing Page',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Brief',
    description:
      'Clarify the problem, target users, core features, and what a successful launch looks like for your product.',
  },
  {
    number: '02',
    title: 'Architecture',
    description:
      'Map out clean screens, user flows, data structures, and where AI adds real value without unnecessary complexity.',
  },
  {
    number: '03',
    title: 'AI-Accelerated Build',
    description:
      'Ship working slices fast using modern engineering stacks and AI workflows — while carefully directing every pixel and line of logic.',
  },
  {
    number: '04',
    title: 'Launch & Handover',
    description:
      'Test across devices, polish performance and edge cases, deploy cleanly, and hand over maintainable code ready to grow.',
  },
];

export const INQUIRY_SCOPES = [
  'AI Web App',
  'Mobile App',
  'Website / Landing Page',
  'AI Integration / Agent',
  'MVP Prototype',
  'Other / Not sure yet',
];

export const BUDGET_OPTIONS = [
  'Under $2k',
  '$2k – $5k',
  '$5k – $10k',
  '$10k+',
  'Let’s discuss',
];
