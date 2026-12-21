import { useMemo } from 'react';

/**
 * Checks whether the current URL is the family invitation route:
 * - /family or /family/
 * - ?family (any value, including empty ?family)
 */
export function useFamilyMode(): boolean {
  return useMemo(() => {
    if (typeof window === 'undefined') return false;
    const path = window.location.pathname.toLowerCase().replace(/\/+$/, '');
    const params = new URLSearchParams(window.location.search);
    return path === '/family' || path.endsWith('/family') || params.has('family');
  }, []);
}
