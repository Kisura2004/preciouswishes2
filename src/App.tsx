import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { CatHeartLogo } from './components/CatHeartLogo';
import { SiteConfigProvider } from './context/SiteConfigContext';
import { validateWeddingSlug } from './lib/weddingTypes';

// Custom routing components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CookieConsentBanner from './components/CookieConsentBanner';

// Core Pages (Home is statically imported for instant First Contentful Paint)
import Home from './pages/Home';

// Lazy-Loaded Secondary Pages for High-Performance Mobile Chunking
const Create = lazy(() => import('./pages/Create'));
const Templates = lazy(() => import('./pages/Templates'));
const TemplateCategory = lazy(() => import('./pages/TemplateCategory'));
const Pricing = lazy(() => import('./pages/Pricing'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const FAQ = lazy(() => import('./pages/FAQ'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsOfService = lazy(() => import('./pages/TermsOfService'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const Admin = lazy(() => import('./pages/Admin'));
const WeddingsPortal = lazy(() => import('./pages/WeddingsPortal'));
const WeddingAdmin = lazy(() => import('./pages/WeddingAdmin'));
const WeddingInvitation = lazy(() => import('./pages/WeddingInvitation'));
const BellevueAdmin = lazy(() => import('./pages/BellevueAdmin'));
const BellevueGuestCard = lazy(() => import('./pages/BellevueGuestCard'));
const WishCard = lazy(() => import('./pages/WishCard'));
const WishesLibrary = lazy(() => import('./pages/WishesLibrary'));
const RegionalWishes = lazy(() => import('./pages/RegionalWishes'));
const EditorialPolicy = lazy(() => import('./pages/EditorialPolicy'));
const CurationLog = lazy(() => import('./pages/CurationLog'));
const KeywordLanding = lazy(() => import('./pages/KeywordLanding'));
const Doodles = lazy(() => import('./pages/Doodles'));
const UniversalWishLoader = lazy(() => import('./pages/UniversalWishLoader'));
const QuickWish = lazy(() => import('./pages/QuickWish'));
const QuickWishUnwrapExperience = lazy(() => import('./components/QuickWishUnwrapExperience'));
const DynamicSitemap = lazy(() => import('./pages/DynamicSitemap'));
const NotFound = lazy(() => import('./pages/NotFound'));
import { usePageTracker } from './hooks/usePageTracker';
import { useDocumentMetadata } from './hooks/useDocumentMetadata';
import { fetchCardBySlug, getPreloadedInitialCard } from './lib/cardApi';

// Core types & utilities
import { CardDesign, StoredCardRecord } from './types';
const CardWorkspace = lazy(() => import('./components/CardWorkspace'));
const CardOpeningSimulation = lazy(() => import('./components/CardOpeningSimulation'));
const RecipientReturnCard = lazy(() => import('./components/RecipientReturnCard'));
import ErrorBoundary from './components/ErrorBoundary';

function PageFallback() {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center p-6 space-y-3">
      <div className="w-12 h-12 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-amber-600 flex items-center justify-center shadow-xs animate-pulse">
        <CatHeartLogo size={28} />
      </div>
      <div className="w-24 h-1 bg-stone-100 rounded-full overflow-hidden">
        <div className="h-full bg-amber-400 rounded-full animate-pulse w-full" />
      </div>
    </div>
  );
}

function PageTrackerRunner() {
  usePageTracker();
  return null;
}

function RecipientReceiverView({
  design,
  setDesign,
  canvasOption,
  customAlert,
  setCustomAlert,
  shareId,
  cardRecord
}: {
  design: CardDesign;
  setDesign: React.Dispatch<React.SetStateAction<CardDesign>>;
  canvasOption: 'flat' | '3D';
  customAlert: { message: string; title?: string } | null;
  setCustomAlert: React.Dispatch<React.SetStateAction<{ message: string; title?: string } | null>>;
  shareId?: string | null;
  cardRecord?: StoredCardRecord | null;
}) {
  const recipientName = ((design?.recipientName || '') as string).trim();
  const senderName = (((design as any)?.senderName || (design as any)?.title || '') as string).trim();
  const occLower = String(design?.occasion || '').toLowerCase();
  const isNewYearCard = occLower === 'new-year' || occLower === 'newyear';
  const receiverTitle = isNewYearCard
    ? `Happy New Year 2027${recipientName ? ` for ${recipientName}` : ''}${senderName && senderName !== 'Someone' && senderName !== 'Untitled Card' ? ` from ${senderName}` : ''}`
    : recipientName && senderName
      ? `A special card for ${recipientName} from ${senderName}`
      : recipientName
        ? `A special card for ${recipientName}`
        : senderName && senderName !== 'Someone' && senderName !== 'Untitled Card'
          ? `You received a 3D musical card from ${senderName}`
          : `A special card just for you`;

  const ogParams = new URLSearchParams();
  if (shareId) ogParams.set('slug', shareId);
  if (recipientName) ogParams.set('r', recipientName);
  if (senderName) ogParams.set('s', senderName);
  if (design?.themeId || design?.layoutVariant) ogParams.set('theme', String(design.themeId || design.layoutVariant));
  if (design?.occasion) ogParams.set('occ', String(design.occasion));
  const dynamicOgImage = shareId || recipientName || senderName
    ? `https://preciouswishes.com/api/og?${ogParams.toString()}`
    : 'https://preciouswishes.com/og-envelope.png';

  useDocumentMetadata({
    title: receiverTitle,
    description: isNewYearCard
      ? `Tap to open this Happy New Year 2027 wish from ${senderName && senderName !== 'Someone' && senderName !== 'Untitled Card' ? senderName : 'someone special'}.`
      : 'Tap to break the wax seal and open your animated greeting card with music.',
    ogImage: dynamicOgImage,
    noindex: true
  });

  return (
    <ErrorBoundary>
      <div id="preciouswishes_receiver_app" className="min-h-screen text-[#4b2a33] flex flex-col font-sans selection:bg-amber-100 bg-[#fffdfa] overflow-x-hidden relative">
      
      {/* Minimalist Top Bar for Recipient with direct redirect to original website */}
      <header className="absolute top-0 left-0 right-0 bg-white/90 backdrop-blur-md border-b border-stone-100 py-2.5 px-4 flex items-center justify-center z-40 transition-all select-none shadow-2xs">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            window.location.href = window.location.origin + '/';
          }}
          className="flex items-center gap-2 group hover:opacity-85 transition cursor-pointer p-1 rounded-xl"
          title="Go to PreciousWishes Homepage"
        >
          <CatHeartLogo size={30} />
          <span className="text-sm font-semibold tracking-tight text-stone-950 font-serif group-hover:text-amber-600 transition-colors">
            PreciousWishes
          </span>
        </a>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto p-4 pt-20 sm:p-6 sm:pt-24 md:p-8 md:pt-28 flex flex-col items-center justify-center animate-fadeIn">
        <Suspense fallback={<PageFallback />}>
          {canvasOption === 'flat' ? (
            <div className="w-full max-w-xl flex flex-col items-center justify-center">
              <CardWorkspace design={design} readOnly={true} />
            </div>
          ) : (
            <CardOpeningSimulation design={design} onUpdateDesign={setDesign} readOnly={true} />
          )}

          {/* Quick Return Wish Generator for the Recipient */}
          <RecipientReturnCard 
            originalDesign={design}
            originalCardType={cardRecord?.cardType}
            senderName={cardRecord?.senderName || (design as any).senderName || ''}
            recipientName={cardRecord?.recipientName || design.recipientName || ''}
            defaultOccasion={design.occasion || cardRecord?.occasion || 'birthday'} 
          />
        </Suspense>

        {/* Direct CTA to make a new free card */}
        <div className="mt-8 text-center space-y-2">
          <a
            href="/create"
            onClick={(e) => {
              e.preventDefault();
              window.location.href = window.location.origin + '/create';
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#181615] hover:bg-[#2C2825] text-[#FAF7F2] text-xs font-semibold tracking-wide shadow-sm transition cursor-pointer"
          >
            <CatHeartLogo size={18} />
            <span>Make your own free card</span>
          </a>
          <p className="text-[11px] text-stone-500">
            Free, no sign up, sent on WhatsApp.
          </p>
        </div>
      </main>

      {/* CUSTOM ALERT WARNING MODAL FOR RECEIVING VIEW */}
      {customAlert && (
        <div className="fixed inset-0 z-55 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-sm rounded-3xl border border-stone-200 bg-white p-6 shadow-2xl animate-fadeIn">
            <h3 className="text-base font-bold text-stone-900 mb-2 font-serif">{customAlert.title || 'Information'}</h3>
            <p className="text-xs text-stone-600 leading-relaxed mb-5">
              {customAlert.message}
            </p>
            <div className="flex justify-end">
              <button
                onClick={() => setCustomAlert(null)}
                className="rounded-xl bg-stone-950 hover:bg-stone-900 px-5 py-2 text-xs font-bold text-white transition cursor-pointer"
              >
                Dismiss Notice
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  </ErrorBoundary>
  );
}

export default function App() {
  // Detect preloaded SSR card record synchronously on /c/:slug
  const initialPreloadedCard = typeof window !== 'undefined' ? getPreloadedInitialCard() : null;
  const initialPathSlug = typeof window !== 'undefined'
    ? (() => {
        const parts = window.location.pathname.split('/').filter(Boolean);
        return (parts[0] === 'c' || parts[0] === 'v') && parts[1] ? parts[1] : null;
      })()
    : null;

  // Synchronous initial check to see if landing on a shared card URL
  const isDoodlesRoute =
    typeof window !== 'undefined' &&
    (window.location.pathname.startsWith('/doodles') ||
      window.location.pathname.startsWith('/christmas/handwritten'));

  const [isLoadingCard, setIsLoadingCard] = useState<boolean>(() => {
    if (typeof window === 'undefined' || isDoodlesRoute) return false;
    if (initialPreloadedCard && initialPreloadedCard.slug === initialPathSlug) return false;
    const searchParams = new URLSearchParams(window.location.search);
    let shareId = searchParams.get('c') || initialPathSlug;
    let cardParam = searchParams.get('card');

    if (!shareId && !cardParam && window.location.hash) {
      const hashContent = window.location.hash.substring(1);
      const hashParams = new URLSearchParams(hashContent);
      shareId = hashParams.get('c');
      cardParam = hashParams.get('card');
    }

    return Boolean(shareId || cardParam);
  });

  // Receiver Mode Detection (When landing on generated URL link)
  const [isReceiverMode, setIsReceiverMode] = useState<boolean>(() =>
    Boolean(initialPreloadedCard && initialPreloadedCard.slug === initialPathSlug)
  );
  const [loadedCardRecord, setLoadedCardRecord] = useState<StoredCardRecord | null>(() =>
    initialPreloadedCard && initialPreloadedCard.slug === initialPathSlug ? initialPreloadedCard : null
  );
  const [resolvedShareId, setResolvedShareId] = useState<string | null>(() => initialPathSlug);
  const [canvasOption, setCanvasOption] = useState<'flat' | '3D'>(() => {
    if (typeof window === 'undefined') return '3D';
    const vp = new URLSearchParams(window.location.search).get('view');
    return vp === 'flat' ? 'flat' : '3D';
  });
  const [customAlert, setCustomAlert] = useState<{ message: string; title?: string } | null>(null);
  const [cardNotFound, setCardNotFound] = useState<boolean>(false);
  
  const [design, setDesign] = useState<CardDesign>(() =>
    initialPreloadedCard?.design || {
      occasion: 'birthday',
      backgroundColor: '#ffffff',
      elements: []
    }
  );

  // Check on load if 'card' or 'c' query parameter or hash exists (e.g. for e-card recipient view)
  useEffect(() => {
    // Let /doodles handle its own ?c=<slug> viewer directly so it renders the exact saved doodle
    if (isDoodlesRoute) {
      setIsLoadingCard(false);
      return;
    }

    if (initialPreloadedCard && initialPreloadedCard.slug === initialPathSlug) {
      if (
        initialPreloadedCard.themeId === 'doodles' ||
        initialPreloadedCard.themeId === 'christmas-handwritten' ||
        initialPreloadedCard.payload?.mode === 'doodles' ||
        initialPreloadedCard.payload?.mode === 'handwritten' ||
        initialPreloadedCard.payload?.mode === 'handwritten-photo'
      ) {
        window.location.replace(`/doodles?c=${encodeURIComponent(initialPreloadedCard.slug)}`);
      }
      return;
    }

    const searchParams = new URLSearchParams(window.location.search);
    let shareId = searchParams.get('c');
    let cardParam = searchParams.get('card');
    let viewParam = searchParams.get('view');

    // Check if path is /c/xyz or /v/xyz
    if (!shareId) {
      const pathname = window.location.pathname;
      const pathParts = pathname.split('/').filter(Boolean);
      if ((pathParts[0] === 'c' || pathParts[0] === 'v') && pathParts[1]) {
        shareId = pathParts[1];
      }
    }

    // Fallback to parsing hash fragment (prevents URI_TOO_LONG for large payloads)
    if (!shareId && !cardParam && window.location.hash) {
      const hashContent = window.location.hash.substring(1);
      const hashParams = new URLSearchParams(hashContent);
      shareId = hashParams.get('c');
      cardParam = hashParams.get('card');
      viewParam = hashParams.get('view');
    }

    if (shareId) {
      setResolvedShareId(shareId);
      // 1. Try unified Postgres/server API first (which also falls back to Firestore on server)
      fetchCardBySlug(shareId)
        .then(async (cardRecord) => {
          if (cardRecord) {
            if (
              cardRecord.themeId === 'doodles' ||
              cardRecord.themeId === 'christmas-handwritten' ||
              cardRecord.payload?.mode === 'doodles' ||
              cardRecord.payload?.mode === 'handwritten' ||
              cardRecord.payload?.mode === 'handwritten-photo'
            ) {
              window.location.replace(`/doodles?c=${encodeURIComponent(cardRecord.slug)}`);
              return;
            }
            setLoadedCardRecord(cardRecord);
            if (cardRecord.design) {
              setDesign(cardRecord.design);
            }
            setIsReceiverMode(true);
            if (viewParam === 'flat' || viewParam === '3D') {
              setCanvasOption(viewParam as 'flat' | '3D');
            }
            return;
          }

          // 2. Client-side legacy Firestore fallback
          try {
            const { db, doc, getDoc } = await import('./lib/firebase');
            const docSnap = await getDoc(doc(db, 'shared_cards', shareId!));
            if (docSnap.exists() && docSnap.data().design) {
              setDesign(docSnap.data().design);
              setIsReceiverMode(true);
              if (viewParam === 'flat' || viewParam === '3D') {
                setCanvasOption(viewParam as 'flat' | '3D');
              }
              return;
            }
          } catch {}

          // 3. Fallback to legacy express share endpoint
          const res = await fetch(`/api/share/${shareId}`);
          if (!res.ok) throw new Error('Shared card not found');
          const data = await res.json();
          if (data && data.design) {
            setDesign(data.design);
            setIsReceiverMode(true);
            if (viewParam === 'flat' || viewParam === '3D') {
              setCanvasOption(viewParam as 'flat' | '3D');
            }
          } else {
            throw new Error('Invalid card payload');
          }
        })
        .catch(async (err) => {
          console.error('Failed to load shared card, attempting hash fallback:', err);

          // Attempt hash fallback if link contains embedded card payload fragment
          const currentHash = window.location.hash ? new URLSearchParams(window.location.hash.substring(1)).get('card') : null;
          const currentQuery = searchParams.get('card');
          const fallbackParam = currentHash || currentQuery || cardParam;

          if (fallbackParam) {
            const { deserializeCard } = await import('./utils');
            const decoded = deserializeCard(fallbackParam);
            if (decoded) {
              setDesign(decoded);
              setIsReceiverMode(true);
              if (viewParam === 'flat' || viewParam === '3D') {
                setCanvasOption(viewParam as 'flat' | '3D');
              }
              return;
            }
          }

          setCardNotFound(true);
          setIsReceiverMode(false);
        })
        .finally(() => {
          setIsLoadingCard(false);
        });
    } else if (cardParam) {
      import('./utils').then(({ deserializeCard }) => {
        const decoded = deserializeCard(cardParam!);
        if (decoded) {
          setDesign(decoded);
          setIsReceiverMode(true);

          if (viewParam === 'flat' || viewParam === '3D') {
            setCanvasOption(viewParam as 'flat' | '3D');
          }
        } else {
          setIsReceiverMode(true);
          setCustomAlert({
            title: "Invalid Card Link",
            message: "The card link appears to be corrupted or incomplete."
          });
        }
      }).finally(() => {
        setIsLoadingCard(false);
      });
    } else {
      setIsLoadingCard(false);
    }
  }, []);

  // Display opening/loading animation while fetching shared card data
  if (isLoadingCard) {
    return (
      <div className="min-h-screen bg-[#fffdfa] flex flex-col items-center justify-center p-6 text-center select-none relative overflow-hidden">
        {/* Subtle ambient radial glow background */}
        <div className="absolute inset-0 bg-gradient-to-b from-amber-50/70 via-rose-50/30 to-stone-50/90 pointer-events-none" />
        
        <div className="relative z-10 max-w-sm mx-auto flex flex-col items-center gap-6 animate-fadeIn">
          {/* Pulsing seal icon */}
          <div className="relative">
            <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-amber-300 via-rose-300 to-amber-400 opacity-50 blur-md animate-pulse" />
            <div className="relative bg-white border border-stone-200/80 p-5 rounded-3xl shadow-xl flex items-center justify-center">
              <CatHeartLogo size={52} />
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-serif font-bold text-stone-900 tracking-tight">
              Unfolding Your E-Card...
            </h2>
            <p className="text-xs text-stone-500 font-light max-w-xs mx-auto leading-relaxed">
              Retrieving your custom greeting message, music, and envelope animation...
            </p>
          </div>

          {/* Shimmer loading progress line */}
          <div className="w-48 h-1.5 bg-stone-100 rounded-full overflow-hidden border border-stone-200/80 shadow-inner">
            <div className="h-full bg-gradient-to-r from-amber-400 via-rose-400 to-amber-500 rounded-full animate-pulse w-full" />
          </div>
        </div>
      </div>
    );
  }

  // Recipient Receiver Mode Layout
  if (isReceiverMode) {
    if (loadedCardRecord && loadedCardRecord.cardType !== 'studio') {
      return (
        <ErrorBoundary>
          <SiteConfigProvider>
            <BrowserRouter>
              <Suspense fallback={<PageFallback />}>
                {loadedCardRecord.cardType === 'quick_wish' ? (
                  <QuickWishUnwrapExperience
                    wish={{
                      id: loadedCardRecord.slug,
                      senderName: loadedCardRecord.senderName || loadedCardRecord.payload?.senderName || 'A Caring Friend',
                      recipientName: loadedCardRecord.recipientName || loadedCardRecord.payload?.recipientName || '',
                      quickWishType: loadedCardRecord.payload?.quickWishType || 'birthday_energetic',
                      customMessage: loadedCardRecord.message || loadedCardRecord.payload?.customMessage || '',
                      templateId: loadedCardRecord.payload?.templateId,
                      templateTitle: loadedCardRecord.payload?.templateTitle || loadedCardRecord.title,
                      templateBackgroundImage: loadedCardRecord.payload?.templateBackgroundImage,
                    }}
                  />
                ) : (
                  <WishCard
                    defaultTheme={loadedCardRecord.cardType === 'christmas' ? 'christmas' : undefined}
                    initialCard={loadedCardRecord}
                  />
                )}
              </Suspense>
            </BrowserRouter>
          </SiteConfigProvider>
        </ErrorBoundary>
      );
    }

    return (
      <RecipientReceiverView
        design={design}
        setDesign={setDesign}
        canvasOption={canvasOption}
        customAlert={customAlert}
        setCustomAlert={setCustomAlert}
        shareId={resolvedShareId}
        cardRecord={loadedCardRecord}
      />
    );
  }

  // Show clean 404 view when /c/:slug or /v/:slug does not exist (noindex, nofollow)
  if (cardNotFound && !isLoadingCard) {
    return (
      <ErrorBoundary>
        <BrowserRouter>
          <SiteConfigProvider>
            <div className="min-h-screen bg-[#faf9f6] flex flex-col font-sans text-stone-850">
              <Navbar />
              <main id="main-content" className="flex-1">
                <Suspense fallback={<PageFallback />}>
                  <NotFound />
                </Suspense>
              </main>
              <Footer />
            </div>
          </SiteConfigProvider>
        </BrowserRouter>
      </ErrorBoundary>
    );
  }

  // Standard & Isolated Route Shell
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AppRouterShell />
      </BrowserRouter>
    </ErrorBoundary>
  );
}

function LegacyDoodleRedirect() {
  const { search } = useLocation();
  return <Navigate to={`/doodles${search || ''}`} replace />;
}

function WeddingsFallback() {
  return (
    <div className="min-h-screen bg-[#FAF8F4] flex flex-col items-center justify-center p-6 gap-4">
      <span className="w-11 h-11 rounded-xl overflow-hidden bg-[#131214] border border-[#DFD7C8] inline-flex items-center justify-center shadow-xs">
        <img
          src="/favicon.png"
          alt="PreciousWeddings"
          width={44}
          height={44}
          className="w-full h-full object-cover scale-[1.37]"
        />
      </span>
      <div className="w-8 h-8 rounded-full border-2 border-[#C5A467] border-t-transparent animate-spin" />
    </div>
  );
}

function AppRouterShell() {
  const location = useLocation();
  const pathname = (location.pathname || '/').replace(/\/+$/, '') || '/';

  const isWeddingsSection =
    pathname === '/weddings' || pathname.startsWith('/weddings/');
  const isWeddingsAdmin =
    pathname === '/admin/weddings' || pathname.startsWith('/admin/weddings/');
  const isBellevueAdmin =
    pathname === '/admin/bellevuechaletsbypushella' ||
    pathname.startsWith('/admin/bellevuechaletsbypushella/');
  const isBellevueGuest =
    pathname === '/bellevuechalets' || pathname.startsWith('/bellevuechalets/');
  const isUnifiedAdmin =
    pathname === '/admin' ||
    (pathname.startsWith('/admin/') && !isWeddingsAdmin && !isBellevueAdmin);
  const singleSegMatch = /^\/([A-Za-z0-9][A-Za-z0-9-]{1,62}[A-Za-z0-9])$/.exec(pathname);
  const isServer404 =
    typeof window !== 'undefined' &&
    Boolean((window as any).__PW_IS_404__ || /page not found\s*\(404\)/i.test(document.title || ''));
  const isCandidateCoupleSlug = Boolean(
    !isServer404 && singleSegMatch && validateWeddingSlug(singleSegMatch[1]).valid
  );

  // Completely isolated Weddings Portal (/weddings) — login routes straight to unified /admin
  if (isWeddingsSection) {
    return (
      <Suspense fallback={<WeddingsFallback />}>
        <Routes>
          <Route path="/weddings" element={<WeddingsPortal />} />
          <Route path="/weddings/login" element={<Navigate to="/admin" replace />} />
          <Route path="/weddings/*" element={<NotFound />} />
        </Routes>
      </Suspense>
    );
  }

  // Completely isolated Weddings Admin Studio (no e-wish chrome, nav, footer, or AdSense)
  if (isWeddingsAdmin) {
    return (
      <Suspense fallback={<WeddingsFallback />}>
        <Routes>
          <Route path="/admin/weddings" element={<WeddingAdmin />} />
          <Route path="/admin/weddings/*" element={<WeddingAdmin />} />
        </Routes>
      </Suspense>
    );
  }

  // Completely isolated Bellevue Chalets by Pushella Admin Studio (private, auth-gated)
  if (isBellevueAdmin) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[#0F1412]" />}>
        <Routes>
          <Route path="/admin/bellevuechaletsbypushella" element={<BellevueAdmin />} />
          <Route path="/admin/bellevuechaletsbypushella/*" element={<BellevueAdmin />} />
        </Routes>
      </Suspense>
    );
  }

  // Completely isolated Bellevue Chalets Guest Card View (/bellevuechalets/:guestSlug)
  if (isBellevueGuest) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[#0F1412]" />}>
        <Routes>
          <Route path="/bellevuechalets/:guestSlug" element={<BellevueGuestCard />} />
          <Route path="/bellevuechalets" element={<Navigate to="/admin" replace />} />
          <Route path="/bellevuechalets/*" element={<NotFound />} />
        </Routes>
      </Suspense>
    );
  }

  // Unified Single-Directory Admin Login Portal (/admin -> role routes to E-Wish or Weddings Studio)
  if (isUnifiedAdmin) {
    return (
      <SiteConfigProvider>
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/admin" element={<Admin />} />
            <Route path="/admin/*" element={<Admin />} />
          </Routes>
        </Suspense>
      </SiteConfigProvider>
    );
  }

  // Completely isolated Couple Wedding E-Invitation Portal (/[coupleSlug]) — never redirects to e-cards
  if (isCandidateCoupleSlug) {
    return (
      <Suspense fallback={<WeddingsFallback />}>
        <Routes>
          <Route path="/:coupleSlug" element={<WeddingInvitation />} />
        </Routes>
      </Suspense>
    );
  }

  return (
    <SiteConfigProvider>
      <PageTrackerRunner />
      <div className="min-h-screen bg-[#faf9f6] flex flex-col font-sans text-stone-850">
        {/* ACCESSIBILITY SKIP NAVIGATION LINK */}
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-3 focus:bg-amber-400 focus:text-stone-950 focus:font-bold focus:rounded-lg focus:m-2">
          Skip to main content
        </a>

        {/* RESPONSIVE HEADER NAVIGATION */}
        <Navbar />

        {/* ACTIVE SUBPAGE COMPONENT CONTENT */}
        <main id="main-content" className="flex-1 min-h-[75vh]">
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/create" element={<Create />} />
              <Route path="/c/:shareId" element={<Create />} />
              <Route path="/v/:shareId" element={<Create />} />
              <Route path="/templates" element={<Templates />} />
              <Route path="/templates/:category" element={<TemplateCategory />} />
              <Route path="/gallery" element={<Navigate to="/templates" replace />} />
              <Route path="/wish" element={<WishCard />} />
              <Route path="/w/:wishId" element={<UniversalWishLoader />} />
              <Route path="/w" element={<UniversalWishLoader />} />
              <Route path="/card" element={<UniversalWishLoader />} />
              <Route path="/card/:wishId" element={<UniversalWishLoader />} />
              <Route path="/view" element={<UniversalWishLoader />} />
              <Route path="/view/:wishId" element={<UniversalWishLoader />} />
              <Route path="/open" element={<UniversalWishLoader />} />
              <Route path="/open/:wishId" element={<UniversalWishLoader />} />
              {/* DOODLES STUDIO & LEGACY REDIRECT */}
              <Route path="/doodles" element={<Doodles />} />
              <Route path="/christmas/handwritten" element={<LegacyDoodleRedirect />} />

              {/* DEDICATED CARD TYPE SEO ROUTES (GOOGLE INDEXED) */}
              <Route path="/birthday-cards" element={<TemplateCategory />} />
              <Route path="/birthday-wishes" element={<TemplateCategory />} />
              <Route path="/wedding-cards" element={<TemplateCategory />} />
              <Route path="/wedding-wishes" element={<TemplateCategory />} />
              <Route path="/anniversary-cards" element={<TemplateCategory />} />
              <Route path="/anniversary-wishes" element={<KeywordLanding pageType="anniversary-wishes" />} />
              <Route path="/wedding-invitations" element={<KeywordLanding pageType="wedding-invitations" />} />
              <Route path="/holiday-cards" element={<KeywordLanding pageType="holiday-cards" />} />
              <Route path="/christmas-cards" element={<TemplateCategory />} />
              <Route path="/thank-you-cards" element={<TemplateCategory />} />
              <Route path="/thank-you-wishes" element={<TemplateCategory />} />
              <Route path="/get-well-cards" element={<TemplateCategory />} />
              <Route path="/get-well-wishes" element={<TemplateCategory />} />
              <Route path="/congratulations-cards" element={<TemplateCategory />} />
              <Route path="/congratulations-wishes" element={<TemplateCategory />} />
              <Route path="/mothers-day-cards" element={<TemplateCategory />} />
              <Route path="/mothersday" element={<TemplateCategory />} />
              <Route path="/baby-cards" element={<TemplateCategory />} />
              <Route path="/sympathy-cards" element={<TemplateCategory />} />
              <Route path="/sympathy-wishes" element={<TemplateCategory />} />

              {/* INSTANT 5-SECOND QUICK WISH GENERATOR */}
              <Route path="/quick" element={<QuickWish />} />
              <Route path="/send-wish" element={<QuickWish />} />
              <Route path="/quick-wish" element={<QuickWish />} />

              {/* TOP SEARCH INTENT LANDING PAGES (HIGH-VALUE KEYWORDS) */}
              <Route path="/greeting-card-generator" element={<KeywordLanding pageType="greeting-card-generator" />} />
              <Route path="/birthday-card-generator" element={<KeywordLanding pageType="birthday-card-generator" />} />
              <Route path="/congratulations-card-generator" element={<KeywordLanding pageType="congratulations-card-generator" />} />
              <Route path="/wish-generator" element={<KeywordLanding pageType="wish-generator" />} />
              <Route path="/wish-friends" element={<KeywordLanding pageType="wish-friends" />} />
              <Route path="/cheer-people" element={<KeywordLanding pageType="cheer-people" />} />
              <Route path="/cheerup-a-friend" element={<KeywordLanding pageType="cheerup-a-friend" />} />
              <Route path="/good-luck-wishes" element={<KeywordLanding pageType="good-luck-wishes" />} />

              {/* CURATED WISHES & EDITORIAL HUBS */}
              <Route path="/wishes" element={<WishesLibrary />} />
              <Route path="/wishes/sinhala" element={<RegionalWishes lang="si" />} />
              <Route path="/wishes/tamil" element={<RegionalWishes lang="ta" />} />
              <Route path="/editorial-policy" element={<EditorialPolicy />} />

              <Route path="/pricing" element={<Pricing />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-service" element={<TermsOfService />} />
              <Route path="/terms" element={<TermsOfService />} />
              <Route path="/curation" element={<CurationLog />} />
              <Route path="/curation-log" element={<CurationLog />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/sitemap.xml" element={<DynamicSitemap />} />
              <Route path="/sitemap" element={<DynamicSitemap />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/admin/*" element={<Admin />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>

        {/* ORGANIZED SITE FOOTER */}
        <Footer />

        {/* COOKIE & PRIVACY CONSENT BANNER FOR ADSENSE COMPLIANCE */}
        <CookieConsentBanner />
      </div>
    </SiteConfigProvider>
  );
}
