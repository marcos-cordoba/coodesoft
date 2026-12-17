import { formatLongDate } from './calendar';

export interface BookingRequest {
  date: Date;
  slot: string;
  name: string;
  reason: string;
}

export function buildBookingMessage({ date, slot, name, reason }: BookingRequest): string {
  const lines = [
    '¡Hola Coodesoft! Quiero reservar una reunión.',
    '',
    `📅 Fecha: ${formatLongDate(date)}`,
    `🕐 Horario: ${slot} hs`,
    `👤 Nombre: ${name}`,
  ];
  if (reason) lines.push(`💬 Motivo: ${reason}`);
  return lines.join('\n');
}

/** Link de "click to chat": abre WhatsApp con el mensaje ya escrito. */
export const buildWhatsAppUrl = (phone: string, message: string): string =>
  `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;