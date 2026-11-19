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

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Christmas Wish', path: '/christmas', isFestive: true },
    { label: 'Quick Wish', path: '/quick', isQuick: true },
    { label: 'Create Card', path: '/create' },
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
            if (item.isFestive) {
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`group relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wide transition-all duration-300 cursor-pointer overflow-hidden border shadow-xs hover:shadow-md active:scale-95 ${
                    isActive(item.path)
                      ? 'bg-gradient-to-r from-red-900 via-stone-900 to-emerald-900 text-amber-200 border-amber-400/80 ring-2 ring-red-400/40 scale-105'
                      : 'bg-gradient-to-r from-red-950 via-stone-950 to-emerald-950 text-red-100 hover:text-white border-red-500/50 hover:border-red-400 hover:shadow-red-900/30'
                  }`}
                >
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span className="text-xs">🎄</span>
                    <span className="tracking-wide uppercase text-[10.5px] font-extrabold text-red-100 group-hover:text-amber-200 transition-colors">
                      {item.label}
                    </span>
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  </span>
                  <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />
                </Link>
              );
            }

            if (item.isQuick) {
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`group relative inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wide transition-all duration-300 cursor-pointer overflow-hidden border border-amber-400/60 shadow-xs hover:shadow-md hover:shadow-amber-500/20 active:scale-95 ${
                    isActive(item.path)
                      ? 'bg-stone-950 text-amber-300 ring-2 ring-amber-400/50 scale-105'
                      : 'bg-stone-900 text-amber-200 hover:text-amber-100 hover:bg-stone-950'
                  }`}
                >
                  <span className="tracking-wide uppercase text-[10.5px] font-extrabold">{item.label}</span>
                  <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none" />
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
            if (item.isFestive) {
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between rounded-xl px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-amber-100 bg-gradient-to-r from-red-950 via-stone-950 to-emerald-950 border border-red-500/60 shadow-md hover:bg-stone-900"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-base">🎄</span>
                    <span>Christmas Card Maker</span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[9px] bg-red-600/80 text-white font-mono border border-red-300/40">SPECIAL EVENT</span>
                </Link>
              );
            }

            if (item.isQuick) {
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center rounded-xl px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-amber-100 bg-stone-950 border border-amber-400/60 shadow-md text-center hover:bg-stone-900"
                >
                  <span>{item.label}</span>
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
