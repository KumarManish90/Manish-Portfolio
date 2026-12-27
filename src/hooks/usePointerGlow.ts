import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';

export function usePointerGlow<T extends HTMLElement>(): RefObject<T | null> {
  const ref = useRef<T>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || matchMedia('(pointer: coarse)').matches) return;
    const move = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      element.style.setProperty('--pointer-x', `${((event.clientX - rect.left) / rect.width) * 100}%`);
      element.style.setProperty('--pointer-y', `${((event.clientY - rect.top) / rect.height) * 100}%`);
      element.style.setProperty('--tilt-x', `${((event.clientY - rect.top) / rect.height - .5) * -5}deg`);
      element.style.setProperty('--tilt-y', `${((event.clientX - rect.left) / rect.width - .5) * 7}deg`);
    };
    element.addEventListener('pointermove', move, { passive: true });
    return () => element.removeEventListener('pointermove', move);
  }, []);
  return ref;
}
