import ButtonLink from '../ButtonLink/ButtonLink';
import { ABOUT } from '../../data/siteContent';
import styles from './About.module.css';

export default function About() {
  const { title, subtitle, text, cta, stats } = ABOUT;

  return (
    <section className={styles.section} aria-labelledby="about-title">
      <div className={`container ${styles.container}`}>
        <div className={styles.intro}>
          <div className={styles.card}>
            <h2 id="about-title" className={styles.title}>{title}</h2>
            <h3 className={styles.subtitle}>{subtitle}</h3>
            <p className={styles.text}>{text}</p>
            <ButtonLink href={cta.href} variant="dark">{cta.label}</ButtonLink>
          </div>

          <dl className={styles.stats}>
            {stats.map(({ id, value, description }) => (
              <div key={id} className={styles.stat}>
                <dt className={styles.statValue}>{value}</dt>
                <dd className={styles.statText}>{description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}