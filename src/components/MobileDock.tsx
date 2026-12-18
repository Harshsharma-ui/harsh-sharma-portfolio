import React from 'react';
import { Award, FolderGit2, GraduationCap, Home, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { SectionId } from './Navbar';

interface MobileDockProps {
  activeSection: SectionId;
}

const DOCK_ITEMS: { id: SectionId; label: string; href: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'overview', label: 'Home', href: '#overview', icon: Home },
  { id: 'projects', label: 'Apps', href: '#projects', icon: FolderGit2 },
  { id: 'pursuits', label: 'Track', href: '#pursuits', icon: GraduationCap },
  { id: 'credentials', label: 'Certs', href: '#credentials', icon: Award },
  { id: 'contact', label: 'Contact', href: '#contact', icon: Mail },
];

export const MobileDock: React.FC<MobileDockProps> = ({ activeSection }) => {
  const effectiveActive: SectionId = activeSection === 'skills' ? 'credentials' : activeSection;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] md:hidden">
      <nav
        aria-label="Quick bottom navigation"
        className="pointer-events-auto mx-auto grid max-w-md grid-cols-5 gap-1 rounded-2xl border border-slate-200/90 bg-white/90 p-1.5 shadow-xl shadow-slate-900/10 backdrop-blur-xl dark:border-slate-800/90 dark:bg-[#11141b]/90 dark:shadow-black/50"
      >
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = effectiveActive === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              className={`relative flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1.5 text-[10px] font-semibold transition-colors ${
                active
                  ? 'text-emerald-700 dark:text-emerald-300'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="mobileDockPill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-xl bg-emerald-500/12 border border-emerald-500/25"
                />
              )}
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </a>
          );
        })}
      </nav>
    </div>
  );
};
