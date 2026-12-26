import { useMemo, useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import {
  PORTFOLIO_FILTERS,
  PROJECTS,
  type PortfolioProject,
  type ProjectCategory,
} from '../data/portfolio';

interface WorkSectionProps {
  onSelectProject: (project: PortfolioProject, visibleList: PortfolioProject[]) => void;
}

function ProjectThumbnail({ project }: { project: PortfolioProject }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative w-full aspect-[4/3] overflow-hidden rounded-xl border border-white/90 bg-[#dfe1dc] shadow-[0_6px_18px_-10px_rgba(43,47,30,0.28)]">
      {imgError ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#2b2f1e] via-[#3a3f29] to-[#2b2f1e] px-6 text-center">
          <Layers className="h-6 w-6 text-[#ff4800]" />
          <span className="font-serif text-lg text-[#e9eae8]">{project.title}</span>
          <span className="text-xs text-[#c0c2b9]">{project.eyebrow}</span>
        </div>
      ) : (
        <img
          src={project.image}
          alt={project.imageAlt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2b2f1e]/16 via-transparent to-transparent"
      />
      <div
        aria-hidden="true"
        className="gloss-image-sheen absolute inset-0 rounded-xl"
      />
    </div>
  );
}

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>('All');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="portfolio" className="stone-studio-bg relative scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Section Heading & Filter Controls */}
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="font-poppins text-xs font-medium tracking-[0.14em] uppercase text-[#d93d00]">
            Portfolio
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#2b2f1e]">
            Selected projects built with{' '}
            <span className="italic text-[#ff4800]">code &amp; AI.</span>
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#1c1e18]">
            Real web apps, mobile products, editorial websites, and automation pipelines. Click
            any project to explore the full description, features, and technical breakdown.
          </p>

          {/* Interactive category filter bar */}
          <div
            role="group"
            aria-label="Filter portfolio projects by category"
            className="gloss-tray mt-8 flex flex-wrap items-center justify-center gap-1 rounded-full p-1.5"
          >
            {PORTFOLIO_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer ${
                    isActive
                      ? 'gloss-pill-active text-[#e9eae8]'
                      : 'text-[#1c1e18] hover:bg-white/65 hover:text-[#2b2f1e]'
                  }`}
                >
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio Grid — 3 columns x 2 horizontal rows on desktop */}
        <div
          className={`mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 ${
            filteredProjects.length > 2 ? 'lg:grid-cols-3' : ''
          }`}
        >
          {filteredProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project, filteredProjects)}
              className="gloss-card group flex flex-col justify-between rounded-2xl p-5 text-left transition-all duration-200 hover:-translate-y-1 cursor-pointer"
            >
              <div>
                {/* Clean unboxed metadata row */}
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs text-[#1c1e18]">{project.eyebrow}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#1c1e18] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ff4800]" />
                </div>

                {/* High-res project showcase photograph */}
                <div className="mt-4">
                  <ProjectThumbnail project={project} />
                </div>

                {/* Title, subtitle & proper project description */}
                <div className="mt-5">
                  <h3 className="font-serif text-xl font-medium tracking-tight text-[#2b2f1e] sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#d93d00]">
                    {project.subtitle}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#1c1e18]">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Quiet action footer */}
              <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#808278]/25 pt-4 text-xs">
                <span className="text-[#1c1e18] truncate">{project.client}</span>
                <span className="font-semibold text-[#2b2f1e] whitespace-nowrap shrink-0 transition-colors group-hover:text-[#ff4800]">
                  View project
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
