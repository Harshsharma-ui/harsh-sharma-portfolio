import React from 'react';
import { Award, Code2, ExternalLink, FileText, ShieldCheck, Terminal, Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import { ACHIEVEMENTS, CERTIFICATIONS, CODING_PROFILES } from '../data/portfolioData';
import { HorizontalRail } from './HorizontalRail';

export const CredentialsSection: React.FC = () => {
  return (
    <section id="credentials" className="border-b border-[#e5d8c8] py-16 sm:py-22 dark:border-slate-800/80">
      <div className="mx-auto max-w-6xl space-y-14 px-4 sm:px-6">
        {/* 1. Side-by-Side Achievements & Milestones Slider */}
        <HorizontalRail
          eyebrow="// Verified Achievements"
          title="Achievements & Milestones"
          description="Hackathons, forensics research, technical security decks, and production launches."
        >
          {ACHIEVEMENTS.map((ach, idx) => (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.36, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="flex w-[80vw] max-w-[320px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl border border-[#e5d8c8] bg-white shadow-xs transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-[#b07d56] hover:shadow-md sm:w-[320px] dark:border-slate-800 dark:bg-[#11141b] dark:hover:border-emerald-500/40"
            >
              <div>
                {/* Compact visual header banner */}
                <div className="flex items-center justify-between border-b border-[#efe4d6] bg-[#f5efe6] px-4 py-3 dark:border-slate-800 dark:bg-[#161a24]">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#6e3f23] dark:text-emerald-300">
                    <Trophy className="h-3.5 w-3.5" />
                    {ach.tag}
                  </span>
                  <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-[#7c4a2d] shadow-2xs dark:bg-[#0d1016] dark:text-cyan-300">
                    {ach.metricBadge}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#7d5f4a] dark:text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <FileText className="h-3 w-3" />
                      Milestone
                    </span>
                    <span>{ach.year}</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#2a1810] dark:text-white">
                    {ach.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-[11px] text-[#7d5f4a] dark:text-slate-400">
                    {ach.context}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5d4230] dark:text-slate-300">
                    {ach.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </HorizontalRail>

        {/* 2. Side-by-Side Certifications & Coding Platforms Slider */}
        <HorizontalRail
          eyebrow="// Credentials & Competitive Practice"
          title="Certifications & Coding Profiles"
          description="Cisco Networking Academy credentials and algorithmic problem solving across C++ and Python."
        >
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.36, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="flex w-[80vw] max-w-[310px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl border border-[#e5d8c8] bg-white shadow-xs transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-[#b07d56] hover:shadow-md sm:w-[310px] dark:border-slate-800 dark:bg-[#11141b] dark:hover:border-emerald-500/40"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#efe4d6] bg-[#f5efe6] px-4 py-3 dark:border-slate-800 dark:bg-[#161a24]">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#6e3f23] dark:text-emerald-300">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Certified
                  </span>
                  <span className="font-mono text-[11px] text-[#7d5f4a] dark:text-slate-400">
                    {cert.date}
                  </span>
                </div>

                <div className="p-5">
                  <div className="font-mono text-[11px] text-[#7c4a2d] dark:text-emerald-400">
                    {cert.issuer}
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#2a1810] dark:text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5d4230] dark:text-slate-300">
                    {cert.details}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#efe4d6] px-5 py-3.5 dark:border-slate-800">
                {cert.credentialId && (
                  <div className="mb-2 truncate font-mono text-[10px] text-[#7d5f4a] dark:text-slate-400">
                    ID: {cert.credentialId}
                  </div>
                )}
                <div className="flex flex-wrap gap-1.5">
                  {cert.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[#faf7f2] px-2 py-0.5 font-mono text-[10px] text-[#6b4f3a] border border-[#e5d8c8] dark:border-slate-800 dark:bg-[#181c26] dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}

          {CODING_PROFILES.map((cp, idx) => (
            <motion.div
              key={cp.platform}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.36, delay: (CERTIFICATIONS.length + idx) * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="flex w-[76vw] max-w-[285px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl border border-[#e5d8c8] bg-white shadow-xs transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-[#b07d56] hover:shadow-md sm:w-[285px] dark:border-slate-800 dark:bg-[#11141b] dark:hover:border-emerald-500/40"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#efe4d6] bg-[#f5efe6] px-4 py-3 dark:border-slate-800 dark:bg-[#161a24]">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#6e3f23] dark:text-cyan-300">
                    <Terminal className="h-3.5 w-3.5" />
                    DSA Profile
                  </span>
                  {cp.url ? (
                    <a
                      href={cp.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${cp.platform} profile`}
                      className="text-[#7c4a2d] transition-colors hover:text-[#2a1810] dark:text-slate-400 dark:hover:text-emerald-400"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <Code2 className="h-3.5 w-3.5 text-[#7d5f4a] dark:text-slate-400" />
                  )}
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-[#2a1810] dark:text-white">
                      {cp.platform}
                    </h3>
                    <Award className="h-4 w-4 text-[#9c6644] dark:text-emerald-400" />
                  </div>
                  <div className="mt-0.5 truncate font-mono text-xs text-[#7d5f4a] dark:text-slate-400">
                    {cp.handle}
                  </div>
                  <div className="mt-3 font-display text-2xl font-bold text-[#7c4a2d] dark:text-emerald-400">
                    {cp.primaryStat}
                  </div>
                  <div className="mt-1 text-xs font-medium text-[#5d4230] dark:text-slate-300">
                    {cp.breakdown}
                  </div>
                </div>
              </div>

              <p className="border-t border-[#efe4d6] px-5 py-3.5 text-xs leading-relaxed text-[#6b4f3a] dark:border-slate-800 dark:text-slate-400">
                {cp.focus}
              </p>
            </motion.div>
          ))}
        </HorizontalRail>
      </div>
    </section>
  );
};
