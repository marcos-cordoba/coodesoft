import { useRef } from 'react';
import MascotAvatar from './MascotAvatar';
import { FAQ_ITEMS, MOODS, VARIANTS } from './constants';
import { useAssistantController } from './useAssistantController';
import { useEyeTracking } from './useEyeTracking';
import styles from './AssistantWidget.module.css';

export default function AssistantWidget() {
  const svgRef = useRef<SVGSVGElement>(null);
  const { mood, message, handleLogoInteraction, askFaq } = useAssistantController(VARIANTS.CLASSIC);

  useEyeTracking(svgRef, mood !== MOODS.SLEEPING);

  return (
    <main className={styles.container}>
      <div className={styles.card}>
        <div className={styles.bubble} role="status" aria-live="polite">
          {message}
        </div>

        <MascotAvatar svgRef={svgRef} mood={mood} variant={VARIANTS.CLASSIC} onInteract={handleLogoInteraction} />

        <div className={styles.controls} aria-label="Preguntas frecuentes">
          {FAQ_ITEMS.map((item) => (
            <button key={item.id} type="button" className={styles.button} onClick={() => askFaq(item.question, item.answer)}>
              {item.question}
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}