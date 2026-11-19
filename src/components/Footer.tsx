import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShieldCheck, Sparkles, Send, Award, CheckCircle } from 'lucide-react';
import { useSiteConfig } from '../context/SiteConfigContext';
import { CatHeartLogo } from './CatHeartLogo';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { siteConfig } = useSiteConfig();
  const siteName = siteConfig?.branding?.siteName || 'PreciousWishes';

  // 1. Core Category & Occasion Pages (Top 12)
  const coreOccasionPages = [
    { label: 'Birthday Cards & Wishes', path: '/templates/birthday', title: 'Send custom birthday cards with 3D envelope physics' },
    { label: 'Congratulations & Graduation Cards', path: '/templates/congratulations', title: 'Celebrate milestones, graduations, and career victories' },
    { label: 'Wedding & Romance Keepsakes', path: '/templates/wedding', title: 'Romantic keepsake cards for weddings and vows' },
    { label: 'Anniversary Keepsake Cards', path: '/templates/anniversary', title: 'Honor wedding anniversaries and relationship milestones' },
    { label: 'Cheer Up a Friend & Sunshine Hugs', path: '/cheerup-a-friend', title: 'Send warm encouragement and virtual hugs across the miles' },
    { label: 'Christmas & Holiday Season Cards', path: '/christmas-card', title: 'Festive Christmas greeting cards with golden bells and music' },
    { label: 'Deepawali & Diwali Festival Cards', path: '/diwali-card', title: 'Traditional Diwali greeting cards with flickering diyas' },
    { label: 'Thank You & Appreciation Notes', path: '/templates/thankyou', title: 'Heartfelt thank you cards for mentors, friends, and helpers' },
    { label: 'Get Well Soon & Healing Wishes', path: '/templates/getwell', title: 'Quiet restorative comfort and get well soon wishes' },
    { label: 'Sympathy & Condolence Cards', path: '/templates/sympathy', title: 'Empathetic sympathy messages and condolence stationery' },
    { label: 'Good Luck & Daily Encouragement', path: '/good-luck-wishes', title: 'Inspiring good luck cards for interviews, exams, and competitions' },
    { label: "Mother's Day Greeting Cards", path: '/templates/mothersday', title: "Sweet celebration cards for Mother's Day" },
  ];

  // 2. High-Intent Card Generator Hubs
  const generatorTools = [
    { label: 'Free Online Wish Maker', path: '/wish-generator', title: 'Generate shareable digital wishes online in seconds' },
    { label: 'Birthday Card Generator', path: '/birthday-card-generator', title: 'Instant birthday card generator with music and confetti' },
    { label: 'Congratulations Card Generator', path: '/congratulations-card-generator', title: 'Create congratulations e-cards for achievements' },
    { label: 'Cheer People & Sunshine Wishes', path: '/cheer-people', title: 'Lift spirits and send virtual sunshine to loved ones' },
    { label: 'Wish Friends Online', path: '/wish-friends', title: 'Send daily love and friendship wishes across the miles' },
    { label: '5-Second Quick Wish Creator', path: '/quick', title: 'Fastest 3D gift box and wish creator online' },
    { label: 'Card Design Studio Atelier', path: '/create', title: 'Visual typography and drag-and-drop greeting card editor' },
    { label: 'Aesthetic Templates Gallery', path: '/templates', title: 'Browse 50+ aesthetic greeting card templates' },
    { label: 'Curated Wishes & Quotes Library', path: '/wishes', title: 'Over 200+ human-written messages, sentiments, and literary quotes' },
  ];

  // 3. Trust & Google E-E-A-T Editorial Standards
  const trustAndLegalLinks = [
    { label: 'Our Story & Design Craft', path: '/about', title: 'Learn about our human-centered stationery publisher' },
    { label: 'Contact & Support Desk', path: '/contact', title: 'Get in touch with our design editors and support team' },
    { label: 'Privacy Policy & Data Sovereignty', path: '/privacy-policy', title: 'Strict zero-server message storage policy' },
    { label: 'Terms of Service', path: '/terms-of-service', title: 'Platform terms, fair usage, and guarantees' },
    { label: 'Editorial & Fact-Checking Policy', path: '/editorial-policy', title: 'Our human curation and quality review standards' },
    { label: 'Monthly Curation Log', path: '/curation', title: 'Changelog of handcrafted card templates and wishes' },
    { label: '100% Free Platform Guarantee', path: '/pricing', title: 'Why PreciousWishes is forever free without paywalls' },
    { label: 'Frequently Asked Questions (FAQ)', path: '/faq', title: 'Answers about card sharing, music, and envelope physics' },
    { label: 'Greeting Card Blog & Guides', path: '/blog', title: 'Guides on card writing etiquette and design' },
    { label: 'Dynamic XML Sitemap', path: '/sitemap.xml', title: 'Complete crawlable directory of all pages' },
  ];

  return (
    <footer className="border-t border-stone-200 bg-stone-50 py-14 text-stone-600 font-sans select-none">
      <div className="mx-auto w-full max-w-[1700px] px-4 sm:px-6 lg:px-10 xl:px-14">
        
        {/* 4-COLUMN MAIN FOOTER DIRECTORY */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          
          {/* Brand & Publisher Mission */}
          <div className="space-y-4 lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 group">
              <CatHeartLogo size={36} />
              <span className="text-xl font-serif font-bold text-stone-900 block leading-tight group-hover:text-amber-700 transition-colors">
                {siteName}
              </span>
            </Link>
            <p className="text-xs text-stone-600 font-light leading-relaxed max-w-sm">
              PreciousWishes is an independent digital stationery publisher dedicated to authentic human connection. We craft free personalized greeting cards featuring 3D folding envelopes, procedural acoustic soundscapes, and zero server-side message storing.
            </p>
            <div className="space-y-2 pt-1">
              <div className="flex items-center gap-2 text-[11px] text-emerald-800 bg-emerald-50 border border-emerald-200/80 rounded-xl px-3 py-2 max-w-sm">
                <ShieldCheck size={15} className="shrink-0 text-emerald-600" />
                <span>Zero Server Data Storage: Card sentiments remain strictly in URL parameters.</span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-amber-800 bg-amber-50 border border-amber-200/80 rounded-xl px-3 py-2 max-w-sm">
                <Heart size={15} className="shrink-0 text-amber-600" />
                <span>Free Platform Guarantee: Zero subscriptions, hidden paywalls, or accounts.</span>
              </div>
            </div>
          </div>

          {/* Column 2: Top Core Occasions (Crawlable Hub) */}
          <nav aria-label="Core Greeting Card Occasions" className="space-y-3">
            <h3 className="text-[10px] uppercase font-bold tracking-widest text-stone-950 font-mono">
              Top Occasions &amp; Cards
            </h3>
            <ul className="space-y-2 text-xs">
              {coreOccasionPages.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    title={link.title}
                    className="text-stone-600 hover:text-stone-950 hover:underline transition-colors block py-0.5"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3: Free Card Generators & Tools */}
          <nav aria-label="Free Card Tools and Generators" className="space-y-3">
            <h3 className="text-[10px] uppercase font-bold tracking-widest text-stone-950 font-mono">
              Card Tools &amp; Generators
            </h3>
            <ul className="space-y-2 text-xs">
              {generatorTools.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    title={link.title}
                    className="text-stone-600 hover:text-stone-950 hover:underline transition-colors block py-0.5"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 4: About, Trust & E-E-A-T Standards */}
          <nav aria-label="About, Trust and Standards" className="space-y-3">
            <h3 className="text-[10px] uppercase font-bold tracking-widest text-stone-950 font-mono">
              About &amp; Trust Signals
            </h3>
            <ul className="space-y-2 text-xs">
              {trustAndLegalLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    title={link.title}
                    className="text-stone-600 hover:text-stone-950 hover:underline transition-colors block py-0.5"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

        </div>

        {/* BOTTOM LEGAL & COMPLIANCE BAR */}
        <div className="mt-12 pt-8 border-t border-stone-200 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-stone-500 font-light">
          <p>
            © {currentYear} PreciousWishes Digital Publishing. All rights reserved.
            {/* Developer Credit Metadata */}
            <span className="sr-only">Platform Architecture &amp; Development by Kisura N. Wijeweera</span>
          </p>
          <div className="flex flex-wrap items-center gap-4 text-[11px]">
            <Link to="/about" className="hover:text-stone-900 underline font-medium">About Us</Link>
            <Link to="/contact" className="hover:text-stone-900 underline font-medium">Contact Support</Link>
            <a href="tel:+94783790678" className="hover:text-stone-900 underline font-medium font-mono">Ads: +94 783790678</a>
            <Link to="/privacy-policy" className="hover:text-stone-900 underline font-medium">Privacy Policy</Link>
            <Link to="/terms-of-service" className="hover:text-stone-900 underline">Terms of Service</Link>
            <Link to="/editorial-policy" className="hover:text-stone-900 underline">Editorial Policy</Link>
            <Link to="/pricing" className="hover:text-stone-900 underline">Free Guarantee</Link>
            <a href="/googlec2e2e0415fd16888.html" className="hover:text-stone-900" target="_blank" rel="noreferrer">Google Verification</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
