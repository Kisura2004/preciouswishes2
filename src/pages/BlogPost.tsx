import React, { useEffect, useMemo, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Calendar, Clock, ArrowLeft, ArrowRight, User, HelpCircle, ChevronDown, ChevronUp, ShieldCheck, ListOrdered, Sparkles } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogPosts';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { PopularWishesDirectory } from '../components/PopularWishesDirectory';
import { extractAndAnchorHeadings, getMatchingOccasionLink, isChristmasArticle, parseHumanDateToIso } from '../utils/articleUtils';
import { getBlogSeoTitle } from '../utils/seoMetadata';
import NotFound from './NotFound';

export default function BlogPost() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [activeFaqIdx, setActiveFaqIdx] = useState<number | null>(null);

  const post = BLOG_POSTS.find(p => p.slug === slug);

  if (!post) {
    return <NotFound />;
  }

  const isoDate = parseHumanDateToIso(post.date);
  const { htmlWithAnchors, headings } = useMemo(() => extractAndAnchorHeadings(post.content), [post.content]);
  const isHolidayGuide = isChristmasArticle(post);

  // Intercept internal href="/..." links inside dangerouslySetInnerHTML for smooth SPA navigation
  const handleArticleLinkClick = (e: React.MouseEvent<HTMLElement>) => {
    const anchor = (e.target as HTMLElement | null)?.closest('a');
    if (!anchor) return;
    const href = anchor.getAttribute('href');
    if (href && href.startsWith('/') && !href.startsWith('//')) {
      e.preventDefault();
      navigate(href);
    }
  };

  // Create complete structured schema (BlogPosting, FAQPage, BreadcrumbList) for Google Search indexing
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.description,
    "image": "https://preciouswishes.com/preview-banner.png",
    "url": `https://preciouswishes.com/blog/${post.slug}`,
    "datePublished": isoDate,
    "dateModified": isoDate,
    "inLanguage": "en-US",
    ...(post.keywords ? { "keywords": post.keywords } : {}),
    "author": {
      "@type": "Person",
      "name": post.author,
      "url": "https://preciouswishes.com/editorial-policy#author-bio"
    },
    "publisher": {
      "@type": "Organization",
      "name": "PreciousWishes",
      "url": "https://preciouswishes.com",
      "logo": {
        "@type": "ImageObject",
        "url": "https://preciouswishes.com/logo.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://preciouswishes.com/blog/${post.slug}`
    }
  };

  const faqSchema = post.faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": post.faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  } : null;

  const breadcrumbSchema = {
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
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": post.title,
        "item": `https://preciouswishes.com/blog/${post.slug}`
      }
    ]
  };

  const structuredData = [articleSchema, breadcrumbSchema, ...(faqSchema ? [faqSchema] : [])];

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

  useDocumentMetadata({
    title: getBlogSeoTitle(post.slug, post.title),
    description: post.description,
    keywords: post.keywords || `${post.category.toLowerCase()}, ${post.title.toLowerCase()}, ecard blog, digital cards, wish messages, preciouswishes guide`,
    canonicalUrl: `https://preciouswishes.com/blog/${post.slug}`,
    ogType: "article",
    structuredData
  });

  const relatedPosts = BLOG_POSTS.filter(p => post.relatedSlugs.includes(p.slug)).slice(0, 4);
  const matchingPage = getMatchingOccasionLink(post);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 font-sans animate-fadeIn">
      
      {/* BACK LINK */}
      <div className="flex justify-start">
        <Link 
          to="/blog"
          className="text-xs font-bold text-stone-500 hover:text-stone-900 inline-flex items-center gap-1.5 transition"
        >
          <ArrowLeft size={13} />
          <span>Back to Articles</span>
        </Link>
      </div>

      {/* ARTICLE HEADER */}
      <header className="space-y-5 text-left border-b border-stone-200 pb-8">
        <p className={`text-[10px] font-mono font-bold uppercase tracking-widest ${isHolidayGuide ? 'text-red-700' : 'text-amber-700'}`}>
          {post.category} Collection
        </p>
        
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extralight tracking-tight text-stone-950 font-sans leading-tight">
          {post.title}
        </h1>

        <p className="text-sm text-stone-600 font-light leading-relaxed">
          {post.description}
        </p>

        <div className="flex flex-wrap items-center gap-4 text-xs text-stone-500 font-light pt-1">
          <div className="flex items-center gap-1.5">
            <User size={13} className="text-stone-400" />
            <Link to="/editorial-policy#author-bio" className="hover:text-amber-800 underline underline-offset-2 decoration-stone-300 transition">
              {post.author}
            </Link>
          </div>
          <span className="text-stone-300">•</span>
          <div className="flex items-center gap-1.5">
            <Calendar size={13} className="text-stone-400" />
            <span>{post.date}</span>
          </div>
          <span className="text-stone-300">•</span>
          <div className="flex items-center gap-1.5">
            <Clock size={13} className="text-stone-400" />
            <span>{post.readTime}</span>
          </div>
        </div>
      </header>

      {/* SCANNABLE TABLE OF CONTENTS */}
      {headings.length >= 2 && (
        <nav
          aria-label="In this guide"
          className="rounded-2xl bg-stone-50 border border-stone-200/90 p-5 space-y-2.5"
        >
          <div className="flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-stone-500">
            <ListOrdered size={13} className="text-amber-700" />
            <span>In This Guide</span>
          </div>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-stone-700 list-decimal pl-4">
            {headings.map((h) => (
              <li key={h.id}>
                <a
                  href={`#${h.id}`}
                  className="hover:text-amber-800 hover:underline underline-offset-2 font-medium transition"
                >
                  {h.text}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      {/* RICH TEXT BODY CONTENT */}
      <article 
        onClick={handleArticleLinkClick}
        className="editorial-article max-w-none"
        dangerouslySetInnerHTML={{ __html: htmlWithAnchors }}
      />

      {/* CONTEXTUAL STUDIO CTA CARD */}
      <section className={`rounded-3xl p-6 sm:p-8 border flex flex-col sm:flex-row sm:items-center justify-between gap-5 ${
        isHolidayGuide
          ? 'bg-gradient-to-br from-red-950 via-stone-950 to-emerald-950 text-white border-red-900/60'
          : 'bg-stone-950 text-white border-stone-800'
      }`}>
        <div className="space-y-1.5 max-w-lg">
          <div className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest text-amber-300">
            <Sparkles size={12} />
            <span>{isHolidayGuide ? 'Seasonal Card Studio' : 'Zero-Signup 3D Cards'}</span>
          </div>
          <h3 className="text-lg sm:text-xl font-serif font-normal text-white">
            {isHolidayGuide
              ? 'Send a Seasonal Card in 60 Seconds'
              : 'Turn These Words Into an Interactive 3D Keepsake'}
          </h3>
          <p className="text-xs text-stone-300 font-light leading-relaxed">
            {isHolidayGuide
              ? 'Choose a New Year or seasonal design, write your own message and share a short link over WhatsApp, iMessage or SMS.'
              : 'Craft an interactive greeting card with tactile wax seals, gentle music, and instant short links. Free with zero sign-up.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 shrink-0">
          <Link
            to={isHolidayGuide ? '/templates/holidays' : '/create'}
            className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 px-5 py-2.5 text-xs font-bold transition shadow-md"
          >
            <span>{isHolidayGuide ? 'Browse Seasonal Cards' : 'Open Card Studio'}</span>
            <ArrowRight size={13} />
          </Link>
          <Link
            to={isHolidayGuide ? '/templates/holidays' : '/quick'}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white px-4 py-2.5 text-xs font-semibold transition border border-white/15"
          >
            <span>{isHolidayGuide ? 'Holiday Templates' : '10-Second Quick Wish'}</span>
          </Link>
        </div>
      </section>

      {/* EDITORIAL AUTHORSHIP & E-E-A-T INTEGRITY CARD */}
      <section className="p-6 sm:p-7 rounded-3xl bg-amber-50/70 border border-amber-200/80 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-amber-200/60 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-full bg-amber-200/80 border border-amber-300 text-stone-900 font-serif font-bold text-base flex items-center justify-center shrink-0">
              {post.author.charAt(0)}
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-amber-800 font-bold block">Authored by</span>
              <h4 className="text-sm font-bold text-stone-900 font-serif leading-tight">
                <Link to="/editorial-policy#author-bio" className="hover:text-amber-800 underline underline-offset-2 decoration-amber-300">
                  {post.author}
                </Link>
              </h4>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-stone-600 font-mono">
            <ShieldCheck size={14} className="text-emerald-700" />
            <span>Fact-Checked &amp; Reviewed</span>
          </div>
        </div>

        <p className="text-xs text-stone-600 font-light leading-relaxed">
          Written and maintained by Kisura N. Wijeweera in Sri Lanka. Articles and wishes are reviewed for clarity, cultural respect and practical usefulness before publication.
        </p>

        <div className="flex flex-wrap items-center gap-3 text-xs text-stone-500 font-mono pt-1">
          <Link to="/editorial-policy#author-bio" className="text-amber-800 font-semibold underline hover:text-amber-950">
            Author Bio &amp; Editorial Policy &rarr;
          </Link>
          <span aria-hidden="true">·</span>
          <Link to="/curation" className="text-stone-700 font-semibold underline hover:text-stone-950">
            View Curation Log &rarr;
          </Link>
          <span aria-hidden="true">·</span>
          <Link to="/create" className="text-stone-700 font-semibold underline hover:text-stone-950">
            Launch Greeting Studio &rarr;
          </Link>
        </div>
      </section>

      {/* FAQS SECTION IN INDIVIDUAL POST */}
      {post.faqs.length > 0 && (
        <section className="border-t border-stone-200 pt-10 space-y-6">
          <div className="space-y-1">
            <HelpCircle size={20} className="text-stone-400" />
            <h2 className="text-sm font-bold text-stone-950 uppercase tracking-wider font-mono">
              Article Frequently Asked Questions
            </h2>
            <p className="text-xs text-stone-500 font-light">Further insights related to this article topic:</p>
          </div>

          <div className="space-y-3.5">
            {post.faqs.map((faq, idx) => {
              const isOpen = activeFaqIdx === idx;
              return (
                <div 
                  key={idx} 
                  className="border border-stone-200 rounded-2xl bg-white hover:border-stone-300 transition overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setActiveFaqIdx(isOpen ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between text-left font-sans gap-4 cursor-pointer"
                  >
                    <h4 className="text-xs sm:text-sm font-bold text-stone-950">{faq.question}</h4>
                    <div className="text-stone-400 shrink-0">
                      {isOpen ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 border-t border-stone-100 animate-fadeIn">
                      <p className="text-xs text-stone-600 leading-relaxed font-light">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* RELATED ARTICLES SECTION */}
      {relatedPosts.length > 0 && (
        <section className="border-t border-stone-200 pt-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-stone-950 uppercase tracking-wider font-mono">
              Related articles
            </h2>
            <Link
              to={matchingPage.href}
              className="text-xs font-bold text-amber-800 hover:text-amber-950 underline underline-offset-4 inline-flex items-center gap-1"
            >
              <span>{matchingPage.label}</span>
              <ArrowRight size={11} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {relatedPosts.map((rel) => (
              <Link 
                key={rel.slug} 
                to={`/blog/${rel.slug}`}
                className="group p-5 border border-stone-200 hover:border-stone-300 bg-white rounded-2xl transition flex flex-col justify-between min-h-[145px]"
              >
                <div className="space-y-1.5">
                  <span className="text-[9px] font-mono font-bold text-stone-600 uppercase tracking-widest">{rel.category}</span>
                  <h4 className="text-xs sm:text-sm font-bold text-stone-950 group-hover:text-stone-800 leading-snug">
                    {rel.title}
                  </h4>
                </div>
                <span className="text-[11px] font-bold text-stone-950 group-hover:translate-x-1 transition-all inline-flex items-center gap-1 pt-3">
                  <span>Read Article</span>
                  <ArrowRight size={11} />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* POPULAR CARD OCCASIONS & WISHES DIRECTORY */}
      <PopularWishesDirectory
        title="Ready to Send an Interactive E-Card?"
        subtitle="Turn these etiquette guidelines into a memorable digital card with 3D folding physics and music."
        limit={8}
      />

    </div>
  );
}
