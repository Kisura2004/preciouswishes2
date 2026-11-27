import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { fetchCardBySlug } from '../lib/cardApi';
import WishCard from './WishCard';
import DeepawaliCard from './DeepawaliCard';
import QuickWishUnwrapExperience, { QuickWishData, QUICK_WISH_THEMES_CONFIG } from '../components/QuickWishUnwrapExperience';
import { QUICK_BUILD_TEMPLATES } from '../constants';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';

export default function UniversalWishLoader() {
  const { wishId } = useParams<{ wishId: string }>();
  const [searchParams] = useSearchParams();

  // Quick wish params from URL fallback
  const sParam = searchParams.get('s') || searchParams.get('sender') || '';
  const toParam = searchParams.get('to') || searchParams.get('recipient') || '';
  const tParam = (searchParams.get('t') || searchParams.get('type') || '') as QuickWishData['quickWishType'];
  const mParam = searchParams.get('m') || searchParams.get('msg') || searchParams.get('message') || '';
  const tidParam = searchParams.get('tid') || searchParams.get('template') || searchParams.get('templateId') || '';

  // Dynamic user-shared wishes: Social preview metadata (WhatsApp / iMessage) without indexing
  const senderDisplay = sParam.trim();
  const dynamicCardTitle = senderDisplay
    ? `You received a 3D musical card from ${senderDisplay} ✉️`
    : `Someone sent you a 3D musical card ✉️`;

  useDocumentMetadata({
    title: dynamicCardTitle,
    description: 'Tap to break the wax seal and open your animated greeting card.',
    ogImage: 'https://preciouswishes.com/og-envelope.png',
    noindex: true
  });

  const [quickWishData, setQuickWishData] = useState<QuickWishData | null>(() => {
    if (sParam || tidParam) {
      const validTypes: Array<QuickWishData['quickWishType']> = [
        'birthday_energetic', 'cheer_up', 'good_luck', 'daily_sunshine', 'super_proud'
      ];
      const resolvedType: QuickWishData['quickWishType'] = validTypes.includes(tParam) 
        ? tParam 
        : (tParam === ('birthday' as any) ? 'birthday_energetic' : (tParam === ('cheerup' as any) ? 'cheer_up' : 'birthday_energetic'));

      const matched = tidParam ? QUICK_BUILD_TEMPLATES.find(t => t.id === tidParam) : null;

      return {
        id: wishId || 'qw_instant',
        senderName: sParam,
        recipientName: toParam,
        quickWishType: resolvedType,
        customMessage: mParam || QUICK_WISH_THEMES_CONFIG[resolvedType]?.defaultMessage || '',
        templateId: tidParam || undefined,
        templateTitle: matched?.title,
        templateBackgroundImage: matched?.design?.backgroundImage
      };
    }
    return null;
  });

  const [targetType, setTargetType] = useState<'deepawali' | 'quick' | 'wish' | null>(() => {
    if (quickWishData) return 'quick';
    if (!wishId) return 'wish';
    if (wishId.startsWith('diwali_') || wishId.startsWith('diya_')) {
      return 'deepawali';
    }
    if (wishId.startsWith('qw_') || wishId.startsWith('kw_')) {
      return 'quick';
    }
    const themeParam = searchParams.get('theme') || searchParams.get('dtheme');
    if (themeParam === 'deepawali') return 'deepawali';
    if (themeParam === 'quick' || themeParam === 'birthday' || themeParam === 'cheerup') return 'quick';
    return null;
  });

  const [isLoading, setIsLoading] = useState<boolean>(targetType === null);

  useEffect(() => {
    if (targetType !== null && !isLoading) {
      return;
    }

    if (!wishId) {
      setIsLoading(false);
      return;
    }

    let isMounted = true;

    async function checkWishType() {
      // 0. Try unified Postgres card API first
      try {
        const card = await fetchCardBySlug(wishId!);
        if (card && isMounted) {
          const data = card.payload || {};
          if (card.cardType === 'deepawali' || data?.theme === 'deepawali') {
            setTargetType('deepawali');
            setIsLoading(false);
            return;
          }
          if (card.cardType === 'quick_wish' || data?.quickWishType || card.occasion === 'birthday') {
            const resolvedTid = data.templateId || tidParam;
            const matched = resolvedTid ? QUICK_BUILD_TEMPLATES.find(t => t.id === resolvedTid) : null;
            setQuickWishData({
              id: card.slug,
              senderName: card.senderName || data.senderName || sParam || 'A Caring Friend',
              recipientName: card.recipientName || data.recipientName || toParam || '',
              quickWishType: data.quickWishType || (tParam as any) || 'birthday_energetic',
              customMessage: card.message || data.customMessage || mParam || '',
              templateId: resolvedTid,
              templateTitle: data.templateTitle || matched?.title,
              templateBackgroundImage: data.templateBackgroundImage || matched?.design?.backgroundImage
            });
            setTargetType('quick');
            setIsLoading(false);
            return;
          }
          setTargetType('wish');
          setIsLoading(false);
          return;
        }
      } catch {}

      // 1. Try Firestore fallback
      try {
        const docRef = doc(db, 'interactive_wishes', wishId!);
        const snap = await getDoc(docRef);
        if (snap.exists()) {
          const data = snap.data();
          if (isMounted) {
            if (data?.theme === 'deepawali') {
              setTargetType('deepawali');
            } else if (data?.quickWishType || data?.id?.startsWith('qw_') || data?.occasion === 'birthday') {
              const resolvedTid = data.templateId || tidParam;
              const matched = resolvedTid ? QUICK_BUILD_TEMPLATES.find(t => t.id === resolvedTid) : null;
              setQuickWishData({
                id: data.id || wishId!,
                senderName: data.senderName || sParam || 'A Caring Friend',
                recipientName: data.recipientName || toParam || '',
                quickWishType: data.quickWishType || (tParam as any) || 'birthday_energetic',
                customMessage: data.customMessage || mParam || '',
                templateId: resolvedTid,
                templateTitle: data.templateTitle || matched?.title,
                templateBackgroundImage: data.templateBackgroundImage || matched?.design?.backgroundImage
              });
              setTargetType('quick');
            } else {
              setTargetType('wish');
            }
            setIsLoading(false);
            return;
          }
        }
      } catch (err) {
        console.warn('Firestore wish check fallback:', err);
      }

      // 2. Try Server fallback
      try {
        const res = await fetch(`/api/interactive-wishes/${wishId}`);
        if (res.ok) {
          const data = await res.json();
          if (isMounted) {
            if (data?.theme === 'deepawali') {
              setTargetType('deepawali');
            } else if (data?.quickWishType || data?.id?.startsWith('qw_') || data?.occasion === 'birthday') {
              const resolvedTid = data.templateId || tidParam;
              const matched = resolvedTid ? QUICK_BUILD_TEMPLATES.find(t => t.id === resolvedTid) : null;
              setQuickWishData({
                id: data.id || wishId!,
                senderName: data.senderName || sParam || 'A Caring Friend',
                recipientName: data.recipientName || toParam || '',
                quickWishType: data.quickWishType || (tParam as any) || 'birthday_energetic',
                customMessage: data.customMessage || mParam || '',
                templateId: resolvedTid,
                templateTitle: data.templateTitle || matched?.title,
                templateBackgroundImage: data.templateBackgroundImage || matched?.design?.backgroundImage
              });
              setTargetType('quick');
            } else {
              setTargetType('wish');
            }
            setIsLoading(false);
            return;
          }
        }
      } catch (err) {
        console.warn('Server wish check fallback:', err);
      }

      if (isMounted) {
        // If it starts with qw_, provide quick wish fallback
        if (wishId!.startsWith('qw_') || sParam || tidParam) {
          const resolvedTid = tidParam;
          const matched = resolvedTid ? QUICK_BUILD_TEMPLATES.find(t => t.id === resolvedTid) : null;
          setQuickWishData({
            id: wishId!,
            senderName: sParam || 'A Caring Friend',
            recipientName: toParam || '',
            quickWishType: (tParam as any) || 'birthday_energetic',
            customMessage: mParam || QUICK_WISH_THEMES_CONFIG['birthday_energetic'].defaultMessage,
            templateId: resolvedTid || undefined,
            templateTitle: matched?.title,
            templateBackgroundImage: matched?.design?.backgroundImage
          });
          setTargetType('quick');
        } else {
          setTargetType('wish');
        }
        setIsLoading(false);
      }
    }

    checkWishType();

    return () => {
      isMounted = false;
    };
  }, [wishId, targetType, isLoading, sParam, toParam, mParam, tidParam, tParam]);

  if (isLoading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center space-y-4 font-sans select-none">
        <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-700 animate-pulse">
          <div className="w-4 h-4 rounded-full bg-amber-500 shadow-sm" />
        </div>
        <div className="space-y-1">
          <h1 className="text-base font-serif font-bold text-stone-900">Unfolding Keepsake Greeting</h1>
          <p className="text-xs text-stone-500 font-light">Loading personalized message and celebration soundscape...</p>
        </div>
      </div>
    );
  }

  if (targetType === 'deepawali') {
    return <DeepawaliCard />;
  }

  if (targetType === 'quick' && quickWishData) {
    return <QuickWishUnwrapExperience wish={quickWishData} />;
  }

  return <WishCard />;
}
