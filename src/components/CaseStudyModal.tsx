import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers, X } from 'lucide-react';
import type { PortfolioProject } from '../data/portfolio';

interface CaseStudyModalProps {
  project: PortfolioProject | null;
  projectList: PortfolioProject[];
  onClose: () => void;
  onSelectProject: (project: PortfolioProject) => void;
  onInquireSimilar: (scopeLabel: string) => void;
}

export function CaseStudyModal({
  project,
  projectList,
  onClose,
  onSelectProject,
  onInquireSimilar,
}: CaseStudyModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (projectList.length <= 1) return;
      const idx = projectList.findIndex((item) => item.id === project.id);
      if (event.key === 'ArrowRight') {
        onSelectProject(projectList[(idx + 1) % projectList.length]);
      }
      if (event.key === 'ArrowLeft') {
        onSelectProject(projectList[(idx - 1 + projectList.length) % projectList.length]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, projectList, onClose, onSelectProject]);

  if (!project) return null;

  const currentIdx = Math.max(
    0,
    projectList.findIndex((item) => item.id === project.id)
  );
  const prevProject =
    projectList[(currentIdx - 1 + projectList.length) % projectList.length] || project;
  const nextProject = projectList[(currentIdx + 1) % projectList.length] || project;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2b2f1e]/60 p-4 sm:p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="portfolio-modal-title"
      onClick={onClose}
    >
      <div
        className="gloss-modal relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky modal header */}
        <div className="gloss-bar flex items-center justify-between gap-4 border-b border-[#808278]/20 px-6 py-4 sm:px-8">
          <div className="flex items-center gap-2 text-xs text-[#1c1e18]">
            <span className="truncate font-medium text-[#2b2f1e]">{project.client}</span>
            <span aria-hidden="true" className="hidden sm:inline text-[#1c1e18]">
              ·
            </span>
            <span className="hidden sm:inline tabular-nums">{project.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/90 bg-white/80 text-[#2b2f1e] shadow-[inset_0_1px_0_rgba(255,255,255,1),0_4px_12px_-4px_rgba(43,47,30,0.2)] transition-colors hover:border-[#ff4800] hover:text-[#ff4800] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs text-[#1c1e18]">{project.eyebrow}</p>
              <h2
                id="portfolio-modal-title"
                className="mt-1 font-serif text-3xl font-medium tracking-tight text-[#2b2f1e] sm:text-4xl"
              >
                {project.title}
              </h2>
              <p className="mt-1.5 text-sm font-medium text-[#d93d00]">{project.subtitle}</p>
            </div>
            <div className="flex flex-col gap-1 text-xs font-mono text-[#1c1e18] md:text-right">
              <span>Role: {project.role}</span>
              <span>Timeline: {project.timeline}</span>
            </div>
          </div>

          {/* Hero project image */}
          <div className="mt-6 relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/90 bg-[#dfe1dc] shadow-[0_14px_34px_-16px_rgba(43,47,30,0.3)]">
            {imgError ? (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#2b2f1e] via-[#3a3f29] to-[#2b2f1e]">
                <Layers className="h-8 w-8 text-[#ff4800]" />
                <span className="font-serif text-xl text-[#e9eae8]">{project.title}</span>
              </div>
            ) : (
              <img
                src={project.image}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            )}
            <div aria-hidden="true" className="gloss-image-sheen absolute inset-0 rounded-xl" />
          </div>

          {/* Full summary */}
          <p className="mt-7 max-w-3xl text-base leading-relaxed text-[#2b2f1e]/90">
            {project.summary}
          </p>

          {/* Outcomes strip */}
          <div className="mt-8 grid grid-cols-1 gap-5 border-y border-[#808278]/30 py-6 sm:grid-cols-3">
            {project.outcomes.map((item) => (
              <div key={item.label}>
                <p className="font-serif text-2xl font-medium tabular-nums text-[#ff4800] sm:text-3xl">
                  {item.value}
                </p>
                <p className="mt-1 text-xs text-[#1c1e18]">{item.label}</p>
              </div>
            ))}
          </div>

          {/* Challenge & Approach */}
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            <div>
              <h3 className="font-mono text-xs tracking-[0.1em] uppercase text-[#d93d00]">
                Challenge
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#1c1e18]">{project.challenge}</p>
            </div>
            <div>
              <h3 className="font-mono text-xs tracking-[0.1em] uppercase text-[#d93d00]">
                Solution &amp; Engineering
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#1c1e18]">{project.approach}</p>
            </div>
          </div>

          {/* Key Features */}
          <div className="mt-8 border-t border-[#808278]/28 pt-8">
            <h3 className="font-mono text-xs tracking-[0.1em] uppercase text-[#d93d00]">
              Key Features
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-3 text-sm text-[#2b2f1e]/90 sm:grid-cols-2">
              {project.keyFeatures.map((feature) => (
                <li
                  key={feature}
                  className="gloss-tile flex items-start rounded-xl p-4"
                >
                  <span className="leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Deliverables & Tech Stack */}
          <div className="mt-8 grid grid-cols-1 gap-8 border-t border-[#808278]/28 pt-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <h3 className="font-mono text-xs tracking-[0.1em] uppercase text-[#d93d00]">
                Deliverables
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#2b2f1e]/88">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-0.5 text-[#ff4800]">
                      ·
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-5">
              <h3 className="font-mono text-xs tracking-[0.1em] uppercase text-[#d93d00]">
                Technology Stack
              </h3>
              <p className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-2 text-sm text-[#1c1e18]">
                {project.stack.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-2.5">
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-[#ff4800]/65">
                        ·
                      </span>
                    )}
                    <span>{tech}</span>
                  </span>
                ))}
              </p>

              <button
                type="button"
                onClick={() => onInquireSimilar(project.projectTypeLabel)}
                className="gloss-btn-accent mt-7 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold text-white cursor-pointer"
              >
                <span className="relative z-10 inline-flex items-center gap-2">
                  <span>Build something like this</span>
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer switcher */}
        {projectList.length > 1 && (
          <div className="gloss-bar flex items-center justify-between border-t border-[#808278]/20 px-6 py-3.5 sm:px-8">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#1c1e18] transition-colors hover:text-[#ff4800] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{prevProject.title}</span>
              <span className="sm:hidden">Previous</span>
            </button>

            <span className="font-mono text-[11px] tabular-nums text-[#1c1e18]">
              {currentIdx + 1} / {projectList.length}
            </span>

            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#1c1e18] transition-colors hover:text-[#ff4800] cursor-pointer"
            >
              <span className="hidden sm:inline">{nextProject.title}</span>
              <span className="sm:hidden">Next</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
