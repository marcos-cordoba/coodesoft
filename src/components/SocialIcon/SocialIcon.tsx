import type { ReactNode } from 'react';
import type { SocialNetwork } from '../../data/siteContent';

const GLYPHS: Record<SocialNetwork, ReactNode> = {
  facebook: (
    <path d="M13 21v-8h3l.5-3.5H13V7.5c0-1 .3-1.7 1.8-1.7h1.9V2.700c-.3 0-1.4-.2-2.600-.2-2.500 0-4.200 1.500-4.200 4.300v2.700H7V13h2.900v8z" />
  ),
  instagram: (
    <g fill="none" stroke="var(--icon-glyph, var(--color-bg))" strokeWidth="1.800">
      <rect x="5" y="5" width="14" height="14" rx="4" />
      <circle cx="12" cy="12" r="3.200" />
      <circle cx="16.200" cy="7.800" r=".4" />
    </g>
  ),
  linkedin: (
    <path d="M6.500 9.500H9V18H6.500zM7.750 5.800a1.450 1.450 0 1 1 0 2.900 1.450 1.450 0 0 1 0-2.900zM10.500 9.500h2.400v1.200c.4-.7 1.300-1.400 2.600-1.400 2.600 0 3.100 1.700 3.100 3.900V18h-2.500v-4.200c0-1 0-2.200-1.400-2.200s-1.600 1-1.600 2.100V18h-2.600z" />
  ),
};

interface SocialIconProps {
  name: SocialNetwork;
  size?: number;
}

export default function SocialIcon({ name, size = 28 }: SocialIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect width="24" height="24" rx="4" fill="currentColor" />
      <g fill="var(--icon-glyph, var(--color-bg))">{GLYPHS[name]}</g>
    </svg>
  );
}