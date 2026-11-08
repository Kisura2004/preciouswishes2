import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Heart, ShieldCheck, BookOpen, ExternalLink } from 'lucide-react';
import { useSiteConfig } from '../context/SiteConfigContext';
import { CatHeartLogo } from './CatHeartLogo';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { siteConfig } = useSiteConfig();
  const siteName = siteConfig?.branding?.siteName || 'PreciousWishes';

  const isWishCardEnabled = siteConfig?.features?.interactiveWishCardEnabled !== false;
  const isHalloweenEnabled = siteConfig?.features?.halloweenWishCardEnabled !== false;
  const isDeepawaliEnabled = siteConfig?.features?.deepawaliWishCardEnabled !== false;

  const toolsLinks = [
    { label: 'Greeting Card Studio', path: '/create' },
    { label: 'Wishes & Messages Library', path: '/wishes' },
    { label: 'Greeting Card Generator', path: '/greeting-card-generator' },
    { label: 'Birthday Card Generator', path: '/birthday-card-generator' },
    { label: 'Congratulations Card Generator', path: '/congratulations-card-generator' },
    { label: 'Free Online Wish Maker', path: '/wish-generator' },
    { label: 'Card Templates Gallery', path: '/templates' },
  ];

  const editorialLinks = [
    { label: 'Our Story & Design Craft', path: '/about' },
    { label: 'Editorial & Quality Policy', path: '/editorial-policy' },
    { label: 'Curation & Updates Log', path: '/curation' },
    { label: 'Greeting Card Blog & Guides', path: '/blog' },
    { label: 'Free Platform Guarantee', path: '/pricing' },
    { label: 'Frequently Asked Questions', path: '/faq' },
    { label: 'Contact & Support Desk', path: '/contact' },
    { label: 'Dynamic XML Sitemap', path: '/sitemap.xml' },
  ];

  const occasionLinks = [
    ...(isDeepawaliEnabled ? [{ label: 'Deepawali & Diwali Cards', path: '/deepawali-card' }] : []),
    ...(isHalloweenEnabled ? [{ label: 'Halloween Greeting Cards', path: '/halloween-card' }] : []),
    ...(isWishCardEnabled ? [{ label: 'Holiday & Christmas Wishes', path: '/wish' }] : []),
    { label: 'Birthday Cards & Wishes', path: '/templates/birthday' },
    { label: 'Wedding & Anniversary Cards', path: '/templates/wedding' },
    { label: 'Thank You Cards', path: '/templates/thankyou' },
    { label: 'Get Well Soon Cards', path: '/templates/getwell' },
    { label: 'Congratulations Cards', path: '/templates/congratulations' },
  ];

  return (
    <footer className="border-t border-stone-200 bg-stone-50 py-14 text-stone-600 font-sans">
      <div className="mx-auto w-full max-w-[1700px] px-4 sm:px-6 lg:px-10 xl:px-14">
        
        {/* 4-COLUMN MAIN FOOTER DIRECTORY */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          
          {/* Brand & Publisher Mission */}
          <div className="space-y-4 lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5">
              <CatHeartLogo size={36} />
              <span className="text-xl font-serif font-bold text-stone-900 block leading-tight">
                {siteName}
              </span>
            </Link>
            <p className="text-xs text-stone-600 font-light leading-relaxed max-w-sm">
              PreciousWishes is an independent digital stationery publisher dedicated to authentic human connection. We provide free personalized greeting cards with 3D envelope physics, procedural audio synthesis, and zero server-side message storing.
            </p>
            <div className="space-y-2 pt-1">
              <div className="flex items-center gap-1.5 text-[11px] text-emerald-800 bg-emerald-50 border border-emerald-200/80 rounded-xl px-3 py-2 max-w-sm">
                <ShieldCheck size={14} className="shrink-0 text-emerald-600" />
                <span>Zero Data Storage: Personal card messages remain strictly client-side.</span>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-amber-800 bg-amber-50 border border-amber-200/80 rounded-xl px-3 py-2 max-w-sm">
                <Heart size={14} className="shrink-0 text-amber-600" />
                <span>Free Platform Guarantee: Supported by non-intrusive advertising.</span>
              </div>
            </div>
          </div>

          {/* Column 2: Free Card Generators */}
          <div className="space-y-3">
            <h4 className="text-[10px] uppercase font-bold tracking-widest text-stone-950 font-mono">Card Tools</h4>
            <ul className="space-y-2.5 text-xs">
              {toolsLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-stone-600 hover:text-stone-950 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Occasions & Seasons */}
          <div className="space-y-3">
            <h4 className="text-[10px] uppercase font-bold tracking-widest text-stone-950 font-mono">Occasions</h4>
            <ul className="space-y-2.5 text-xs">
              {occasionLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-stone-600 hover:text-stone-950 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Editorial & Standards */}
          <div className="space-y-3">
            <h4 className="text-[10px] uppercase font-bold tracking-widest text-stone-950 font-mono">About &amp; Standards</h4>
            <ul className="space-y-2.5 text-xs">
              {editorialLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-stone-600 hover:text-stone-950 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* BOTTOM LEGAL & COMPLIANCE BAR */}
        <div className="mt-12 pt-8 border-t border-stone-200 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-stone-500 font-light">
          <p>
            © {currentYear} PreciousWishes Digital Publishing. All rights reserved.
            {/* Developer Credit Metadata */}
            <span className="sr-only">Platform Architecture &amp; Development by Kisura N. Wijeweera</span>
          </p>
          <div className="flex flex-wrap items-center gap-5 text-[11px]">
            <Link to="/privacy-policy" className="hover:text-stone-900 underline">Privacy Policy &amp; Cookies</Link>
            <Link to="/terms-of-service" className="hover:text-stone-900 underline">Terms of Service</Link>
            <Link to="/editorial-policy" className="hover:text-stone-900 underline">Editorial Standards</Link>
            <Link to="/curation" className="hover:text-stone-900 underline">Curation Log</Link>
            <Link to="/pricing" className="hover:text-stone-900 underline">Free Platform Guarantee</Link>
            <Link to="/contact" className="hover:text-stone-900 underline">Contact Support</Link>
            <a href="/googlec2e2e0415fd16888.html" className="hover:text-stone-900" target="_blank" rel="noreferrer">Google Verification</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
