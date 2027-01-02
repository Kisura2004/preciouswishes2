import React from 'react';
import { Link } from 'react-router-dom';
import { useSiteConfig } from '../context/SiteConfigContext';
import { CatHeartLogo } from './CatHeartLogo';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { siteConfig } = useSiteConfig();
  const siteName = siteConfig?.branding?.siteName || 'PreciousWishes';

  const exploreLinks = [
    { label: 'Templates Gallery', path: '/templates' },
    { label: 'Doodles', path: '/doodles' },
    { label: 'Quick Wish Maker', path: '/quick' },
    { label: 'Card Design Studio', path: '/create' },
    { label: 'Wishes Library', path: '/wishes' },
    { label: 'Sinhala Wishes', path: '/wishes/sinhala' },
    { label: 'Tamil Wishes', path: '/wishes/tamil' },
  ];

  const occasionLinks = [
    { label: 'Birthday Cards', path: '/templates/birthday' },
    { label: 'Wedding Invitations', path: '/weddings' },
    { label: 'Anniversary Wishes', path: '/templates/anniversary' },
    { label: 'Seasonal Cards', path: '/templates/holidays' },
    { label: 'Congratulations', path: '/templates/congratulations' },
    { label: 'Thank You Notes', path: '/templates/thank-you' },
    { label: 'Get Well Soon', path: '/templates/get-well' },
  ];

  const companyLinks = [
    { label: 'About', path: '/about' },
    { label: 'Blog', path: '/blog' },
    { label: 'Editorial Policy', path: '/editorial-policy' },
    { label: 'FAQ', path: '/faq' },
    { label: 'Contact', path: '/contact' },
    { label: 'Privacy Policy', path: '/privacy-policy' },
  ];

  return (
    <footer className="border-t border-stone-200 bg-stone-50 py-10 text-stone-600 font-sans select-none">
      <div className="mx-auto w-full max-w-[1700px] px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="space-y-3 lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2.5 group">
              <CatHeartLogo size={32} />
              <span className="text-lg font-serif font-bold text-stone-900 group-hover:text-amber-700 transition-colors">
                {siteName}
              </span>
            </Link>
            <p className="text-xs text-stone-500 font-light leading-relaxed max-w-sm">
              Handcrafted 3D digital greeting cards and Quick Wish are free with zero sign-up. Doodles unlock via a short sponsor clip, and PreciousWeddings offers bespoke digital wedding invitations.
            </p>
          </div>

          <nav aria-label="Explore Cards" className="space-y-2.5">
            <h3 className="text-[10px] uppercase font-bold tracking-widest text-stone-900 font-mono">
              Explore
            </h3>
            <ul className="space-y-1.5 text-xs">
              {exploreLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-stone-600 hover:text-stone-950 hover:underline transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Popular Occasions" className="space-y-2.5">
            <h3 className="text-[10px] uppercase font-bold tracking-widest text-stone-900 font-mono">
              Occasions
            </h3>
            <ul className="space-y-1.5 text-xs">
              {occasionLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-stone-600 hover:text-stone-950 hover:underline transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company and Legal" className="space-y-2.5">
            <h3 className="text-[10px] uppercase font-bold tracking-widest text-stone-900 font-mono">
              Company
            </h3>
            <ul className="space-y-1.5 text-xs">
              {companyLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-stone-600 hover:text-stone-950 hover:underline transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-8 pt-6 border-t border-stone-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-stone-500 font-light">
          <p>
            © {currentYear} {siteName}. All rights reserved.
            <span className="sr-only">Platform Architecture &amp; Development by Kisura N. Wijeweera</span>
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/contact" className="hover:text-stone-900 transition">Contact</Link>
            <Link to="/privacy-policy" className="hover:text-stone-900 transition">Privacy</Link>
            <Link to="/terms-of-service" className="hover:text-stone-900 transition">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
