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
  { id: 'projects', label: 'Apps', href: '#projects' },
  { id: 'pursuits', label: 'Pursuits', href: '#pursuits' },
  { id: 'credentials', label: 'Achievements', href: '#credentials' },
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
    <header className="sticky top-0 z-40 border-b border-[#e5d8c8]/90 bg-[#faf7f2]/85 backdrop-blur-xl dark:border-slate-800/80 dark:bg-[#090b0f]/80">
      <motion.div
        style={{ scaleX }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-[#7c4a2d] via-[#9c6644] to-[#b07d56] dark:from-emerald-500 dark:via-teal-400 dark:to-cyan-400"
      />

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#overview"
          className="group flex min-h-11 items-center gap-2.5 font-mono text-sm font-semibold tracking-tight text-[#2a1810] dark:text-slate-100"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#c7a98b] bg-[#f1e6d8] text-[#7c4a2d] transition-transform duration-200 group-hover:scale-105 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-400">
            <Shield className="h-4 w-4" />
          </span>
          <span>
            {PROFILE.monogram}
            <span className="text-[#7c4a2d] dark:text-emerald-400">://</span>harsh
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
                    ? 'text-[#6e3f23] dark:text-emerald-300'
                    : 'text-[#6b4f3a] hover:text-[#2a1810] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navActivePill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 z-0 rounded-xl border border-[#d6bfa6] bg-[#efe4d6] dark:border-emerald-500/25 dark:bg-emerald-500/10"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#dfd1c0] bg-white text-[#5d3822] transition-all active:scale-95 hover:border-[#7c4a2d] hover:bg-[#f6efe6] dark:border-slate-800 dark:bg-[#11141b] dark:text-slate-300 dark:hover:border-emerald-500/50 dark:hover:text-emerald-400"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Open Harsh Sharma GitHub"
            className="hidden h-10 items-center gap-1.5 rounded-xl border border-[#7c4a2d] bg-[#7c4a2d] px-3 text-xs font-semibold text-white transition-all active:scale-95 hover:bg-[#633920] sm:inline-flex lg:px-3.5 dark:border-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
          >
            <Github className="h-4 w-4 lg:h-3.5 lg:w-3.5" />
            <span className="hidden lg:inline">GitHub</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#dfd1c0] bg-white text-[#5d3822] transition-transform active:scale-95 md:hidden dark:border-slate-800 dark:bg-[#11141b] dark:text-slate-300"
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
            className="overflow-hidden border-t border-[#e5d8c8] bg-[#faf7f2]/95 backdrop-blur-xl md:hidden dark:border-slate-800 dark:bg-[#090b0f]/95"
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
                        ? 'bg-[#efe4d6] text-[#6e3f23] dark:bg-emerald-500/12 dark:text-emerald-300'
                        : 'text-[#5d3822] hover:bg-[#f2e8db] dark:text-slate-300 dark:hover:bg-slate-800/60'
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
                className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#7c4a2d] px-3 py-2.5 text-xs font-semibold text-white dark:bg-slate-100 dark:text-slate-900"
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
