import { useEffect, useRef } from 'react';
import { setupBidirectionalAnimations } from '../utils/gsapAnimations.js';

/**
 * Attaches bidirectional (top-to-bottom and bottom-to-top) GSAP ScrollTrigger
 * animations to a page/section scope ref and cleans up on route transitions.
 */
export function useBidirectionalGsap(dependencyKey) {
  const scopeRef = useRef(null);

  useEffect(() => {
    if (!scopeRef.current) return undefined;
    const cleanup = setupBidirectionalAnimations(scopeRef.current);
    return cleanup;
  }, [dependencyKey]);

  return scopeRef;
}
