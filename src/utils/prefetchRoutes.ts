/**
 * Route chunk prefetching on pointer intent (hover / focus / touchstart).
 * Ensures secondary route bundles warm up before navigation click finishes,
 * making page transitions feel instant with zero visual layout impact.
 */
const prefetchedRoutes = new Set<string>();

const ROUTE_LOADERS: Array<[prefix: string, loader: () => Promise<unknown>]> = [
  ['/create', () => import('../pages/Create')],
  ['/templates', () => import('../pages/Templates')],
  ['/weddings', () => import('../pages/WeddingsPortal')],
  ['/christmas', () => import('../pages/ChristmasCard')],
  ['/quick', () => import('../pages/QuickWish')],
  ['/wishes', () => import('../pages/WishesLibrary')],
  ['/faq', () => import('../pages/FAQ')],
  ['/about', () => import('../pages/About')],
  ['/pricing', () => import('../pages/Pricing')],
  ['/blog', () => import('../pages/Blog')],
];

export function prefetchRoute(path: string): void {
  if (typeof window === 'undefined' || !path) return;
  const normalized = path.split('?')[0].split('#')[0] || '/';
  if (normalized === '/' || prefetchedRoutes.has(normalized)) return;

  for (const [prefix, loader] of ROUTE_LOADERS) {
    if (normalized === prefix || normalized.startsWith(`${prefix}/`)) {
      if (prefetchedRoutes.has(prefix)) return;
      prefetchedRoutes.add(prefix);
      prefetchedRoutes.add(normalized);
      void loader().catch(() => {
        prefetchedRoutes.delete(prefix);
        prefetchedRoutes.delete(normalized);
      });
      return;
    }
  }
}
