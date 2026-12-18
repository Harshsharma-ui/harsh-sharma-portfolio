import React, { useState } from 'react';
import { Github, Menu, Moon, Shield, Sun, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

export type SectionId = 'overview' | 'projects' | 'pursuits' | 'credentials' | 'skills' | 'contact';

interface NavbarProps {
  darkMode: boolean;
  activeSection: SectionId;
  onToggleTheme: () => void;
}

const NAV_LINKS: { id: SectionId; label: string; href: string }[] = [
  { id: 'overview', label: 'Overview', href: '#overview' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'pursuits', label: 'Pursuits', href: '#pursuits' },
  { id: 'credentials', label: 'Credentials', href: '#credentials' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ darkMode, activeSection, onToggleTheme }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl dark:border-slate-800/80 dark:bg-[#090b0f]/80">
      {/* Scroll progress indicator */}
      <motion.div
        style={{ scaleX }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400"
      />

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#overview"
          className="group flex min-h-11 items-center gap-2.5 font-mono text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-600 transition-transform duration-200 group-hover:scale-105 group-hover:bg-emerald-500/20 dark:text-emerald-400">
            <Shield className="h-4 w-4" />
          </span>
          <span>
            {PROFILE.monogram}
            <span className="text-emerald-600 dark:text-emerald-400">://</span>harsh
          </span>
        </a>

        <nav className="hidden items-center gap-0.5 md:flex lg:gap-1.5" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative rounded-xl px-2.5 py-2 text-[13px] font-medium transition-colors lg:px-3.5 lg:text-sm ${
                  isActive
                    ? 'text-emerald-700 dark:text-emerald-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navActivePill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25"
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-all active:scale-95 hover:border-emerald-500/50 hover:text-emerald-600 dark:border-slate-800 dark:bg-[#11141b] dark:text-slate-300 dark:hover:border-emerald-500/50 dark:hover:text-emerald-400"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Open Harsh Sharma GitHub"
            className="hidden h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-900 px-3 text-xs font-semibold text-white transition-all active:scale-95 hover:bg-slate-800 sm:inline-flex lg:px-3.5 dark:border-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
          >
            <Github className="h-4 w-4 lg:h-3.5 lg:w-3.5" />
            <span className="hidden lg:inline">GitHub</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-transform active:scale-95 md:hidden dark:border-slate-800 dark:bg-[#11141b] dark:text-slate-300"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-slate-200 bg-white/95 backdrop-blur-xl md:hidden dark:border-slate-800 dark:bg-[#090b0f]/95"
          >
            <nav className="flex flex-col gap-1.5 px-4 py-4" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-11 items-center rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-3 py-2.5 text-xs font-semibold text-white dark:bg-slate-100 dark:text-slate-900"
              >
                <Github className="h-4 w-4" />
                <span>@{PROFILE.handle}</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
