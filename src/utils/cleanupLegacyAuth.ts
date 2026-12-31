/**
 * One-time startup cleanup that removes all legacy client-side admin storage keys
 * from browsers that previously used the deprecated client-side login flow.
 */
export function cleanupLegacyAdminStorage(): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    const legacyPrefix = ['preciouswishes', 'admin', ''].join('_');
    for (let i = window.localStorage.length - 1; i >= 0; i--) {
      const key = window.localStorage.key(i);
      if (key && key.startsWith(legacyPrefix)) {
        window.localStorage.removeItem(key);
      }
    }
  } catch {
    // Ignore storage errors in restricted browsers/iframes
  }
}
