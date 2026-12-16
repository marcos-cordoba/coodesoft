import styles from './AssistantWidget.module.css';

const RED = '#dc2626';
const RED_DARK = '#991b1b';
const WHITE = '#f8fafc';
const WHITE_EDGE = '#cbd5e1';

function Beard() {
  return (
    <path
      d="M52,148 Q130,172 208,148 L210,160 Q214,196 188,206 Q176,224 156,214 Q142,230 130,220 Q118,230 104,214 Q84,224 72,206 Q46,196 50,160 Z"
      fill={WHITE}
      stroke={WHITE_EDGE}
      strokeWidth="2"
      strokeLinejoin="round"
    />
  );
}

function Mouth() {
  return (
    <g className={styles.santaMouth}>
      <path d="M112,174 Q130,212 148,174 Z" fill="#7f1d1d" />
      <ellipse cx="130" cy="188" rx="8" ry="4" fill="#f87171" />
    </g>
  );
}

function WowMouth() {
  return <ellipse cx="130" cy="186" rx="8" ry="11" fill="#7f1d1d" />;
}

function Mustache() {
  return (
    <path
      d="M130,164 Q114,156 98,168 Q110,184 130,174 Q150,184 162,168 Q146,156 130,164 Z"
      fill={WHITE}
      stroke={WHITE_EDGE}
      strokeWidth="2"
      strokeLinejoin="round"
    />
  );
}

function Hat() {
  return (
    <g transform="rotate(-6 122 52)">
      <path
        d="M66,52 Q72,12 118,0 Q162,-8 204,24 Q178,14 178,52 Z"
        fill={RED}
        stroke={RED_DARK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <rect
        x="56"
        y="42"
        width="132"
        height="20"
        rx="10"
        fill={WHITE}
        stroke={WHITE_EDGE}
        strokeWidth="2"
      />
      <circle cx="206" cy="26" r="12" fill={WHITE} stroke={WHITE_EDGE} strokeWidth="2" />
    </g>
  );
}

interface SantaDecorProps {
  isLaughing?: boolean;
  isImpressed?: boolean;
}

export default function SantaDecor({ isLaughing = false, isImpressed = false }: SantaDecorProps) {
  return (
    <g aria-hidden="true">
      <Beard />
      {isLaughing && <Mouth />}
      {isImpressed && <WowMouth />}
      <Mustache />
      <Hat />
    </g>
  );
}