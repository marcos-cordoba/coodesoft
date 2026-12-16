import { FREE_SOFTWARE } from '../../data/siteContent';
import styles from './FreeSoftware.module.css';

export default function FreeSoftware() {
  const { kicker, title, intro, advantages } = FREE_SOFTWARE;

  return (
    <section className={styles.section} aria-labelledby="free-software-title">
      <div className={`container ${styles.container}`}>
        <div className={styles.header}>
          <div>
            <p className={styles.kicker}>{kicker}</p>
            <h2 id="free-software-title" className={styles.title}>{title}</h2>
          </div>
          <p className={styles.intro}>{intro}</p>
        </div>

        <ul className={styles.cards}>
          {advantages.map(({ id, title: advantageTitle, text }) => (
            <li key={id} className={styles.advantage}>
              <h3 className={styles.advantageTitle}>{advantageTitle}</h3>
              <p className={styles.advantageText}>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}