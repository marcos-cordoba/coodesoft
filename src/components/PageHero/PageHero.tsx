import type { CSSProperties } from 'react';
import styles from './PageHero.module.css';

interface PageHeroProps {
  title: string;
  text?: string;
  /** Foto de fondo (ruta en public/). Sin esto usa el fondo de código. */
  image?: string;
  /** Título centrado y cabecera más baja. */
  centered?: boolean;
}

/** Cabecera oscura de las páginas interiores (queda debajo del header superpuesto). */
export default function PageHero({ title, text, image, centered = false }: PageHeroProps) {
  const className = [styles.hero, image ? styles.withImage : '', centered ? styles.centered : '']
    .filter(Boolean)
    .join(' ');

  return (
    <section
      className={className}
      style={image ? ({ '--image': `url(${image})` } as CSSProperties) : undefined}
      aria-labelledby="page-title"
    >
      <div className="container">
        <h1 id="page-title" className={styles.title}>{title}</h1>
        {text && <p className={styles.text}>{text}</p>}
      </div>
    </section>
  );
}