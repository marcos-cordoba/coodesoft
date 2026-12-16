import type { ReactNode } from 'react';
import { Link } from 'react-router';
import styles from './ButtonLink.module.css';

type ButtonVariant = 'accent' | 'dark' | 'outline';

interface ButtonLinkProps {
  /** Ruta interna ("/servicios"), URL externa (con `external`) o mailto:/tel:. */
  href: string;
  variant?: ButtonVariant;
  external?: boolean;
  children: ReactNode;
}

export default function ButtonLink({ href, variant = 'dark', external = false, children }: ButtonLinkProps) {
  const className = `${styles.button} ${styles[variant]}`;
  const isProtocolLink = /^(mailto|tel):/.test(href);

  if (external || isProtocolLink) {
    // Las URL externas se abren en otra pestaña; mailto: y tel: no.
    const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
    return (
      <a href={href} className={className} {...externalProps}>
        {children}
      </a>
    );
  }

  return (
    <Link to={href} className={className}>
      {children}
    </Link>
  );
}