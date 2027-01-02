import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShieldCheck, Music, ArrowRight, BookOpen, Code2, Globe, Mail, Github } from 'lucide-react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { CatHeartLogo } from '../components/CatHeartLogo';
import { PopularWishesDirectory } from '../components/PopularWishesDirectory';

// ============================================================================
// Creator & Contact Profile Configuration
// ============================================================================
export const CREATOR_NAME = "Kisura N. Wijeweera";
export const CREATOR_ROLE = "Independent Software Developer & Designer";
export const CREATOR_CITY = "[KISURA: add your city]";
export const CREATOR_LOCATION = "Sri Lanka";
export const CREATOR_EMAIL = "hello@preciouswishes.com";
export const CREATOR_GITHUB = "https://github.com/Kisura2004";
export const AD_CONTACT_PHONE = "+94 78 379 0678";
export const WHATSAPP_URL = "https://wa.me/94783790678";

export default function About() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "name": "About PreciousWishes | Story, Architecture & Mission",
      "description": `Learn about PreciousWishes, created by independent software developer ${CREATOR_NAME}. Discover our zero-signup digital greeting card studio, 3D wax-seal envelope physics, short shareable links, and procedural Web Audio synthesis.`,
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
        CREATOR_GITHUB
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
    title: "About Our Free Digital Card Studio",
    description: "Learn about PreciousWishes and our mission to craft privacy-first 3D digital cards with music for everyone. Explore our story and make a card today!",
    keywords: "about preciouswishes, ecard company, digital stationery, greeting card developer, free ecard mission, Kisura N. Wijeweera",
    canonicalUrl: "https://preciouswishes.com/about",
    structuredData
  });

  const architecturePillars = [
    {
      icon: <ShieldCheck size={20} className="text-emerald-700" />,
      title: "Zero-Signup Privacy Architecture",
      desc: "Zero user accounts, emails, or personal tracking profiles required. Private cards share via non-indexed short links (/c/) or stateless URL hashes, keeping messages strictly between sender and recipient."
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
      title: "Transparent 3-Tier Access",
      desc: "Standard 3D greeting cards, Quick Wish and Doodles are free with zero sign-up. PreciousWeddings offers bespoke digital wedding invitations at LKR 2,500 for up to 100 guests. More than 100 guests? Message us on WhatsApp."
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
          PreciousWishes was born out of a desire to restore genuine craftsmanship to online greetings. By combining high-fidelity 3D skeuomorphic envelope opening physics with gentle procedural synthesizer melodies, we created an intimate digital space that matches the warmth and emotional weight of physical delivery, delivered instantly anywhere in the world.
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
      <section id="creator" className="space-y-6 scroll-mt-24">
        <div className="space-y-1">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-700">Engineering &amp; Design</span>
          <h2 className="text-2xl font-serif font-bold text-stone-900">
            About the Creator
          </h2>
          <p className="text-xs text-stone-600 font-light">
            Built and maintained independently from Sri Lanka.
          </p>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-stone-200/90 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-100 pb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-100 via-rose-100 to-amber-200 border border-amber-300 flex items-center justify-center text-amber-900 font-serif font-bold text-xl shadow-inner shrink-0">
                KW
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-bold text-stone-950 font-serif">{CREATOR_NAME}</h3>
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    <Globe size={10} />
                    {CREATOR_CITY}, {CREATOR_LOCATION}
                  </span>
                </div>
                <p className="text-xs text-stone-600 font-mono mt-0.5">{CREATOR_ROLE}</p>
              </div>
            </div>

            {/* Social / Contact Links */}
            <div className="flex flex-wrap items-center gap-2 pt-2 sm:pt-0">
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
            </div>
          </div>

          <div className="space-y-5 text-sm text-stone-700 leading-relaxed font-light">
            <div className="space-y-2">
              <h3 className="text-base font-serif font-bold text-stone-900">Who runs PreciousWishes</h3>
              <p>
                My name is <strong>{CREATOR_NAME}</strong>, and I am an independent software developer and designer living in {CREATOR_CITY}, {CREATOR_LOCATION}. PreciousWishes is a solo project. There is no large agency, investor board or separate editorial department behind it. I design the card layouts, write the code, publish the articles, test the mobile experience and answer reader messages myself.
              </p>
              <p>
                [KISURA: add 2 or 3 sentences about your background, what you study or work on, and what led you to build web tools.]
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-base font-serif font-bold text-stone-900">Why I built it</h3>
              <p>
                Sending a greeting card online often felt frustrating. Many card sites asked people to register an account, hand over contact lists or click through noisy popups just to say happy birthday or thank you. PreciousWishes started as a simpler alternative where anyone can open the page, write a genuine note, pick a thoughtful design and share a private link on WhatsApp, iMessage or SMS within a minute.
              </p>
              <p>
                [KISURA: add your story here about the first card, person or moment that inspired PreciousWishes.]
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-base font-serif font-bold text-stone-900">How templates and articles are made</h3>
              <p>
                Every card template is built directly in code using React, TypeScript, Tailwind CSS and custom SVG and CSS styling. The envelope opening motion uses real-time 3D rendering with Three.js, and the chimes and background melodies are generated in the browser with the Web Audio API rather than heavy external audio trackers. Before a new card goes live, I check how the typography, margins, contrast and buttons look on narrow phones and wider desktop screens.
              </p>
              <p>
                The articles and wording guides in the blog are written from scratch by me. That includes English wishes alongside Sri Lankan occasion pages in Sinhala and Tamil, such as Avurudu, Vesak and Thai Pongal notes. I aim for plain, warm language that reads like something a real person would actually send to family or a friend. [KISURA: add anything about how you draft or double-check Sinhala, Tamil or English wording.]
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-base font-serif font-bold text-stone-900">How sharing and privacy work</h3>
              <p>
                You do not need an account, password or email address to make or open a standard card. When you finish a card, PreciousWishes creates a short, unlisted <code>/c/</code> link. Shared card pages carry <code>noindex, nofollow</code> instructions in both HTML meta tags and HTTP headers so search engines keep personal notes out of public results. Legacy URL-encoded links also continue working directly in the browser.
              </p>
              <p>
                Shared card data is stored solely to render your private link and is never sold. There are no ads on shared card pages, and PreciousWeddings invitations on <code>/weddings</code> remain ad-free. Public browsing pages may show Google AdSense ads to help cover hosting and keep the card studio free for everyone. You can read the full details on our <Link to="/privacy-policy" className="text-amber-800 font-semibold underline">Privacy Policy</Link> page.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-base font-serif font-bold text-stone-900">How to get in touch</h3>
              <p>
                If you spot a bug, want to suggest a template or language, need help with a PreciousWeddings invitation or have a privacy question, you can email me directly at <a href={`mailto:${CREATOR_EMAIL}`} className="text-amber-800 font-semibold underline">{CREATOR_EMAIL}</a>, message me on WhatsApp at <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-amber-800 font-semibold underline font-mono">{AD_CONTACT_PHONE}</a>, or find my public work on <a href={CREATOR_GITHUB} target="_blank" rel="noopener noreferrer" className="text-amber-800 font-semibold underline">GitHub</a>. You can also visit the <Link to="/contact" className="text-amber-800 font-semibold underline">Contact page</Link> for more details.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ADVERTISING & SUSTAINABILITY DISCLOSURE */}
      <section className="p-6 sm:p-8 rounded-3xl bg-amber-50/70 border border-amber-200/80 space-y-3 text-xs">
        <h3 className="text-base font-serif font-bold text-stone-900 flex items-center gap-2">
          <BookOpen size={18} className="text-amber-700" />
          <span>Publishing &amp; Commercial Ethics Disclosure</span>
        </h3>
        <p className="text-stone-700 font-light leading-relaxed">
          There are no ads on shared card pages, and PreciousWeddings invitations on <code>/weddings</code> remain ad-free. Public pages may display Google AdSense ads to support the free tools. Advertisers have no say over card designs, wishes or articles. For direct partnership or advertising questions, reach me directly at <a href={`mailto:${CREATOR_EMAIL}`} className="text-amber-800 font-semibold underline">{CREATOR_EMAIL}</a> or on WhatsApp at <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-amber-800 font-semibold underline font-mono">{AD_CONTACT_PHONE}</a>.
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
