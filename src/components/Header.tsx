import { Sun, Moon, Menu, X, ArrowRight, Bot } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useState, useEffect } from 'react';

const NAV_ITEMS = [
  { label: 'Services', href: '#services' },
  { label: 'Features', href: '#features' },
  { label: 'Solutions', href: '#use-cases' },
  { label: 'FAQ', href: '#faq' },
] as const;

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-2' : 'py-4'
      }`}
    >
      <div
        className={`absolute inset-0 transition-all duration-300 ${
          scrolled
            ? 'bg-white/90 dark:bg-slate-950/90 backdrop-blur-2xl border-b border-slate-200/80 dark:border-white/[0.06] shadow-sm shadow-slate-900/5'
            : 'bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl border-b border-transparent'
        }`}
      />
      <div className="container mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        <nav className="flex justify-between items-center gap-3 md:gap-4" role="navigation" aria-label="Main navigation">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 group"
            aria-label="DashboardX home"
          >
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform duration-300">
              <Bot className="w-5 h-5 text-white" aria-hidden="true" />
            </span>
            <span className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              DashboardX
            </span>
          </a>

          <ul className="hidden md:flex gap-7 lg:gap-8 items-center">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="text-sm font-medium text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white transition-colors duration-300 relative group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 rounded-full bg-indigo-500 transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}

            <li>
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/5 transition-all duration-300"
                aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              >
                {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              </button>
            </li>
            <li>
              <a
                href="#demo-form"
                className="group inline-flex items-center gap-2 bg-slate-900 text-white dark:bg-white dark:text-slate-950 px-5 py-2.5 rounded-full font-semibold text-sm hover:bg-slate-700 dark:hover:bg-slate-100 transition-all duration-300 shadow-lg shadow-slate-900/10 dark:shadow-white/10"
                aria-label="Get a free consultation"
              >
                Free Consultation
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </li>
          </ul>

          <div className="flex md:hidden items-center gap-1">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/5 transition-colors"
              aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(prev => !prev)}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/5 transition-colors relative z-[60]"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden fixed inset-x-0 top-[64px] z-[60] p-4 bg-white/95 dark:bg-slate-950/98 backdrop-blur-xl border-b border-slate-200 dark:border-white/5 animate-fadeInUp"
          style={{ maxHeight: 'calc(100vh - 64px)', overflowY: 'auto' }}
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="block py-3 px-4 text-slate-600 hover:text-slate-950 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/5 rounded-lg transition-colors font-medium"
                  onClick={closeMobileMenu}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="mt-2 pt-3 border-t border-slate-200 dark:border-white/5">
              <a
                href="#demo-form"
                className="flex items-center justify-center gap-2 bg-slate-900 text-white dark:bg-white dark:text-slate-950 px-4 py-3 rounded-xl font-bold hover:bg-slate-700 dark:hover:bg-slate-200 transition-colors"
                onClick={closeMobileMenu}
              >
                Free Consultation
                <ArrowRight className="w-4 h-4" />
              </a>
            </li>
          </ul>
        </div>
      )}

      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 top-[64px] z-[55] bg-slate-950/40 dark:bg-black/60"
          onClick={closeMobileMenu}
          aria-hidden="true"
        />
      )}
    </header>
  );
}
