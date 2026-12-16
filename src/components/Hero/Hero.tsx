import ButtonLink from '../ButtonLink/ButtonLink';
import { HERO } from '../../data/siteContent';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className="container">
        <p className={styles.kicker}>{HERO.kicker}</p>
        <h1 id="hero-title" className={styles.title}>
          {HERO.title}
        </h1>
        <p className={styles.text}>{HERO.text}</p>
        <div className={styles.actions}>
          <ButtonLink href="/servicios" variant="dark">Servicios</ButtonLink>
          <ButtonLink href="/contactanos" variant="outline">Contactanos</ButtonLink>
        </div>
      </div>
    </section>
  );
}