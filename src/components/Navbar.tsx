import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Mail, ShieldCheck } from 'lucide-react';
import { CatHeartLogo } from './CatHeartLogo';
import { useSiteConfig } from '../context/SiteConfigContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { siteConfig } = useSiteConfig();
  const siteName = siteConfig?.branding?.siteName || 'PreciousWishes';

  const isWishCardEnabled = siteConfig?.features?.interactiveWishCardEnabled !== false;
  const isHalloweenEnabled = siteConfig?.features?.halloweenWishCardEnabled !== false;
  const isDeepawaliEnabled = siteConfig?.features?.deepawaliWishCardEnabled !== false;

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Quick Wish (5s)', path: '/quick', isQuick: true },
    { label: 'Create Card', path: '/create' },
    ...(isDeepawaliEnabled ? [{ label: 'Deepawali', path: '/deepawali-card', isDeepawali: true }] : []),
    ...(isHalloweenEnabled ? [{ label: 'Halloween', path: '/halloween-card', isHalloween: true }] : []),
    ...(isWishCardEnabled ? [{ label: 'Holiday Card', path: '/wish', isHoliday: true }] : []),
    { label: 'Templates', path: '/templates' },
    { label: 'Wishes Library', path: '/wishes' },
    { label: 'Blog & Guides', path: '/blog' },
    { label: 'About', path: '/about' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-stone-200/80 bg-stone-50/90 backdrop-blur-md select-none">
      <div className="mx-auto flex h-16 w-full max-w-[1700px] items-center justify-between px-4 sm:px-6 lg:px-10 xl:px-14">
        
        {/* LOGO & DYNAMIC SITE NAME */}
        <Link to="/" className="flex items-center gap-3 group">
          <CatHeartLogo size={42} />
          <span className="text-2xl font-serif tracking-tight text-stone-900 leading-none font-semibold">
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
        <nav className="hidden md:flex items-center gap-1.5 bg-stone-200/50 p-1 rounded-full border border-stone-200/60">
          {navItems.map((item) => {
            if (item.isQuick) {
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold tracking-wide transition-all duration-200 cursor-pointer shadow-sm ${
                    isActive(item.path)
                      ? 'bg-gradient-to-r from-amber-500 via-rose-500 to-pink-500 text-white ring-2 ring-rose-400 shadow-rose-500/40 scale-105'
                      : 'bg-gradient-to-r from-amber-500 via-rose-500 to-pink-500 text-white hover:brightness-110 hover:shadow-rose-500/30 hover:scale-105 border border-pink-300/50'
                  }`}
                >
                  <span className="tracking-wide uppercase text-[11px] font-black">{item.label}</span>
                </Link>
              );
            }

            if (item.isDeepawali) {
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold tracking-wide transition-all duration-200 cursor-pointer shadow-sm ${
                    isActive(item.path)
                      ? 'bg-gradient-to-r from-amber-600 via-yellow-500 to-orange-600 text-stone-950 ring-2 ring-amber-400 shadow-amber-500/40 scale-105'
                      : 'bg-gradient-to-r from-amber-500 via-yellow-400 to-orange-500 text-stone-950 hover:brightness-110 hover:shadow-amber-500/30 hover:scale-105 border border-amber-300/60'
                  }`}
                >
                  <span className="tracking-wide uppercase text-[11px] font-black">{item.label}</span>
                </Link>
              );
            }

            if (item.isHalloween) {
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold tracking-wide transition-all duration-200 cursor-pointer shadow-sm ${
                    isActive(item.path)
                      ? 'bg-gradient-to-r from-orange-600 via-amber-500 to-purple-600 text-white ring-2 ring-orange-400 shadow-orange-500/40 scale-105'
                      : 'bg-gradient-to-r from-orange-500 via-amber-500 to-purple-600 text-white hover:brightness-115 hover:shadow-orange-500/30 hover:scale-105 border border-orange-300/40'
                  }`}
                >
                  <span className="tracking-wide uppercase text-[11px] font-black">{item.label}</span>
                </Link>
              );
            }

            if (item.isHoliday) {
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold tracking-wide transition-all duration-200 cursor-pointer shadow-sm ${
                    isActive(item.path)
                      ? 'bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 text-white ring-2 ring-red-400 shadow-red-500/40 scale-105'
                      : 'bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 text-white hover:brightness-110 hover:shadow-red-500/30 hover:scale-105 border border-red-400/50'
                  }`}
                >
                  <span className="tracking-wide uppercase text-[11px] font-black">{item.label}</span>
                </Link>
              );
            }

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition-all duration-150 cursor-pointer ${
                  isActive(item.path)
                    ? 'bg-stone-900 text-stone-50 shadow-xs font-semibold'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/60'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* CTA BUTTONS */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/create"
            className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-5 py-2 text-xs font-semibold text-stone-50 hover:bg-stone-800 transition-all duration-150 cursor-pointer shadow-xs active:scale-95 border border-stone-800"
          >
            <Mail size={13} className="text-amber-400" />
            <span>Design a Card</span>
          </Link>
        </div>

        {/* MOBILE TRIGGER */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-xl border border-stone-200 bg-white p-2 text-stone-700 hover:text-stone-900 hover:border-stone-300 transition md:hidden cursor-pointer active:scale-95"
          aria-label="Toggle Navigation Menu"
        >
          {isOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* MOBILE DRAWER */}
      {isOpen && (
        <div className="md:hidden border-t border-stone-200 bg-stone-50 px-4 py-4 space-y-2 animate-fadeIn shadow-lg">
          {navItems.map((item) => {
            if (item.isQuick) {
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-xl px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white bg-gradient-to-r from-amber-500 via-rose-500 to-pink-500 shadow-md text-center"
                >
                  {item.label}
                </Link>
              );
            }

            if (item.isDeepawali) {
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-xl px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-stone-950 bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-400 shadow-md text-center"
                >
                  {item.label}
                </Link>
              );
            }

            if (item.isHalloween) {
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-xl px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white bg-gradient-to-r from-orange-500 via-amber-500 to-purple-600 shadow-md text-center"
                >
                  {item.label}
                </Link>
              );
            }

            if (item.isHoliday) {
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-xl px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 shadow-md text-center"
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`block rounded-xl px-4 py-2.5 text-xs font-medium tracking-wide transition ${
                  isActive(item.path)
                    ? 'bg-stone-900 text-white font-bold'
                    : 'text-stone-600 hover:bg-stone-200/50 hover:text-stone-900'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-2 border-t border-stone-200">
            <Link
              to="/create"
              onClick={() => setIsOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-stone-900 py-3 text-xs font-bold text-white shadow-md hover:bg-stone-800 transition active:scale-98"
            >
              <Mail size={14} className="text-amber-400" />
              <span>Design a Card Now</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
