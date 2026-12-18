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

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'que-es',
    question: '¿Qué es Coodesoft?',
    answer: 'Somos Coodesoft, una cooperativa de trabajo de desarrollo de software. Trabajamos de forma colaborativa y democrática.',
  },
  {
    id: 'servicios',
    question: '¿Qué servicios dan?',
    answer: 'Hacemos desarrollo a medida, sistemas ERP, aplicaciones y páginas web, y software como servicio adaptado a cada negocio.',
  },
  {
    id: 'software-libre',
    question: '¿Usan software libre?',
    answer: 'Sí. Desarrollamos con software libre: transparente, adaptable y sin licencias costosas, para que tengas independencia tecnológica.',
  },
  {
    id: 'equipo',
    question: '¿Cuántos son?',
    answer: 'Somos un equipo de 9 personas, con presencia en Tandil, Mar del Plata y Olavarría.',
  },
  {
    id: 'contacto',
    question: '¿Cómo los contacto?',
    answer: 'Podés escribirnos a contacto@coodesoft.com.ar o llamarnos al (249) 4288778. También tenés la sección Contactanos.',
  },
];

const PRESET_MESSAGES: Record<Mood, string> = {
  [MOODS.SLEEPING]: 'Zzz... Tocame para hacerme una pregunta.',
  [MOODS.IDLE]: '¡Hola! Elegí una pregunta y te respondo.',
  [MOODS.HAPPY]: '¡Buen día! ¿Qué querés saber de Coodesoft?',
  [MOODS.THINKING]: 'Mmm... dejame pensar...',
  [MOODS.TALKING]: 'Te cuento cómo funciona este asistente en tu web.',
  [MOODS.LAUGHING]: '¡Jo, jo, jo!',
  [MOODS.IMPRESSED]: '¡Wow!',
};

export const MESSAGES = {
  preset: PRESET_MESSAGES,
  wakeUp: '¡Hola! Soy Coody. Elegí una pregunta frecuente y te respondo.',
  logoTouched: '¡Acá estoy! Elegí una pregunta.',
  santaWakeUp: '¡Jo, jo, jo! Soy Coody. Elegí una pregunta y te ayudo.',
  impressedBy: (name: string) => `¡Wow! ${name}, ¡qué talento!`,
  laughAt: (name: string) => `¡Jajaja! ¡${name}, sos un genio!`,
  santaLaughAt: (name: string) => `¡Jo, jo, jo! ¡${name} está en la lista de los buenos!`,
  fallback: 'Puedo responder preguntas frecuentes sobre Coodesoft. Elegí una de las opciones.',
};

export const TIMINGS = {
  wakeUpMs: 1800,
  logoTouchMs: 1500,
  thinkingMs: 500,
  santaLaughMs: 2400,
} as const;

export const PUPIL_MAX_OFFSET = 5;
export const PUPIL_SENSITIVITY = 35;

/** Cómo reacciona Coody cuando el mouse pasa por algo de la página. */
export type Reaction = 'impressed' | 'laugh';