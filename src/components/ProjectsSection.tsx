import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Code2, ExternalLink, Github, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolioData';
import { HorizontalRail } from './HorizontalRail';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'AI & Full-Stack',
  'Cyber Security & Crypto',
  'Civic & Campus',
  'Systems & Labs',
];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCat =
        activeCategory === 'All' ||
        project.category === activeCategory ||
        project.secondaryCategory === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.subtitle.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.techStack.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, query]);

  const searchInput = (
    <div className="relative w-full sm:w-56">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9c7e68] dark:text-slate-400" />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search apps or tech..."
        aria-label="Filter projects"
        className="min-h-10 w-full rounded-xl border border-[#dfd1c0] bg-white py-1.5 pl-9 pr-3 text-sm text-[#2a1810] outline-none transition-colors placeholder:text-[#9c7e68] focus:border-[#7c4a2d] dark:border-slate-800 dark:bg-[#11141b] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-emerald-500"
      />
    </div>
  );

  return (
    <section id="projects" className="border-b border-[#e5d8c8] py-16 sm:py-22 dark:border-slate-800/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Category Filter Tabs */}
        <div
          className="no-scrollbar -mx-4 mb-6 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 snap-x sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
          role="tablist"
          aria-label="Project categories"
        >
          {CATEGORIES.map((cat) => {
            const count =
              cat === 'All'
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === cat || p.secondaryCategory === cat).length;
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat)}
                className={`relative inline-flex min-h-10 shrink-0 snap-start items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors active:scale-95 ${
                  active
                    ? 'border-[#7c4a2d] text-white dark:border-emerald-500'
                    : 'border-[#dfd1c0] bg-white text-[#5d3822] hover:border-[#b07d56] hover:text-[#2a1810] dark:border-slate-800 dark:bg-[#11141b] dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projectFilterTab"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 z-0 rounded-[11px] bg-[#7c4a2d] shadow-sm dark:bg-emerald-600"
                  />
                )}
                <span className="relative z-10">{cat}</span>
                <span
                  className={`relative z-10 rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                    active
                      ? 'bg-white/20 text-white'
                      : 'bg-[#f3ece2] text-[#7c4a2d] dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <HorizontalRail
          eyebrow="// Apps & Systems Built"
          title="Apps & Engineering Showcase"
          description="Scroll side-by-side through each app preview, summary, and live link—or click Inspect for full architecture details."
          rightControls={searchInput}
          resetKey={`${activeCategory}-${query}`}
        >
          {filtered.length === 0 ? (
            <div className="w-full rounded-2xl border border-dashed border-[#d6bfa6] p-10 text-center text-sm text-[#6b4f3a] dark:border-slate-700 dark:text-slate-400">
              No matching projects found for &ldquo;{query}&rdquo;. Clear the search filter to view all projects.
            </div>
          ) : (
            filtered.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, x: 22 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2), ease: [0.22, 1, 0.36, 1] }}
                className="group flex w-[82vw] max-w-[330px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl border border-[#e5d8c8] bg-white shadow-xs transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-[#b07d56] hover:shadow-lg hover:shadow-[#7c4a2d]/10 sm:w-[340px] dark:border-slate-800 dark:bg-[#11141b] dark:hover:border-emerald-500/50 dark:hover:shadow-emerald-500/5"
              >
                <div>
                  {/* Compact App Thumbnail */}
                  <div className="relative h-40 w-full overflow-hidden border-b border-[#e5d8c8] bg-[#f4ede3] dark:border-slate-800 dark:bg-[#0b0e14]">
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/30 to-transparent" />
                    <span className="absolute left-3 top-3 rounded-md border border-[#d6bfa6]/80 bg-[#faf7f2]/92 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#6e3f23] backdrop-blur-xs dark:border-slate-700 dark:bg-[#090b0f]/85 dark:text-emerald-300">
                      {project.category}
                    </span>
                    <span className="absolute right-3 top-3 rounded-md bg-black/55 px-2 py-0.5 font-mono text-[10px] text-white backdrop-blur-xs">
                      {project.timeframe}
                    </span>
                  </div>

                  {/* Clean Concise Body */}
                  <div className="p-5 pb-3">
                    <h3 className="font-display text-lg font-bold text-[#2a1810] group-hover:text-[#7c4a2d] dark:text-white dark:group-hover:text-emerald-400">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-[#7d5f4a] dark:text-slate-400">
                      {project.subtitle}
                    </p>
                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#5d4230] dark:text-slate-300">
                      {project.summary}
                    </p>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[#e5d8c8] bg-[#faf7f2] px-2 py-0.5 font-mono text-[11px] text-[#6b4f3a] dark:border-slate-800 dark:bg-[#171b24] dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 3 && (
                        <span className="px-1 py-0.5 font-mono text-[11px] text-[#8c6e58] dark:text-slate-400">
                          +{project.techStack.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="flex items-center justify-between gap-2 border-t border-[#efe4d6] px-5 py-3.5 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex min-h-9 items-center gap-1.5 text-xs font-semibold text-[#7c4a2d] transition-transform active:scale-95 hover:text-[#5c331c] dark:text-emerald-400 dark:hover:text-emerald-300"
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    <span>Inspect Architecture</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  <div className="flex items-center gap-2">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#dfd1c0] text-[#6b4f3a] transition-all active:scale-95 hover:border-[#7c4a2d] hover:text-[#2a1810] dark:border-slate-800 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-white"
                      >
                        <Github className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-9 items-center gap-1 rounded-lg bg-[#7c4a2d] px-3 text-[11px] font-semibold text-white transition-all active:scale-95 hover:bg-[#633920] dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
                      >
                        <span>Live</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))
          )}
        </HorizontalRail>
      </div>
    </section>
  );
};
