import { useEffect } from 'react';
import { Code2, ExternalLink, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-page-margin"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-surface-container-lowest/85 backdrop-blur-xs"
        aria-hidden="true"
      />

      <article className="relative z-10 max-w-2xl w-full rounded-md bg-surface-container-high border border-primary p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg max-h-[90vh] overflow-y-auto">
        <header className="flex items-start justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-sm text-primary">
              {project.badge}
            </span>
            <h3
              id="project-modal-title"
              className="font-headline text-headline-md text-on-surface text-balance"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container text-on-surface border border-outline-variant transition-colors duration-150 hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        <div className="flex flex-col gap-gutter-md">
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            {project.summary}
          </p>

          <div className="rounded-md bg-surface-container border border-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm text-primary uppercase">
              Architecture &amp; Highlights
            </span>
            <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-on-surface-variant list-disc pl-5">
              {project.highlights.map((item) => (
                <li key={item} className="text-pretty">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm font-mono text-mono-sm text-primary">
            {project.tags.map((tag, idx) => (
              <span key={tag} className="inline-flex items-center gap-gutter-sm">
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
              onClick={onClose}
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>Request Live Demo</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-full bg-surface-container border border-outline-variant px-gutter-md py-2 font-label text-label-lg text-on-surface-variant hover:border-primary hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Close
          </button>
        </footer>
      </article>
    </div>
  );
}
