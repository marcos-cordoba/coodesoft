import { useId } from 'react';
import ButtonLink from '../ButtonLink/ButtonLink';
import { COMPANY, CONTACT_PAGE, FOOTER } from '../../data/siteContent';
import styles from './ContactDetails.module.css';

export default function ContactDetails() {
  const { kicker, title, office, mapQuery, mapTitle, cta } = CONTACT_PAGE;
  const titleId = useId();
  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`;

  return (
    <section className={styles.section} aria-labelledby={titleId}>
      <div className={`container ${styles.container}`}>
        <header className={styles.header}>
          <p className={styles.kicker}>{kicker}</p>
          <h2 id={titleId} className={styles.title}>{title}</h2>
        </header>

        <div className={styles.details}>
          <div>
            <h3 className={styles.office}>{office}</h3>

            <dl className={styles.list}>
              <div>
                <dt className={styles.label}>Dirección:</dt>
                <dd className={styles.value}>{FOOTER.location.address}</dd>
              </div>
              <div>
                <dt className={styles.label}>Teléfono:</dt>
                <dd className={styles.value}>
                  <a href={COMPANY.phoneHref}>{COMPANY.phoneLabel}</a>
                </dd>
              </div>
              <div>
                <dt className={styles.label}>Email:</dt>
                <dd className={styles.value}>
                  <a href={`mailto:${FOOTER.work.email}`}>{FOOTER.work.email}</a>
                </dd>
              </div>
            </dl>

            <ButtonLink href={cta.href} variant="accent">{cta.label}</ButtonLink>
          </div>

          <iframe
            src={mapUrl}
            title={mapTitle}
            className={styles.map}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}