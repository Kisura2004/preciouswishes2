import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, X, Mail } from 'lucide-react';
import { CatHeartLogo } from './CatHeartLogo';
import { useSiteConfig } from '../context/SiteConfigContext';
import { prefetchRoute } from '../utils/prefetchRoutes';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });
  const location = useLocation();
  const { siteConfig } = useSiteConfig();
  const siteName = siteConfig?.branding?.siteName || 'PreciousWishes';

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem('pw_theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Templates', path: '/templates' },
    { label: 'Weddings', path: '/weddings' },
    { label: 'Doodles', path: '/doodles', isDoodles: true },
    { label: 'Quick Wish', path: '/quick', isQuick: true },
    { label: 'Wishes', path: '/wishes' },
    { label: 'FAQ', path: '/faq' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-stone-200/80 bg-stone-50/95 backdrop-blur-md select-none">
      <div className="mx-auto flex h-16 w-full max-w-[1700px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-10 xl:px-14">
        
        {/* LOGO & DYNAMIC SITE NAME */}
        <Link to="/" className="flex items-center gap-2.5 group shrink-0">
          <CatHeartLogo size={38} />
          <span className="text-xl sm:text-2xl font-serif tracking-tight text-stone-900 leading-none font-semibold whitespace-nowrap">
            {siteName.includes('Wishes') ? (
              <>
                {siteName.replace('Wishes', '')}
                <span className="font-light italic text-amber-600">Wishes</span>
              </>
            ) : (
              siteName
            )}
          </span>
        </Link>

        {/* DESKTOP NAV */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1 bg-stone-200/55 p-1 rounded-full border border-stone-200/70 shrink-0">
          {navItems.map((item) => {
            if (item.isDoodles) {
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onMouseEnter={() => prefetchRoute(item.path)}
                  onFocus={() => prefetchRoute(item.path)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wide transition-all duration-200 cursor-pointer border whitespace-nowrap shrink-0 ${
                    isActive(item.path)
                      ? 'bg-gradient-to-r from-amber-400 to-rose-400 text-stone-950 border-amber-400 shadow-xs'
                      : 'bg-rose-50 hover:bg-rose-100 text-rose-800 border-rose-200/80'
                  }`}
                >
                  <span>{item.label}</span>
                </Link>
              );
            }

            if (item.isQuick) {
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onMouseEnter={() => prefetchRoute(item.path)}
                  onFocus={() => prefetchRoute(item.path)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wide transition-all duration-200 cursor-pointer border whitespace-nowrap shrink-0 ${
                    isActive(item.path)
                      ? 'bg-amber-400 text-stone-950 border-amber-500 shadow-xs'
                      : 'bg-amber-100/90 hover:bg-amber-200 text-amber-950 border-amber-300/80'
                  }`}
                >
                  <span>{item.label}</span>
                </Link>
              );
            }

            return (
              <Link
                key={item.path}
                to={item.path}
                onMouseEnter={() => prefetchRoute(item.path)}
                onFocus={() => prefetchRoute(item.path)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive(item.path)
                    ? 'bg-stone-900 text-stone-50 shadow-xs font-semibold'
                    : 'text-stone-700 hover:text-stone-950 hover:bg-white/70'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* PRIMARY DESKTOP CTA + THEME TOGGLE */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Light mode' : 'Dark mode'}
            className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 hover:text-stone-950 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:text-amber-300 dark:hover:bg-stone-800 transition cursor-pointer active:scale-95"
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <Link
            to="/create"
            onMouseEnter={() => prefetchRoute('/create')}
            onFocus={() => prefetchRoute('/create')}
            className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-5 py-2 text-xs font-semibold text-stone-50 hover:bg-stone-800 dark:bg-amber-400 dark:text-stone-950 dark:hover:bg-amber-300 transition-all duration-150 cursor-pointer shadow-xs active:scale-95 border border-stone-800 dark:border-amber-300 whitespace-nowrap"
          >
            <Mail size={13} className="text-amber-400 dark:text-stone-950 shrink-0" />
            <span>Design a Card</span>
          </Link>
        </div>

        {/* MOBILE / TABLET ACTIONS */}
        <div className="flex items-center gap-2 lg:hidden shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Light mode' : 'Dark mode'}
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-700 hover:text-stone-900 dark:border-stone-700 dark:bg-stone-900 dark:text-amber-300 transition cursor-pointer active:scale-95"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-700 hover:text-stone-900 hover:border-stone-300 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 transition cursor-pointer active:scale-95"
            aria-label="Toggle Navigation Menu"
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      {isOpen && (
        <div className="lg:hidden border-t border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 px-4 py-4 space-y-4 animate-fadeIn shadow-lg">
          <div className="space-y-2">
            <span className="px-1 text-[10px] font-mono font-bold uppercase tracking-wider text-stone-500 block">
              Start Creating
            </span>
            <Link
              to="/create"
              onClick={() => setIsOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-stone-900 py-3 text-xs font-bold text-white shadow-sm hover:bg-stone-800 transition"
            >
              <Mail size={14} className="text-amber-400" />
              <span>Design a Custom Card</span>
            </Link>
            <div className="grid grid-cols-2 gap-2">
              <Link
                to="/quick"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center rounded-xl px-3 py-2.5 text-xs font-bold text-amber-950 bg-amber-100 border border-amber-300/80"
              >
                10s Quick Wish
              </Link>
              <Link
                to="/doodles"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center rounded-xl px-3 py-2.5 text-xs font-bold text-rose-900 bg-rose-50 border border-rose-200/80"
              >
                <span>Doodles</span>
              </Link>
            </div>
          </div>

          <div className="space-y-1 pt-2 border-t border-stone-200">
            <span className="px-1 text-[10px] font-mono font-bold uppercase tracking-wider text-stone-500 block pb-1">
              Explore
            </span>
            {[
              { label: 'Home', path: '/' },
              { label: 'Templates Gallery', path: '/templates' },
              { label: 'Weddings', path: '/weddings' },
              { label: 'Wishes Library', path: '/wishes' },
              { label: 'Help & FAQ', path: '/faq' },
              { label: 'About PreciousWishes', path: '/about' },
            ].map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`block rounded-xl px-3.5 py-2.5 text-xs font-medium tracking-wide transition ${
                  isActive(item.path)
                    ? 'bg-stone-900 text-white font-bold'
                    : 'text-stone-700 hover:bg-stone-200/50 hover:text-stone-950'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
