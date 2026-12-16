import type { CSSProperties } from 'react';
import FeatureIcon from '../FeatureIcon/FeatureIcon';
import { ABOUT_PAGE } from '../../data/siteContent';
import styles from './MissionVision.module.css';

export default function MissionVision() {
  const { image, items } = ABOUT_PAGE.missionVision;

  return (
    <section className={styles.section} style={{ '--image': `url(${image})` } as CSSProperties}>
      <div className={`container ${styles.container}`}>
        {items.map(({ id, icon, title, text }) => (
          <article key={id}>
            <div className={styles.heading}>
              <FeatureIcon name={icon} />
              <h2 className={styles.title}>{title}</h2>
            </div>
            <p className={styles.text}>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}