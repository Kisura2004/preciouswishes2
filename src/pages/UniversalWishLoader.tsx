import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import WishCard from './WishCard';
import DeepawaliCard from './DeepawaliCard';
import { Sparkles } from 'lucide-react';

export default function UniversalWishLoader() {
  const { wishId } = useParams<{ wishId: string }>();
  const [searchParams] = useSearchParams();
  const [targetType, setTargetType] = useState<'deepawali' | 'wish' | null>(() => {
    if (!wishId) return 'wish';
    if (wishId.startsWith('diwali_') || wishId.startsWith('diya_')) {
      return 'deepawali';
    }
    const themeParam = searchParams.get('theme') || searchParams.get('dtheme');
    if (themeParam === 'deepawali') return 'deepawali';
    return null;
  });
  const [isLoading, setIsLoading] = useState<boolean>(targetType === null);

  useEffect(() => {
    if (!wishId || targetType !== null) {
      setIsLoading(false);
      return;
    }

    let isMounted = true;

    async function checkWishType() {
      // 1. Try Firestore first
      try {
        const docRef = doc(db, 'interactive_wishes', wishId!);
        const snap = await getDoc(docRef);
        if (snap.exists()) {
          const data = snap.data();
          if (isMounted) {
            setTargetType(data?.theme === 'deepawali' ? 'deepawali' : 'wish');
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
            setTargetType(data?.theme === 'deepawali' ? 'deepawali' : 'wish');
            setIsLoading(false);
            return;
          }
        }
      } catch (err) {
        console.warn('Server wish check fallback:', err);
      }

      if (isMounted) {
        // Default to seasonal WishCard if not specified
        setTargetType('wish');
        setIsLoading(false);
      }
    }

    checkWishType();

    return () => {
      isMounted = false;
    };
  }, [wishId, targetType]);

  if (isLoading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center space-y-4 font-sans select-none">
        <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-600 animate-pulse">
          <Sparkles size={24} />
        </div>
        <div className="space-y-1">
          <h2 className="text-base font-serif font-bold text-stone-900">Unfolding Keepsake Greeting</h2>
          <p className="text-xs text-stone-500 font-light">Loading personalized message and music soundscape...</p>
        </div>
      </div>
    );
  }

  if (targetType === 'deepawali') {
    return <DeepawaliCard />;
  }

  return <WishCard />;
}
