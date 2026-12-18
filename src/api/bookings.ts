export interface Availability {
  /** Días en los que se atiende (0 = domingo ... 6 = sábado). */
  weekdays: number[];
  slots: string[];
  /** Primer y último día reservables, "YYYY-MM-DD". */
  from: string;
  to: string;
  /** Horarios ya ocupados por día: { "2026-12-17": ["10:00"] }. */
  booked: Record<string, string[]>;
}

export interface NewBooking {
  date: string;
  slot: string;
  name: string;
  reason: string;
}

/** Alguien reservó ese horario antes. */
export class SlotTakenError extends Error {}

async function readError(response: Response): Promise<string> {
  try {
    const body = (await response.json()) as { error?: string };
    return body.error ?? 'Error inesperado.';
  } catch {
    return 'Error inesperado.';
  }
}

export async function fetchAvailability(signal?: AbortSignal): Promise<Availability> {
  const response = await fetch('/api/availability', { signal });
  if (!response.ok) throw new Error(await readError(response));
  return (await response.json()) as Availability;
}

export async function createBooking(booking: NewBooking): Promise<void> {
  const response = await fetch('/api/bookings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(booking),
  });
  if (response.status === 409) throw new SlotTakenError(await readError(response));
  if (!response.ok) throw new Error(await readError(response));
}