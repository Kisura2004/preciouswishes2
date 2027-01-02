import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, ArrowRight } from 'lucide-react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import {
  SINHALA_WISHES,
  SINHALA_WISH_GROUPS,
  TAMIL_WISHES,
  TAMIL_WISH_GROUPS,
  RegionalWishGroup,
  RegionalWishItem,
} from '../data/regionalWishes';

interface RegionalWishesProps {
  lang: 'si' | 'ta';
}

const CONFIG = {
  si: {
    path: '/wishes/sinhala',
    title: 'Sinhala Wishes for Avurudu, Vesak and Birthdays',
    heading: 'Sinhala Wishes for Avurudu, Vesak and Birthdays',
    subtitle:
      'Natural Sinhala greetings written in Sinhala script for Avurudu, Vesak, birthdays, weddings and thank you notes, each with a short English meaning underneath.',
    metaDescription:
      'Browse 42 Sinhala wishes in Sinhala script for Avurudu, Vesak, birthdays, weddings and thank you notes, with English meanings and instant card links.',
    keywords:
      'Sinhala wishes, Avurudu wishes Sinhala, Vesak wishes Sinhala, Sinhala birthday wishes, Sinhala wedding wishes, Sinhala thank you messages',
    groups: SINHALA_WISH_GROUPS,
    items: SINHALA_WISHES,
    otherHub: { path: '/wishes/tamil', label: 'Tamil Wishes Hub' },
    fontClass: 'font-sans',
    langAttr: 'si',
    copyLabel: 'Copy',
    copiedLabel: 'Copied',
    sendLabel: 'Send this as a card',
    guidanceHeading: 'Notes on Avurudu, Vesak and Addressing Elders in Sinhala',
    guidanceIntro:
      'Choosing the right tone in Sinhala matters, especially when writing to parents, grandparents, teachers or neighbours. Use the sections below as a guide while you pick or adapt a message.',
    guidanceSections: [
      {
        title: 'Avurudu (Sinhala and Tamil New Year)',
        text: '[KISURA: write 100 to 150 words on Avurudu greeting traditions in Sinhala, such as timing around the Nekath, offering betel leaves (bulath) to elders, and which wishes fit family versus friends.]',
      },
      {
        title: 'Vesak',
        text: '[KISURA: write 100 to 150 words on respectful Vesak wishes in Sinhala, keeping the tone calm and thoughtful, and what phrases feel natural for family, temples and colleagues.]',
      },
      {
        title: 'Thai Pongal and shared Sri Lankan festivals',
        text: '[KISURA: write 60 to 100 words on sending warm Thai Pongal wishes to Tamil friends and neighbours in Sri Lanka with sincerity and respect.]',
      },
      {
        title: 'How to address elders politely',
        text: '[KISURA: write 100 to 150 words on respectful Sinhala forms of address for parents, grandparents, aunts, uncles and teachers, and how younger friends greet each other differently.]',
      },
    ],
  },
  ta: {
    path: '/wishes/tamil',
    title: 'Tamil Wishes for Pongal, New Year and Birthdays',
    heading: 'Tamil Wishes for Pongal, New Year and Birthdays',
    subtitle:
      'Natural Tamil greetings written in Tamil script for Thai Pongal, Tamil New Year, birthdays and weddings, each with a short English meaning underneath.',
    metaDescription:
      'Browse 40 Tamil wishes in Tamil script for Thai Pongal, Tamil New Year, birthdays and weddings, with English meanings and instant card links.',
    keywords:
      'Tamil wishes, Thai Pongal wishes Tamil, Tamil New Year wishes, Tamil birthday wishes, Tamil wedding wishes',
    groups: TAMIL_WISH_GROUPS,
    items: TAMIL_WISHES,
    otherHub: { path: '/wishes/sinhala', label: 'Sinhala Wishes Hub' },
    fontClass: 'font-sans',
    langAttr: 'ta',
    copyLabel: 'Copy',
    copiedLabel: 'Copied',
    sendLabel: 'Send this as a card',
    guidanceHeading: 'Notes on Pongal, Tamil New Year and Addressing Elders in Tamil',
    guidanceIntro:
      'Tone and respect matter deeply in Tamil greetings, particularly when writing to elders, parents, teachers or family abroad. Use these notes to choose wording that fits the occasion and relationship.',
    guidanceSections: [
      {
        title: 'Thai Pongal',
        text: '[KISURA: write 100 to 150 words on Thai Pongal traditions and natural Tamil wishes for harvest, gratitude and family peace, and how to adapt them for friends and colleagues.]',
      },
      {
        title: 'Tamil New Year (Puthandu) and Avurudu',
        text: '[KISURA: write 100 to 150 words on Tamil New Year wishes, greeting relatives in Sri Lanka or abroad, and respectful phrases for shared April celebrations.]',
      },
      {
        title: 'Vesak greetings to Buddhist friends and neighbours',
        text: '[KISURA: write 60 to 100 words on sharing thoughtful, peaceful Vesak wishes across communities in Sri Lanka.]',
      },
      {
        title: 'How to address elders politely',
        text: '[KISURA: write 100 to 150 words on respectful Tamil forms of address such as adding proper honorifics and plural pronouns for parents, grandparents, aunts, uncles and teachers.]',
      },
    ],
  },
} as const;

