import React from 'react';
import { Award, ExternalLink, FileText, Terminal, Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import { ACHIEVEMENTS, CERTIFICATIONS, CODING_PROFILES } from '../data/portfolioData';

export const CredentialsSection: React.FC = () => {
  return (
    <section id="credentials" className="border-b border-slate-200/80 py-14 sm:py-20 dark:border-slate-800/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          // Verified Milestones
        </div>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Achievements, Certifications &amp; Coding Profiles
        </h2>

        {/* Certifications */}
        <div className="mt-10">
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
            <Award className="h-5 w-5 text-emerald-500" />
            <span>Certifications</span>
          </h3>
          <div className="mt-4 grid gap-5 md:grid-cols-3">
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.36, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#11141b]"
              >
                <div className="min-w-0">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="truncate text-emerald-600 dark:text-emerald-400">{cert.issuer}</span>
                    <span className="shrink-0 text-slate-500 dark:text-slate-400">{cert.date}</span>
                  </div>
                  <h4 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {cert.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {cert.details}
                  </p>
                </div>

                <div className="mt-4 border-t border-slate-200/70 pt-3 dark:border-slate-800">
                  {cert.credentialId && (
                    <div className="mb-2.5 truncate font-mono text-[10px] text-slate-500 dark:text-slate-400">
                      ID: {cert.credentialId}
                    </div>
                  )}
                  <div className="flex flex-wrap gap-1.5">
                    {cert.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-700 dark:bg-[#181c26] dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Hackathons, Research & Key Achievements */}
        <div className="mt-12">
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
            <Trophy className="h-5 w-5 text-cyan-500" />
            <span>Hackathons, Research &amp; Milestones</span>
          </h3>
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            {ACHIEVEMENTS.map((ach, idx) => (
              <motion.div
                key={ach.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.36, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="min-w-0 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#11141b]"
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="inline-flex items-center gap-1 rounded-md bg-cyan-500/10 px-2 py-0.5 font-medium text-cyan-700 dark:text-cyan-300">
                    <FileText className="h-3 w-3" />
                    {ach.tag}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">{ach.year}</span>
                </div>
                <h4 className="mt-2.5 font-display text-base font-bold text-slate-900 dark:text-white">
                  {ach.title}
                </h4>
                <p className="mt-0.5 break-words font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  {ach.context}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {ach.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Competitive Coding Profiles */}
        <div className="mt-12">
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
            <Terminal className="h-5 w-5 text-emerald-500" />
            <span>Algorithmic Practice &amp; Coding Platforms</span>
          </h3>
          <div className="mt-4 grid gap-5 md:grid-cols-3">
            {CODING_PROFILES.map((cp, idx) => (
              <motion.div
                key={cp.platform}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.36, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#11141b]"
              >
                <div className="min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-base font-bold text-slate-900 dark:text-white">
                      {cp.platform}
                    </span>
                    {cp.url && (
                      <a
                        href={cp.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${cp.platform} profile`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-emerald-500 dark:hover:bg-slate-800"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                  <div className="mt-0.5 truncate font-mono text-xs text-slate-500 dark:text-slate-400">
                    {cp.handle}
                  </div>
                  <div className="mt-3 font-display text-xl font-bold text-emerald-600 dark:text-emerald-400">
                    {cp.primaryStat}
                  </div>
                  <div className="mt-1 text-xs font-medium text-slate-700 dark:text-slate-300">
                    {cp.breakdown}
                  </div>
                </div>

                <p className="mt-3 border-t border-slate-200/70 pt-3 text-xs leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  {cp.focus}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
