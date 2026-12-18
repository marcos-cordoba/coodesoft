import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from 'react';
import CalendarGrid from './CalendarGrid';
import { SlotTakenError, createBooking, type Availability } from '../../api/bookings';
import { BOOKING } from '../../data/siteContent';
import { addMonths, formatLongDate, monthIndex, parseDateKey, toDateKey } from '../../utils/calendar';
import { buildBookingMessage, buildWhatsAppUrl } from '../../utils/whatsapp';
import styles from './BookingCalendar.module.css';

/** Un horario de hoy que ya pasó no se ofrece (el servidor lo valida igual). */
function isSlotInThePast(date: Date, slot: string): boolean {
  const [hours = 0, minutes = 0] = slot.split(':').map(Number);
  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), hours, minutes).getTime() <= Date.now();
}

interface BookingSchedulerProps {
  availability: Availability;
  /** Vuelve a pedir los horarios al servidor. */
  reload: () => void;
}

export default function BookingScheduler({ availability, reload }: BookingSchedulerProps) {
  const { weekdays, slots, booked } = availability;
  const min = useMemo(() => parseDateKey(availability.from), [availability.from]);
  const max = useMemo(() => parseDateKey(availability.to), [availability.to]);

  const [viewDate, setViewDate] = useState(() => addMonths(min, 0));
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const successRef = useRef<HTMLDivElement>(null);
  const baseId = useId();

  useEffect(() => {
    if (whatsappUrl) successRef.current?.focus();
  }, [whatsappUrl]);

  const isDayAvailable = (date: Date) => {
    const time = date.getTime();
    if (!weekdays.includes(date.getDay()) || time < min.getTime() || time > max.getTime()) return false;
    return (booked[toDateKey(date)]?.length ?? 0) < slots.length; // si no queda ningún horario, el día se apaga
  };

  const takenSlots = selectedDate ? (booked[toDateKey(selectedDate)] ?? []) : [];
  const slotOptions = selectedDate
    ? slots.map((time) => ({ time, available: !takenSlots.includes(time) && !isSlotInThePast(selectedDate, time) }))
    : [];
  const hasAvailableSlots = slotOptions.some((option) => option.available);

  const handleSelectDate = (date: Date) => {
    setSelectedDate(date);
    setSlot(null);
    setError(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedDate || !slot || submitting) return;

    setSubmitting(true);
    setError(null);

    // La pestaña se abre ahora, con el click, para que el navegador no la bloquee;
    // su dirección se completa cuando el servidor confirma la reserva.
    const popup = window.open('about:blank', '_blank');
    if (popup) popup.opener = null;

    const request = { date: toDateKey(selectedDate), slot, name: name.trim(), reason: reason.trim() };

    try {
      await createBooking(request);
      const message = buildBookingMessage({ date: selectedDate, slot, name: request.name, reason: request.reason });
      const url = buildWhatsAppUrl(BOOKING.whatsappNumber, message);
      if (popup) popup.location.href = url;
      setWhatsappUrl(url);
      reload(); // el turno ya figura como ocupado para los demás
    } catch (caught) {
      popup?.close();
      if (caught instanceof SlotTakenError) {
        setSlot(null);
        setError('Ese horario se acaba de ocupar. Elegí otro, por favor.');
        reload();
      } else {
        setError('No pudimos guardar la reserva. Probá de nuevo o escribinos por WhatsApp.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSelectedDate(null);
    setSlot(null);
    setName('');
    setReason('');
    setError(null);
    setWhatsappUrl(null);
  };

  return (
    <div className={styles.card}>
      <CalendarGrid
        viewDate={viewDate}
        selectedDate={selectedDate}
        isDayAvailable={isDayAvailable}
        canGoPrev={monthIndex(viewDate) > monthIndex(min)}
        canGoNext={monthIndex(viewDate) < monthIndex(max)}
        onPrev={() => setViewDate((current) => addMonths(current, -1))}
        onNext={() => setViewDate((current) => addMonths(current, 1))}
        onSelect={handleSelectDate}
      />

      <div>
        {whatsappUrl && selectedDate && slot ? (
          <div ref={successRef} tabIndex={-1} role="status" className={styles.success}>
            <h3 className={styles.panelTitle}>¡Turno reservado!</h3>
            <p className={styles.text}>
              Guardamos tu turno para el <strong>{formatLongDate(selectedDate)}</strong> a las{' '}
              <strong>{slot} hs</strong>. Enviá el mensaje de WhatsApp para que podamos confirmarlo.
            </p>
            <p className={styles.text}>
              ¿No se abrió?{' '}
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
                Abrir WhatsApp
              </a>
            </p>
            <button type="button" className={styles.secondary} onClick={handleReset}>
              Reservar otro turno
            </button>
          </div>
        ) : (
          <>
            <h3 className={styles.panelTitle}>Horarios disponibles</h3>
            <p className={styles.hint} aria-live="polite">
              {selectedDate ? formatLongDate(selectedDate) : 'Elegí un día en el calendario.'}
            </p>

            {selectedDate && (
              <div role="group" aria-label="Horarios" className={styles.slots}>
                {slotOptions.map(({ time, available }) => (
                  <button
                    key={time}
                    type="button"
                    className={styles.slot}
                    disabled={!available}
                    aria-pressed={slot === time}
                    aria-label={available ? time : `${time}, no disponible`}
                    onClick={() => setSlot(time)}
                  >
                    {time}
                  </button>
                ))}
                {!hasAvailableSlots && <p className={styles.hint}>No quedan horarios para este día.</p>}
              </div>
            )}

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.field}>
                <label htmlFor={`${baseId}-name`} className={styles.label}>Tu nombre</label>
                <input
                  id={`${baseId}-name`}
                  type="text"
                  required
                  minLength={2}
                  maxLength={80}
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className={styles.input}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor={`${baseId}-reason`} className={styles.label}>Motivo de la reunión (opcional)</label>
                <textarea
                  id={`${baseId}-reason`}
                  rows={3}
                  maxLength={500}
                  value={reason}
                  onChange={(event) => setReason(event.target.value)}
                  className={styles.input}
                />
              </div>

              {error && <p role="alert" className={styles.error}>{error}</p>}

              <button type="submit" className={styles.submit} disabled={!selectedDate || !slot || submitting}>
                {submitting ? 'Reservando…' : 'Reservar por WhatsApp'}
              </button>
              <p className={styles.note}>Los horarios son de Argentina (GMT-3). Guardamos tu turno y se abre WhatsApp con el mensaje listo para enviar.</p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}