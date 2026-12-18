import React from 'react';
import { BookOpen, Compass, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { EDUCATION, PROFILE } from '../data/portfolioData';

export const PursuitsEducationSection: React.FC = () => {
  return (
    <section id="pursuits" className="border-b border-slate-200/80 py-14 sm:py-20 dark:border-slate-800/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          // Direction &amp; Academic Track
        </div>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          What I&apos;m Pursuing &amp; Education
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Transitioning from a 3-year Diploma in Computer Science &amp; Engineering into specialized Cyber Security engineering and applied full-stack development.
        </p>

        <div className="mt-8 grid gap-6 sm:mt-10 lg:grid-cols-12">
          {/* Education Timeline */}
          <div className="min-w-0 space-y-6 lg:col-span-8">
            {EDUCATION.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative min-w-0 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-[#11141b]"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-3">
                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                            edu.status === 'Pursuing'
                              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                              : 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                          }`}
                        >
                          {edu.status}
                        </span>
                        <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                          {edu.period}
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-display text-lg font-bold text-slate-900 dark:text-white">
                        {edu.degree}
                      </h3>
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        {edu.institution}
                      </p>
                      <p className="mt-0.5 break-words font-mono text-xs text-slate-500 dark:text-slate-400">
                        {edu.affiliation}
                      </p>
                    </div>
                  </div>
                </div>

                <ul className="mt-4 space-y-2 border-t border-slate-200/80 pt-4 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-300">
                  {edu.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {edu.coursework.map((cw) => (
                    <span
                      key={cw}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] text-slate-600 dark:border-slate-800 dark:bg-[#0d1016] dark:text-slate-300"
                    >
                      {cw}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Active Roadmap Panel */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-4"
          >
            <div className="h-full rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-[#11141b]">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                  <Compass className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    Future Roadmap
                  </h3>
                  <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    2026 – 2029 Goals
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                {PROFILE.pursuingFocus.map((goal, idx) => (
                  <div
                    key={goal}
                    className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-[#0d1016]"
                  >
                    <div className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                      0{idx + 1} // FOCUS
                    </div>
                    <div className="mt-1 text-sm font-medium text-slate-800 dark:text-slate-200">
                      {goal}
                    </div>
                  </div>
                ))}

                <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Engineering Ethos</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    Every concept learned in coursework—from symmetric ciphers and OOP to ISO/IEC 27037 forensics—turns into a working tool, live deployment, or documented system.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
