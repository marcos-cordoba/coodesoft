import type { ReactNode } from 'react';
import type { IconName } from '../../data/siteContent';
import styles from './FeatureIcon.module.css';

const GLYPHS: Record<IconName, ReactNode> = {
  book: (
    <>
      <path d="M6 5h9a3 3 0 0 1 3 3v11H9a3 3 0 0 1-3-3z" />
      <path d="M9 9h6M9 13h6" />
    </>
  ),
  link: (
    <>
      <circle cx="9" cy="12" r="4" />
      <circle cx="15" cy="12" r="4" />
    </>
  ),
  group: (
    <>
      <circle cx="12" cy="8" r="3" />
      <path d="M5 19c0-3.500 3-6 7-6s7 2.500 7 6" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3.500" />
    </>
  ),
  eye: (
    <>
      <path d="M3 12s3.500-6 9-6 9 6 9 6-3.500 6-9 6-9-6-9-6z" />
      <circle cx="12" cy="12" r="2.500" />
    </>
  ),
};

interface FeatureIconProps {
  name: IconName;
  size?: number;
}

/** Círculo verde con un ícono lineal oscuro. Es decorativo (aria-hidden). */
export default function FeatureIcon({ name, size = 32 }: FeatureIconProps) {
  return (
    <span className={styles.badge} style={{ width: size, height: size }} aria-hidden="true">
      <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {GLYPHS[name]}
      </svg>
    </span>
  );
}