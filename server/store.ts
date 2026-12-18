// Guarda las reservas en un archivo JSON. Todo es síncrono: en Node, comprobar si el horario
// está libre y guardarlo ocurre sin que nada se interponga, así que no hay doble reserva.
import { randomUUID } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import type { NewBooking } from './rules.js';

export interface Booking extends NewBooking {
  id: string;
  createdAt: string;
}

const DATA_DIR = path.resolve(process.env.DATA_DIR ?? 'server/data');
const FILE = path.join(DATA_DIR, 'bookings.json');

const load = (): Booking[] => (existsSync(FILE) ? (JSON.parse(readFileSync(FILE, 'utf8')) as Booking[]) : []);

function save(bookings: Booking[]): void {
  mkdirSync(DATA_DIR, { recursive: true });
  const temp = `${FILE}.tmp`;
  writeFileSync(temp, JSON.stringify(bookings, null, 2));
  renameSync(temp, FILE); // el archivo nunca queda a medio escribir
}

export const listBookings = (): Booking[] => load();

/** { "2026-12-17": ["10:00", "14:00"], ... } para el rango pedido. */
export function bookedSlots(from: string, to: string): Record<string, string[]> {
  const booked: Record<string, string[]> = {};
  for (const { date, slot } of load()) {
    if (date >= from && date <= to) (booked[date] ??= []).push(slot);
  }
  return booked;
}

/** Devuelve la reserva creada, o null si el horario ya estaba ocupado. */
export function addBooking(data: NewBooking): Booking | null {
  const bookings = load();
  if (bookings.some((booking) => booking.date === data.date && booking.slot === data.slot)) return null;

  const booking: Booking = { ...data, id: randomUUID(), createdAt: new Date().toISOString() };
  bookings.push(booking);
  save(bookings);
  return booking;
}

export function removeBooking(id: string): boolean {
  const bookings = load();
  const remaining = bookings.filter((booking) => booking.id !== id);
  if (remaining.length === bookings.length) return false;
  save(remaining);
  return true;
}