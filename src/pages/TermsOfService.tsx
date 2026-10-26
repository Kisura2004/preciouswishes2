import React from 'react';
import { ShieldCheck, FileCheck, AlertTriangle, Scale, ExternalLink } from 'lucide-react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';

export default function TermsOfService() {
  const lastUpdated = "October 26, 2026";
  const effectiveDate = "January 1, 2026";

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Terms of Service | PreciousWishes",
      "description": "Terms of Service governing the use of PreciousWishes greeting card generator, wish maker, customizable templates, and editorial content.",
      "url": "https://preciouswishes.com/terms-of-service"
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://preciouswishes.com/" },
        { "@type": "ListItem", "position": 2, "name": "Terms of Service", "item": "https://preciouswishes.com/terms-of-service" }
      ]
    }
  ];

  useDocumentMetadata({
    title: "Terms of Service & User Agreement | PreciousWishes",
    description: "Read the official Terms of Service for PreciousWishes. Clear guidelines on permitted use, free card sharing, acceptable content standards, and intellectual property rights.",
    keywords: "terms of service, user agreement, ecard fair use, acceptable use policy, preciouswishes terms",
    canonicalUrl: "https://preciouswishes.com/terms-of-service",
    structuredData
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 font-sans text-stone-750 leading-relaxed animate-fadeIn">
      
      {/* HEADER */}
      <div className="border-b border-stone-200 pb-8 space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-100 border border-stone-200 text-stone-700 text-[10px] font-mono font-bold uppercase tracking-wider">
          <Scale size={12} className="text-amber-700" />
          <span>Legal Agreement</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 tracking-tight">
          Terms of Service &amp; User Agreement
        </h1>
        <div className="flex flex-wrap items-center gap-4 text-xs text-stone-500 font-mono pt-1">
          <span>Effective Date: {effectiveDate}</span>
          <span>•</span>
          <span>Last Updated: {lastUpdated}</span>
          <span>•</span>
          <span>preciouswishes.com</span>
        </div>
      </div>

      {/* INTRODUCTION */}
      <section className="space-y-3">
        <h2 className="text-lg font-serif font-bold text-stone-900">
          1. Agreement to Terms
        </h2>
        <p className="text-xs text-stone-600 font-light leading-relaxed">
          Welcome to PreciousWishes (&quot;Company,&quot; &quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). These Terms of Service (&quot;Terms&quot;) constitute a legally binding agreement made between you and PreciousWishes concerning your access to and use of <a href="https://preciouswishes.com" className="text-amber-700 hover:underline">preciouswishes.com</a> as well as any other related media form, website, or mobile application linked or connected thereto (collectively, the &quot;Site&quot;).
        </p>
        <p className="text-xs text-stone-600 font-light leading-relaxed">
          By accessing or using the Site, you confirm that you have read, understood, and agreed to be bound by all of these Terms. If you do not agree with all of these Terms, you are expressly prohibited from using the Site and must discontinue use immediately.
        </p>
      </section>

      {/* 2. FREE SERVICE & ADVERTISING DISCLOSURE */}
      <section className="space-y-3 rounded-2xl bg-amber-50/60 p-6 border border-amber-200/70">
        <h2 className="text-base font-serif font-bold text-stone-900 flex items-center gap-2">
          <ShieldCheck size={18} className="text-amber-700" />
          <span>2. 100% Free Platform &amp; Advertising Support Model</span>
        </h2>
        <p className="text-xs text-stone-700 font-light leading-relaxed">
          PreciousWishes provides digital greeting cards, customizable templates, audio chimes, and shareable wish links <strong>100% free of charge</strong> to individual consumers worldwide. We do not require payment or credit card registration.
        </p>
        <p className="text-xs text-stone-700 font-light leading-relaxed">
          To maintain our infrastructure, server compute, procedural audio synthesis pipelines, and editorial team, our free platform is supported by non-intrusive advertisements served through trusted advertising partners (such as Google AdSense). You acknowledge and agree that our free tools are provided in consideration of your acceptance of standard, non-deceptive online advertising.
        </p>
      </section>

      {/* 3. INTELLECTUAL PROPERTY RIGHTS */}
      <section className="space-y-3">
        <h2 className="text-lg font-serif font-bold text-stone-900">
          3. Intellectual Property Rights &amp; Limited License
        </h2>
        <p className="text-xs text-stone-600 font-light leading-relaxed">
          Unless otherwise indicated, the Site, its source code, databases, software, 3D envelope animations, procedural Web Audio synthesizers, graphic illustrations, vector stickers, written articles, and visual design trademarks (&quot;Content&quot;) are owned or licensed by PreciousWishes, and are protected by copyright, trademark, and other intellectual property laws.
        </p>
        <p className="text-xs text-stone-600 font-light leading-relaxed">
          Provided that you are eligible to use the Site, you are granted a limited, non-exclusive, revocable, and non-transferable license to access the Site and download or print a copy of greeting cards you personally authored solely for personal, non-commercial use.
        </p>
        <p className="text-xs text-stone-600 font-light leading-relaxed">
          You may not:
        </p>
        <ul className="space-y-1.5 text-xs text-stone-600 font-light list-disc pl-5">
          <li>Extract, reverse engineer, or scrape raw audio synthesis code, sticker databases, or layout algorithms for commercial resale.</li>
          <li>Re-package PreciousWishes card designs as your own standalone commercial application or paywalled service.</li>
          <li>Systematically retrieve data or other content from the Site to create or compile a collection or database without prior written permission.</li>
        </ul>
      </section>

      {/* 4. USER CONDUCT & ACCEPTABLE USE POLICY */}
      <section className="space-y-3">
        <h2 className="text-lg font-serif font-bold text-stone-900">
          4. User Generated Content &amp; Prohibited Conduct
        </h2>
        <p className="text-xs text-stone-600 font-light leading-relaxed">
          When composing messages, custom text blocks, or adding personal images to greeting cards, you retain ownership of the personal words you write. However, by using our tools, you agree that you will NOT generate or share any card that:
        </p>
        <ul className="space-y-1.5 text-xs text-stone-600 font-light list-disc pl-5">
          <li>Contains unlawful, threatening, abusive, harassing, defamatory, libelous, deceptive, or fraudulent text.</li>
          <li>Impersonates any person or entity (e.g. creating fake legal, bank, or government notices).</li>
          <li>Attempts phishing, malware distribution, credential harvesting, or deceptive social engineering.</li>
          <li>Infringes on any patent, trademark, trade secret, copyright, or other proprietary rights of any party.</li>
          <li>Violates the privacy or publicity rights of any individual without explicit consent.</li>
        </ul>
        <p className="text-xs text-stone-600 font-light leading-relaxed">
          PreciousWishes reserves the right to implement client-side filtering, deactivate abusive share links, and cooperate with law enforcement authorities in cases of severe cyberbullying or criminal harassment.
        </p>
      </section>

      {/* 5. DISCLAIMER OF WARRANTIES */}
      <section className="space-y-3">
        <h2 className="text-lg font-serif font-bold text-stone-900">
          5. Disclaimer of Warranties
        </h2>
        <p className="text-xs text-stone-600 font-light leading-relaxed">
          THE SITE AND ALL TOOLS ARE PROVIDED ON AN &quot;AS-IS&quot; AND &quot;AS-AVAILABLE&quot; BASIS. YOU AGREE THAT YOUR USE OF THE SITE AND OUR SERVICES WILL BE AT YOUR SOLE RISK. TO THE FULLEST EXTENT PERMITTED BY LAW, WE DISCLAIM ALL WARRANTIES, EXPRESS OR IMPLIED, IN CONNECTION WITH THE SITE AND YOUR USE THEREOF, INCLUDING, WITHOUT LIMITATION, THE IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
        </p>
        <p className="text-xs text-stone-600 font-light leading-relaxed">
          WE MAKE NO WARRANTIES OR REPRESENTATIONS ABOUT THE ACCURACY OR COMPLETENESS OF THE SITE&apos;S CONTENT OR THE CONTENT OF ANY WEBSITES LINKED TO THE SITE AND WE WILL ASSUME NO LIABILITY OR RESPONSIBILITY FOR ANY (1) ERRORS, MISTAKES, OR INACCURACIES OF CONTENT, (2) PERSONAL INJURY OR PROPERTY DAMAGE RESULTING FROM YOUR ACCESS TO AND USE OF THE SITE, OR (3) ANY INTERRUPTION OR CESSATION OF TRANSMISSION TO OR FROM THE SITE.
        </p>
      </section>

      {/* 6. LIMITATION OF LIABILITY */}
      <section className="space-y-3">
        <h2 className="text-lg font-serif font-bold text-stone-900">
          6. Limitation of Liability
        </h2>
        <p className="text-xs text-stone-600 font-light leading-relaxed">
          IN NO EVENT WILL PRECIOUSWISHES OR ITS DIRECTORS, EMPLOYEES, OR AGENTS BE LIABLE TO YOU OR ANY THIRD PARTY FOR ANY DIRECT, INDIRECT, CONSEQUENTIAL, EXEMPLARY, INCIDENTAL, SPECIAL, OR PUNITIVE DAMAGES, INCLUDING LOST PROFIT, LOST REVENUE, LOSS OF DATA, OR OTHER DAMAGES ARISING FROM YOUR USE OF THE SITE, EVEN IF WE HAVE BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.
        </p>
      </section>

      {/* 7. DMCA COPYRIGHT POLICY & NOTICE AGENT */}
      <section className="space-y-3 rounded-2xl bg-stone-50 p-6 border border-stone-200">
        <h2 className="text-base font-serif font-bold text-stone-900 flex items-center gap-2">
          <FileCheck size={18} className="text-stone-700" />
          <span>7. Digital Millennium Copyright Act (DMCA) Notice &amp; Takedown</span>
        </h2>
        <p className="text-xs text-stone-600 font-light leading-relaxed">
          PreciousWishes respects the intellectual property rights of others. If you believe that any material available on or through the Site infringes upon any copyright you own or control, please promptly notify our designated Copyright Agent with the following information:
        </p>
        <ul className="space-y-1.5 text-xs text-stone-600 font-light list-disc pl-5">
          <li>A physical or electronic signature of a person authorized to act on behalf of the owner of the copyright.</li>
          <li>Identification of the copyrighted work claimed to have been infringed.</li>
          <li>Identification of the material that is claimed to be infringing and information reasonably sufficient to permit us to locate the material (e.g. specific URL).</li>
          <li>Your contact information (name, address, telephone number, and email address).</li>
          <li>A statement that you have a good-faith belief that use of the material is not authorized by the copyright owner.</li>
        </ul>
        <p className="text-xs text-stone-600 font-light pt-1">
          DMCA notices should be sent via email to: <a href="mailto:preciouswishes.contactus@gmail.com?subject=DMCA%20Takedown%20Notice" className="text-amber-700 underline font-semibold">preciouswishes.contactus@gmail.com</a>.
        </p>
      </section>

      {/* 8. GOVERNING LAW & JURISDICTION */}
      <section className="space-y-3">
        <h2 className="text-lg font-serif font-bold text-stone-900">
          8. Governing Law &amp; Dispute Resolution
        </h2>
        <p className="text-xs text-stone-600 font-light leading-relaxed">
          These Terms and your use of the Site are governed by and construed in accordance with the laws of the State of California and applicable United States federal laws, without regard to its conflict of law principles. Any legal action or proceeding arising out of or related to these Terms shall be instituted exclusively in the state or federal courts located in San Francisco County, California.
        </p>
      </section>

      {/* 9. CONTACT INFORMATION */}
      <section className="p-6 rounded-3xl bg-stone-900 text-stone-300 space-y-3">
        <h2 className="text-base font-serif font-bold text-white">
          9. Inquiries Regarding Terms
        </h2>
        <p className="text-xs text-stone-400 leading-relaxed font-light">
          For questions, feedback, or legal notices concerning these Terms of Service, please contact our administrative team:
        </p>
        <div className="pt-1 text-xs space-y-1 font-mono text-stone-300">
          <p><strong>PreciousWishes Operations</strong></p>
          <p><strong>Email:</strong> <a href="mailto:preciouswishes.contactus@gmail.com" className="text-amber-400 underline">preciouswishes.contactus@gmail.com</a></p>
          <p><strong>Mailing Address:</strong> 548 Market Street, Suite 89201, San Francisco, CA 94104</p>
        </div>
      </section>

    </div>
  );
}
