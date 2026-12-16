import { useEffect } from 'react';
import { useAssistant } from '../../AssistantWidget/AssistantContext';
import { ABOUT_PAGE } from '../../data/siteContent';
import styles from './Team.module.css';

export default function Team() {
  const { kicker, title, members } = ABOUT_PAGE.team;
  const { react, calmDown } = useAssistant();

  // Si se sale de la página con el mouse encima, Coody no se queda con la reacción puesta
  useEffect(() => () => calmDown(), [calmDown]);

  return (
    <section className={styles.section} aria-labelledby="team-title">
      <div className="container">
        <header className={styles.header}>
          <p className={styles.kicker}>{kicker}</p>
          <h2 id="team-title" className={styles.title}>{title}</h2>
        </header>

        <ul className={styles.grid}>
          {members.map(({ id, name, role, photo, hoverPhoto, reaction }) => (
            // El <li> queda quieto (detecta el hover) y el .card interior es el que gira.
            <li
              key={id}
              className={styles.member}
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') react(reaction ?? 'impressed', name);
              }}
              onPointerLeave={calmDown}
            >
              <div className={styles.card}>
                <div className={styles.frame}>
                  <img src={photo} alt="" loading="lazy" width={280} height={280} decoding="async" className={styles.photo} />
                  {hoverPhoto && (
                    <img src={hoverPhoto} alt="" loading="lazy" width={280} height={280} decoding="async" className={styles.photoHover} />
                  )}
                </div>
                <h3 className={styles.name}>{name}</h3>
                <p className={styles.role}>{role}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}