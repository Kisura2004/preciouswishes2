import React from 'react';
import { Shield, Lock, Globe, FileText, ExternalLink } from 'lucide-react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';

export default function PrivacyPolicy() {
  const lastUpdated = "December 21, 2026";
  const effectiveDate = "January 1, 2026";

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Privacy Policy | PreciousWishes",
      "description": "Comprehensive privacy policy for PreciousWishes, detailing zero data storage of personal cards, optional Handwritten Card third-party ad disclosures, GDPR, and CCPA compliance.",
      "url": "https://preciouswishes.com/privacy-policy"
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://preciouswishes.com/" },
        { "@type": "ListItem", "position": 2, "name": "Privacy Policy", "item": "https://preciouswishes.com/privacy-policy" }
      ]
    }
  ];

  useDocumentMetadata({
    title: "Privacy Policy & Cookie Disclosures",
    description: "Read the PreciousWishes Privacy Policy. Standard cards are ad-free, with clear third-party disclosures for optional Handwritten Cards, GDPR, and CCPA.",
    keywords: "privacy policy, zero data collection, third-party ad disclosures, gdpr compliant ecard, ccpa privacy, safe digital greeting cards",
    canonicalUrl: "https://preciouswishes.com/privacy-policy",
    structuredData
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 font-sans text-stone-750 leading-relaxed animate-fadeIn">
      
      {/* HEADER SECTION */}
      <div className="border-b border-stone-200 pb-8 space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-mono font-bold uppercase tracking-wider">
          <Shield size={12} className="text-emerald-600" />
          <span>Privacy-First Standard</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 tracking-tight">
          Privacy Policy &amp; Cookie Disclosures
        </h1>
        <div className="flex flex-wrap items-center gap-4 text-xs text-stone-500 font-mono pt-1">
          <span>Effective Date: {effectiveDate}</span>
          <span>•</span>
          <span>Last Updated: {lastUpdated}</span>
          <span>•</span>
          <span>Applies to: preciouswishes.com</span>
        </div>
      </div>

      {/* EXECUTIVE SUMMARY CALLOUT */}
      <div className="p-6 rounded-3xl bg-amber-50/70 border border-amber-200/80 space-y-3">
        <h2 className="text-sm font-bold text-stone-900 flex items-center gap-2">
          <Lock size={16} className="text-amber-700" />
          <span>At a Glance: Our Privacy Commitment</span>
        </h2>
        <p className="text-xs text-stone-700 leading-relaxed font-light">
          PreciousWishes operates on a <strong>zero-data-collection architecture</strong> for user greeting cards. We do not require accounts, we do not store recipient names or private messages in server-side databases, and we never sell your personal information. Standard card templates, wedding invitations, and opened greetings are ad-free. Third-party advertising partners are loaded only when you choose to unlock the optional Handwritten Card feature.
        </p>
      </div>

      {/* SECTION 1: INTRODUCTION & SCOPE */}
      <section className="space-y-3">
        <h2 className="text-lg font-serif font-bold text-stone-900">
          1. Introduction &amp; Scope
        </h2>
        <p className="text-xs text-stone-600 font-light leading-relaxed">
          PreciousWishes (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) operates the website located at <a href="https://preciouswishes.com" className="text-amber-700 hover:underline">preciouswishes.com</a> (the &quot;Site&quot;). This Privacy Policy explains our practices regarding the collection, use, disclosure, and protection of information when you access our greeting card creator, templates, wish generator, articles, and associated services.
        </p>
        <p className="text-xs text-stone-600 font-light leading-relaxed">
          By visiting or using PreciousWishes, you acknowledge the terms described in this Privacy Policy. If you do not agree with any part of this policy, please discontinue use of our site.
        </p>
      </section>

      {/* SECTION 2: INFORMATION WE DO NOT COLLECT */}
      <section className="space-y-3">
        <h2 className="text-lg font-serif font-bold text-stone-900">
          2. Information We Do NOT Collect (Zero Storage Architecture)
        </h2>
        <p className="text-xs text-stone-600 font-light leading-relaxed">
          Unlike traditional electronic greeting card providers that require account registration, email address harvesting, and contact book synchronization, PreciousWishes was engineered from day one to respect personal confidentiality:
        </p>
        <ul className="space-y-2 text-xs text-stone-600 font-light list-disc pl-5">
          <li><strong>No User Accounts:</strong> You do not need a username, password, or profile to create, customize, or send cards.</li>
          <li><strong>No Server-Side Card Content Storage:</strong> The custom card titles, personal messages, recipient names, sender names, and sticker coordinates you compose are compressed and serialized locally in your web browser sandbox using Base64 URI fragments. They are not stored on our permanent web servers or sold to third-party data brokers.</li>
          <li><strong>No Recipient Email Tracking:</strong> When you share a card, you transmit the direct link via your chosen messenger (WhatsApp, iMessage, SMS, or email). We do not collect or monitor who opens your card.</li>
        </ul>
        <p className="text-xs text-stone-600 font-light leading-relaxed">
          To prevent abuse of the optional Handwritten Card unlock flow, anonymous, non-personal unlock tokens and timestamps are temporarily stored in Supabase solely to verify that a Handwritten Card unlock completed.
        </p>
      </section>

      {/* SECTION 3: INFORMATION WE AUTOMATICALLY COLLECT (LOG DATA & BEACONS) */}
      <section className="space-y-3">
        <h2 className="text-lg font-serif font-bold text-stone-900">
          3. Technical Information &amp; Anonymous Log Data
        </h2>
        <p className="text-xs text-stone-600 font-light leading-relaxed">
          Like virtually all web applications, our web hosting infrastructure automatically logs standard technical information to ensure uptime, network security, and anti-abuse defense:
        </p>
        <ul className="space-y-2 text-xs text-stone-600 font-light list-disc pl-5">
          <li><strong>Log Files:</strong> Internet Protocol (IP) addresses, browser user agent strings, referring/exit URLs, requested endpoints, and timestamps. IP addresses are processed temporarily for distributed denial-of-service (DDoS) mitigation and rate-limiting, and are never combined with personally identifiable information.</li>
          <li><strong>Anonymous Page Analytics:</strong> To monitor website health and optimize popular greeting card categories, we employ privacy-safe, cookie-free telemetry beacons recording aggregated page view counts and general device categories (Mobile vs. Desktop).</li>
        </ul>
      </section>

      {/* SECTION 4: THIRD-PARTY ADVERTISING & HANDWRITTEN CARD UNLOCKS */}
      <section className="space-y-4 rounded-2xl bg-stone-50 p-6 border border-stone-200">
        <div className="flex items-center gap-2">
          <Globe size={18} className="text-amber-700" />
          <h2 className="text-base font-serif font-bold text-stone-900">
            4. Third-Party Advertising Partners &amp; Handwritten Card Cookies
          </h2>
        </div>
        <p className="text-xs text-stone-600 font-light leading-relaxed">
          Standard greeting card templates, <code>/weddings</code> pages, and opened shared cards do not display ads. Optional third-party advertising scripts and cookies are used solely when you choose to watch a short sponsor clip or open a sponsor link to unlock the Handwritten Card feature (via partners such as <strong>HilltopAds Video VAST / Direct Link</strong>).
        </p>
        <ul className="space-y-2 text-xs text-stone-600 font-light list-disc pl-5">
          <li>
            <strong>Scope of Third-Party Ads:</strong> Third-party advertising scripts load only inside the Handwritten Card unlock dialog after you choose to proceed.
          </li>
          <li>
            <strong>Cookies &amp; Technical Signals:</strong> When an optional sponsor video or Direct Link opens, the advertising partner may set cookies or receive standard technical signals such as your IP address and browser user agent to deliver and measure the ad.
          </li>
          <li>
            <strong>Opt-Out Choices:</strong> You may control or disable third-party cookies in your browser settings, or opt out of interest-based advertising through the <a href="https://optout.aboutads.info/" target="_blank" rel="noreferrer" className="text-amber-700 font-semibold underline inline-flex items-center gap-1">AboutAds.info Choices Portal <ExternalLink size={10} /></a> or the <a href="https://www.networkadvertising.org/choices/" target="_blank" rel="noreferrer" className="text-amber-700 font-semibold underline inline-flex items-center gap-1">Network Advertising Initiative Opt-Out Page <ExternalLink size={10} /></a>.
          </li>
        </ul>
        <p className="text-xs text-stone-600 font-light leading-relaxed">
          PreciousWishes has no access to or control over cookies set by third-party advertising partners.
        </p>
      </section>

      {/* SECTION 5: EUROPEAN UNION GDPR COMPLIANCE */}
      <section className="space-y-3">
        <h2 className="text-lg font-serif font-bold text-stone-900">
          5. European General Data Protection Regulation (GDPR) Rights
        </h2>
        <p className="text-xs text-stone-600 font-light leading-relaxed">
          If you are an individual residing in the European Economic Area (EEA), United Kingdom, or Switzerland, you are entitled to specific data subject rights under the GDPR:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-stone-600">
          <div className="p-3 rounded-xl bg-white border border-stone-200">
            <strong>Right to Access:</strong> You may request copies of personal data we maintain. Because we operate zero registration, we hold no user profiles.
          </div>
          <div className="p-3 rounded-xl bg-white border border-stone-200">
            <strong>Right to Rectification:</strong> You may request corrections to any inaccurate technical data.
          </div>
          <div className="p-3 rounded-xl bg-white border border-stone-200">
            <strong>Right to Erasure:</strong> You have the right to request deletion of any support tickets or messages sent via our Contact form.
          </div>
          <div className="p-3 rounded-xl bg-white border border-stone-200">
            <strong>Right to Object &amp; Restrict:</strong> You may object to data processing or withdraw consent for non-essential advertising cookies at any time.
          </div>
        </div>
      </section>

      {/* SECTION 6: CALIFORNIA PRIVACY RIGHTS (CCPA / CPRA) */}
      <section className="space-y-3">
        <h2 className="text-lg font-serif font-bold text-stone-900">
          6. California Consumer Privacy Act (CCPA &amp; CPRA) Notice
        </h2>
        <p className="text-xs text-stone-600 font-light leading-relaxed">
          Under the California Consumer Privacy Act (CCPA) and California Privacy Rights Act (CPRA), California residents have rights regarding their personal information:
        </p>
        <ul className="space-y-2 text-xs text-stone-600 font-light list-disc pl-5">
          <li><strong>We Do Not Sell Personal Information:</strong> PreciousWishes has not sold, rented, or commercialized user personal information to third parties in the preceding 12 months.</li>
          <li><strong>Right to Know &amp; Delete:</strong> You have the right to request details regarding what categories of information are processed, or to request deletion of communications submitted via our contact channel.</li>
          <li><strong>Non-Discrimination:</strong> We will never discriminate against you, deny access, or alter your user experience for exercising any of your CCPA/CPRA rights.</li>
        </ul>
      </section>

      {/* SECTION 7: CHILDREN'S ONLINE PRIVACY PROTECTION (COPPA) */}
      <section className="space-y-3">
        <h2 className="text-lg font-serif font-bold text-stone-900">
          7. Children&apos;s Online Privacy Protection Act (COPPA)
        </h2>
        <p className="text-xs text-stone-600 font-light leading-relaxed">
          Protecting the privacy of young children is especially important to us. PreciousWishes is a general audience stationery website and does not knowingly collect personally identifiable information from children under the age of 13. Because our site requires no account creation, children may view and create digital wishes without providing names, phone numbers, or physical addresses. If a parent or guardian believes that a child has submitted personal information through our contact form, please notify us immediately at <a href="mailto:hello@preciouswishes.com" className="text-amber-700 underline font-semibold">hello@preciouswishes.com</a>, and we will promptly remove such records from our logs.
        </p>
      </section>

      {/* SECTION 8: SAFE BROWSING & MALWARE PROTECTION */}
      <section className="space-y-3">
        <h2 className="text-lg font-serif font-bold text-stone-900">
          8. Safe Browsing &amp; Anti-Phishing Safeguards
        </h2>
        <p className="text-xs text-stone-600 font-light leading-relaxed">
          PreciousWishes strictly complies with Google Safe Browsing policies. We never prompt visitors to download executable binaries (.exe, .dmg, .apk, .bat), browser extensions, or deceptive system installers. All image export functions render standard PNG or JPEG files locally in memory via the browser HTML5 Canvas API. We actively sanitize user inputs to prevent cross-site scripting (XSS) and social engineering abuse.
        </p>
      </section>

      {/* SECTION 9: CHANGES TO THIS POLICY */}
      <section className="space-y-3">
        <h2 className="text-lg font-serif font-bold text-stone-900">
          9. Changes to This Privacy Policy
        </h2>
        <p className="text-xs text-stone-600 font-light leading-relaxed">
          We may update our Privacy Policy periodically to reflect technological improvements, regulatory requirements, or advertising network standard updates. Any changes will be published directly on this page with an updated &quot;Last Updated&quot; revision timestamp. We encourage users to review this page periodically to stay informed about how we safeguard privacy.
        </p>
      </section>

      {/* SECTION 10: CONTACT INFORMATION & PRIVACY OFFICER */}
      <section className="p-6 rounded-3xl bg-stone-900 text-stone-300 space-y-3">
        <h2 className="text-base font-serif font-bold text-white flex items-center gap-2">
          <FileText size={18} className="text-amber-400" />
          <span>10. Contacting Our Data Privacy Team</span>
        </h2>
        <p className="text-xs text-stone-400 leading-relaxed font-light">
          If you have questions, inquiries, or formal data requests regarding this Privacy Policy or our third-party advertising disclosures, please reach out to our privacy coordinator:
        </p>
        <div className="pt-1 text-xs space-y-1 font-mono text-stone-300">
          <p><strong>Entity:</strong> PreciousWishes Digital Publishing</p>
          <p><strong>Email:</strong> <a href="mailto:hello@preciouswishes.com" className="text-amber-400 underline">hello@preciouswishes.com</a></p>
          <p><strong>Response SLA:</strong> Inquiries are addressed within 24 to 48 business hours.</p>
          <p><strong>Website:</strong> <a href="https://preciouswishes.com" className="text-amber-400 underline">https://preciouswishes.com</a></p>
        </div>
      </section>

    </div>
  );
}
