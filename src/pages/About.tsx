import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShieldCheck, Music, Star, Users, CheckCircle, ArrowRight, Award, BookOpen } from 'lucide-react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { CatHeartLogo } from '../components/CatHeartLogo';
import { PopularWishesDirectory } from '../components/PopularWishesDirectory';

export default function About() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "name": "About PreciousWishes | Story, Team & Publishing Mission",
      "description": "Learn about PreciousWishes, our editorial team, commitment to free digital stationery, 3D envelope physics, and procedural audio synthesis.",
      "url": "https://preciouswishes.com/about"
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "PreciousWishes",
      "url": "https://preciouswishes.com",
      "logo": "https://preciouswishes.com/logo.png",
      "description": "Independent digital stationery publisher creating free interactive greeting cards with 3D envelope physics and procedural ambient audio."
    }
  ];

  useDocumentMetadata({
    title: "About PreciousWishes: Our Story, Editorial Team & Mission",
    description: "Discover the craftsmanship behind PreciousWishes. Learn how our editorial board and engineers create 100% free, privacy-first interactive greeting cards for everyone.",
    keywords: "about preciouswishes, ecard company, digital stationery publisher, greeting card team, free ecard mission",
    canonicalUrl: "https://preciouswishes.com/about",
    structuredData
  });

  const team = [
    {
      name: "Elena Vasquez",
      role: "Creative Director & Lead Editor",
      bio: "Over a decade of experience in print typography and digital stationery. Elena curates our seasonal wish collections and oversees card aesthetics."
    },
    {
      name: "Liam Vance",
      role: "UX Architect & 3D Engineer",
      bio: "Specializes in WebGL, procedural animations, and skeuomorphic paper physics. Liam engineered our folding envelopes and wax seal unboxing simulations."
    },
    {
      name: "Julian Thorne",
      role: "Etiquette & Relationships Editor",
      bio: "Author and etiquette consultant focused on compassionate communication, milestone ceremonies, and wedding stationery protocols."
    },
    {
      name: "Maya Lin",
      role: "Visual Stylist & Illustrator",
      bio: "Designer behind our romantic watercolor palettes, seasonal vector stickers, and retro aesthetic greeting layouts."
    }
  ];

  const pillars = [
    {
      icon: <ShieldCheck size={20} className="text-emerald-700" />,
      title: "Privacy by Design",
      desc: "Zero database storing of your private cards or recipient names. Content is encoded directly in the URL link, keeping messages strictly between you and your recipient."
    },
    {
      icon: <Heart size={20} className="text-rose-600" />,
      title: "100% Free Forever",
      desc: "No monthly paywalls, no trial expirations, and no locked VIP fonts. We believe sending love should always be free and accessible to all."
    },
    {
      icon: <Music size={20} className="text-amber-600" />,
      title: "Procedural Audio Synthesis",
      desc: "Our Web Audio pipeline synthesizes gentle chimes, piano chords, and acoustic melodies dynamically in-browser for a calming, intimate unboxing."
    },
    {
      icon: <Award size={20} className="text-indigo-600" />,
      title: "Editorial Integrity",
      desc: "Every card template and wish guide is human-crafted, culturally respectful, and maintained with continuous weekly quality audits."
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 font-sans select-none animate-fadeIn">
      
      {/* HEADER HERO */}
      <section className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="flex items-center justify-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-800 font-bold">
          <CatHeartLogo size={15} />
          <span>Independent Digital Stationery Atelier</span>
          <span aria-hidden="true">·</span>
          <Link to="/curation" className="underline text-stone-600 hover:text-amber-800 lowercase">curation log</Link>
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
          The physical greeting card is an ancient and precious piece of human interaction. It holds physical texture, is sealed in an envelope with anticipation, and represents deliberate, offline effort. Unfortunately, early web electronic cards turned this beautiful art into spam-ridden pages full of aggressive popups, tracking databases, and low-resolution graphics.
        </p>
        <p className="text-sm font-light text-stone-600 leading-relaxed">
          PreciousWishes was born out of a simple desire to restore craftsmanship to online greetings. By combining high-fidelity 3D skeuomorphic envelope opening physics with gentle background synthesizer melodies, we create an intimate digital space that matches the emotion and weight of physical delivery — delivered instantly across the globe.
        </p>
      </section>

      {/* PILLARS GRID */}
      <section className="space-y-6 border-y border-stone-200/80 py-10">
        <h3 className="text-xs font-bold text-stone-950 uppercase tracking-wider font-mono text-center sm:text-left">
          Our Foundation Pillars
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {pillars.map((val, idx) => (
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

      {/* MEET THE EDITORIAL & DESIGN TEAM */}
      <section className="space-y-6">
        <div className="space-y-1">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-700">The People Behind the Cards</span>
          <h2 className="text-2xl font-serif font-bold text-stone-900">
            Editorial Leadership &amp; Creative Craft
          </h2>
          <p className="text-xs text-stone-500 font-light">
            Our multidisciplinary team of designers, audio synthesists, and etiquette writers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {team.map((member, idx) => (
            <div key={idx} className="p-6 rounded-3xl bg-white border border-stone-200 space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-stone-900">{member.name}</h3>
                <span className="text-[10px] font-mono text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200/60 font-semibold">
                  {member.role}
                </span>
              </div>
              <p className="text-xs text-stone-600 font-light leading-relaxed">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ADVERTISING & SUSTAINABILITY DISCLOSURE */}
      <section className="p-8 rounded-3xl bg-amber-50/70 border border-amber-200/80 space-y-3 text-xs">
        <h3 className="text-base font-serif font-bold text-stone-900 flex items-center gap-2">
          <BookOpen size={18} className="text-amber-700" />
          <span>Publishing &amp; Commercial Ethics Disclosure</span>
        </h3>
        <p className="text-stone-700 font-light leading-relaxed">
          To maintain our infrastructure, audio synthesis pipelines, and editorial staff without charging users, PreciousWishes partners with high-quality advertising networks, including <strong>Google AdSense</strong>. We enforce strict ad quality standards: advertisements are strictly non-intrusive, never block greeting unboxing, and never mislead our visitors. For direct brand partnerships or advertising inquiries, contact our advertising team at <a href="tel:+94783790678" className="text-amber-800 font-semibold underline font-mono">+94 783790678</a>. For more details on how we maintain editorial independence, read our <Link to="/editorial-policy" className="text-amber-800 font-semibold underline">Editorial Policy</Link>.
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
        <p className="text-xs text-stone-500 font-light max-w-sm mx-auto leading-relaxed">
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
