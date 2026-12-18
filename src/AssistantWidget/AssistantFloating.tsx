import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import MascotAvatar from './MascotAvatar';
import { FAQ_ITEMS, MOODS } from './constants';
import { useAssistant } from './AssistantContext';
import { useEyeTracking } from './useEyeTracking';
import styles from './AssistantFloating.module.css';

/**
 * Coody flotante. Cerrado: ícono. Abierto: chat con preguntas frecuentes.
 */
export default function AssistantFloating() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const svgRef = useRef<SVGSVGElement>(null);
  const avatarButtonRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const baseId = useId();
  const panelId = `${baseId}-panel`;
  const inputId = `${baseId}-input`;

  const { mood, message, variant, setStateImmediately, handleLogoInteraction, handlePromptSubmit, askFaq } = useAssistant();

  useEyeTracking(svgRef, mood !== MOODS.SLEEPING);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus({ preventScroll: true });
  }, [isOpen]);

  const openPanel = () => {
    setIsOpen(true);
    handleLogoInteraction();
  };

  const closePanel = () => {
    setIsOpen(false);
    setInputText('');
    setStateImmediately(MOODS.SLEEPING);
    if (window.matchMedia('(min-width: 641px)').matches) {
      avatarButtonRef.current?.focus();
    }
  };

  const handleAvatarClick = () => (isOpen ? closePanel() : openPanel());

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape' && isOpen) closePanel();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (handlePromptSubmit(inputText)) setInputText('');
  };

  return (
    <div className={styles.floating} data-open={isOpen ? 'true' : 'false'} onKeyDown={handleKeyDown}>
      {isOpen && (
        <section id={panelId} className={styles.panel} aria-label="Chat con Coody">
          <header className={styles.header}>
            <div className={styles.headerInfo}>
              <span className={styles.title}>Coody</span>
              <span className={styles.subtitle}>Asistente de Coodesoft</span>
            </div>
            <button
              type="button"
              className={styles.closeButton}
              onClick={closePanel}
              aria-label="Cerrar chat"
            >
              ×
            </button>
          </header>

          <div className={styles.chatBody}>
            <div className={styles.bubble} role="status" aria-live="polite">
              {message}
            </div>

            <p className={styles.prompt}>Preguntas frecuentes</p>
            <div className={styles.faqList}>
              {FAQ_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={styles.faqButton}
                  onClick={() => askFaq(item.question, item.answer)}
                >
                  {item.question}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            <label htmlFor={inputId} className={styles.srOnly}>
              Escribí tu pregunta
            </label>
            <input
              ref={inputRef}
              id={inputId}
              type="text"
              value={inputText}
              onChange={(event) => setInputText(event.target.value)}
              placeholder="Escribí una pregunta..."
              className={styles.input}
              autoComplete="off"
            />
            <button type="submit" className={styles.sendButton} aria-label="Enviar pregunta">
              Enviar
            </button>
          </form>
        </section>
      )}

      <MascotAvatar
        svgRef={svgRef}
        buttonRef={avatarButtonRef}
        mood={mood}
        variant={variant}
        onInteract={handleAvatarClick}
        aria-expanded={isOpen}
        aria-controls={isOpen ? panelId : undefined}
        aria-label={isOpen ? 'Cerrar chat con Coody' : 'Abrir chat con Coody'}
      />
    </div>
  );
}