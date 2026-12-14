import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Bot,
  Building2,
  CheckCircle2,
  ChevronRight,
  Code2,
  ExternalLink,
  Eye,
  HeartHandshake,
  Mail,
  Menu,
  Mic,
  Phone,
  Send,
  X,
} from 'lucide-react';
import {
  PORTRAIT_IMAGE_URL,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';

type FilterOption = 'all' | ProjectCategory;
type ContactFormState = 'default' | 'success' | 'error';

export function PortfolioView() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [projectFilter, setProjectFilter] = useState<FilterOption>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  // Contact form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formState, setFormState] = useState<ContactFormState>('default');
  const [errorText, setErrorText] = useState(
    'Please enter your name, a valid email address, and a message, or email priteshsurve73@gmail.com directly.'
  );
  const [submitting, setSubmitting] = useState(false);

  const visibleProjects = PROJECTS.filter((p) =>
    projectFilter === 'all' ? true : p.category === projectFilter
  );

  const handleSubmitContact = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!trimmedName || !emailValid || !trimmedMessage) {
      setErrorText(
        'Please fill in your name, a valid email address, and a brief message before sending.'
      );
      setFormState('error');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorText(
          data.error ||
            'Unable to send message right now. Please email priteshsurve73@gmail.com directly.'
        );
        setFormState('error');
      } else {
        setFormState('success');
      }
    } catch {
      setErrorText(
        'Network error while sending message. Please email priteshsurve73@gmail.com directly.'
      );
      setFormState('error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetContact = () => {
    setName('');
    setEmail('');
    setMessage('');
    setFormState('default');
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {/* Sticky Navigation — 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-xs border-b border-outline-variant">
        <div className="max-w-5xl mx-auto px-page-margin h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#hero"
            className="flex items-center gap-gutter-sm font-headline text-title-md text-on-surface hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary-container text-on-primary-container font-mono text-mono-sm">
              PS
            </span>
            <span>Pritesh Surve</span>
          </a>

          {/* Zone 2: 5 single-line nav links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-gutter-lg"
          >
            <a
              href="#about"
              className="font-label text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              About
            </a>
            <a
              href="#experience"
              className="font-label text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Experience
            </a>
            <a
              href="#projects"
              className="font-label text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Projects
            </a>
            <a
              href="#education"
              className="font-label text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Education
            </a>
            <a
              href="#social-service"
              className="font-label text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Social Service
            </a>
          </nav>

          {/* Zone 3: Primary Action + Mobile Menu Toggle */}
          <div className="flex items-center gap-gutter-sm shrink-0">
            <a
              href="#contact"
              className="hidden md:inline-flex items-center justify-center rounded-full bg-surface-container-high border border-outline-variant px-gutter-md py-1.5 font-label text-label-lg text-primary hover:border-primary transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>Contact</span>
            </a>

            <button
              type="button"
              aria-label="Open navigation menu"
              aria-controls="mobile-drawer"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container text-on-surface border border-outline-variant transition-colors duration-150 hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="md:hidden fixed inset-0 z-50"
        >
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-surface-container-lowest/80"
            aria-hidden="true"
          />
          <aside className="fixed inset-y-0 right-0 w-72 max-w-full bg-surface-container-low border-l border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-lg">
              <div className="flex items-center justify-between gap-gutter-sm border-b border-outline-variant pb-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary-container text-on-primary-container font-mono text-mono-sm">
                    PS
                  </span>
                  <div className="flex flex-col">
                    <span className="font-headline text-title-md text-on-surface">
                      Pritesh Surve
                    </span>
                    <span className="font-mono text-mono-sm text-primary">
                      AI Engineer
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container text-on-surface border border-outline-variant transition-colors duration-150 hover:border-primary hover:text-primary"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <nav
                aria-label="Mobile Drawer Links"
                className="flex flex-col gap-gutter-xs"
              >
                {[
                  { label: 'About', href: '#about' },
                  { label: 'Experience', href: '#experience' },
                  { label: 'Projects', href: '#projects' },
                  { label: 'Education', href: '#education' },
                  { label: 'Social Service', href: '#social-service' },
                ].map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between rounded-sm px-gutter-md py-3 font-label text-label-lg text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors duration-150"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                ))}

                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-gutter-sm inline-flex items-center justify-center gap-gutter-sm rounded-full bg-primary-container text-on-primary-container px-gutter-lg py-3 font-label text-label-lg hover:bg-primary transition-colors duration-150"
                >
                  <span>Contact Me</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </nav>
            </div>

            <div className="border-t border-outline-variant pt-gutter-md flex flex-col gap-gutter-xs">
              <a
                href="mailto:priteshsurve73@gmail.com"
                className="font-mono text-mono-sm text-on-surface-variant hover:text-primary break-all"
              >
                priteshsurve73@gmail.com
              </a>
              <a
                href="tel:9324611532"
                className="font-mono text-mono-sm text-outline hover:text-primary tabular-nums"
              >
                9324611532
              </a>
            </div>
          </aside>
        </div>
      )}

      <main className="flex-1">
        {/* 1. HERO SECTION */}
        <section
          id="hero"
          className="max-w-5xl mx-auto px-page-margin py-section border-b border-outline-variant"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-gutter-xl">
            <div className="md:col-span-8 flex flex-col items-start gap-gutter-lg">
              <div className="inline-flex items-center gap-gutter-sm font-mono text-mono-sm text-primary">
                <Bot className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>AI Automation · Conversational AI</span>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                  Pritesh Pravin Surve
                </h1>
                <p className="font-headline text-headline-md text-primary">
                  AI Engineer
                </p>
              </div>

              <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
                Designing intelligent automation workflows, RAG knowledge
                systems, and conversational AI agents that streamline enterprise
                QA, testing, and customer operations.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-primary-container text-on-primary-container px-gutter-lg py-3 font-label text-label-lg transition-colors duration-150 hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap shrink-0"
                >
                  <span>View Projects</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-surface-container-high text-on-surface border border-outline-variant px-gutter-lg py-3 font-label text-label-lg transition-colors duration-150 hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap shrink-0"
                >
                  <span>Contact Me</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-4 flex justify-start md:justify-end">
              <div className="relative p-1.5 rounded-full border-2 border-primary bg-surface-container">
                {!portraitFailed ? (
                  <img
                    src={PORTRAIT_IMAGE_URL}
                    alt="Portrait of Pritesh Pravin Surve, AI Engineer"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover object-top"
                  />
                ) : (
                  <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-surface-container-high flex flex-col items-center justify-center gap-2 text-center">
                    <span className="font-display text-4xl font-bold text-primary">
                      PS
                    </span>
                    <span className="font-mono text-mono-sm text-on-surface-variant">
                      AI Engineer
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 2. ABOUT SECTION */}
        <section
          id="about"
          className="max-w-5xl mx-auto px-page-margin py-section border-b border-outline-variant"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
            <div className="md:col-span-4 flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-primary uppercase">
                About
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Engineering AI that ships in production
              </h2>
            </div>

            <div className="md:col-span-8 flex flex-col gap-gutter-md">
              <p className="font-body text-body-lg text-on-surface text-pretty">
                I am an AI Engineer focused on building practical automation,
                conversational AI, and AI-driven testing systems. At Concerto
                Payment Systems, I architected RAG knowledge bases, LLM-powered
                QA agents, and automated workflows for mission-critical ACI
                Base24 payment infrastructure.
              </p>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                My background in Electronics &amp; Telecommunication and Civil
                Engineering gives me a disciplined systems mindset—combining
                field-tested operational rigor, network diagnostics, and
                structured quality assurance with modern LLM orchestration.
              </p>
            </div>
          </div>
        </section>

        {/* 3. EXPERIENCE SECTION */}
        <section
          id="experience"
          className="max-w-5xl mx-auto px-page-margin py-section border-b border-outline-variant"
        >
          <div className="flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-primary uppercase">
                Experience
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Career &amp; Engineering Impact
              </h2>
            </div>

            <div className="flex flex-col gap-gutter-lg">
              {/* Featured Primary Role: AI Engineer */}
              <article className="flex flex-col gap-gutter-md rounded-md bg-surface-container-high border border-primary p-gutter-lg md:p-gutter-xl">
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-sm">
                  <div className="flex flex-col gap-gutter-xs">
                    <div className="flex flex-wrap items-center gap-gutter-sm">
                      <h3 className="font-headline text-headline-md text-on-surface">
                        AI Engineer
                      </h3>
                      <span className="font-mono text-mono-sm text-primary">
                        · Featured Role
                      </span>
                    </div>
                    <p className="font-title text-title-md text-primary">
                      Concerto Payment Systems
                    </p>
                  </div>
                  <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                    Aug 2024 – Aug 2026
                  </span>
                </header>

                <ul className="flex flex-col gap-gutter-sm text-on-surface-variant font-body text-body-md list-disc pl-5">
                  <li className="text-pretty">
                    Built an AI-driven QA and Base24 testing agent using n8n,
                    LLM APIs, and Pinecone to streamline test analysis and
                    domain query resolution for ACI Base24 payment systems.
                  </li>
                  <li className="text-pretty">
                    Engineered a RAG knowledge base by chunking, embedding, and
                    indexing PDFs on Base24 specifications and software testing
                    fundamentals for grounded responses.
                  </li>
                  <li className="text-pretty">
                    Automated daily tester workflows, including summarizing test
                    emails, and built interactive chat workflows using chat
                    triggers and vector retrieval.
                  </li>
                </ul>

                <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-sm border-t border-outline-variant font-mono text-mono-sm text-primary">
                  <span>n8n</span>
                  <span className="text-outline" aria-hidden="true">
                    ·
                  </span>
                  <span>LLM APIs</span>
                  <span className="text-outline" aria-hidden="true">
                    ·
                  </span>
                  <span>Pinecone</span>
                  <span className="text-outline" aria-hidden="true">
                    ·
                  </span>
                  <span>RAG</span>
                </div>
              </article>

              {/* Supporting Roles Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
                <article className="h-full flex flex-col justify-between gap-gutter-md rounded-md bg-surface-container border border-outline-variant p-gutter-lg">
                  <div className="flex flex-col gap-gutter-md">
                    <header className="flex flex-col gap-gutter-xs">
                      <div className="flex items-baseline justify-between gap-gutter-sm">
                        <h3 className="font-headline text-title-lg text-on-surface">
                          Site Engineer
                        </h3>
                        <span className="font-mono text-mono-sm text-outline tabular-nums whitespace-nowrap">
                          Aug 2017 – Mar 2020
                        </span>
                      </div>
                      <p className="font-mono text-mono-sm text-primary">
                        Destiny Reality · Navi Mumbai
                      </p>
                    </header>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      Oversaw daily on-site operations to keep construction
                      aligned with schedules, performed quality checks against
                      project specifications, and coordinated with workers,
                      contractors, and subcontractors.
                    </p>
                  </div>
                </article>

                <article className="h-full flex flex-col justify-between gap-gutter-md rounded-md bg-surface-container border border-outline-variant p-gutter-lg">
                  <div className="flex flex-col gap-gutter-md">
                    <header className="flex flex-col gap-gutter-xs">
                      <div className="flex items-baseline justify-between gap-gutter-sm">
                        <h3 className="font-headline text-title-lg text-on-surface">
                          Internship
                        </h3>
                        <span className="font-mono text-mono-sm text-outline tabular-nums whitespace-nowrap">
                          Jun – Jul 2023
                        </span>
                      </div>
                      <p className="font-mono text-mono-sm text-primary">
                        Konkan Railway Corporation Limited
                      </p>
                    </header>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      Worked on in-train railway network connectivity,
                      identified tower coverage using the Tarang Sanchaar app,
                      proposed a network solution near railway tracks, and
                      suggested a Distributed Antenna System for tunnel
                      coverage.
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* 4. PROJECTS SECTION */}
        <section
          id="projects"
          className="max-w-5xl mx-auto px-page-margin py-section border-b border-outline-variant"
        >
          <div className="flex flex-col gap-gutter-xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-sm text-primary uppercase">
                  Projects
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                  AI Projects Showcase
                </h2>
              </div>

              {/* Interactive Showcase Filter Tabs */}
              <div
                className="flex flex-wrap items-center gap-gutter-xs"
                role="group"
                aria-label="Filter projects by category"
              >
                {(
                  [
                    { id: 'all', label: 'All (3)' },
                    { id: 'ai', label: 'AI & Voice (2)' },
                    { id: 'backend', label: 'Backend (1)' },
                  ] as const
                ).map((tab) => {
                  const active = projectFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setProjectFilter(tab.id)}
                      className={`rounded-full px-3 py-1 font-mono text-mono-sm transition-colors duration-150 whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-primary-container text-on-primary-container'
                          : 'bg-surface-container border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
              {visibleProjects.map((project) =>
                project.featured ? (
                  <article
                    key={project.id}
                    className="md:col-span-2 h-full flex flex-col justify-between gap-gutter-lg rounded-md bg-surface-container-high border border-primary p-gutter-lg md:p-gutter-xl transition-colors duration-150"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-start">
                      <div className="md:col-span-8 flex flex-col gap-gutter-md">
                        <header className="flex flex-col gap-gutter-sm">
                          <div className="flex flex-wrap items-center gap-gutter-sm">
                            <Mic
                              className="w-5 h-5 text-primary"
                              aria-hidden="true"
                            />
                            <span className="font-mono text-mono-sm text-primary">
                              {project.badge}
                            </span>
                          </div>
                          <h3 className="font-headline text-headline-md text-on-surface text-balance">
                            {project.title}
                          </h3>
                        </header>

                        <p className="font-body text-body-md text-on-surface-variant text-pretty">
                          {project.summary}
                        </p>

                        <div className="flex flex-wrap items-center gap-gutter-sm font-mono text-mono-sm text-primary">
                          {project.tags.map((tag, idx) => (
                            <span
                              key={tag}
                              className="inline-flex items-center gap-gutter-sm"
                            >
                              {idx > 0 && (
                                <span
                                  className="text-outline"
                                  aria-hidden="true"
                                >
                                  ·
                                </span>
                              )}
                              <span>{tag}</span>
                            </span>
                          ))}
                        </div>
                      </div>

                      {project.pipelineSteps && (
                        <div className="md:col-span-4 rounded-md bg-surface-container border border-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
                          <span className="font-mono text-mono-sm text-primary uppercase">
                            Pipeline Flow
                          </span>
                          <div className="flex flex-col gap-gutter-xs font-mono text-mono-sm text-on-surface-variant">
                            {project.pipelineSteps.map((step) => (
                              <span key={step}>{step}</span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <footer className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-outline-variant">
                      <div className="flex flex-wrap items-center gap-gutter-md">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-label text-label-lg text-on-surface hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0"
                        >
                          <Code2 className="w-4 h-4" aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                        <a
                          href="#contact"
                          className="inline-flex items-center gap-1.5 font-label text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0"
                        >
                          <span>Live Demo</span>
                          <ExternalLink
                            className="w-4 h-4"
                            aria-hidden="true"
                          />
                        </a>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-surface-container border border-outline-variant px-gutter-md py-1.5 font-label text-label-lg text-primary hover:border-primary transition-colors duration-150 whitespace-nowrap shrink-0"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </footer>
                  </article>
                ) : (
                  <article
                    key={project.id}
                    className="h-full flex flex-col justify-between gap-gutter-md rounded-md bg-surface-container border border-outline-variant p-gutter-lg transition-colors duration-150 hover:border-primary"
                  >
                    <div className="flex flex-col gap-gutter-md">
                      <header className="flex flex-col gap-gutter-sm">
                        <div className="flex items-center justify-between gap-gutter-sm">
                          {project.id === 'real-estate' ? (
                            <Building2
                              className="w-5 h-5 text-primary"
                              aria-hidden="true"
                            />
                          ) : (
                            <BadgeCheck
                              className="w-5 h-5 text-on-surface-variant"
                              aria-hidden="true"
                            />
                          )}
                          <span
                            className={`font-mono text-mono-sm ${
                              project.category === 'ai'
                                ? 'text-primary'
                                : 'text-outline'
                            }`}
                          >
                            {project.categoryLabel}
                          </span>
                        </div>
                        <h3 className="font-headline text-title-lg text-on-surface text-balance">
                          {project.title}
                        </h3>
                      </header>

                      <p className="font-body text-body-md text-on-surface-variant text-pretty">
                        {project.summary}
                      </p>

                      <div
                        className={`flex flex-wrap items-center gap-gutter-sm font-mono text-mono-sm ${
                          project.category === 'ai'
                            ? 'text-primary'
                            : 'text-on-surface-variant'
                        }`}
                      >
                        {project.tags.map((tag, idx) => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-gutter-sm"
                          >
                            {idx > 0 && (
                              <span className="text-outline" aria-hidden="true">
                                ·
                              </span>
                            )}
                            <span>{tag}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    <footer className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-outline-variant">
                      <div className="flex items-center gap-gutter-md">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-label text-label-lg text-on-surface hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0"
                        >
                          <Code2 className="w-4 h-4" aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                        <a
                          href="#contact"
                          className="inline-flex items-center gap-1.5 font-label text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0"
                        >
                          <span>Live Demo</span>
                          <ExternalLink
                            className="w-4 h-4"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-surface-container-high border border-outline-variant px-gutter-md py-1.5 font-label text-label-lg text-primary hover:border-primary transition-colors duration-150 whitespace-nowrap shrink-0"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </footer>
                  </article>
                )
              )}
            </div>
          </div>
        </section>

        {/* 5. EDUCATION SECTION */}
        <section
          id="education"
          className="max-w-5xl mx-auto px-page-margin py-section border-b border-outline-variant"
        >
          <div className="flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-primary uppercase">
                Education
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Academic Foundation
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
              <article className="h-full flex flex-col gap-gutter-sm rounded-md bg-surface-container border border-outline-variant p-gutter-lg">
                <div className="flex items-baseline justify-between gap-gutter-sm">
                  <h3 className="font-headline text-title-lg text-on-surface">
                    B.E. Electronics and Telecommunication
                  </h3>
                  <span className="shrink-0 font-mono text-mono-sm text-primary tabular-nums">
                    2021–2024
                  </span>
                </div>
                <p className="font-body text-body-md text-on-surface">
                  KC College of Engineering
                </p>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Major project: IoT-based cashless petrol pump using RFID
                  cards.
                </p>
              </article>

              <article className="h-full flex flex-col gap-gutter-sm rounded-md bg-surface-container border border-outline-variant p-gutter-lg">
                <div className="flex items-baseline justify-between gap-gutter-sm">
                  <h3 className="font-headline text-title-lg text-on-surface">
                    Diploma in Civil Engineering
                  </h3>
                  <span className="shrink-0 font-mono text-mono-sm text-outline tabular-nums">
                    2013–2017
                  </span>
                </div>
                <p className="font-body text-body-md text-on-surface">
                  Shantiniketan Polytechnic
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* 6. SOCIAL SERVICE SECTION */}
        <section
          id="social-service"
          className="max-w-5xl mx-auto px-page-margin py-section border-b border-outline-variant"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-center rounded-md bg-surface-container border border-outline-variant p-gutter-lg md:p-gutter-xl">
            <div className="md:col-span-4 flex items-center gap-gutter-md">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container shrink-0">
                <HeartHandshake className="w-6 h-6" aria-hidden="true" />
              </span>
              <div className="flex flex-col">
                <span className="font-mono text-mono-sm text-primary uppercase">
                  Social Service
                </span>
                <h2 className="font-headline text-title-lg text-on-surface">
                  Youth Red Cross
                </h2>
              </div>
            </div>
            <div className="md:col-span-8">
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                Youth Red Cross volunteer, participating in blood donation camps
                and beach clean-up drives.
              </p>
            </div>
          </div>
        </section>

        {/* 7. CONTACT SECTION */}
        <section
          id="contact"
          className="max-w-5xl mx-auto px-page-margin py-section"
        >
          <div className="flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm text-primary uppercase">
                Contact
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Get in Touch
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
              {/* Direct Contact Links */}
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-gutter-md">
                <a
                  href="mailto:priteshsurve73@gmail.com"
                  className="flex flex-col gap-gutter-xs rounded-md bg-surface-container border border-outline-variant p-gutter-lg transition-colors duration-150 hover:border-primary hover:bg-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <header className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-headline text-title-md text-on-surface">
                      Email
                    </span>
                    <Mail className="w-4 h-4 text-primary" aria-hidden="true" />
                  </header>
                  <p className="font-mono text-mono-sm text-on-surface-variant break-all">
                    priteshsurve73@gmail.com
                  </p>
                </a>

                <a
                  href="tel:9324611532"
                  className="flex flex-col gap-gutter-xs rounded-md bg-surface-container border border-outline-variant p-gutter-lg transition-colors duration-150 hover:border-primary hover:bg-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <header className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-headline text-title-md text-on-surface">
                      Mobile
                    </span>
                    <Phone
                      className="w-4 h-4 text-primary"
                      aria-hidden="true"
                    />
                  </header>
                  <p className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                    9324611532
                  </p>
                </a>

                <a
                  href="https://linkedin.com/in/priteshsurve73"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col gap-gutter-xs rounded-md bg-surface-container border border-outline-variant p-gutter-lg transition-colors duration-150 hover:border-primary hover:bg-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <header className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-headline text-title-md text-on-surface">
                      LinkedIn
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 text-primary"
                      aria-hidden="true"
                    />
                  </header>
                  <p className="font-mono text-mono-sm text-on-surface-variant break-all">
                    linkedin.com/in/priteshsurve73
                  </p>
                </a>

                <a
                  href="https://github.com/pritesh073"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col gap-gutter-xs rounded-md bg-surface-container border border-outline-variant p-gutter-lg transition-colors duration-150 hover:border-primary hover:bg-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <header className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-headline text-title-md text-on-surface">
                      GitHub
                    </span>
                    <Code2
                      className="w-4 h-4 text-primary"
                      aria-hidden="true"
                    />
                  </header>
                  <p className="font-mono text-mono-sm text-on-surface-variant break-all">
                    github.com/pritesh073
                  </p>
                </a>
              </div>

              {/* Contact Form with Success & Error States */}
              <div className="lg:col-span-7 rounded-md bg-surface-container border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline-variant pb-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <h3 className="font-headline text-title-lg text-on-surface">
                      Send a Message
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant">
                      Reach out for AI engineering roles, automation consulting,
                      or collaborations.
                    </p>
                  </div>

                  {/* Interactive State Preview Switcher */}
                  <div
                    className="flex items-center gap-gutter-xs rounded-full bg-surface-container-lowest border border-outline-variant p-1"
                    role="group"
                    aria-label="Preview form states"
                  >
                    {(
                      [
                        { id: 'default', label: 'Form', hover: '' },
                        {
                          id: 'success',
                          label: 'Success',
                          hover: 'hover:text-success',
                        },
                        {
                          id: 'error',
                          label: 'Error',
                          hover: 'hover:text-error',
                        },
                      ] as const
                    ).map((s) => {
                      const active = formState === s.id;
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setFormState(s.id)}
                          className={`rounded-full px-3 py-1 font-mono text-mono-sm transition-colors duration-150 whitespace-nowrap shrink-0 ${
                            active
                              ? 'bg-surface-container-high text-on-surface'
                              : `text-on-surface-variant ${s.hover}`
                          }`}
                        >
                          {s.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Error State Banner */}
                {formState === 'error' && (
                  <div
                    role="alert"
                    className="flex items-start gap-gutter-md rounded-md bg-error-container border border-error p-gutter-md text-on-error-container"
                  >
                    <AlertCircle
                      className="w-5 h-5 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col gap-gutter-xs">
                      <p className="font-title text-title-md">
                        Unable to send message
                      </p>
                      <p className="font-body text-body-md">{errorText}</p>
                    </div>
                  </div>
                )}

                {/* Success State Banner */}
                {formState === 'success' ? (
                  <div
                    role="status"
                    className="flex flex-col gap-gutter-md rounded-md bg-success-container border border-success p-gutter-lg text-on-success-container"
                  >
                    <div className="flex items-start gap-gutter-md">
                      <CheckCircle2
                        className="w-5 h-5 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="flex flex-col gap-gutter-xs">
                        <p className="font-title text-title-md">
                          Message sent successfully
                        </p>
                        <p className="font-body text-body-md">
                          Thanks for reaching out. Pritesh will review your
                          message and reply to your email shortly.
                        </p>
                      </div>
                    </div>
                    <div>
                      <button
                        type="button"
                        onClick={handleResetContact}
                        className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-surface-container-high text-on-surface border border-outline-variant px-gutter-md py-2 font-label text-label-lg hover:border-primary hover:text-primary transition-colors duration-150"
                      >
                        Send another message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmitContact}
                    noValidate
                    className="flex flex-col gap-gutter-md"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                      <div className="flex flex-col gap-gutter-xs">
                        <label
                          htmlFor="contact-name"
                          className="font-label text-label-lg text-on-surface"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="w-full rounded-sm bg-surface-container-low border border-outline-variant px-gutter-md py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                        />
                      </div>

                      <div className="flex flex-col gap-gutter-xs">
                        <label
                          htmlFor="contact-email"
                          className="font-label text-label-lg text-on-surface"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="w-full rounded-sm bg-surface-container-low border border-outline-variant px-gutter-md py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-gutter-xs">
                      <label
                        htmlFor="contact-message"
                        className="font-label text-label-lg text-on-surface"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share details about your project or role..."
                        className="w-full rounded-sm bg-surface-container-low border border-outline-variant px-gutter-md py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                      />
                    </div>

                    {/* Instant Message Preview */}
                    <div
                      aria-live="polite"
                      className="rounded-md bg-surface-container-low border border-outline-variant p-gutter-md flex flex-col gap-gutter-sm"
                    >
                      <div className="flex items-center justify-between gap-gutter-sm border-b border-outline-variant pb-gutter-xs">
                        <div className="flex items-center gap-gutter-xs">
                          <Eye
                            className="w-4 h-4 text-primary"
                            aria-hidden="true"
                          />
                          <span className="font-mono text-mono-sm text-primary uppercase">
                            Instant Message Preview
                          </span>
                        </div>
                        <span className="font-mono text-mono-sm text-outline tabular-nums">
                          {message.length}{' '}
                          {message.length === 1 ? 'char' : 'chars'}
                        </span>
                      </div>

                      <div className="flex flex-col gap-gutter-xs font-mono text-mono-sm">
                        <div className="flex flex-wrap items-baseline gap-gutter-xs">
                          <span className="text-outline">To:</span>
                          <span className="text-on-surface-variant">
                            Pritesh Pravin Surve
                            &lt;priteshsurve73@gmail.com&gt;
                          </span>
                        </div>
                        <div className="flex flex-wrap items-baseline gap-gutter-xs">
                          <span className="text-outline">From:</span>
                          <span className="text-on-surface">
                            {name.trim() || 'Your Name'} &lt;
                            {email.trim() || 'you@company.com'}&gt;
                          </span>
                        </div>
                      </div>

                      <p className="font-body text-body-md text-on-surface-variant text-pretty pt-gutter-xs border-t border-outline-variant">
                        {message.trim() ||
                          'Your message preview will appear here as you type...'}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-primary-container text-on-primary-container px-gutter-lg py-3 font-label text-label-lg transition-colors duration-150 hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-60 whitespace-nowrap shrink-0"
                      >
                        <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                        <Send className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <span className="font-mono text-mono-sm text-outline">
                        Replies within 24h
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-outline-variant bg-surface-container-lowest">
        <div className="max-w-5xl mx-auto px-page-margin py-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <p className="font-mono text-mono-sm text-outline">
            Pritesh Pravin Surve · AI Engineer
          </p>
          <p className="font-mono text-mono-sm text-outline">
            Automation · Conversational AI · AI Testing
          </p>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
