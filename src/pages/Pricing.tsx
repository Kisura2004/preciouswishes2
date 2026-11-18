import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Star, ShieldCheck, Heart, HelpCircle, ArrowRight, Zap, Gift } from 'lucide-react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { PopularWishesDirectory } from '../components/PopularWishesDirectory';

export default function Pricing() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "100% Free Forever Platform Guarantee | PreciousWishes",
      "description": "PreciousWishes is completely free with no hidden fees, no subscriptions, and no paywalls. Learn how we keep digital greeting cards free for everyone.",
      "url": "https://preciouswishes.com/pricing"
    },
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "PreciousWishes Card Maker",
      "applicationCategory": "LifestyleApplication",
      "operatingSystem": "All",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      }
    }
  ];

  useDocumentMetadata({
    title: "Free Forever Platform: No Subscriptions or Paywalls | PreciousWishes",
    description: "PreciousWishes is a free digital greeting card generator. Unlimited custom cards, 3D envelope physics, procedural audio, and instant sharing with zero fees.",
    keywords: "free greeting cards, free e cards no subscription, free wish maker, no paywall ecard generator, free birthday card online",
    canonicalUrl: "https://preciouswishes.com/pricing",
    structuredData
  });

  const comparisonRows = [
    {
      feature: "Cost Per Greeting Card",
      precious: "100% Free Forever ($0.00)",
      competitorApp: "$4.99/month or $1.99/card",
      paperCard: "$4.50 – $8.00 per card"
    },
    {
      feature: "Account Registration",
      precious: "None (Zero sign-up required)",
      competitorApp: "Mandatory email & password",
      paperCard: "None"
    },
    {
      feature: "Hidden Fees & Upsells",
      precious: "Zero hidden fees or paywalls",
      competitorApp: "Premium fonts & music locked",
      paperCard: "Postage stamp + envelope extra"
    },
    {
      feature: "Watermarks on Shared Cards",
      precious: "Clean & watermark-free",
      competitorApp: "Branded watermark on free tier",
      paperCard: "Manufacturer branding on back"
    },
    {
      feature: "3D Envelope & Wax Seal Unboxing",
      precious: "Included on all cards",
      competitorApp: "Flat static image or GIF only",
      paperCard: "Physical paper tear"
    },
    {
      feature: "Interactive Music & Soundtracks",
      precious: "Synthesized audio & custom MP3s",
      competitorApp: "Limited or locked behind VIP tier",
      paperCard: "Completely silent"
    },
    {
      feature: "Delivery Speed",
      precious: "Instant (< 1s via Short Link)",
      competitorApp: "Email queues or recipient app install",
      paperCard: "3 to 7 days postal transit"
    },
    {
      feature: "Data Privacy & Tracking",
      precious: "Zero card data stored on server",
      competitorApp: "Email marketed to third parties",
      paperCard: "Private offline delivery"
    }
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 font-sans select-none animate-fadeIn">
      
      {/* HEADER SECTION */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-mono font-bold uppercase tracking-wider">
          <ShieldCheck size={12} className="text-emerald-600" />
          <span>Our Transparency Commitment</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-serif font-bold text-stone-900 tracking-tight leading-tight">
          100% Free Forever. <br />
          <span className="italic font-light text-amber-700">Zero Hidden Fees.</span>
        </h1>
        <p className="text-sm font-light text-stone-600 leading-relaxed max-w-xl mx-auto">
          We believe genuine human connection and thoughtful well-wishes should never be trapped behind paywalls, subscription models, or monthly billing traps.
        </p>
      </div>

      {/* CORE 100% FREE CARD SHOWCASE */}
      <div className="rounded-3xl border-2 border-stone-900 bg-[#fffdfa] p-8 sm:p-12 shadow-md relative overflow-hidden">
        <div className="absolute top-0 right-0 bg-stone-900 text-amber-300 px-6 py-1.5 rounded-bl-2xl text-[10px] font-mono font-bold uppercase tracking-widest flex items-center gap-1.5">
          <Gift size={12} />
          <span>Forever Free Guarantee</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
              The Complete PreciousWishes Studio
            </h2>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-extralight tracking-tight text-stone-950 font-serif">$0</span>
              <span className="text-xs text-stone-500 font-mono font-bold uppercase">/ Unlimited Use Always</span>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed font-light">
              Every tool, template, sticker, synthesized soundtrack, and 3D folding physics mode is unlocked for all users. No tier restrictions. No trial expirations.
            </p>

            <div className="pt-2">
              <Link
                to="/create"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-stone-950 hover:bg-stone-850 text-white text-xs font-bold transition shadow-sm active:scale-98 cursor-pointer"
              >
                <Gift size={14} className="text-amber-300" />
                <span>Open Card Studio Now</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          <div className="space-y-3 bg-white p-6 rounded-2xl border border-stone-200">
            <h3 className="text-xs font-bold text-stone-900 uppercase font-mono tracking-wider">
              Everything Included Without Cost:
            </h3>
            <ul className="space-y-2.5 text-xs text-stone-700 font-light">
              <li className="flex items-center gap-2">
                <Check size={14} className="text-emerald-600 shrink-0" />
                <span>Unlimited personalized greeting cards &amp; wishes</span>
              </li>
              <li className="flex items-center gap-2">
                <Check size={14} className="text-emerald-600 shrink-0" />
                <span>Full access to all occasions (Birthday, Halloween, Christmas, Weddings)</span>
              </li>
              <li className="flex items-center gap-2">
                <Check size={14} className="text-emerald-600 shrink-0" />
                <span>Interactive 3D envelope unboxing &amp; wax seal break animations</span>
              </li>
              <li className="flex items-center gap-2">
                <Check size={14} className="text-emerald-600 shrink-0" />
                <span>Procedural audio chimes + custom MP3 music uploads</span>
              </li>
              <li className="flex items-center gap-2">
                <Check size={14} className="text-emerald-600 shrink-0" />
                <span>Instant shareable links via WhatsApp, SMS, or Social Media</span>
              </li>
              <li className="flex items-center gap-2">
                <Check size={14} className="text-emerald-600 shrink-0" />
                <span>Stateless client privacy — zero card messages saved on servers</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* HOW WE KEEP IT FREE (COMMERCIAL TRANSPARENCY & ADSENSE) */}
      <section className="rounded-3xl bg-amber-50/60 border border-amber-200/80 p-8 space-y-4 text-xs leading-relaxed">
        <h3 className="text-base font-serif font-bold text-stone-900 flex items-center gap-2">
          <Heart size={18} className="text-amber-700" />
          <span>How Does PreciousWishes Stay 100% Free?</span>
        </h3>
        <p className="text-stone-700 font-light">
          Running high-performance web servers, hosting 3D graphics rendering, and maintaining procedural Web Audio pipelines costs money. Rather than charging users subscription fees or demanding credit cards for every card sent, we support our operating costs through:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="p-4 rounded-2xl bg-white border border-amber-200/60 space-y-2">
            <h4 className="font-bold text-stone-900 text-xs">Non-Intrusive Banner Advertising</h4>
            <p className="text-stone-600 font-light text-[11px] leading-relaxed">
              We partner with trusted, industry-standard ad networks like <strong>Google AdSense</strong> to display tasteful, non-intrusive advertisements on editorial articles and browsing pages. We never use popup takeovers, deceptive redirect loops, or forced video walls.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-amber-200/60 space-y-2">
            <h4 className="font-bold text-stone-900 text-xs">Direct Digital Stationery Architecture</h4>
            <p className="text-stone-600 font-light text-[11px] leading-relaxed">
              Because our card generator uses modern client-side URL compression rather than expensive multi-gigabyte cloud media databases, our infrastructure stays lean, efficient, lightning-fast, and environmentally friendly.
            </p>
          </div>
        </div>
      </section>

      {/* DETAILED COMPARISON TABLE */}
      <section className="space-y-4">
        <div className="text-center space-y-1">
          <h2 className="text-2xl font-serif font-bold text-stone-900">
            PreciousWishes vs. Traditional Greeting Cards
          </h2>
          <p className="text-xs text-stone-500 font-light">
            Compare our modern digital experience against paid subscription apps and physical paper cards.
          </p>
        </div>

        <div className="overflow-x-auto rounded-3xl border border-stone-200 bg-white shadow-xs">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-stone-200 bg-stone-50/80 text-[11px] font-mono uppercase tracking-wider text-stone-500">
                <th className="py-3.5 px-4">Feature / Metric</th>
                <th className="py-3.5 px-4 font-bold text-amber-800 bg-amber-50/60">PreciousWishes</th>
                <th className="py-3.5 px-4">Other E-Card Apps</th>
                <th className="py-3.5 px-4">Physical Store Paper</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-150 text-stone-600 font-light">
              {comparisonRows.map((row, idx) => (
                <tr key={idx} className="hover:bg-stone-50/50 transition">
                  <td className="py-3.5 px-4 font-medium text-stone-900 font-sans">{row.feature}</td>
                  <td className="py-3.5 px-4 font-bold text-emerald-800 bg-amber-50/30 font-sans">{row.precious}</td>
                  <td className="py-3.5 px-4 text-stone-500">{row.competitorApp}</td>
                  <td className="py-3.5 px-4 text-stone-500">{row.paperCard}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS */}
      <section className="space-y-4">
        <h2 className="text-2xl font-serif font-bold text-stone-900 text-center">
          Pricing &amp; Cost FAQ
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-5 rounded-2xl bg-white border border-stone-200 space-y-1.5">
            <h4 className="font-bold text-stone-900">Will PreciousWishes ever start charging?</h4>
            <p className="text-stone-600 font-light leading-relaxed">
              No. Our core promise is that sending thoughtful digital cards is free for personal use. We remain sustained through non-intrusive Google AdSense advertising.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-stone-200 space-y-1.5">
            <h4 className="font-bold text-stone-900">Are there limits on how many cards I can send?</h4>
            <p className="text-stone-600 font-light leading-relaxed">
              There are zero daily or monthly quotas. You can create as many cards as you wish for birthdays, weddings, anniversaries, and holidays.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-stone-200 space-y-1.5">
            <h4 className="font-bold text-stone-900">Does my recipient have to pay to open my card?</h4>
            <p className="text-stone-600 font-light leading-relaxed">
              Never! When your recipient clicks your shareable link, the interactive 3D envelope opens instantly in their browser with music and zero fees or downloads.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-stone-200 space-y-1.5">
            <h4 className="font-bold text-stone-900">Can I use cards for business or coworkers?</h4>
            <p className="text-stone-600 font-light leading-relaxed">
              Yes! You can design congratulations, thank-you, or farewell cards for colleagues, clients, or teams at no cost.
            </p>
          </div>
        </div>
      </section>

      {/* POPULAR OCCASIONS & CATEGORIES DIRECTORY */}
      <PopularWishesDirectory
        title="Ready to Create Your Free Greeting Card?"
        subtitle="Enjoy zero paywalls forever. Choose from our popular card categories below to begin designing:"
        limit={8}
      />

    </div>
  );
}
