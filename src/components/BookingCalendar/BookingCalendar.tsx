import { useId } from 'react';
import BookingScheduler from './BookingScheduler';
import { useAvailability } from '../../hooks/useAvailability';
import { BOOKING } from '../../data/siteContent';
import styles from './BookingCalendar.module.css';

export default function BookingCalendar() {
  const { kicker, title, intro, whatsappNumber } = BOOKING;
  const { state, reload } = useAvailability();
  const titleId = useId();

  return (
    <section className={styles.section} aria-labelledby={titleId}>
      <div className={`container ${styles.container}`}>
        <header className={styles.header}>
          <p className={styles.kicker}>{kicker}</p>
          <h2 id={titleId} className={styles.title}>{title}</h2>
          <p className={styles.intro}>{intro}</p>
        </header>

        {state.status === 'loading' && (
          <p role="status" className={styles.status}>Cargando disponibilidad…</p>
        )}

        {state.status === 'error' && (
          <div role="alert" className={styles.status}>
            <p>No pudimos cargar los horarios disponibles.</p>
            <button type="button" className={styles.retry} onClick={reload}>Reintentar</button>
            <p>
              También podés escribirnos directamente por{' '}
              <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>.
            </p>
          </div>
        )}

        {state.status === 'ready' && <BookingScheduler availability={state.data} reload={reload} />}
      </div>
    </section>
  );
}