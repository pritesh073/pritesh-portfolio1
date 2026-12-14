export type ProjectCategory = 'ai' | 'backend';

export interface ProjectItem {
  id: 'voice-agent' | 'real-estate' | 'recruitment-portal';
  category: ProjectCategory;
  featured?: boolean;
  badge: string;
  categoryLabel: string;
  title: string;
  summary: string;
  tags: string[];
  highlights: string[];
  pipelineSteps?: string[];
  githubUrl: string;
}

export const PORTRAIT_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrAQ7xkylOxyzAlLDeCdS0z7t6rt8_YA_uLYlhA5VA6dMVIETC_55AU9YFW4jckFwerxVZrRuiZRWz0ZjYr_hG8sgJSXqs3XeOu0IU62TPXDMG1x7Iqz2AmXqT-Hu9svxv3FqGoGU-v0KfsdfbrB1N0Sou3rlf7fqEwh6dYLTVYyD5IpLQ4m_Needl5wnTowRnuLseEOLZw2khv_aK2UvqDQpJycOZVh6_iBtZbVWk8URzQ6A-IZHZdN-ko';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'voice-agent',
    category: 'ai',
    featured: true,
    badge: 'Featured AI Build · Voice AI',
    categoryLabel: 'Voice AI',
    title: 'Multilingual Voice Agent for Test Drive Booking',
    summary:
      'Voice AI booking assistant in English and major Indian languages that captures purchase timeline, location, exchange options, and slots, logs to Excel, and sends instant SMS confirmations.',
    tags: ['Vapi', 'Zapier MCP', 'MS Excel'],
    highlights: [
      'Supports natural-language voice intake in English and major Indian languages via Vapi.',
      'Captures structured intent: purchase timeline, preferred location, vehicle exchange options, and booking slots.',
      'Automates structured logging to MS Excel via Zapier MCP and triggers instant SMS confirmations.',
    ],
    pipelineSteps: [
      '1. Multilingual Voice Intake',
      '2. Slot & Exchange Capture',
      '3. Zapier MCP -> Excel Log',
      '4. Instant SMS Confirmation',
    ],
    githubUrl: 'https://github.com/pritesh073',
  },
  {
    id: 'real-estate',
    category: 'ai',
    badge: 'AI Web · Lovable AI',
    categoryLabel: 'AI Web',
    title: 'Real Estate Showcase Website',
    summary:
      'Multi-image galleries, PDF brochure uploads, and shareable property links with AI-assisted listing organization.',
    tags: ['Lovable AI'],
    highlights: [
      'High-resolution multi-image property galleries with responsive mobile and desktop viewing.',
      'PDF brochure upload support paired with clean shareable property URLs for prospective buyers.',
      'AI-assisted listing organization built rapidly using Lovable AI.',
    ],
    githubUrl: 'https://github.com/pritesh073',
  },
  {
    id: 'recruitment-portal',
    category: 'backend',
    badge: 'Backend · Enterprise Java',
    categoryLabel: 'Backend',
    title: 'Recruitment and Employee Management Portal',
    summary:
      'CRUD-based system with OOP-modular design for candidate and employee lifecycle management.',
    tags: ['Core Java', 'JDBC', 'MySQL'],
    highlights: [
      'Modular object-oriented architecture in Core Java for clean separation of candidate and employee workflows.',
      'Full CRUD operations backed by JDBC connectivity and relational MySQL storage.',
      'Tracks end-to-end candidate pipeline and active employee records.',
    ],
    githubUrl: 'https://github.com/pritesh073',
  },
];
