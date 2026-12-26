import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Calendar, Clock, ArrowRight, Sparkles } from 'lucide-react';
import { BLOG_POSTS, BlogPost } from '../data/blogPosts';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { PopularWishesDirectory } from '../components/PopularWishesDirectory';
import { isChristmasArticle, parseHumanDateToIso } from '../utils/articleUtils';

type BlogFilterKey = 'all' | 'christmas' | 'birthdays' | 'etiquette' | 'guides';

const BLOG_FILTERS: { key: BlogFilterKey; label: string; matches: (p: BlogPost) => boolean }[] = [
  { key: 'all', label: 'All Articles', matches: () => true },
  { key: 'christmas', label: 'Christmas & Holidays', matches: (p) => isChristmasArticle(p) },
  {
    key: 'birthdays',
    label: 'Birthdays & Celebrations',
    matches: (p) => /birthday|celebration|wedding|anniversary|girlfriend/i.test(`${p.category} ${p.slug}`),
  },
  {
    key: 'etiquette',
    label: 'Etiquette & Care',
    matches: (p) => /etiquette|support|workplace|friendship|gratitude|communication|culture|essay/i.test(`${p.category} ${p.slug}`),
  },
  {
    key: 'guides',
    label: 'Craft & Audio',
    matches: (p) => /practical|music|sustainability/i.test(`${p.category} ${p.slug}`),
  },
];

export default function Blog() {
  const [activeFilter, setActiveFilter] = useState<BlogFilterKey>('all');
  useEffect(() => {
    const sel = 'link[rel="alternate"][type="application/rss+xml"]';
    if (!document.querySelector(sel)) {
      const link = document.createElement('link');
      link.rel = 'alternate';
      link.type = 'application/rss+xml';
      link.title = 'PreciousWishes Blog';
      link.href = 'https://preciouswishes.com/rss.xml';
      document.head.appendChild(link);
    }
  }, []);
  const activeMatcher = BLOG_FILTERS.find((f) => f.key === activeFilter)?.matches || (() => true);
  const visibleBlogPosts = BLOG_POSTS.filter(activeMatcher);

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      "name": "The PreciousWishes Blog",
      "description": "Read creative insights, Christmas card wording guides, sentiment etiquette, and digital stationery tutorials authored by Kisura N. Wijeweera.",
      "url": "https://preciouswishes.com/blog",
      "blogPost": BLOG_POSTS.map(post => ({
        "@type": "BlogPosting",
        "headline": post.title,
        "description": post.description,
        "url": `https://preciouswishes.com/blog/${post.slug}`,
        "datePublished": parseHumanDateToIso(post.date),
        "author": {
          "@type": "Person",
          "name": post.author
        }
      }))
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://preciouswishes.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Blog",
          "item": "https://preciouswishes.com/blog"
        }
      ]
    }
  ];

  useDocumentMetadata({
    title: "PreciousWishes Blog: Wishes & Stories",
    description: "Read stories, seasonal writing inspiration, birthday messages, and digital card etiquette on the PreciousWishes blog. Explore our latest guides today!",
    keywords: "christmas card wishes guide, ecard blog, holiday greeting card etiquette, birthday wishes guide, how to write card wish, digital ecard tips",
    canonicalUrl: "https://preciouswishes.com/blog",
    structuredData
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 font-sans animate-fadeIn">
      
      {/* HEADER */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-3 py-1 text-[9px] font-mono font-bold uppercase tracking-widest text-stone-600 border border-stone-200/60">
          <BookOpen size={10} className="text-amber-700" />
          <span>PreciousWishes Blog &amp; Holiday Stories</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extralight tracking-tight text-stone-900 leading-tight font-sans">
          The PreciousWishes <span className="font-serif italic font-light text-stone-950">Blog</span>
        </h1>
        <p className="text-sm font-light text-stone-600 leading-relaxed">
          Practical wording frameworks, Christmas stationery craftsmanship, sound design notes, and modern greeting etiquette written by real humans.
        </p>
      </div>

      {/* TOPIC FILTER PILLS */}
      <div className="flex flex-wrap items-center justify-center gap-2" role="tablist" aria-label="Filter articles by topic">
        {BLOG_FILTERS.map((filter) => {
          const isSelected = activeFilter === filter.key;
          return (
            <button
              key={filter.key}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveFilter(filter.key)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer border ${
                isSelected
                  ? filter.key === 'christmas'
                    ? 'bg-red-800 text-white border-red-900 shadow-xs'
                    : 'bg-stone-900 text-white border-stone-900 shadow-xs'
                  : 'bg-white text-stone-600 border-stone-200 hover:border-stone-300 hover:text-stone-900'
              }`}
            >
              {filter.key === 'christmas' && <Sparkles size={11} className={isSelected ? 'text-amber-300' : 'text-red-700'} />}
              <span>{filter.label}</span>
            </button>
          );
        })}
      </div>

      {/* ARTICLES GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        {visibleBlogPosts.map((post) => {
          const isHoliday = isChristmasArticle(post);
          return (
            <article 
              key={post.slug} 
              className="group border border-stone-200 rounded-3xl bg-white p-6 flex flex-col justify-between items-start transition-all duration-200 hover:border-stone-300 hover:shadow-[0_12px_30px_rgba(0,0,0,0.03)] min-h-[275px] h-full"
            >
              <div className="space-y-3.5 w-full">
                {/* Meta row */}
                <div className="flex flex-wrap items-center gap-2.5 text-[10px] font-mono text-stone-500">
                  <span className={`px-2.5 py-0.5 rounded-full font-bold uppercase border ${
                    isHoliday
                      ? 'bg-red-50 border-red-200 text-red-800'
                      : 'bg-stone-100 border-stone-200 text-stone-700'
                  }`}>
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={10} />
                    <span>{post.date}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={10} />
                    <span>{post.readTime}</span>
                  </span>
                </div>

                <div className="space-y-2">
                  <h2 className="text-lg font-bold text-stone-950 group-hover:text-stone-800 transition duration-150 font-serif leading-snug">
                    <Link to={`/blog/${post.slug}`} className="hover:underline underline-offset-4 decoration-stone-300">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="text-xs text-stone-600 font-light leading-relaxed line-clamp-3">
                    {post.description}
                  </p>
                </div>
              </div>

              <div className="w-full pt-4 mt-5 border-t border-stone-100 flex items-center justify-between">
                <span className="text-[11px] text-stone-500 font-light italic">By {post.author.split(',')[0]}</span>
                
                <Link
                  to={`/blog/${post.slug}`}
                  className="text-xs font-bold text-stone-950 inline-flex items-center gap-1 hover:gap-1.5 transition-all duration-150"
                >
                  <span>Read Full Article</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      {/* POPULAR OCCASIONS & INTERNAL LINKING */}
      <PopularWishesDirectory
        title="Popular Greeting Card Occasions & Digital Keepsakes"
        subtitle="Bring our etiquette insights to life with free 3D folding greeting cards and ambient music."
        limit={8}
      />

    </div>
  );
}
