import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Send, CheckCircle, Phone, MapPin, Clock, MessageSquare } from 'lucide-react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useDocumentMetadata({
    title: "Contact PreciousWishes | Email & WhatsApp",
    description: "Reach PreciousWishes by email at hello@preciouswishes.com or WhatsApp at +94 78 379 0678 for card help, wedding invitations, bug reports and feedback.",
    canonicalUrl: "https://preciouswishes.com/contact"
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      return;
    }
    // Simulate API Submission
    setIsSubmitted(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 font-sans select-none animate-fadeIn">
      
      {/* HEADER */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-extralight tracking-tight text-stone-900 leading-tight">
          Get in <span className="font-serif italic font-light text-stone-950">Touch</span>
        </h1>
        <p className="text-sm font-light text-stone-600 leading-relaxed">
          PreciousWishes is run directly by Kisura N. Wijeweera in Sri Lanka. Whether you have a question about a card link, want to report a technical problem or need a PreciousWeddings invitation, you can email or message on WhatsApp.
        </p>
      </div>

      {/* INTRO & WHAT WE CAN HELP WITH */}
      <section className="bg-stone-50 border border-stone-200/80 rounded-3xl p-6 sm:p-8 space-y-4 text-sm text-stone-700 font-light leading-relaxed">
        <h2 className="text-xl font-serif font-bold text-stone-900">How I can help</h2>
        <p>
          Every message sent to PreciousWishes goes directly to the person who builds and maintains the site. There is no automated ticket wall or outsourced call centre. I am happy to hear from readers, senders and couples planning a celebration.
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-stone-700">
          <li>Questions about creating, saving or opening a shared <code>/c/</code> card link</li>
          <li>Bug reports, audio issues or layout glitches on phones and desktops</li>
          <li>Suggestions for new templates, stickers, music tracks or Sinhala and Tamil wishes</li>
          <li>PreciousWeddings digital wedding invitation enquiries (LKR 2,500 for up to 100 guests, or custom guest counts on WhatsApp)</li>
          <li>Corrections to articles or wishes, privacy questions and link removal requests</li>
          <li>Direct advertising or partnership enquiries</li>
        </ul>
        <p>
          When writing about a technical problem or a card link, please mention your device, browser and the approximate time it happened so I can reproduce and fix it faster. If you want to delete a specific shared card, include the exact <code>/c/</code> link in your message.
        </p>
        <p>
          For PreciousWeddings enquiries, share your wedding date, preferred invitation style (Kandyan, Traditional, Western or Military) and approximate guest count. You can also browse our <Link to="/weddings" className="text-amber-800 font-semibold underline">PreciousWeddings page</Link> first to see how invitations and private RSVP work. For general policy details, visit our <Link to="/privacy-policy" className="text-amber-800 font-semibold underline">Privacy Policy</Link> or <Link to="/editorial-policy" className="text-amber-800 font-semibold underline">Editorial Policy</Link>.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-2">
        
        {/* SUBMISSION FORM */}
        <div className="bg-white border border-stone-200/60 rounded-3xl p-6 sm:p-8 shadow-xs">
          {isSubmitted ? (
            <div className="h-full flex flex-col justify-center items-center text-center space-y-4 py-12 animate-fadeIn">
              <div className="h-12 w-12 rounded-full bg-emerald-50 border border-emerald-150 flex items-center justify-center text-emerald-600 shadow-inner">
                <CheckCircle size={20} className="animate-bounce" />
              </div>
              <div className="space-y-1">
                <h2 className="text-sm font-bold text-stone-950">Draft ready to send</h2>
                <p className="text-xs text-stone-600 font-light leading-relaxed max-w-xs">
                  Thank you, {formState.name}. This quick preview form does not send email automatically yet, so please email <a href="mailto:hello@preciouswishes.com" className="text-amber-800 font-semibold underline">hello@preciouswishes.com</a> or message <a href="https://wa.me/94783790678" target="_blank" rel="noopener noreferrer" className="text-amber-800 font-semibold underline">WhatsApp</a> so your message reaches me directly.
                </p>
              </div>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setFormState({ name: '', email: '', subject: 'General Inquiry', message: '' });
                }}
                className="text-xs font-bold text-stone-900 border-b border-stone-950 hover:border-stone-400 transition pb-0.5 cursor-pointer"
              >
                Reset form
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-stone-500 block">Full Name</label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-stone-200 bg-stone-50/20 px-4 py-3 text-xs outline-none focus:border-stone-900 focus:bg-white transition"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-stone-500 block">Email Address</label>
                <input
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-stone-200 bg-stone-50/20 px-4 py-3 text-xs outline-none focus:border-stone-900 focus:bg-white transition"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-stone-500 block">Topic Subject</label>
                <select
                  value={formState.subject}
                  onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                  className="w-full rounded-xl border border-stone-200 bg-stone-50/20 px-4 py-3 text-xs outline-none focus:border-stone-900 focus:bg-white transition"
                >
                  <option>General Inquiry</option>
                  <option>Template or Sticker Suggestion</option>
                  <option>Technical Issue or Audio Report</option>
                  <option>PreciousWeddings Invitation</option>
                  <option>Privacy or Link Removal</option>
                  <option>Advertising or Partnership</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-stone-500 block">Your Message</label>
                <textarea
                  required
                  rows={4}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="How can I help?"
                  className="w-full rounded-xl border border-stone-200 bg-stone-50/20 px-4 py-3 text-xs outline-none focus:border-stone-900 focus:bg-white transition resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-stone-950 text-white hover:bg-stone-900 py-3 text-xs font-bold transition active:scale-97 cursor-pointer shadow-xs"
              >
                <Send size={12} />
                <span>Send Message</span>
              </button>
              <p className="text-[11px] text-stone-500 font-light">
                For the fastest reply, use email or WhatsApp directly.
              </p>
            </form>
          )}
        </div>

        {/* SIDE BAR DETAILS */}
        <div className="flex flex-col justify-between py-2 space-y-8">
          <div className="space-y-5">
            <h2 className="text-sm font-bold text-stone-950 uppercase tracking-wider font-mono">
              Contact Details
            </h2>
            
            <div className="space-y-4">
              <div className="flex gap-4 items-start">
                <div className="h-10 w-10 rounded-xl bg-stone-50 border border-stone-200 flex items-center justify-center shrink-0">
                  <Mail size={15} className="text-stone-700" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-stone-950">Email</h3>
                  <a href="mailto:hello@preciouswishes.com" className="text-xs font-semibold text-amber-800 hover:underline mt-0.5 block">
                    hello@preciouswishes.com
                  </a>
                  <p className="text-[11px] text-stone-500 font-light mt-0.5">Best for detailed requests, corrections and privacy notices</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="h-10 w-10 rounded-xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-center shrink-0">
                  <MessageSquare size={15} className="text-emerald-800" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-stone-950">WhatsApp &amp; Phone</h3>
                  <a href="https://wa.me/94783790678" target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-amber-800 hover:underline mt-0.5 block font-mono">
                    +94 78 379 0678
                  </a>
                  <p className="text-[11px] text-stone-500 font-light mt-0.5">Quick questions, wedding invitations and partnership enquiries</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="h-10 w-10 rounded-xl bg-amber-50 border border-amber-200/80 flex items-center justify-center shrink-0">
                  <MapPin size={15} className="text-amber-800" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-stone-950">Location</h3>
                  <p className="text-xs text-stone-700 mt-0.5">[KISURA: add your city], Sri Lanka</p>
                  <p className="text-[11px] text-stone-500 font-light mt-0.5">Sri Lanka Standard Time (UTC+5:30)</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="h-10 w-10 rounded-xl bg-stone-50 border border-stone-200 flex items-center justify-center shrink-0">
                  <Clock size={15} className="text-stone-700" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-stone-950">Usual Response Time</h3>
                  <p className="text-xs text-stone-700 mt-0.5">[KISURA: confirm your usual reply time, for example 1 to 2 business days]</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 bg-stone-50 border border-stone-200/80 rounded-2xl space-y-2">
            <h3 className="text-xs font-bold text-stone-950">Looking for a quick answer?</h3>
            <p className="text-xs text-stone-600 leading-relaxed font-light">
              Common questions about free cards, audio uploads, private <code>/c/</code> links and wedding pricing are answered on our <Link to="/faq" className="text-amber-800 font-semibold underline">FAQ page</Link>.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
