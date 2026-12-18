import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Code2, ExternalLink, Github, Search } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolioData';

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

  return (
    <section id="projects" className="border-b border-slate-200/80 py-14 sm:py-20 dark:border-slate-800/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="min-w-0">
            <div className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              // Built Applications &amp; Labs
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Apps &amp; Engineering Portfolio
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Production web applications, dual-app Flask security architectures, hackathon MVPs, and interactive cryptography labs built across 2024–2026.
            </p>
          </div>

          <div className="relative w-full md:w-64">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by tech or title..."
              aria-label="Filter projects"
              className="min-h-11 w-full rounded-xl border border-slate-200 bg-white py-2 pl-10 pr-3 text-sm text-slate-800 outline-none transition-colors placeholder:text-slate-400 focus:border-emerald-500 dark:border-slate-800 dark:bg-[#11141b] dark:text-slate-100 dark:focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Cross-platform filter pills: horizontal snap scroll on mobile, wrap on tablet/desktop */}
        <div
          className="no-scrollbar -mx-4 mt-7 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 snap-x sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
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
                    ? 'border-emerald-500 text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-[#11141b] dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projectFilterTab"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-[11px] bg-emerald-600 shadow-sm"
                  />
                )}
                <span>{cat}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                    active
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
            No matching projects found for &ldquo;{query}&rdquo;. Clear the search filter to view all projects.
          </div>
        ) : (
          <motion.div layout className="mt-8 grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/5 sm:p-6 dark:border-slate-800 dark:bg-[#11141b] dark:hover:border-emerald-500/50"
                >
                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                      <span className="truncate rounded-md bg-emerald-500/10 px-2 py-0.5 font-medium text-emerald-700 dark:text-emerald-300">
                        {project.category}
                      </span>
                      <span className="shrink-0 text-slate-500 dark:text-slate-400">{project.timeframe}</span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold text-slate-900 group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {project.subtitle}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.summary}
                    </p>

                    {/* Metrics strip */}
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      {project.metrics.slice(0, 2).map((metric) => (
                        <div
                          key={metric.label}
                          className="min-w-0 rounded-lg border border-slate-200/70 bg-slate-50/80 px-2.5 py-1.5 dark:border-slate-800 dark:bg-[#0d1016]"
                        >
                          <div className="truncate font-mono text-[10px] uppercase tracking-wider text-slate-400">
                            {metric.label}
                          </div>
                          <div className="truncate text-xs font-semibold text-slate-800 dark:text-slate-200">
                            {metric.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:border-slate-800 dark:bg-[#171b24] dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 4 && (
                        <span className="rounded-md px-1.5 py-0.5 font-mono text-[11px] text-slate-400">
                          +{project.techStack.length - 4}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="mt-6 flex items-center justify-between gap-2 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex min-h-9 items-center gap-1.5 text-xs font-semibold text-emerald-600 transition-transform active:scale-95 hover:text-emerald-500 dark:text-emerald-400"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      <span>Inspect Architecture</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>

                    <div className="flex items-center gap-2">
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} GitHub repository`}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-all active:scale-95 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-white"
                        >
                          <Github className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex h-9 items-center gap-1 rounded-lg bg-slate-900 px-3 text-[11px] font-semibold text-white transition-all active:scale-95 hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
                        >
                          <span>Live</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
};
