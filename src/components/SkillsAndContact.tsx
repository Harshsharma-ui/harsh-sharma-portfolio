import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Github, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { PROFILE, SKILL_GROUPS } from '../data/portfolioData';

export const SkillsAndContact: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are blocked
    }
  };

  return (
    <>
      {/* Skills Matrix */}
      <section id="skills" className="border-b border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            // Technical Arsenal
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Skills &amp; Technologies
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#11141b]"
              >
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {group.title}
                </h3>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {group.subtitle}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-[#0d1016] dark:text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10 dark:border-slate-800 dark:bg-[#11141b]">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Open for Internships, Hackathons &amp; Collaborations</span>
                </div>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                  Let&apos;s build something secure and useful.
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Whether it&apos;s a full-stack application, cybersecurity tooling, or hackathon team-up, feel free to reach out directly by email or explore my repositories on GitHub.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-4 font-mono text-xs text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-emerald-500" />
                    {PROFILE.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5 text-cyan-500" />
                    {PROFILE.email}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition-colors hover:bg-emerald-500"
                >
                  <Mail className="h-4 w-4" />
                  <span>Email Harsh Sharma</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-[#171b24] dark:text-slate-100 dark:hover:bg-[#1e2330]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-500" />
                      <span>Copied Email Address</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy {PROFILE.email}</span>
                    </>
                  )}
                </button>

                <div className="grid grid-cols-3 gap-2 pt-1">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-emerald-500/40 hover:text-emerald-600 dark:border-slate-800 dark:text-slate-300 dark:hover:text-emerald-400"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={PROFILE.hackerrankUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-emerald-500/40 hover:text-emerald-600 dark:border-slate-800 dark:text-slate-300 dark:hover:text-emerald-400"
                  >
                    <span>HackerRank</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <a
                    href={PROFILE.codechefUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-emerald-500/40 hover:text-emerald-600 dark:border-slate-800 dark:text-slate-300 dark:hover:text-emerald-400"
                  >
                    <span>CodeChef</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200/80 py-8 dark:border-slate-800/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 dark:text-slate-400">
          <p className="font-mono">
            &copy; {new Date().getFullYear()} {PROFILE.name} · B.Tech CSE (Cyber Security)
          </p>
          <p>Built with React, TypeScript &amp; Tailwind CSS</p>
        </div>
      </footer>
    </>
  );
};
