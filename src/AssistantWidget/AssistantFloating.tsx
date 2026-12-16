import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import MascotAvatar from './MascotAvatar';
import { MOODS } from './constants';
import { useAssistant } from './AssistantContext';
import { useEyeTracking } from './useEyeTracking';
import styles from './AssistantFloating.module.css';

/**
 * Coody flotante en la esquina inferior izquierda.
 * Cerrado: duerme. Al tocarlo: despierta y abre un panel con el mensaje y un input.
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

  const { mood, message, variant, setStateImmediately, handleLogoInteraction, handlePromptSubmit } = useAssistant();

  useEyeTracking(svgRef, mood !== MOODS.SLEEPING);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const openPanel = () => {
    setIsOpen(true);
    handleLogoInteraction(); // estaba dormido: despierta con su reacción
  };

  const closePanel = () => {
    setIsOpen(false);
    setStateImmediately(MOODS.SLEEPING);
    avatarButtonRef.current?.focus();
  };

  const handleAvatarClick = () => (isOpen ? handleLogoInteraction() : openPanel());

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape' && isOpen) closePanel();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (handlePromptSubmit(inputText)) setInputText('');
  };

  return (
    <div className={styles.floating} onKeyDown={handleKeyDown}>
      {isOpen && (
        <section id={panelId} className={styles.panel} aria-label="Asistente Coody">
          <header className={styles.header}>
            <span className={styles.title}>Coody</span>
            <button
              type="button"
              className={styles.closeButton}
              onClick={closePanel}
              aria-label="Cerrar asistente"
            >
              ×
            </button>
          </header>

          <div className={styles.bubble} role="status" aria-live="polite">
            {message}
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            <label htmlFor={inputId} className={styles.srOnly}>
              Mensaje para Coody
            </label>
            <input
              ref={inputRef}
              id={inputId}
              type="text"
              value={inputText}
              onChange={(event) => setInputText(event.target.value)}
              placeholder="Escribí tu consulta..."
              className={styles.input}
            />
            <button type="submit" className={styles.primaryButton}>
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
      />
    </div>
  );
}