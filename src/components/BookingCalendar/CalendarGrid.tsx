import { WEEKDAYS, buildWeeks, formatLongDate, formatMonthTitle, isSameDay } from '../../utils/calendar';
import styles from './CalendarGrid.module.css';

interface CalendarGridProps {
  /** Cualquier día del mes que se está mostrando. */
  viewDate: Date;
  selectedDate: Date | null;
  isDayAvailable: (date: Date) => boolean;
  canGoPrev: boolean;
  canGoNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  onSelect: (date: Date) => void;
}

export default function CalendarGrid({
  viewDate,
  selectedDate,
  isDayAvailable,
  canGoPrev,
  canGoNext,
  onPrev,
  onNext,
  onSelect,
}: CalendarGridProps) {
  const weeks = buildWeeks(viewDate.getFullYear(), viewDate.getMonth());
  const title = formatMonthTitle(viewDate);

  return (
    <div>
      <div className={styles.nav}>
        <button type="button" className={styles.navButton} onClick={onPrev} disabled={!canGoPrev} aria-label="Mes anterior">
          ‹
        </button>
        <h3 className={styles.month} aria-live="polite">{title}</h3>
        <button type="button" className={styles.navButton} onClick={onNext} disabled={!canGoNext} aria-label="Mes siguiente">
          ›
        </button>
      </div>

      <table className={styles.table} aria-label={title}>
        <thead>
          <tr>
            {WEEKDAYS.map(({ short, full }) => (
              <th key={short} scope="col" abbr={full} className={styles.weekday}>{short}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, weekIndex) => (
            <tr key={weekIndex}>
              {week.map((date, dayIndex) => (
                <td key={date ? date.getTime() : `blank-${dayIndex}`} className={styles.cell}>
                  {date && (
                    <button
                      type="button"
                      className={styles.day}
                      disabled={!isDayAvailable(date)}
                      aria-pressed={selectedDate !== null && isSameDay(date, selectedDate)}
                      aria-label={formatLongDate(date)}
                      onClick={() => onSelect(date)}
                    >
                      {date.getDate()}
                    </button>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}