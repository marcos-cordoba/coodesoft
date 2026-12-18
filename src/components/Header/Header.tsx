import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import ButtonLink from '../ButtonLink/ButtonLink';
import SocialIcon from '../SocialIcon/SocialIcon';
import { COMPANY, NAV_ITEMS, REPOS_LINK, SOCIAL_LINKS } from '../../data/siteContent';
import styles from './Header.module.css';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className={styles.header}>
      <a className={styles.skipLink} href="#contenido">
        Saltar al contenido
      </a>

      <div className={styles.topBar}>
        <div className={`container ${styles.topBarInner}`}>
          <Link to="/" className={styles.logo} aria-label={`${COMPANY.name}, ir al inicio`}>
            <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinejoin="round" />
            </svg>
            <span>coodesoft</span>
          </Link>

          <a className={styles.phone} href={COMPANY.phoneHref}>
            Llamanos: {COMPANY.phoneLabel}
          </a>

          <ul className={styles.social}>
            {SOCIAL_LINKS.map(({ id, label, href }) => (
              <li key={id}>
                <a href={href} aria-label={label} target="_blank" rel="noopener noreferrer">
                  <SocialIcon name={id} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={`container ${styles.navBar}`}>
        <button
          type="button"
          className={styles.menuButton}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={styles.menuIcon} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>

        <nav
          id="main-nav"
          className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}
          aria-label="Principal"
        >
          <ul className={styles.navList}>
            {NAV_ITEMS.map(({ path, label }) => (
              <li key={path}>
                <NavLink
                  to={path}
                  end={path === '/'}
                  className={styles.navLink}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className={styles.navAction}>
            <ButtonLink href={REPOS_LINK.href} variant="accent" external>
              {REPOS_LINK.label}
            </ButtonLink>
          </div>
        </nav>
      </div>
    </header>
  );
}