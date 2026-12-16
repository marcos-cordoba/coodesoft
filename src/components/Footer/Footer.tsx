import { Link } from 'react-router';
import SocialIcon from '../SocialIcon/SocialIcon';
import { COMPANY, FOOTER, NAV_ITEMS, SOCIAL_LINKS } from '../../data/siteContent';
import styles from './Footer.module.css';

export default function Footer() {
  const { work, location, credit } = FOOTER;

  return (
    <footer className={styles.footer}>
      <div className={styles.main}>
        <div className={`container ${styles.grid}`}>
          <div>
            <h2 className={styles.heading}>{work.title}</h2>
            <ul className={styles.list}>
              <li><a href={`mailto:${work.email}`}>{work.email}</a></li>
              <li><a href={COMPANY.phoneHref}>{COMPANY.phoneLabel}</a></li>
            </ul>
          </div>

          <div>
            <h2 className={styles.heading}>{location.title}</h2>
            <address className={styles.address}>{location.address}</address>
          </div>

          <nav aria-label="Pie de página">
            <ul className={styles.list}>
              {NAV_ITEMS.map(({ path, label }) => (
                <li key={path}><Link to={path}>{label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={`container ${styles.bottomInner}`}>
          <p className={styles.credit}>{credit}</p>
          <ul className={styles.social}>
            {SOCIAL_LINKS.map(({ id, label, href }) => (
              <li key={id}>
                <a href={href} aria-label={label} target="_blank" rel="noopener noreferrer">
                  <SocialIcon name={id} size={20} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}