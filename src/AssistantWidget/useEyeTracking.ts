import { useEffect, type RefObject } from 'react';
import { PUPIL_MAX_OFFSET, PUPIL_SENSITIVITY } from './constants';

const clamp = (value: number): number =>
  Math.max(-PUPIL_MAX_OFFSET, Math.min(PUPIL_MAX_OFFSET, value / PUPIL_SENSITIVITY));

/**
 * Sigue el puntero y escribe el desplazamiento de las pupilas como variables
 * CSS (--pupil-x / --pupil-y) en el SVG. No usa estado de React, así que
 * mover el mouse no provoca re-renders.
 */
export function useEyeTracking(svgRef: RefObject<SVGSVGElement | null>, isEnabled: boolean): void {
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return undefined;

    const setPupils = (dx: number, dy: number) => {
      svg.style.setProperty('--pupil-x', String(dx));
      svg.style.setProperty('--pupil-y', String(dy));
    };

    if (!isEnabled) {
      setPupils(0, 0);
      return undefined;
    }

    let frame: number | null = null;

    const handlePointerMove = (event: PointerEvent) => {
      if (frame !== null) return;
      const { clientX, clientY } = event;

      frame = window.requestAnimationFrame(() => {
        frame = null;
        const rect = svg.getBoundingClientRect();
        setPupils(
          clamp(clientX - (rect.left + rect.width / 2)),
          clamp(clientY - (rect.top + rect.height / 2))
        );
      });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [svgRef, isEnabled]);
}