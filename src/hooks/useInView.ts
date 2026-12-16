import { useEffect, useRef, useState } from 'react';

/**
 * Devuelve un ref y un booleano que pasa a true (una sola vez) cuando el
 * elemento entra en pantalla. Útil para animaciones de aparición al hacer scroll.
 */
export function useInView<T extends Element = HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isInView };
}