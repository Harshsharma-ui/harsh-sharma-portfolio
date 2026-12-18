import React from 'react';
import { ArrowRight, ExternalLink, Github, MapPin, Phone, ShieldCheck, Terminal } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE, PROJECTS } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const liveProjects = PROJECTS.filter((p) => Boolean(p.liveUrl));

  return (
    <section id="overview" className="relative overflow-hidden border-b border-[#e5d8c8] dark:border-slate-800/80">
      <div className="bg-engineering-grid pointer-events-none absolute inset-0 opacity-80" />
      <div className="pointer-events-none absolute -top-28 left-1/2 h-80 w-[min(90vw,46rem)] -translate-x-1/2 rounded-full bg-[#b07d56]/12 blur-3xl dark:bg-emerald-500/15" />

      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-22">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Identity Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-7"
          >
            <div className="mb-4 inline-flex max-w-full flex-nowrap items-center gap-2 rounded-full border border-[#d6bfa6] bg-[#f3eadf] px-3 py-1.5 font-mono text-[10.5px] font-medium text-[#6e3f23] sm:px-3.5 sm:text-xs dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
              <span className="animate-pulse-dot h-2 w-2 shrink-0 rounded-full bg-[#7c4a2d] dark:bg-emerald-500" />
              <span className="truncate">B.Tech CSE (Cyber Security) · Lateral Entry &apos;29</span>
            </div>

            <h1 className="font-display text-[clamp(2.25rem,6vw,3.5rem)] leading-[1.06] font-bold tracking-tight text-[#2a1810] dark:text-white">
              {PROFILE.name}
            </h1>

            <p className="mt-3 font-display text-lg font-medium text-[#7c4a2d] sm:text-xl dark:text-emerald-400">
              {PROFILE.headline}
            </p>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#6b4f3a] sm:text-base dark:text-slate-300">
              {PROFILE.bio}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-[#7d5f4a] dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#7c4a2d] dark:text-emerald-500" />
                {PROFILE.location}
              </span>
              <a
                href={`tel:+91${PROFILE.phone}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#2a1810] dark:hover:text-emerald-300"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#9c6644] dark:text-cyan-400" />
                {PROFILE.phone}
              </a>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#9c6644] dark:text-cyan-500" />
                Cisco Ethical Hacker
              </span>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#7c4a2d] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#7c4a2d]/20 transition-all active:scale-[0.98] hover:bg-[#633920] dark:bg-emerald-600 dark:shadow-emerald-600/20 dark:hover:bg-emerald-500"
              >
                <span>Explore {PROJECTS.length} Apps</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#dfd1c0] bg-white px-5 py-3 text-sm font-semibold text-[#2a1810] transition-all active:scale-[0.98] hover:border-[#b07d56] hover:bg-[#f6efe6] dark:border-slate-700 dark:bg-[#11141b] dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-[#181c26]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-transparent px-4 py-3 text-sm font-semibold text-[#6b4f3a] transition-colors hover:text-[#7c4a2d] dark:text-slate-300 dark:hover:text-emerald-400"
              >
                <span>Contact</span>
              </a>
            </div>

            {/* Clean 4-Stat Strip */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-9 sm:grid-cols-4">
              {PROFILE.heroStats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.08 * idx, ease: [0.22, 1, 0.36, 1] }}
                  className="min-w-0 rounded-xl border border-[#e5d8c8] bg-white p-3.5 shadow-xs dark:border-slate-800 dark:bg-[#11141b]/90"
                >
                  <div className="font-display text-2xl font-bold text-[#2a1810] dark:text-white">
                    {stat.value}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-[#7d5f4a] dark:text-slate-400">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Compact Live Endpoints Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-[#e5d8c8] bg-white shadow-xl shadow-[#4a2c1a]/5 dark:border-slate-800 dark:bg-[#11141b] dark:shadow-black/40">
              <div className="flex items-center justify-between border-b border-[#e5d8c8] bg-[#f5efe6] px-4 py-3 dark:border-slate-800 dark:bg-[#161a24]">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#6b4f3a] dark:text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-[#7c4a2d] dark:text-emerald-500" />
                  <span>live-apps.json</span>
                </div>
              </div>

              <div className="space-y-2.5 p-4 sm:p-5">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[#7d5f4a] dark:text-slate-400">
                  <span>// Deployed on Vercel</span>
                  <span className="font-semibold text-[#7c4a2d] dark:text-emerald-400">LIVE 200</span>
                </div>
                {liveProjects.map((proj) => (
                  <a
                    key={proj.id}
                    href={proj.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex min-h-11 items-center gap-3 rounded-xl border border-[#e8dccd] bg-[#fcfaf7] px-3 py-2 text-xs transition-all active:scale-[0.99] hover:border-[#b07d56] hover:bg-[#f6efe6] dark:border-slate-800 dark:bg-[#0d1016] dark:hover:border-emerald-500/40 dark:hover:bg-emerald-500/5"
                  >
                    <img
                      src={proj.image}
                      alt={proj.title}
                      loading="lazy"
                      className="h-8 w-12 shrink-0 rounded-md border border-[#e5d8c8] object-cover object-top dark:border-slate-700"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-semibold text-[#2a1810] group-hover:text-[#7c4a2d] dark:text-slate-200 dark:group-hover:text-emerald-400">
                        {proj.title}
                      </div>
                      <div className="truncate font-mono text-[11px] text-[#7d5f4a] dark:text-slate-400">
                        {proj.liveUrl?.replace('https://', '').replace(/\/$/, '')}
                      </div>
                    </div>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#9c7e68] transition-transform group-hover:translate-x-0.5 group-hover:text-[#7c4a2d] dark:text-slate-400 dark:group-hover:text-emerald-500" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
