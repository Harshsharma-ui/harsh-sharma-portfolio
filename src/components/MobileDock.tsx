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
  { id: 'credentials', label: 'Awards', href: '#credentials', icon: Award },
  { id: 'contact', label: 'Contact', href: '#contact', icon: Mail },
];

export const MobileDock: React.FC<MobileDockProps> = ({ activeSection }) => {
  const effectiveActive: SectionId = activeSection === 'skills' ? 'credentials' : activeSection;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] md:hidden">
      <nav
        aria-label="Quick bottom navigation"
        className="pointer-events-auto mx-auto grid max-w-md grid-cols-5 gap-1 rounded-2xl border border-[#dfd1c0] bg-white/92 p-1.5 shadow-xl shadow-[#4a2c1a]/10 backdrop-blur-xl dark:border-slate-800/90 dark:bg-[#11141b]/90 dark:shadow-black/50"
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
                  ? 'text-[#6e3f23] dark:text-emerald-300'
                  : 'text-[#7d5f4a] hover:text-[#2a1810] dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="mobileDockPill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 z-0 rounded-xl border border-[#d6bfa6] bg-[#efe4d6] dark:border-emerald-500/25 dark:bg-emerald-500/12"
                />
              )}
              <Icon className="relative z-10 h-4 w-4" />
              <span className="relative z-10">{item.label}</span>
            </a>
          );
        })}
      </nav>
    </div>
  );
};
