import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ShieldCheck, Heart, ArrowRight, Gift } from 'lucide-react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { PopularWishesDirectory } from '../components/PopularWishesDirectory';

export default function Pricing() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Transparent Pricing | PreciousWishes",
      "description": "Standard 3D greeting cards and Quick Wish are free with no ads. Optional Doodles use one short sponsor clip. PreciousWeddings digital wedding invitations are LKR 2,500 for up to 100 guests. More than 100 guests? Message us on WhatsApp.",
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
    title: "Pricing: Free Cards & PreciousWeddings",
    description: "Standard 3D greeting cards and Quick Wish are free with no ads. Doodles use one short sponsor clip. PreciousWeddings invites are LKR 2,500 for up to 100 guests.",
    keywords: "free greeting cards, free e cards no subscription, free wish maker, no paywall ecard generator, free birthday card online",
    canonicalUrl: "https://preciouswishes.com/pricing",
    noindex: true,
    structuredData
  });

  const comparisonRows = [
    {
      feature: "Cost Per Greeting Card",
      precious: "Standard cards free ($0.00); Doodles via short sponsor clip; Weddings LKR 2,500 for up to 100 guests",
      competitorApp: "$4.99/month or $1.99/card",
      paperCard: "$4.50 to $8.00 per card"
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
      precious: "Stored only for private noindex share link; never sold",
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
          Transparent Pricing. <br />
          <span className="italic font-light text-amber-700">Free Cards &amp; Bespoke Weddings.</span>
        </h1>
        <p className="text-sm font-light text-stone-600 leading-relaxed max-w-xl mx-auto">
          Standard 3D greeting cards and Quick Wish are free with zero sign-up and no ads. Doodles use a short sponsor clip per draft, and bespoke PreciousWeddings invitations are LKR 2,500 for up to 100 guests. More than 100 guests? Message us on WhatsApp.
        </p>
      </div>

      {/* 3-TIER MODEL SHOWCASE */}
      <div className="rounded-3xl border-2 border-stone-900 bg-[#fffdfa] p-8 sm:p-12 shadow-md relative overflow-hidden">
        <div className="absolute top-0 right-0 bg-stone-900 text-amber-300 px-6 py-1.5 rounded-bl-2xl text-[10px] font-mono font-bold uppercase tracking-widest flex items-center gap-1.5">
          <Gift size={12} />
          <span>3-Tier Model</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
              Free Cards, Doodles &amp; PreciousWeddings
            </h2>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-extralight tracking-tight text-stone-950 font-serif">$0</span>
              <span className="text-xs text-stone-500 font-mono font-bold uppercase">/ Standard 3D Cards &amp; Quick Wish</span>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed font-light">
              Standard 3D greeting cards and Quick Wish are free with zero sign-up and no ads. Doodles use a short sponsor clip per draft. Bespoke PreciousWeddings digital wedding invitations are LKR 2,500 for up to 100 guests. More than 100 guests? Message us on WhatsApp.
            </p>

            <div className="pt-2 flex flex-wrap gap-2">
              <Link
                to="/create"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-stone-950 hover:bg-stone-850 text-white text-xs font-bold transition shadow-sm active:scale-98 cursor-pointer"
              >
                <Gift size={14} className="text-amber-300" />
                <span>Open Card Studio Now</span>
                <ArrowRight size={13} />
              </Link>
              <Link
                to="/weddings"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-stone-300 bg-white hover:bg-stone-50 text-stone-900 text-xs font-bold transition cursor-pointer"
              >
                <span>PreciousWeddings (LKR 2,500)</span>
              </Link>
            </div>
          </div>

          <div className="space-y-3 bg-white p-6 rounded-2xl border border-stone-200">
            <h3 className="text-xs font-bold text-stone-900 uppercase font-mono tracking-wider">
              Clear Plan Breakdown:
            </h3>
            <ul className="space-y-2.5 text-xs text-stone-700 font-light">
              <li className="flex items-center gap-2">
                <Check size={14} className="text-emerald-600 shrink-0" />
                <span><strong>Standard 3D Cards &amp; Quick Wish:</strong> Free with zero sign-up and no ads</span>
              </li>
              <li className="flex items-center gap-2">
                <Check size={14} className="text-emerald-600 shrink-0" />
                <span><strong>Doodles:</strong> Free to draw, unlocked via a short sponsor clip per draft</span>
              </li>
              <li className="flex items-center gap-2">
                <Check size={14} className="text-emerald-600 shrink-0" />
                <span><strong>PreciousWeddings:</strong> LKR 2,500 for up to 100 guests. More than 100 guests? Message us on WhatsApp.</span>
              </li>
              <li className="flex items-center gap-2">
                <Check size={14} className="text-emerald-600 shrink-0" />
                <span>Interactive 3D envelope unboxing &amp; wax seal break animations</span>
              </li>
              <li className="flex items-center gap-2">
                <Check size={14} className="text-emerald-600 shrink-0" />
                <span>Procedural audio chimes + instant shareable links via WhatsApp &amp; SMS</span>
              </li>
              <li className="flex items-center gap-2">
                <Check size={14} className="text-emerald-600 shrink-0" />
                <span>Shared card data stored solely to render private noindex share links, and never sold</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* HOW WE KEEP IT FREE (COMMERCIAL TRANSPARENCY & ADSENSE) */}
      <section className="rounded-3xl bg-amber-50/60 border border-amber-200/80 p-8 space-y-4 text-xs leading-relaxed">
        <h3 className="text-base font-serif font-bold text-stone-900 flex items-center gap-2">
          <Heart size={18} className="text-amber-700" />
          <span>How Does PreciousWishes Support Free Cards?</span>
        </h3>
        <p className="text-stone-700 font-light">
          Standard 3D greeting cards and Quick Wish are free with no ads and zero sign-up. Optional Doodles use one short sponsor clip per draft, and bespoke PreciousWeddings digital wedding websites on <Link to="/weddings" className="text-amber-800 underline font-medium">/weddings</Link> are LKR 2,500 for up to 100 guests. More than 100 guests? Message us on WhatsApp.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="p-4 rounded-2xl bg-white border border-amber-200/60 space-y-2">
            <h4 className="font-bold text-stone-900 text-xs">Optional Sponsor Unlock on Doodles</h4>
            <p className="text-stone-600 font-light text-[11px] leading-relaxed">
              Standard templates, wedding pages, and opened greeting cards stay ad-free. Optional third-party sponsor ads appear only when you choose to unlock and share Doodles.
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
              No. Sending standard digital greeting cards is free and ad-free for personal use. Optional Doodles remain free through a short third-party sponsor unlock per doodle draft.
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
