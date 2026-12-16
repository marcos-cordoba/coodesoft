import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { PRODUCTS_PAGE } from '../../data/siteContent';
import styles from './ProductShowcase.module.css';

/** Pestañas (patrón WAI-ARIA "tabs") con un producto por panel. */
export default function ProductShowcase() {
  const { kicker, title, items } = PRODUCTS_PAGE.showcase;
  const [activeId, setActiveId] = useState(items[0]?.id ?? '');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const baseId = useId();
  const titleId = `${baseId}-title`;

  const selectByIndex = (index: number) => {
    const item = items[index];
    if (!item) return;
    setActiveId(item.id);
    tabRefs.current[index]?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const current = items.findIndex((item) => item.id === activeId);
    const last = items.length - 1;
    let next: number;

    switch (event.key) {
      case 'ArrowRight':
        next = current === last ? 0 : current + 1;
        break;
      case 'ArrowLeft':
        next = current === 0 ? last : current - 1;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = last;
        break;
      default:
        return;
    }

    event.preventDefault();
    selectByIndex(next);
  };

  return (
    <section className={styles.section} aria-labelledby={titleId}>
      <header className={styles.header}>
        <p className={styles.kicker}>{kicker}</p>
        <h2 id={titleId} className={styles.title}>{title}</h2>
      </header>

      <div className={styles.band}>
        <div className={`container ${styles.container}`}>
          <div role="tablist" aria-label={title} className={styles.tabs} onKeyDown={handleKeyDown}>
            {items.map(({ id, name }, index) => {
              const selected = id === activeId;
              return (
                <button
                  key={id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${id}`}
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel-${id}`}
                  tabIndex={selected ? 0 : -1}
                  className={styles.tab}
                  onClick={() => setActiveId(id)}
                >
                  {name}
                </button>
              );
            })}
          </div>

          {/* Los paneles están apilados: el activo se funde con el anterior y la altura no salta. */}
          <div className={styles.panels}>
            {items.map(({ id, name, paragraphs, image }) => (
              <div
                key={id}
                role="tabpanel"
                id={`${baseId}-panel-${id}`}
                aria-labelledby={`${baseId}-tab-${id}`}
                data-active={id === activeId}
                className={styles.panel}
              >
                <img
                  src={image}
                  alt={`Captura de ${name}`}
                  width={420}
                  height={336}
                  decoding="async"
                  className={styles.image}
                />
                <div>
                  <h3 className={styles.name}>{name}</h3>
                  {paragraphs.map((text) => (
                    <p key={text} className={styles.text}>{text}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}