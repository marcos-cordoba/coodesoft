import { useId, type ComponentPropsWithoutRef, type RefObject } from 'react';
import { MOODS, VARIANTS, type Mood, type Variant } from './constants';
import SantaDecor from './SantaDecor';
import styles from './AssistantWidget.module.css';

const SLEEP_ZZZ_ITEMS = [
  { id: 'zzz-1', x: 184, y: 74, fontSize: 15, delay: '0s' },
  { id: 'zzz-2', x: 196, y: 58, fontSize: 18, delay: '0.8s' },
  { id: 'zzz-3', x: 210, y: 42, fontSize: 21, delay: '1.6s' },
] as const;

interface EyeProps {
  cx: number;
  cy: number;
  ballFill: string;
  /** Ojos muy abiertos con pupilas chicas (sorpresa). */
  wide?: boolean;
}

function Eye({ cx, cy, ballFill, wide = false }: EyeProps) {
  return (
    <g className={styles.eyeLid}>
      <ellipse cx={cx} cy={cy} rx={wide ? 26 : 24} ry={wide ? 31 : 28} fill={ballFill} stroke="#1e293b" strokeWidth="3" />
      <circle cx={cx} cy={cy} r={wide ? 6 : 10} fill="#0f172a" className={styles.pupil} />
      <circle cx={cx - 3} cy={cy - 4} r={wide ? 2.5 : 3.5} fill="#ffffff" className={styles.glint} />
    </g>
  );
}

interface EyebrowProps {
  side: 'left' | 'right';
  pathData: string;
}

function Eyebrow({ side, pathData }: EyebrowProps) {
  const sideClass = side === 'left' ? styles.eyebrowLeft : styles.eyebrowRight;

  return (
    <path
      d={pathData}
      fill="none"
      stroke="#0f172a"
      strokeWidth="7"
      strokeLinecap="round"
      className={`${styles.eyebrow} ${sideClass}`}
    />
  );
}

interface MascotAvatarProps
  extends Omit<ComponentPropsWithoutRef<'button'>, 'onClick' | 'children' | 'className' | 'type'> {
  svgRef: RefObject<SVGSVGElement | null>;
  buttonRef?: RefObject<HTMLButtonElement | null>;
  mood: Mood;
  variant: Variant;
  onInteract: () => void;
}

export default function MascotAvatar({
  svgRef,
  buttonRef,
  mood,
  variant,
  onInteract,
  ...buttonProps
}: MascotAvatarProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gradId = (name: string) => `${uid}-${name}`;
  const url = (name: string) => `url(#${gradId(name)})`;
  const isSleeping = mood === MOODS.SLEEPING;
  const isLaughing = mood === MOODS.LAUGHING;
  const isImpressed = mood === MOODS.IMPRESSED;
  const isSanta = variant === VARIANTS.SANTA;

  return (
    <button
      ref={buttonRef}
      type="button"
      className={styles.avatarButton}
      onClick={onInteract}
      aria-label="Asistente animado: tocá para interactuar"
      {...buttonProps}
    >
      <svg ref={svgRef} viewBox="0 -24 260 274" className={styles.svg} aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={gradId('dark')} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#64686c" />
            <stop offset="100%" stopColor="#3f4245" />
          </linearGradient>
          <linearGradient id={gradId('green')} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4ade80" />
            <stop offset="100%" stopColor="#16a34a" />
          </linearGradient>
          <radialGradient id={gradId('eye')} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="75%" stopColor="#f1f5f9" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </radialGradient>
        </defs>

        <g className={styles.mascotGroup} data-mood={mood}>
          <ellipse cx="130" cy="228" rx="58" ry="8" fill="rgba(0, 0, 0, 0.35)" />

          <polygon
            points="130,24 206,68 206,156 130,200 54,156 54,68"
            fill="none"
            stroke={url('dark')}
            strokeWidth="22"
            strokeLinejoin="miter"
          />
          <polyline
            points="130,24 54,68 54,156 130,200"
            fill="none"
            stroke={url('dark')}
            strokeWidth="22"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points="130,200 206,156 206,68 130,24"
            fill="none"
            stroke={url('green')}
            strokeWidth="22"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line x1="54" y1="142" x2="54" y2="156" stroke={url('green')} strokeWidth="22" strokeLinecap="square" />

          {isSleeping ? (
            <>
              <path d="M84,124 Q104,134 124,124" fill="none" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
              <path d="M136,124 Q156,134 176,124" fill="none" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
              {SLEEP_ZZZ_ITEMS.map(({ id, x, y, fontSize, delay }) => (
                <text
                  key={id}
                  x={x}
                  y={y}
                  fill="#0f172a"
                  fontSize={fontSize}
                  fontWeight="700"
                  fontFamily="system-ui, sans-serif"
                  className={styles.zzzText}
                  style={{ animationDelay: delay }}
                >
                  Zzz
                </text>
              ))}
            </>
          ) : isLaughing ? (
            <>
              <path d="M82,128 Q104,104 126,128" fill="none" stroke="#0f172a" strokeWidth="6" strokeLinecap="round" />
              <path d="M134,128 Q156,104 178,128" fill="none" stroke="#0f172a" strokeWidth="6" strokeLinecap="round" />
            </>
          ) : (
            <>
              <Eye cx={104} cy={122} ballFill={url('eye')} wide={isImpressed} />
              <Eye cx={156} cy={122} ballFill={url('eye')} wide={isImpressed} />
            </>
          )}

          <Eyebrow side="left" pathData="M78,86 Q102,73 122,84" />
          <Eyebrow side="right" pathData="M138,84 Q158,73 182,86" />

          {/* Bocas del modo clásico (con barba, las dibuja SantaDecor) */}
          {!isSanta && isImpressed && <ellipse cx="130" cy="167" rx="9" ry="11" fill="#0f172a" />}
          {!isSanta && isLaughing && <path d="M114,158 Q130,186 146,158 Z" fill="#0f172a" />}

          {isSanta && <SantaDecor isLaughing={isLaughing} isImpressed={isImpressed} />}
        </g>
      </svg>
    </button>
  );
}