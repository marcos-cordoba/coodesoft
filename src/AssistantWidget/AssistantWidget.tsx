import { useId, useRef, useState, type FormEvent } from 'react';
import MascotAvatar from './MascotAvatar';
import { MOOD_CONTROLS, MOODS, VARIANTS, type Variant } from './constants';
import { useAssistantController } from './useAssistantController';
import { useEyeTracking } from './useEyeTracking';
import styles from './AssistantWidget.module.css';

export default function AssistantWidget() {
  const [inputText, setInputText] = useState('');
  const [variant, setVariant] = useState<Variant>(VARIANTS.CLASSIC);
  const isSanta = variant === VARIANTS.SANTA;
  const svgRef = useRef<SVGSVGElement>(null);
  const inputId = useId();

  const { mood, message, setStateImmediately, handleLogoInteraction, handlePromptSubmit } =
    useAssistantController(variant);

  useEyeTracking(svgRef, mood !== MOODS.SLEEPING);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (handlePromptSubmit(inputText)) setInputText('');
  };

  return (
    <main className={styles.container}>
      <div className={styles.card}>
        <div className={styles.bubble} role="status" aria-live="polite">
          {message}
        </div>

        <MascotAvatar svgRef={svgRef} mood={mood} variant={variant} onInteract={handleLogoInteraction} />

        <form onSubmit={handleSubmit} className={styles.form}>
          <label htmlFor={inputId} className={styles.srOnly}>
            Mensaje para el asistente
          </label>
          <input
            id={inputId}
            type="text"
            value={inputText}
            onChange={(event) => setInputText(event.target.value)}
            placeholder="Escribí algo para probar la interacción..."
            className={styles.input}
          />
          <button type="submit" className={styles.primaryButton}>
            Enviar
          </button>
        </form>

        <div className={styles.controls} role="group" aria-label="Estados del asistente">
          {MOOD_CONTROLS.map(({ mood: targetMood, label }) => {
            const isActive = mood === targetMood;
            return (
              <button
                key={targetMood}
                type="button"
                aria-pressed={isActive}
                className={isActive ? `${styles.button} ${styles.activeButton}` : styles.button}
                onClick={() => setStateImmediately(targetMood)}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className={styles.options}>
          <button
            type="button"
            aria-pressed={isSanta}
            className={isSanta ? `${styles.button} ${styles.activeButton}` : styles.button}
            onClick={() => setVariant(isSanta ? VARIANTS.CLASSIC : VARIANTS.SANTA)}
          >
            Modo navideño
          </button>
        </div>
      </div>
    </main>
  );
}