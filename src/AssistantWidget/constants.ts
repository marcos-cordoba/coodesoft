export const MOODS = {
  SLEEPING: 'sleeping',
  IDLE: 'idle',
  HAPPY: 'happy',
  THINKING: 'thinking',
  TALKING: 'talking',
  LAUGHING: 'laughing',
  IMPRESSED: 'impressed',
} as const;

export type Mood = (typeof MOODS)[keyof typeof MOODS];

export const VARIANTS = {
  CLASSIC: 'classic',
  SANTA: 'santa',
} as const;

export type Variant = (typeof VARIANTS)[keyof typeof VARIANTS];

const PRESET_MESSAGES: Record<Mood, string> = {
  [MOODS.SLEEPING]: 'Zzz... Estoy dormido. Haceme clic para despertarme.',
  [MOODS.IDLE]: '¡Desperté! Mové el cursor o usá los controles para interactuar.',
  [MOODS.HAPPY]: '¡Buen día! ¿En qué te ayudo hoy?',
  [MOODS.THINKING]: 'Mmm... revisando las opciones...',
  [MOODS.TALKING]: 'Te cuento cómo funciona este asistente en tu web.',
  [MOODS.LAUGHING]: '¡Jo, jo, jo!',
  [MOODS.IMPRESSED]: '¡Wow!',
};

export const MESSAGES = {
  preset: PRESET_MESSAGES,
  wakeUp: '¡Mmmh... qué? ¡Ya desperté! ¿En qué te ayudo?',
  logoTouched: '¡Hola! Tocaste el logo y estoy listo.',
  santaWakeUp: '¡Jo, jo, jo! ¡Feliz Navidad! ¿Qué querés de regalo?',
  impressedBy: (name: string) => `¡Wow! ${name}, ¡qué talento!`,
  laughAt: (name: string) => `¡Jajaja! ¡${name}, sos un genio!`,
  santaLaughAt: (name: string) => `¡Jo, jo, jo! ¡${name} está en la lista de los buenos!`,
  thinkingAbout: (text: string) => `Pensando sobre "${text}"...`,
};

export const MOOD_CONTROLS: ReadonlyArray<{ mood: Mood; label: string }> = [
  { mood: MOODS.HAPPY, label: 'Saludar' },
  { mood: MOODS.THINKING, label: 'Pensar' },
  { mood: MOODS.TALKING, label: 'Hablar' },
  { mood: MOODS.SLEEPING, label: 'Dormir' },
];

export const TIMINGS = {
  wakeUpMs: 1800,
  logoTouchMs: 1500,
  thinkingMs: 900,
  santaLaughMs: 2400,
} as const;

export const PUPIL_MAX_OFFSET = 5;
export const PUPIL_SENSITIVITY = 35;

/** Cómo reacciona Coody cuando el mouse pasa por algo de la página. */
export type Reaction = 'impressed' | 'laugh';