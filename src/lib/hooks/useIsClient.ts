import { useSyncExternalStore } from 'react';

const emptySubscribe = () => () => {};

/**
 * Retourne `false` pendant le SSR / l'hydratation initiale, puis `true` côté client
 * sans recourir à un `setState` dans `useEffect`.
 */
export function useIsClient(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}
