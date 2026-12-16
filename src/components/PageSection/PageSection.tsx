import type { ReactNode } from 'react';
import styles from './PageSection.module.css';

interface PageSectionProps {
  children: ReactNode;
}

/** Sección blanca genérica para el contenido de las páginas interiores. */
export default function PageSection({ children }: PageSectionProps) {
  return (
    <section className={styles.section}>
      <div className="container">{children}</div>
    </section>
  );
}