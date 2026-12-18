import React, { useEffect } from 'react';
import { CheckCircle2, ExternalLink, Github, Layers, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#1e120b]/60 p-0 backdrop-blur-sm sm:items-center sm:p-4 dark:bg-slate-950/75"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98, transition: { duration: 0.15, ease: 'easeOut' } }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-[#dfd1c0] bg-[#faf7f2] shadow-2xl sm:max-h-[90dvh] sm:rounded-2xl dark:border-slate-800 dark:bg-[#11141b]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile bottom-sheet drag indicator */}
            <div className="flex justify-center pt-2.5 sm:hidden">
              <span className="h-1 w-10 rounded-full bg-[#cdb79f] dark:bg-slate-700" />
            </div>

            {/* Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#e5d8c8] bg-[#faf7f2]/95 px-5 py-4 backdrop-blur-md sm:px-6 sm:py-5 dark:border-slate-800 dark:bg-[#11141b]/95">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="rounded-md bg-[#efe4d6] px-2 py-0.5 font-medium text-[#6e3f23] dark:bg-emerald-500/10 dark:text-emerald-300">
                    {project.category}
                  </span>
                  <span className="text-[#b0957f] dark:text-slate-400">·</span>
                  <span className="text-[#7d5f4a] dark:text-slate-400">{project.timeframe}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 font-display text-xl font-bold text-[#2a1810] sm:text-2xl dark:text-white"
                >
                  {project.title}
                </h3>
                <p className="text-sm text-[#6b4f3a] dark:text-slate-400">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#dfd1c0] bg-white text-[#6b4f3a] transition-colors active:scale-95 hover:bg-[#f2e8db] hover:text-[#2a1810] dark:border-slate-800 dark:bg-[#181c26] dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-6 p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-6">
              {/* App Preview Banner inside modal */}
              <div className="overflow-hidden rounded-xl border border-[#e5d8c8] bg-white dark:border-slate-800 dark:bg-[#0b0e14]">
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  className="h-44 w-full object-cover object-top sm:h-52"
                />
              </div>

              <div className="flex flex-wrap gap-3">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-[#e5d8c8] bg-white px-3.5 py-2 dark:border-slate-800 dark:bg-[#0d1016]"
                  >
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[#7d5f4a] dark:text-slate-400">
                      {metric.label}
                    </div>
                    <div className="font-display text-sm font-bold text-[#2a1810] dark:text-white">
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#e5d8c8] bg-white p-4 dark:border-slate-800 dark:bg-[#0d1016]">
                  <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7d5f4a] dark:text-slate-400">
                    Problem
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#4b3526] dark:text-slate-300">
                    {project.problem}
                  </p>
                </div>
                <div className="rounded-xl border border-[#e5d8c8] bg-white p-4 dark:border-slate-800 dark:bg-[#0d1016]">
                  <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7c4a2d] dark:text-emerald-400">
                    Architecture
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#4b3526] dark:text-slate-300">
                    {project.architecture}
                  </p>
                </div>
              </div>

              <div>
                <div className="mb-2.5 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#7d5f4a] dark:text-slate-400">
                  <Layers className="h-3.5 w-3.5 text-[#7c4a2d] dark:text-emerald-500" />
                  <span>Engineering &amp; Security Highlights</span>
                </div>
                <ul className="space-y-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#4b3526] dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7c4a2d] dark:text-emerald-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#7d5f4a] dark:text-slate-400">
                  Role &amp; Tech Stack
                </div>
                <p className="mb-3 text-xs font-medium text-[#6b4f3a] dark:text-slate-400">
                  {project.role}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[#e5d8c8] bg-white px-2.5 py-1 font-mono text-xs text-[#5d3822] dark:border-slate-800 dark:bg-[#181c26] dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {(project.liveUrl || project.repoUrl || project.alternateLiveUrl) && (
                <div className="flex flex-wrap items-center gap-3 border-t border-[#e5d8c8] pt-5 dark:border-slate-800">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#7c4a2d] px-4 py-2.5 text-xs font-semibold text-white transition-all active:scale-95 hover:bg-[#633920] dark:bg-emerald-600 dark:hover:bg-emerald-500"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Open Live Deployment</span>
                    </a>
                  )}
                  {project.alternateLiveUrl && (
                    <a
                      href={project.alternateLiveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#dfd1c0] bg-white px-4 py-2.5 text-xs font-semibold text-[#5d3822] transition-all active:scale-95 hover:bg-[#f5efe6] dark:border-slate-700 dark:bg-[#181c26] dark:text-slate-200"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Alternate Build</span>
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#dfd1c0] bg-white px-4 py-2.5 text-xs font-semibold text-[#5d3822] transition-all active:scale-95 hover:bg-[#f5efe6] dark:border-slate-700 dark:bg-[#181c26] dark:text-slate-200"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>View GitHub Repo</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
