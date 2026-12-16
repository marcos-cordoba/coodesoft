import ButtonLink from '../ButtonLink/ButtonLink';
import FeatureIcon from '../FeatureIcon/FeatureIcon';
import { ABOUT_PAGE } from '../../data/siteContent';
import styles from './AboutIntro.module.css';

export default function AboutIntro() {
  const { kicker, title, paragraphs, cta, values } = ABOUT_PAGE.intro;

  return (
    <section className={styles.section} aria-labelledby="intro-title">
      <div className={`container ${styles.container}`}>
        <div>
          <p className={styles.kicker}>{kicker}</p>
          <h2 id="intro-title" className={styles.title}>{title}</h2>
          {paragraphs.map((text) => (
            <p key={text} className={styles.text}>{text}</p>
          ))}
          <ButtonLink href={cta.href} variant="dark">{cta.label}</ButtonLink>
        </div>

        <ul className={styles.values}>
          {values.map(({ id, icon, title: valueTitle, text }) => (
            <li key={id} className={styles.value}>
              <FeatureIcon name={icon} />
              <div>
                <h3 className={styles.valueTitle}>{valueTitle}</h3>
                <p className={styles.valueText}>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}