export default function RegionalWishes({ lang }: RegionalWishesProps) {
  const cfg = CONFIG[lang];
  const [activeGroup, setActiveGroup] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const prevLang = document.documentElement.lang;
    document.documentElement.lang = cfg.langAttr;
    return () => {
      document.documentElement.lang = prevLang || 'en';
    };
  }, [cfg.langAttr]);

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `${cfg.title} | PreciousWishes`,
      description: cfg.metaDescription,
      inLanguage: cfg.langAttr,
      url: `https://preciouswishes.com${cfg.path}`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://preciouswishes.com/' },
        { '@type': 'ListItem', position: 2, name: 'Wishes', item: 'https://preciouswishes.com/wishes' },
        { '@type': 'ListItem', position: 3, name: cfg.title, item: `https://preciouswishes.com${cfg.path}` },
      ],
    },
  ];

  useDocumentMetadata({
    title: cfg.title,
    description: cfg.metaDescription,
    keywords: cfg.keywords,
    canonicalUrl: `https://preciouswishes.com${cfg.path}`,
    structuredData,
  });

  const visibleGroups = useMemo<Array<{ group: RegionalWishGroup; wishes: RegionalWishItem[] }>>(() => {
    return cfg.groups
      .filter((g) => activeGroup === 'all' || g.id === activeGroup)
      .map((group) => ({
        group,
        wishes: cfg.items.filter((w) => w.occasion === group.id),
      }));
  }, [cfg, activeGroup]);

  const handleCopy = (item: RegionalWishItem) => {
    navigator.clipboard.writeText(item.text).then(() => {
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  return (
    <div lang={cfg.langAttr} className={`max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 ${cfg.fontClass}`}>
      <header className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-stone-600">
          <Link to="/wishes" className="hover:text-stone-950 underline underline-offset-4">
            English Wishes Hub
          </Link>
          <span aria-hidden="true" className="text-stone-300">·</span>
          <Link to={cfg.otherHub.path} className="hover:text-stone-950 underline underline-offset-4">
            {cfg.otherHub.label}
          </Link>
        </div>
        <h1 className="text-3xl sm:text-5xl font-serif font-medium text-stone-950 leading-tight">
          {cfg.heading}
        </h1>
        <p className="text-sm sm:text-base text-stone-600 font-light leading-relaxed">
          {cfg.subtitle}
        </p>
      </header>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setActiveGroup('all')}
          className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer border ${
            activeGroup === 'all'
              ? 'bg-stone-900 text-white border-stone-900'
              : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-100'
          }`}
        >
          All ({cfg.items.length})
        </button>
        {cfg.groups.map((group) => (
          <button
            key={group.id}
            type="button"
            onClick={() => setActiveGroup(group.id)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer border ${
              activeGroup === group.id
                ? 'bg-stone-900 text-white border-stone-900'
                : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-100'
            }`}
          >
            {group.englishLabel}
          </button>
        ))}
      </div>

      <div className="space-y-12">
        {visibleGroups.map(({ group, wishes }) => (
          <section key={group.id} id={group.id} className="space-y-5">
            <div className="border-b border-stone-200 pb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-2xl font-serif font-medium text-stone-950">
                {group.englishLabel}
              </h2>
              <span className="text-base text-stone-600" lang={cfg.langAttr}>
                {group.label}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {wishes.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl bg-white border border-stone-200 p-5 flex flex-col justify-between gap-4 hover:border-amber-400 transition"
                >
                  <div className="space-y-2">
                    <p
                      lang={cfg.langAttr}
                      className="text-base sm:text-lg text-stone-950 leading-relaxed font-normal"
                    >
                      {item.text}
                    </p>
                    <p lang="en" className="text-xs text-stone-600 leading-relaxed">
                      {item.english}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-stone-100 flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy(item)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold transition cursor-pointer"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check size={13} className="text-emerald-700" />
                          <span className="text-emerald-800">{cfg.copiedLabel}</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} className="text-stone-600" />
                          <span>{cfg.copyLabel}</span>
                        </>
                      )}
                    </button>

                    <Link
                      to={`/create?msg=${encodeURIComponent(item.text)}&occ=${encodeURIComponent(item.createOccasion)}&lang=${cfg.langAttr}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold transition"
                    >
                      <span>{cfg.sendLabel}</span>
                      <ArrowRight size={12} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* CULTURAL GUIDANCE & ADDRESSING ELDERS (300 TO 500 WORD SECTION WITH PLACEHOLDERS) */}
      <section lang="en" className="rounded-3xl bg-amber-50/60 border border-amber-200/80 p-6 sm:p-8 space-y-5">
        <div className="border-b border-amber-200/80 pb-3 space-y-1">
          <h2 className="text-xl sm:text-2xl font-serif font-medium text-stone-950">
            {cfg.guidanceHeading}
          </h2>
          <p className="text-xs sm:text-sm text-stone-700 font-light leading-relaxed">
            {cfg.guidanceIntro}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {cfg.guidanceSections.map((sec) => (
            <div key={sec.title} className="rounded-2xl bg-white border border-amber-200/70 p-4 space-y-1.5">
              <h3 className="text-sm font-serif font-bold text-stone-900">{sec.title}</h3>
              <p className="text-xs text-stone-700 leading-relaxed font-light">{sec.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
