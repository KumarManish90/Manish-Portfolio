import { useEffect, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

export type PerformanceTier = 'full' | 'compact' | 'reduced';

export function usePerformanceTier(): PerformanceTier {
  const reduced = useReducedMotion();
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const media = matchMedia('(max-width: 767px), (pointer: coarse)');
    const update = () => setCompact(media.matches || navigator.hardwareConcurrency <= 4);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  return reduced ? 'reduced' : compact ? 'compact' : 'full';
}
