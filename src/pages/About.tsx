import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShieldCheck, Music, ArrowRight, BookOpen, Code2, Globe, Mail, Github, Linkedin, Twitter, Sparkles, Terminal } from 'lucide-react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { CatHeartLogo } from '../components/CatHeartLogo';
import { PopularWishesDirectory } from '../components/PopularWishesDirectory';

// ============================================================================
// Creator & Contact Profile Configuration
// Replace or customize these variables with your personal social profile URLs.
// ============================================================================
export const CREATOR_NAME = "Kisura N. Wijeweera";
export const CREATOR_ROLE = "Independent Software Developer & Designer";
export const CREATOR_LOCATION = "Sri Lanka";
export const CREATOR_EMAIL = "preciouswishes.contactus@gmail.com";
export const CREATOR_GITHUB = "https://github.com/Kisura2004";
export const CREATOR_LINKEDIN = "https://linkedin.com/in/kisura"; // Replace with your LinkedIn profile URL
export const CREATOR_TWITTER = "https://x.com/kisura"; // Replace with your X (Twitter) profile URL
export const AD_CONTACT_PHONE = "+94 783790678";

export default function About() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "name": "About PreciousWishes | Story, Architecture & Mission",
      "description": `Learn about PreciousWishes, created by independent software developer ${CREATOR_NAME}. Discover our privacy-first URL-encoded greeting card architecture, 3D envelope physics, and procedural Web Audio synthesis.`,
      "url": "https://preciouswishes.com/about"
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "name": CREATOR_NAME,
      "jobTitle": CREATOR_ROLE,
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "LK"
      },
      "url": "https://preciouswishes.com/about",
      "sameAs": [
        CREATOR_GITHUB,
        CREATOR_LINKEDIN,
        CREATOR_TWITTER
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "PreciousWishes",
      "url": "https://preciouswishes.com",
      "logo": "https://preciouswishes.com/logo.webp",
      "founder": {
        "@type": "Person",
        "name": CREATOR_NAME
      },
      "description": "Independent digital stationery platform creating free interactive greeting cards with 3D envelope physics and procedural ambient audio."
    }
  ];

  useDocumentMetadata({
    title: "About PreciousWishes: Story, Craft & Publishing Mission",
    description: `Discover PreciousWishes, built by independent developer ${CREATOR_NAME}. Enjoy 100% free, privacy-first interactive greeting cards with 3D envelope physics and ambient audio.`,
    keywords: "about preciouswishes, ecard company, digital stationery, greeting card developer, free ecard mission, Kisura N. Wijeweera",
    canonicalUrl: "https://preciouswishes.com/about",
    structuredData
  });

  const architecturePillars = [
    {
      icon: <ShieldCheck size={20} className="text-emerald-700" />,
      title: "Stateless Privacy by Design",
      desc: "Zero database storing of your private cards or recipient names. Content is serialized and compressed directly into URL hash fragments, keeping heartfelt messages strictly between you and your recipient."
    },
    {
      icon: <Code2 size={20} className="text-amber-600" />,
      title: "Three.js 3D Envelope Physics",
      desc: "Skeuomorphic folding card and wax seal unboxing simulations rendered in real-time WebGL, delivering tactile satisfaction without heavy app downloads."
    },
    {
      icon: <Music size={20} className="text-indigo-600" />,
      title: "Procedural Web Audio Synthesis",
      desc: "Our browser-native Web Audio pipeline synthesizes gentle acoustic chimes, harmonic bells, and relaxing ambient soundscapes on the fly with zero third-party audio tracking."
    },
    {
      icon: <Heart size={20} className="text-rose-600" />,
      title: "100% Free Forever",
      desc: "No monthly paywalls, no trial expirations, and no locked VIP fonts. We believe sending love across miles should always be open, instant, and accessible to everyone."
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 font-sans select-none animate-fadeIn">
      
      {/* HEADER HERO */}
      <section className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="flex items-center justify-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-800 font-bold">
          <CatHeartLogo size={15} />
          <span>Independent Digital Stationery Atelier</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-serif font-bold tracking-tight text-stone-900 leading-tight">
          About <span className="italic text-amber-700 font-light">PreciousWishes</span>
        </h1>
        <p className="text-base font-light text-stone-600 leading-relaxed">
          Restoring tactile beauty, emotional weight, and artistic craftsmanship to online greeting cards.
        </p>
      </section>

      {/* CORE STORY ARTICLE */}
      <section className="prose prose-stone max-w-none space-y-4 text-xs text-stone-700 leading-relaxed">
        <h2 className="text-xl font-serif font-bold text-stone-900">
          Our Story &amp; Creative Philosophy
        </h2>
        <p className="text-sm font-light text-stone-600 leading-relaxed">
          The physical greeting card is an ancient, cherished medium of human connection. It holds physical texture, is sealed in an envelope with anticipation, and represents deliberate, personal effort. Unfortunately, traditional web e-cards often turned this meaningful ritual into spam-heavy pages cluttered with invasive popups, tracking databases, and flat low-resolution graphics.
        </p>
        <p className="text-sm font-light text-stone-600 leading-relaxed">
          PreciousWishes was born out of a desire to restore genuine craftsmanship to online greetings. By combining high-fidelity 3D skeuomorphic envelope opening physics with gentle procedural synthesizer melodies, we created an intimate digital space that matches the warmth and emotional weight of physical delivery — delivered instantly anywhere in the world.
        </p>
      </section>

      {/* ARCHITECTURE PILLARS GRID */}
      <section className="space-y-6 border-y border-stone-200/80 py-10">
        <h3 className="text-xs font-bold text-stone-950 uppercase tracking-wider font-mono text-center sm:text-left">
          Core Architectural Principles
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {architecturePillars.map((val, idx) => (
            <div key={idx} className="space-y-3 bg-stone-50/70 p-6 border border-stone-200/80 rounded-3xl">
              <div className="h-10 w-10 rounded-2xl bg-white border border-stone-200 flex items-center justify-center shadow-xs">
                {val.icon}
              </div>
              <h4 className="text-sm font-serif font-bold text-stone-900">{val.title}</h4>
              <p className="text-xs text-stone-600 leading-relaxed font-light">{val.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SOLO CREATOR PROFILE (AUTHENTIC E-E-A-T) */}
      <section className="space-y-6">
        <div className="space-y-1">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-700">Engineering &amp; Design</span>
          <h2 className="text-2xl font-serif font-bold text-stone-900">
            About the Creator
          </h2>
          <p className="text-xs text-stone-600 font-light">
            Crafted with care as an independent software initiative.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-white border border-stone-200/90 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-100 pb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-100 via-rose-100 to-amber-200 border border-amber-300 flex items-center justify-center text-amber-900 font-serif font-bold text-xl shadow-inner shrink-0">
                KW
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-stone-950 font-serif">{CREATOR_NAME}</h3>
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    <Globe size={10} />
                    {CREATOR_LOCATION}
                  </span>
                </div>
                <p className="text-xs text-stone-600 font-mono mt-0.5">{CREATOR_ROLE}</p>
              </div>
            </div>

            {/* Social / Contact Links */}
            <div className="flex items-center gap-2 pt-2 sm:pt-0">
              <a
                href={`mailto:${CREATOR_EMAIL}`}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-medium transition cursor-pointer"
                title="Email Developer"
              >
                <Mail size={13} />
                <span>Email</span>
              </a>
              <a
                href={CREATOR_GITHUB}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-medium transition cursor-pointer"
                title="GitHub Profile"
              >
                <Github size={13} />
                <span>GitHub</span>
              </a>
              <a
                href={CREATOR_LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-medium transition cursor-pointer"
                title="LinkedIn Profile"
              >
                <Linkedin size={13} />
                <span>LinkedIn</span>
              </a>
              <a
                href={CREATOR_TWITTER}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-medium transition cursor-pointer"
                title="X / Twitter"
              >
                <Twitter size={13} />
                <span>X</span>
              </a>
            </div>
          </div>

          <div className="space-y-4 text-xs text-stone-700 leading-relaxed font-light">
            <p>
              Hi, I&apos;m <strong>{CREATOR_NAME}</strong>, an independent software developer and creative designer based in Sri Lanka. I designed and engineered PreciousWishes from the ground up to solve a problem I experienced firsthand: sending an electronic greeting card shouldn&apos;t require handing over personal contacts, registering user accounts, or bombarding loved ones with full-screen ads.
            </p>
            <p>
              To ensure complete user privacy, I engineered a <strong>client-side URL-encoded architecture</strong>. When you create a card on PreciousWishes, your message, selected background, typography, and acoustic theme are serialized and compressed into the browser URL fragment. No databases store your cards or recipient names, meaning your sentiments remain strictly peer-to-peer and mathematically private.
            </p>
            <p>
              The platform is continuously maintained with modern web technologies: React, TypeScript, Tailwind CSS, Three.js 3D rendering, and native Web Audio oscillators for procedural music synthesis.
            </p>
          </div>
        </div>
      </section>

      {/* ADVERTISING & SUSTAINABILITY DISCLOSURE */}
      <section className="p-8 rounded-3xl bg-amber-50/70 border border-amber-200/80 space-y-3 text-xs">
        <h3 className="text-base font-serif font-bold text-stone-900 flex items-center gap-2">
          <BookOpen size={18} className="text-amber-700" />
          <span>Publishing &amp; Commercial Ethics Disclosure</span>
        </h3>
        <p className="text-stone-700 font-light leading-relaxed">
          To maintain hosting infrastructure, procedural audio synthesis pipelines, and domain hosting without charging users, PreciousWishes partners with high-quality advertising networks, including <strong>Google AdSense</strong>. We enforce strict ad standards: advertisements are strictly non-intrusive, never block greeting unboxing, and never mislead our visitors. For direct brand partnerships or advertising inquiries, contact our advertising team at <a href={`tel:${AD_CONTACT_PHONE.replace(/\s+/g, '')}`} className="text-amber-800 font-semibold underline font-mono">{AD_CONTACT_PHONE}</a>.
        </p>
      </section>

      {/* POPULAR OCCASIONS & CATEGORIES DIRECTORY */}
      <PopularWishesDirectory
        title="Explore Handcrafted Card Categories & Sentiments"
        subtitle="Discover our most popular greeting cards, birthday wishes, and festival celebrations with 3D envelope physics."
        limit={8}
      />

      {/* CALL TO ACTION */}
      <section className="text-center space-y-4 pt-4">
        <h3 className="text-lg font-serif font-bold text-stone-900">Experience the Magic of Digital Stationery</h3>
        <p className="text-xs text-stone-600 font-light max-w-sm mx-auto leading-relaxed">
          Open our card studio or explore hundreds of pre-designed wishes to delight someone special today.
        </p>
        <div className="flex items-center justify-center gap-3 pt-2">
          <Link
            to="/create"
            className="inline-flex items-center gap-1.5 rounded-full bg-stone-950 text-white hover:bg-stone-900 px-6 py-3 text-xs font-bold transition shadow-xs cursor-pointer active:scale-97"
          >
            <Heart size={12} className="text-amber-300" />
            <span>Launch Card Studio</span>
          </Link>
          <Link
            to="/wishes"
            className="inline-flex items-center gap-1.5 rounded-full bg-white text-stone-800 hover:bg-stone-50 border border-stone-200 px-6 py-3 text-xs font-bold transition cursor-pointer"
          >
            <span>Browse Wishes Library</span>
            <ArrowRight size={12} />
          </Link>
        </div>
      </section>

    </div>
  );
}
