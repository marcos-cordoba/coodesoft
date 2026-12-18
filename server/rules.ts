// Reglas de la agenda y validaciones. Es la única fuente de verdad: el sitio las lee de la API.
export const TIME_ZONE = 'America/Argentina/Buenos_Aires';

export interface BookingRules {
  weekdays: number[];
  slots: string[];
  minDaysAhead: number;
  maxDaysAhead: number;
}

export const RULES: BookingRules = {
  weekdays: [1, 2, 3, 4, 5], // días en los que se atiende (0 = domingo ... 6 = sábado)
  slots: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
  minDaysAhead: 1, // con cuántos días de anticipación como mínimo
  maxDaysAhead: 60, // hasta cuántos días hacia adelante se puede reservar
};

export interface NewBooking {
  date: string;
  slot: string;
  name: string;
  reason: string;
}

export type ValidationResult = { ok: true; booking: NewBooking } | { ok: false; error: string };

const toUtc = (dateKey: string): Date => new Date(`${dateKey}T00:00:00Z`);

/** Suma días a una fecha "YYYY-MM-DD" y devuelve otra "YYYY-MM-DD". */
export function addDays(dateKey: string, days: number): string {
  const date = toUtc(dateKey);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export const weekdayOf = (dateKey: string): number => toUtc(dateKey).getUTCDay();

export const isValidDateKey = (value: unknown): value is string =>
  typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && addDays(value, 0) === value;

export interface ArgentinaNow {
  /** "YYYY-MM-DD" */
  date: string;
  /** Minutos desde la medianoche. */
  minutes: number;
}

export function nowInArgentina(now: Date = new Date()): ArgentinaNow {
  const parts: Record<string, string> = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: TIME_ZONE,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(now)
      .map(({ type, value }) => [type, value])
  );
  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

export function getWindow(now: ArgentinaNow = nowInArgentina()): { from: string; to: string } {
  return { from: addDays(now.date, RULES.minDaysAhead), to: addDays(now.date, RULES.maxDaysAhead) };
}

/** Valida lo que llega del navegador (no se confía en nada) y devuelve la reserva limpia. */
export function validateBooking(input: unknown, now: ArgentinaNow = nowInArgentina()): ValidationResult {
  const { date, slot, name, reason } = (input ?? {}) as Record<string, unknown>;
  const fail = (error: string): ValidationResult => ({ ok: false, error });

  if (!isValidDateKey(date)) return fail('La fecha no es válida.');

  const { from, to } = getWindow(now);
  if (date < from || date > to) return fail('La fecha está fuera del rango de reservas.');
  if (!RULES.weekdays.includes(weekdayOf(date))) return fail('Ese día no atendemos.');
  if (typeof slot !== 'string' || !RULES.slots.includes(slot)) return fail('El horario no es válido.');

  if (date === now.date) {
    const [hours = 0, minutes = 0] = slot.split(':').map(Number);
    if (hours * 60 + minutes <= now.minutes) return fail('Ese horario ya pasó.');
  }

  if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 80) {
    return fail('Ingresá tu nombre.');
  }
  if (reason !== undefined && reason !== null && (typeof reason !== 'string' || reason.length > 500)) {
    return fail('El motivo es demasiado largo.');
  }

  return { ok: true, booking: { date, slot, name: name.trim(), reason: typeof reason === 'string' ? reason.trim() : '' } };
}