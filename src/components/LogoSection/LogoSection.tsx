import { useId } from 'react';
import { MARQUEE_COPIES, useMarquee } from '../../hooks/useMarquee';
import styles from './LogoSection.module.css';

interface LogoItem {
  id: string;
  name: string;
  logo: string;
}

interface LogoSectionProps {
  kicker: string;
  title: string;
  items: readonly LogoItem[];
  /** Velocidad del carrusel en píxeles por segundo. */
  speed?: number;
}

/** Título + carrusel infinito de logos (clientes, tecnologías...). */
export default function LogoSection({ kicker, title, items, speed = 45 }: LogoSectionProps) {
  const titleId = useId();
  const { viewportRef, trackRef } = useMarquee(speed);

  return (
    <section className={styles.section} aria-labelledby={titleId}>
      <div className="container">
        <header className={styles.header}>
          <p className={styles.kicker}>{kicker}</p>
          <h2 id={titleId} className={styles.title}>{title}</h2>
        </header>

        <div ref={viewportRef} className={styles.viewport}>
          <ul ref={trackRef} className={styles.track}>
            {Array.from({ length: MARQUEE_COPIES }, (_, copy) =>
              items.map(({ id, name, logo }) => (
                // Las copias son solo para el efecto infinito: se ocultan a lectores de pantalla.
                <li key={`${copy}-${id}`} className={styles.item} aria-hidden={copy > 0 ? true : undefined}>
                  <img src={logo} alt={copy === 0 ? name : ''} draggable={false} className={styles.logo} />
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}