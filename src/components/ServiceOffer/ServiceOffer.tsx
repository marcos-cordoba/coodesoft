import { useId } from 'react';
import ButtonLink from '../ButtonLink/ButtonLink';
import { SERVICES_PAGE } from '../../data/siteContent';
import styles from './ServiceOffer.module.css';

export default function ServiceOffer() {
  const { kicker, title, items } = SERVICES_PAGE.offer;
  const titleId = useId();

  return (
    <section className={styles.section} aria-labelledby={titleId}>
      <div className="container">
        <header className={styles.header}>
          <p className={styles.kicker}>{kicker}</p>
          <h2 id={titleId} className={styles.title}>{title}</h2>
        </header>

        <ul className={styles.grid}>
          {items.map(({ id, title: itemTitle, text, image, cta }) => (
            <li key={id}>
              <article className={styles.card}>
                <img
                  src={image}
                  alt=""
                  width={380}
                  height={250}
                  loading="lazy"
                  decoding="async"
                  className={styles.image}
                />
                <h3 className={styles.cardTitle}>{itemTitle}</h3>
                <p className={styles.cardText}>{text}</p>
                {cta && (
                  <div className={styles.cta}>
                    <ButtonLink href={cta.href} variant="accent">{cta.label}</ButtonLink>
                  </div>
                )}
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}