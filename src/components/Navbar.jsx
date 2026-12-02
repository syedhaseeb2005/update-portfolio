import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolio';

export default function Navbar({ theme, toggleTheme, activeSection, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-0 right-0 left-0 z-50">
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="h-[3px] origin-left bg-gradient-to-r from-sky-400 via-cyan-300 to-violet-500"
      />

      <nav
        aria-label="Primary Navigation"
        className={`mx-auto mt-3 max-w-6xl px-4 transition-all duration-300 sm:px-6`}
      >
        <div
          className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 sm:px-6 ${
            scrolled || mobileOpen
              ? 'glass-card shadow-lg shadow-sky-950/10 dark:shadow-sky-950/40'
              : 'border border-transparent bg-transparent'
          }`}
        >
          {/* Logo */}
          <button
            type="button"
            onClick={() => handleLinkClick('hero')}
            className="group flex items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-lg"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-sky-400/35 bg-sky-500/10 font-[family-name:var(--font-display)] text-sm font-bold text-gradient transition-transform duration-200 group-hover:scale-105">
              {PERSONAL_INFO.initials}
            </span>
            <span className="hidden font-[family-name:var(--font-display)] text-sm font-semibold tracking-tight text-slate-900 dark:text-[#E6F1FF] sm:inline">
              Syed Haseeb
            </span>
          </button>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(link.id)}
                    className={`relative rounded-xl px-3.5 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                      isActive
                        ? 'text-sky-600 dark:text-sky-300'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-[#E6F1FF]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-xl border border-sky-400/30 bg-sky-400/10"
                      />
                    )}
                    {link.label}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/60 bg-white/60 text-slate-700 transition hover:border-sky-400/50 hover:text-sky-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 dark:border-sky-400/20 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:text-sky-300"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300/60 bg-white/60 text-slate-700 transition hover:border-sky-400/50 md:hidden dark:border-sky-400/20 dark:bg-slate-900/60 dark:text-slate-200"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="mt-2 rounded-2xl border border-slate-300/80 bg-white/95 p-3 shadow-2xl backdrop-blur-2xl md:hidden dark:border-sky-400/25 dark:bg-[#050B18]/95"
            >
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <li key={link.id}>
                      <button
                        type="button"
                        onClick={() => handleLinkClick(link.id)}
                        className={`w-full rounded-xl px-4 py-2.5 text-left text-sm font-medium transition ${
                          isActive
                            ? 'border border-sky-400/30 bg-sky-400/10 text-sky-600 dark:text-sky-300'
                            : 'text-slate-700 hover:bg-slate-200/50 dark:text-slate-300 dark:hover:bg-slate-800/50'
                        }`}
                      >
                        {link.label}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
