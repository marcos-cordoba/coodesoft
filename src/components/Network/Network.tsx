import ButtonLink from '../ButtonLink/ButtonLink';
import { NETWORK } from '../../data/siteContent';
import styles from './Network.module.css';

export default function Network() {
  const { intro, title, cta, cities } = NETWORK;

  return (
    <section className={styles.section} aria-labelledby="network-title">
      <div className={`container ${styles.header}`}>
        <div>
          <p className={styles.intro}>{intro}</p>
          <h2 id="network-title" className={styles.title}>{title}</h2>
        </div>
        <ButtonLink href={cta.href} variant="accent">{cta.label}</ButtonLink>
      </div>

      <div className={styles.citiesWrapper}>
        <ul className={styles.cities}>
          {cities.map(({ id, name, region, image }) => (
            <li key={id} className={styles.card}>
              <img src={image} alt="" loading="lazy" className={styles.image} />
              <div className={styles.caption}>
                <h3 className={styles.cityName}>{name}</h3>
                <p className={styles.region}>{region}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}