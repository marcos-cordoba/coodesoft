import { useEffect, useRef } from 'react';

/** Cantidad de veces que se repite el contenido dentro de la pista (original + copias). */
export const MARQUEE_COPIES = 3;

/**
 * Carrusel infinito: la pista avanza sola y también se puede arrastrar con el
 * mouse o el dedo. Se pausa mientras el mouse está encima o se arrastra, y
 * respeta `prefers-reduced-motion` (sin movimiento automático, pero se puede arrastrar).
 *
 * @param speed velocidad en píxeles por segundo
 */
export function useMarquee(speed = 45) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    let period = 0; // ancho de una copia del contenido
    let offset = 0;
    let frame = 0;
    let lastTime = performance.now();
    let hovering = false;
    let dragging = false;
    let dragStartX = 0;
    let dragStartOffset = 0;

    const measure = () => {
      period = track.getBoundingClientRect().width / MARQUEE_COPIES;
    };

    const render = () => {
      if (period > 0) offset = ((offset % period) + period) % period;
      track.style.transform = `translate3d(${-offset}px, 0, 0)`;
    };

    const tick = (now: number) => {
      const delta = Math.min(now - lastTime, 64) / 1000;
      lastTime = now;
      if (!hovering && !dragging && !reducedMotion.matches) {
        offset += speed * delta;
        render();
      }
      frame = window.requestAnimationFrame(tick);
    };

    const handlePointerEnter = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') hovering = true;
    };

    const handlePointerLeave = () => {
      hovering = false;
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      dragging = true;
      dragStartX = event.clientX;
      dragStartOffset = offset;
      viewport.dataset.dragging = 'true';
      viewport.setPointerCapture(event.pointerId);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!dragging) return;
      offset = dragStartOffset - (event.clientX - dragStartX);
      render();
    };

    const endDrag = (event: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      delete viewport.dataset.dragging;
      if (viewport.hasPointerCapture(event.pointerId)) viewport.releasePointerCapture(event.pointerId);
    };

    // Las imágenes tardan en cargar y cambian el ancho: se vuelve a medir.
    const resizeObserver = new ResizeObserver(() => {
      measure();
      render();
    });

    measure();
    resizeObserver.observe(track);
    viewport.addEventListener('pointerenter', handlePointerEnter);
    viewport.addEventListener('pointerleave', handlePointerLeave);
    viewport.addEventListener('pointerdown', handlePointerDown);
    viewport.addEventListener('pointermove', handlePointerMove);
    viewport.addEventListener('pointerup', endDrag);
    viewport.addEventListener('pointercancel', endDrag);
    frame = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      viewport.removeEventListener('pointerenter', handlePointerEnter);
      viewport.removeEventListener('pointerleave', handlePointerLeave);
      viewport.removeEventListener('pointerdown', handlePointerDown);
      viewport.removeEventListener('pointermove', handlePointerMove);
      viewport.removeEventListener('pointerup', endDrag);
      viewport.removeEventListener('pointercancel', endDrag);
      track.style.transform = '';
    };
  }, [speed]);

  return { viewportRef, trackRef };
}