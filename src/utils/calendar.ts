const LOCALE = 'es-AR';

/** Semana que empieza en lunes. */
export const WEEKDAYS = [
  { short: 'Lu', full: 'Lunes' },
  { short: 'Ma', full: 'Martes' },
  { short: 'Mi', full: 'Miércoles' },
  { short: 'Ju', full: 'Jueves' },
  { short: 'Vi', full: 'Viernes' },
  { short: 'Sa', full: 'Sábado' },
  { short: 'Do', full: 'Domingo' },
] as const;

export const startOfDay = (date: Date): Date =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

export const addDays = (date: Date, days: number): Date =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);

/** Primer día del mes que está `months` meses después (o antes) de `date`. */
export const addMonths = (date: Date, months: number): Date =>
  new Date(date.getFullYear(), date.getMonth() + months, 1);

/** Número que permite comparar meses entre sí. */
export const monthIndex = (date: Date): number => date.getFullYear() * 12 + date.getMonth();

export const isSameDay = (a: Date, b: Date): boolean =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

/** Semanas del mes; las casillas vacías (antes del 1 y después del último día) son null. */
export function buildWeeks(year: number, month: number): Array<Array<Date | null>> {
  const offset = (new Date(year, month, 1).getDay() + 6) % 7; // lunes = 0
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: Array<Date | null> = Array.from({ length: offset }, () => null);
  for (let day = 1; day <= daysInMonth; day += 1) cells.push(new Date(year, month, day));
  while (cells.length % 7 !== 0) cells.push(null);

  const weeks: Array<Array<Date | null>> = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

const capitalize = (text: string): string => text.charAt(0).toUpperCase() + text.slice(1);

export const formatMonthTitle = (date: Date): string =>
  capitalize(new Intl.DateTimeFormat(LOCALE, { month: 'long', year: 'numeric' }).format(date));

export const formatLongDate = (date: Date): string =>
  new Intl.DateTimeFormat(LOCALE, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(date);

const pad = (value: number): string => String(value).padStart(2, '0');

/** "YYYY-MM-DD" con la fecha local (toISOString usaría UTC y puede correr un día). */
export const toDateKey = (date: Date): string =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export function parseDateKey(dateKey: string): Date {
  const [year = 1970, month = 1, day = 1] = dateKey.split('-').map(Number);
  return new Date(year, month - 1, day);
}