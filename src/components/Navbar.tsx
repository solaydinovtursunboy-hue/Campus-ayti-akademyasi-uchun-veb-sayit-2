import React, { useState } from 'react';
import { Menu, Moon, Sun, User, X } from 'lucide-react';
import { Language } from '../data/config';
import { Translations } from '../data/translations';
import { useScrollProgress } from '../hooks/useUiEffects';

export interface UserProfile {
  firstName: string;
  lastName: string;
  gender: 'male' | 'female';
}

interface NavbarProps {
  lang: Language;
  setLang: (l: Language) => void;
  isDark: boolean;
  toggleTheme: () => void;
  profile: UserProfile | null;
  onOpenProfile: () => void;
  t: Translations['nav'];
}

const LANGS: Language[] = ['uz', 'ru', 'en'];

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  setLang,
  isDark,
  toggleTheme,
  profile,
  onOpenProfile,
  t,
}) => {
  const progress = useScrollProgress();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: '#courses', label: t.courses },
    { href: '#lab', label: t.lab },
    { href: '#videos', label: t.videos },
    { href: '#team', label: t.team },
    { href: '#advice', label: t.advice },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-40">
      {/* Top scroll progress bar */}
      <div className="h-[2px] w-full bg-slate-200/40 dark:bg-slate-800/60">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-500 transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-3">
        <div className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-[#090f1f]/80 backdrop-blur-xl px-4 sm:px-5 h-14 shadow-sm dark:shadow-[0_8px_32px_rgba(2,6,23,0.45)]">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-slate-950 dark:text-white whitespace-nowrap shrink-0"
          >
            CAMPUS <span className="text-cyan-600 dark:text-cyan-400">AYTI</span>
          </a>

          {/* Zone 2: Primary nav links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Language, Theme & Profile/Login */}
          <div className="flex items-center gap-2 shrink-0">
            <div
              className="hidden sm:flex items-center rounded-lg border border-slate-200 dark:border-slate-700/80 bg-slate-100/80 dark:bg-slate-900/80 p-0.5"
              role="group"
              aria-label="Language"
            >
              {LANGS.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`px-2 py-1 text-xs font-semibold uppercase rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    lang === code
                      ? 'bg-white dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center justify-center h-9 w-9 rounded-lg border border-slate-200 dark:border-slate-700/80 bg-slate-100/70 dark:bg-slate-900/70 text-slate-700 dark:text-slate-200 hover:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors cursor-pointer shrink-0"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={onOpenProfile}
              className="inline-flex items-center gap-2 h-9 px-3.5 rounded-lg bg-slate-900 dark:bg-cyan-500 text-white dark:text-slate-950 text-xs font-semibold hover:bg-slate-800 dark:hover:bg-cyan-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <User className="h-3.5 w-3.5 shrink-0" />
              <span className="max-w-[120px] truncate">
                {profile ? `${t.greeting}, ${profile.firstName}` : t.login}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? t.close : t.menu}
              className="lg:hidden inline-flex items-center justify-center h-9 w-9 rounded-lg border border-slate-200 dark:border-slate-700/80 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="lg:hidden mt-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#090f1f]/95 backdrop-blur-xl p-4 shadow-lg">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 p-0.5 bg-slate-100 dark:bg-slate-900">
                {LANGS.map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    className={`px-3 py-1.5 text-xs font-semibold uppercase rounded-md cursor-pointer ${
                      lang === code
                        ? 'bg-white dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenProfile();
                }}
                className="text-xs font-semibold text-cyan-600 dark:text-cyan-400 px-2 py-1.5 cursor-pointer"
              >
                {profile ? t.editProfile : t.login}
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
