import type { CSSProperties } from 'react';
import ButtonLink from '../ButtonLink/ButtonLink';
import { useInView } from '../../hooks/useInView';
import { BANNER } from '../../data/siteContent';
import styles from './ServicesBanner.module.css';

const toImageVar = (image: string) => ({ '--image': `url(${image})` }) as CSSProperties;

export default function ServicesBanner() {
  const { team, services } = BANNER;
  const { ref, isInView } = useInView<HTMLDivElement>(0.2);

  return (
    <div ref={ref} className={isInView ? `${styles.banner} ${styles.visible}` : styles.banner}>
      <section
        className={`${styles.panel} ${styles.team}`}
        style={toImageVar(team.image)}
        aria-labelledby="team-title"
      >
        <p className={styles.kicker}>{team.kicker}</p>
        <h2 id="team-title" className={styles.title}>{team.title}</h2>
        <p className={styles.text}>{team.text}</p>
        <ButtonLink href={team.cta.href} variant="dark">{team.cta.label}</ButtonLink>
      </section>

      <section
        className={`${styles.panel} ${styles.services}`}
        style={toImageVar(services.image)}
        aria-labelledby="services-title"
      >
        <h2 id="services-title" className={styles.servicesTitle}>{services.title}</h2>
        <ul className={styles.list}>
          {services.items.map((item, index) => (
            <li key={item} className={styles.item} style={{ '--i': index } as CSSProperties}>
              {item}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}