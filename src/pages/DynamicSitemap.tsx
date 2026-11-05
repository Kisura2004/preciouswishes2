import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  FileCode, 
  Copy, 
  Check, 
  Download, 
  Search, 
  Filter, 
  ExternalLink, 
  RefreshCw, 
  Sparkles,
  Layers,
  ArrowRight
} from 'lucide-react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { generateSitemapData, SitemapRouteEntry } from '../utils/sitemapCore';
import { CatHeartLogo } from '../components/CatHeartLogo';

export default function DynamicSitemap() {
  const [copied, setCopied] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'visual' | 'xml'>('visual');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [refreshKey, setRefreshKey] = useState<number>(0);

  // Dynamic Base URL Resolution
  const baseUrl = typeof window !== 'undefined' ? window.location.origin : 'https://preciouswishes.com';

  // Compute live sitemap data
  const sitemapData = useMemo(() => {
    return generateSitemapData({ baseUrl });
  }, [baseUrl, refreshKey]);

  // Document metadata for search bots and crawlers
  useDocumentMetadata({
    title: "Dynamic XML Sitemap & Search Engine Index | PreciousWishes",
    description: "Complete dynamic XML sitemap indexing all interactive e-card routes, festival wishes, card templates, and editorial blog posts for Google Search and web crawlers.",
    keywords: "sitemap.xml, dynamic sitemap, e-card routes, blog sitemap, google index, preciouswishes sitemap"
  });

  // Extract unique categories
  const categories = useMemo(() => {
    const set = new Set<string>();
    sitemapData.routes.forEach(r => {
      if (r.category) set.add(r.category);
    });
    return Array.from(set);
  }, [sitemapData]);

  // Filtered routes for the visual browser
  const filteredRoutes = useMemo(() => {
    return sitemapData.routes.filter(r => {
      const matchesCategory = selectedCategory === 'all' || r.category === selectedCategory;
      if (!searchQuery.trim()) return matchesCategory;

      const q = searchQuery.toLowerCase().trim();
      const text = `${r.path} ${r.loc} ${r.category || ''} ${r.changefreq} ${r.priority}`.toLowerCase();
      return matchesCategory && text.includes(q);
    });
  }, [sitemapData, selectedCategory, searchQuery]);

  // Copy raw XML to clipboard
  const handleCopyXml = () => {
    navigator.clipboard.writeText(sitemapData.xml).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    });
  };

  // Download sitemap.xml file
  const handleDownloadXml = () => {
    const blob = new Blob([sitemapData.xml], { type: 'application/xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'sitemap.xml';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-stone-900 py-10 px-4 sm:px-6 lg:px-10 font-sans select-none animate-fadeIn">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* HEADER BAR */}
        <div className="bg-white border border-stone-200/80 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-stone-100 pb-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5 text-xs text-stone-500 font-mono uppercase tracking-wider">
                <FileCode size={16} className="text-amber-600" />
                <span>Search Engine Crawling & Discovery</span>
                <span aria-hidden="true">·</span>
                <span>Sitemap Protocol 0.9</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 tracking-tight">
                Dynamic XML Sitemap Generator
              </h1>
              <p className="text-xs sm:text-sm text-stone-600 font-light max-w-2xl leading-relaxed">
                Real-time automated sitemap indexing all dynamic e-card routes, seasonal festival pages, custom card templates, and editorial blog articles. Updated automatically as new routes and publications are registered.
              </p>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleCopyXml}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold transition cursor-pointer shadow-xs active:scale-95"
              >
                {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                <span>{copied ? 'XML Copied!' : 'Copy Raw XML'}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadXml}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-bold transition cursor-pointer shadow-xs active:scale-95"
              >
                <Download size={14} />
                <span>Download sitemap.xml</span>
              </button>

              <button
                type="button"
                onClick={() => setRefreshKey(k => k + 1)}
                title="Rescan active routes"
                className="p-2.5 rounded-xl border border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-600 transition cursor-pointer"
              >
                <RefreshCw size={14} />
              </button>
            </div>
          </div>

          {/* KEY METRICS SUMMARY */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-stone-50/80 border border-stone-200/60 rounded-2xl p-4">
              <span className="text-[11px] font-mono text-stone-500 uppercase tracking-wider block">Total Indexable URLs</span>
              <span className="text-2xl font-serif font-bold text-stone-900 mt-1 block">{sitemapData.urlCount}</span>
            </div>
            <div className="bg-stone-50/80 border border-stone-200/60 rounded-2xl p-4">
              <span className="text-[11px] font-mono text-stone-500 uppercase tracking-wider block">E-Card & Festival Pages</span>
              <span className="text-2xl font-serif font-bold text-amber-700 mt-1 block">
                {sitemapData.routes.filter(r => r.category === 'e-card-generators' || r.category === 'card-category-landing').length}
              </span>
            </div>
            <div className="bg-stone-50/80 border border-stone-200/60 rounded-2xl p-4">
              <span className="text-[11px] font-mono text-stone-500 uppercase tracking-wider block">Template Categories</span>
              <span className="text-2xl font-serif font-bold text-stone-900 mt-1 block">
                {sitemapData.routes.filter(r => r.category === 'template-categories').length}
              </span>
            </div>
            <div className="bg-stone-50/80 border border-stone-200/60 rounded-2xl p-4">
              <span className="text-[11px] font-mono text-stone-500 uppercase tracking-wider block">Editorial Blog Articles</span>
              <span className="text-2xl font-serif font-bold text-stone-900 mt-1 block">
                {sitemapData.routes.filter(r => r.category === 'blog-posts').length}
              </span>
            </div>
          </div>

          {/* VIEW TOGGLE TABS */}
          <div className="flex items-center gap-1 bg-stone-100/90 p-1 rounded-xl w-fit">
            <button
              type="button"
              onClick={() => setActiveTab('visual')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                activeTab === 'visual'
                  ? 'bg-white text-stone-950 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Interactive Route Browser
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('xml')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'xml'
                  ? 'bg-white text-stone-950 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <FileCode size={13} />
              <span>Raw XML Stream</span>
            </button>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* TAB 1: INTERACTIVE ROUTE BROWSER                                          */}
        {/* ========================================================================= */}
        {activeTab === 'visual' && (
          <div className="bg-white border border-stone-200/80 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
            
            {/* Search & Category Filter Controls */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              {/* Search Box */}
              <div className="relative flex-1 max-w-md">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
                  <Search size={15} />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter routes (e.g. /deepawali, /blog, /templates, diwali)..."
                  className="w-full pl-9 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-stone-400 focus:bg-white transition"
                />
              </div>

              {/* Category Segmented Buttons */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
                <span className="text-stone-400 font-mono text-[11px] pr-1 shrink-0 flex items-center gap-1">
                  <Filter size={12} />
                  <span>Category:</span>
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer shrink-0 ${
                    selectedCategory === 'all'
                      ? 'bg-stone-900 text-white'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  All ({sitemapData.urlCount})
                </button>
                {categories.map(cat => {
                  const count = sitemapData.routes.filter(r => r.category === cat).length;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer shrink-0 ${
                        selectedCategory === cat
                          ? 'bg-stone-900 text-white'
                          : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                      }`}
                    >
                      {cat.replace('-', ' ')} ({count})
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Routes Table */}
            <div className="overflow-x-auto rounded-2xl border border-stone-200">
              <table className="w-full text-left text-xs">
                <thead className="bg-stone-50 border-b border-stone-200 text-stone-500 font-mono text-[11px] uppercase tracking-wider">
                  <tr>
                    <th className="py-3 px-4">Priority</th>
                    <th className="py-3 px-4">Route Path & Location</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Frequency</th>
                    <th className="py-3 px-4">Last Modified</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {filteredRoutes.map((route) => {
                    const isHighPriority = route.priority >= 0.95;
                    return (
                      <tr key={route.path} className="hover:bg-amber-50/40 transition">
                        {/* Priority Badge */}
                        <td className="py-3 px-4 font-mono font-bold">
                          <span className={`inline-block px-2 py-0.5 rounded text-[11px] ${
                            isHighPriority 
                              ? 'bg-amber-100 text-amber-900 border border-amber-300/60' 
                              : 'bg-stone-100 text-stone-700'
                          }`}>
                            {route.priority.toFixed(2)}
                          </span>
                        </td>

                        {/* URL / Path */}
                        <td className="py-3 px-4">
                          <div className="font-mono font-semibold text-stone-900">
                            {route.path}
                          </div>
                          <div className="text-[10px] text-stone-400 font-mono truncate max-w-md">
                            {route.loc}
                          </div>
                        </td>

                        {/* Category */}
                        <td className="py-3 px-4">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-stone-600">
                            {route.category || 'general'}
                          </span>
                        </td>

                        {/* Change Frequency */}
                        <td className="py-3 px-4 font-mono text-stone-500">
                          {route.changefreq}
                        </td>

                        {/* Last Modified */}
                        <td className="py-3 px-4 font-mono text-stone-400 text-[11px]">
                          {route.lastmod}
                        </td>

                        {/* Direct Link */}
                        <td className="py-3 px-4 text-right">
                          <Link
                            to={route.path}
                            className="inline-flex items-center gap-1 text-stone-600 hover:text-amber-700 font-semibold transition"
                          >
                            <span>Visit</span>
                            <ArrowRight size={12} />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="text-right text-[11px] text-stone-400 font-mono">
              Displaying {filteredRoutes.length} of {sitemapData.urlCount} total routes
            </div>

          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: RAW XML CODE STREAM                                                */}
        {/* ========================================================================= */}
        {activeTab === 'xml' && (
          <div className="bg-stone-950 text-stone-200 border border-stone-800 rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <div className="flex items-center gap-2 text-xs font-mono text-amber-400">
                <FileCode size={14} />
                <span>XML Payload (application/xml)</span>
                <span className="text-stone-500">·</span>
                <span className="text-stone-400">{sitemapData.urlCount} URLs</span>
              </div>
              <button
                type="button"
                onClick={handleCopyXml}
                className="px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
              >
                {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                <span>{copied ? 'Copied' : 'Copy XML'}</span>
              </button>
            </div>

            <pre className="text-[11px] font-mono leading-relaxed overflow-x-auto p-4 bg-black/60 rounded-2xl max-h-[600px] overflow-y-auto text-amber-200/90 scrollbar-thin">
              {sitemapData.xml}
            </pre>
          </div>
        )}

      </div>
    </div>
  );
}
