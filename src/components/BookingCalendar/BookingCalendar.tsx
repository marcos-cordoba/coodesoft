import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import CalendarGrid from './CalendarGrid';
import { BOOKING } from '../../data/siteContent';
import { addDays, addMonths, formatLongDate, monthIndex, startOfDay } from '../../utils/calendar';
import { buildBookingMessage, buildWhatsAppUrl } from '../../utils/whatsapp';
import styles from './BookingCalendar.module.css';

/** Un horario de hoy que ya pasó no se puede reservar. */
function isSlotInThePast(date: Date, slot: string): boolean {
  const [hours = 0, minutes = 0] = slot.split(':').map(Number);
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate(), hours, minutes);
  return start.getTime() <= Date.now();
}

export default function BookingCalendar() {
  const { kicker, title, intro, whatsappNumber, weekdays, slots, minDaysAhead, maxDaysAhead } = BOOKING;

  const [bounds] = useState(() => {
    const today = startOfDay(new Date());
    return { min: addDays(today, minDaysAhead), max: addDays(today, maxDaysAhead) };
  });
  const [viewDate, setViewDate] = useState(() => addMonths(bounds.min, 0));
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [reason, setReason] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const successRef = useRef<HTMLDivElement>(null);
  const baseId = useId();

  useEffect(() => {
    if (whatsappUrl) successRef.current?.focus();
  }, [whatsappUrl]);

  const isDayAvailable = (date: Date) =>
    weekdays.includes(date.getDay()) && date.getTime() >= bounds.min.getTime() && date.getTime() <= bounds.max.getTime();

  const availableSlots = selectedDate ? slots.filter((time) => !isSlotInThePast(selectedDate, time)) : [];

  const handleSelectDate = (date: Date) => {
    setSelectedDate(date);
    setSlot(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedDate || !slot) return;

    const message = buildBookingMessage({ date: selectedDate, slot, name: name.trim(), reason: reason.trim() });
    const url = buildWhatsAppUrl(whatsappNumber, message);
    window.open(url, '_blank', 'noopener,noreferrer');
    setWhatsappUrl(url);
  };

  const handleReset = () => {
    setSelectedDate(null);
    setSlot(null);
    setName('');
    setReason('');
    setWhatsappUrl(null);
  };

  return (
    <section className={styles.section} aria-labelledby={`${baseId}-title`}>
      <div className={`container ${styles.container}`}>
        <header className={styles.header}>
          <p className={styles.kicker}>{kicker}</p>
          <h2 id={`${baseId}-title`} className={styles.title}>{title}</h2>
          <p className={styles.intro}>{intro}</p>
        </header>

        <div className={styles.card}>
          <CalendarGrid
            viewDate={viewDate}
            selectedDate={selectedDate}
            isDayAvailable={isDayAvailable}
            canGoPrev={monthIndex(viewDate) > monthIndex(bounds.min)}
            canGoNext={monthIndex(viewDate) < monthIndex(bounds.max)}
            onPrev={() => setViewDate((current) => addMonths(current, -1))}
            onNext={() => setViewDate((current) => addMonths(current, 1))}
            onSelect={handleSelectDate}
          />

          <div>
            {whatsappUrl && selectedDate && slot ? (
              <div ref={successRef} tabIndex={-1} role="status" className={styles.success}>
                <h3 className={styles.panelTitle}>¡Casi listo!</h3>
                <p className={styles.text}>
                  Se abrió WhatsApp con tu reserva para el <strong>{formatLongDate(selectedDate)}</strong> a las{' '}
                  <strong>{slot} hs</strong>. Enviá el mensaje para que podamos confirmarla.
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
                    {availableSlots.map((time) => (
                      <button
                        key={time}
                        type="button"
                        className={styles.slot}
                        aria-pressed={slot === time}
                        onClick={() => setSlot(time)}
                      >
                        {time}
                      </button>
                    ))}
                    {availableSlots.length === 0 && <p className={styles.hint}>No quedan horarios para este día.</p>}
                  </div>
                )}

                <form onSubmit={handleSubmit} className={styles.form}>
                  <div className={styles.field}>
                    <label htmlFor={`${baseId}-name`} className={styles.label}>Tu nombre</label>
                    <input
                      id={`${baseId}-name`}
                      type="text"
                      required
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
                      value={reason}
                      onChange={(event) => setReason(event.target.value)}
                      className={styles.input}
                    />
                  </div>

                  <button type="submit" className={styles.submit} disabled={!selectedDate || !slot}>
                    Reservar por WhatsApp
                  </button>
                  <p className={styles.note}>Se abrirá WhatsApp con el mensaje listo para enviar.</p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}