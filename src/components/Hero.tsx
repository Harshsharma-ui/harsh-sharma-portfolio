import React from 'react';
import { ArrowRight, ExternalLink, Github, MapPin, ShieldCheck, Terminal } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE, PROJECTS } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const liveProjects = PROJECTS.filter((p) => Boolean(p.liveUrl));

  return (
    <section id="overview" className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-80" />
      <div className="pointer-events-none absolute -top-28 left-1/2 h-80 w-[min(90vw,46rem)] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl dark:bg-emerald-500/15" />

      <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16 lg:py-24">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Identity Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-7"
          >
            <div className="mb-4 inline-flex max-w-full flex-nowrap items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 font-mono text-[10.5px] font-medium text-emerald-700 sm:px-3.5 sm:text-xs dark:text-emerald-300">
              <span className="animate-pulse-dot h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
              <span className="truncate">B.Tech CSE (Cyber Security) · Lateral Entry &apos;29</span>
            </div>

            <h1 className="font-display text-[clamp(2.25rem,6vw,3.5rem)] leading-[1.06] font-bold tracking-tight text-slate-900 dark:text-white">
              {PROFILE.name}
            </h1>

            <p className="mt-3 font-display text-lg font-medium text-emerald-700 sm:text-xl dark:text-emerald-400">
              {PROFILE.headline}
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {PROFILE.bio}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                {PROFILE.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-cyan-500" />
                Cisco Ethical Hacker Certified
              </span>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all active:scale-[0.98] hover:bg-emerald-500"
              >
                <span>Explore {PROJECTS.length} Projects</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-all active:scale-[0.98] hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#11141b] dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-[#181c26]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub (@{PROFILE.handle})</span>
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-transparent px-4 py-3 text-sm font-semibold text-slate-600 transition-colors hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400"
              >
                <span>Contact</span>
              </a>
            </div>

            {/* Verified Metrics Strip */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-4">
              {PROFILE.heroStats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.08 * idx, ease: [0.22, 1, 0.36, 1] }}
                  className="min-w-0 rounded-xl border border-slate-200/90 bg-white/90 p-3.5 shadow-xs dark:border-slate-800 dark:bg-[#11141b]/90"
                >
                  <div className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                    {stat.value}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Live Security & Deployment Manifest Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 dark:border-slate-800 dark:bg-[#11141b] dark:shadow-black/40">
              <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-[#161a24]">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-emerald-500" />
                  <span>manifest.json</span>
                </div>
              </div>

              <div className="space-y-5 p-4 sm:p-5">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    // Currently Pursuing
                  </div>
                  <ul className="mt-2.5 space-y-2">
                    {PROFILE.pursuingFocus.map((focus) => (
                      <li
                        key={focus}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                        <span className="min-w-0 break-words">{focus}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
                  <div className="mb-2.5 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    <span>// Live Vercel Endpoints</span>
                    <span className="text-emerald-600 dark:text-emerald-400">HTTP 200</span>
                  </div>
                  <div className="space-y-2">
                    {liveProjects.map((proj) => (
                      <a
                        key={proj.id}
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex min-h-11 items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 px-3 py-2 text-xs transition-all active:scale-[0.99] hover:border-emerald-500/40 hover:bg-emerald-500/5 dark:border-slate-800 dark:bg-[#0d1016] dark:hover:border-emerald-500/40"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="truncate font-semibold text-slate-800 group-hover:text-emerald-600 dark:text-slate-200 dark:group-hover:text-emerald-400">
                            {proj.title}
                          </div>
                          <div className="truncate font-mono text-[11px] text-slate-500 dark:text-slate-400">
                            {proj.liveUrl?.replace('https://', '').replace(/\/$/, '')}
                          </div>
                        </div>
                        <ExternalLink className="ml-2 h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-500" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
