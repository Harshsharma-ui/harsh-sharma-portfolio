import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Github, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE, SKILL_GROUPS } from '../data/portfolioData';

export const SkillsAndContact: React.FC = () => {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are blocked
    }
  };

  return (
    <>
      {/* Skills Matrix */}
      <section id="skills" className="border-b border-[#e5d8c8] py-16 sm:py-22 dark:border-slate-800/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7c4a2d] dark:text-emerald-400">
            // Technical Arsenal
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#2a1810] sm:text-3xl dark:text-white">
            Skills &amp; Technologies
          </h2>

          <div className="mt-8 grid gap-5 sm:gap-6 md:grid-cols-2">
            {SKILL_GROUPS.map((group, idx) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.36, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="min-w-0 rounded-2xl border border-[#e5d8c8] bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-[#11141b]"
              >
                <h3 className="font-display text-lg font-bold text-[#2a1810] dark:text-white">
                  {group.title}
                </h3>
                <p className="mt-0.5 text-xs text-[#7d5f4a] dark:text-slate-400">
                  {group.subtitle}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-[#e5d8c8] bg-[#faf7f2] px-3 py-1.5 font-mono text-xs font-medium text-[#5d3822] dark:border-slate-800 dark:bg-[#0d1016] dark:text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 sm:py-22">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden rounded-3xl border border-[#e5d8c8] bg-white p-6 shadow-sm sm:p-10 dark:border-slate-800 dark:bg-[#11141b]"
          >
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-6">
                <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#7c4a2d] dark:text-emerald-400">
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                  <span>Open for Internships, Hackathons &amp; Builds</span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#2a1810] sm:text-3xl dark:text-white">
                  Let&apos;s connect and build something useful.
                </h2>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#6b4f3a] dark:text-slate-300">
                  Reach out directly by phone or email for software development, cybersecurity collaborations, or project inquiries.
                </p>

                <div className="mt-5 flex flex-col gap-2.5 font-mono text-xs text-[#6b4f3a] dark:text-slate-400">
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#7c4a2d] dark:text-emerald-500" />
                    {PROFILE.location}
                  </span>
                  <a
                    href={`tel:+91${PROFILE.phone}`}
                    className="inline-flex items-center gap-2 font-semibold text-[#2a1810] transition-colors hover:text-[#7c4a2d] dark:text-slate-200 dark:hover:text-emerald-400"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[#7c4a2d] dark:text-emerald-400" />
                    {PROFILE.phoneIntl}
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 break-all text-[#2a1810] transition-colors hover:text-[#7c4a2d] dark:text-slate-200 dark:hover:text-cyan-400"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#9c6644] dark:text-cyan-400" />
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              <div className="flex min-w-0 flex-col gap-3 lg:col-span-6">
                <div className="grid gap-3 sm:grid-cols-2">
                  <a
                    href={`tel:+91${PROFILE.phone}`}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#7c4a2d] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-[#7c4a2d]/20 transition-all active:scale-[0.98] hover:bg-[#633920] dark:bg-emerald-600 dark:shadow-emerald-600/20 dark:hover:bg-emerald-500"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call {PROFILE.phone}</span>
                  </a>

                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#7c4a2d] bg-[#f5efe6] px-4 py-3 text-sm font-semibold text-[#5d3822] transition-all active:scale-[0.98] hover:bg-[#ebdcca] dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-300 dark:hover:bg-emerald-500/20"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Email Harsh</span>
                  </a>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', PROFILE.phone)}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#dfd1c0] bg-[#faf7f2] px-4 py-2.5 text-xs font-semibold text-[#5d3822] transition-all active:scale-[0.98] hover:bg-[#f2e8db] dark:border-slate-700 dark:bg-[#171b24] dark:text-slate-100 dark:hover:bg-[#1e2330]"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#7c4a2d] dark:text-emerald-400" />
                        <span>Copied {PROFILE.phone}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy {PROFILE.phone}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopy('email', PROFILE.email)}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#dfd1c0] bg-[#faf7f2] px-4 py-2.5 text-xs font-semibold text-[#5d3822] transition-all active:scale-[0.98] hover:bg-[#f2e8db] dark:border-slate-700 dark:bg-[#171b24] dark:text-slate-100 dark:hover:bg-[#1e2330]"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#7c4a2d] dark:text-emerald-400" />
                        <span>Copied Email</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span className="truncate">Copy Email</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-1">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-[#e5d8c8] px-2 py-2 text-xs font-medium text-[#6b4f3a] transition-all active:scale-95 hover:border-[#7c4a2d] hover:text-[#2a1810] dark:border-slate-800 dark:text-slate-300 dark:hover:border-emerald-500/40 dark:hover:text-emerald-400"
                  >
                    <Github className="h-3.5 w-3.5 shrink-0" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={PROFILE.hackerrankUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-10 items-center justify-center gap-1 rounded-xl border border-[#e5d8c8] px-2 py-2 text-xs font-medium text-[#6b4f3a] transition-all active:scale-95 hover:border-[#7c4a2d] hover:text-[#2a1810] dark:border-slate-800 dark:text-slate-300 dark:hover:border-emerald-500/40 dark:hover:text-emerald-400"
                  >
                    <span className="truncate">HackerRank</span>
                    <ExternalLink className="h-3 w-3 shrink-0" />
                  </a>
                  <a
                    href={PROFILE.codechefUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-10 items-center justify-center gap-1 rounded-xl border border-[#e5d8c8] px-2 py-2 text-xs font-medium text-[#6b4f3a] transition-all active:scale-95 hover:border-[#7c4a2d] hover:text-[#2a1810] dark:border-slate-800 dark:text-slate-300 dark:hover:border-emerald-500/40 dark:hover:text-emerald-400"
                  >
                    <span className="truncate">CodeChef</span>
                    <ExternalLink className="h-3 w-3 shrink-0" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-[#e5d8c8] py-8 pb-28 md:pb-8 dark:border-slate-800/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-center text-xs text-[#7d5f4a] sm:flex-row sm:px-6 sm:text-left dark:text-slate-400">
          <p className="font-mono">
            &copy; {new Date().getFullYear()} {PROFILE.name} · {PROFILE.phone}
          </p>
          <p>Built with React, TypeScript, Tailwind CSS &amp; Motion</p>
        </div>
      </footer>
    </>
  );
};
