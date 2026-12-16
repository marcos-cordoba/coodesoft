import { useCallback, useEffect, useRef, useState } from 'react';
import { MESSAGES, MOODS, TIMINGS, VARIANTS, type Mood, type Variant } from './constants';

interface AssistantState {
  mood: Mood;
  message: string;
}

const initialState: AssistantState = {
  mood: MOODS.SLEEPING,
  message: MESSAGES.preset[MOODS.SLEEPING],
};

export function useAssistantController(variant: Variant) {
  const [state, setState] = useState<AssistantState>(initialState);
  const timeoutRef = useRef<number | null>(null);
  const moodRef = useRef<Mood>(state.mood);
  // Estado al que se vuelve cuando termina una reacción (null = no hay reacción en curso)
  const reactionRef = useRef<AssistantState | null>(null);
  const variantRef = useRef<Variant>(variant);

  // Permiten leer el valor actual en callbacks sin que cambien de referencia.
  useEffect(() => {
    moodRef.current = state.mood;
  }, [state.mood]);

  useEffect(() => {
    variantRef.current = variant;
  }, [variant]);

  const clearScheduledTransition = useCallback(() => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  useEffect(() => () => clearScheduledTransition(), [clearScheduledTransition]);

  const setStateImmediately = useCallback(
    (mood: Mood, message?: string) => {
      clearScheduledTransition();
      reactionRef.current = null;
      setState({ mood, message: message ?? MESSAGES.preset[mood] });
    },
    [clearScheduledTransition]
  );

  const setTemporaryMood = useCallback(
    (tempMood: Mood, tempMessage: string, nextMood: Mood, delayMs: number) => {
      clearScheduledTransition();
      reactionRef.current = null;
      setState({ mood: tempMood, message: tempMessage });
      timeoutRef.current = window.setTimeout(() => {
        timeoutRef.current = null;
        setState({ mood: nextMood, message: MESSAGES.preset[nextMood] });
      }, delayMs);
    },
    [clearScheduledTransition]
  );

  /** Reacción mientras el mouse está sobre algo. Termina con endReaction(). */
  const startReaction = useCallback(
    (mood: Mood, message: string) => {
      clearScheduledTransition();
      if (reactionRef.current === null) {
        const wasSleeping = moodRef.current === MOODS.SLEEPING;
        const restoreMood = wasSleeping ? MOODS.SLEEPING : MOODS.IDLE;
        reactionRef.current = { mood: restoreMood, message: MESSAGES.preset[restoreMood] };
      }
      setState({ mood, message });
    },
    [clearScheduledTransition]
  );

  const endReaction = useCallback(() => {
    const restore = reactionRef.current;
    if (restore === null) return;
    reactionRef.current = null;
    setState(restore);
  }, []);

  const handleLogoInteraction = useCallback(() => {
    if (moodRef.current === MOODS.SLEEPING) {
      if (variantRef.current === VARIANTS.SANTA) {
        setTemporaryMood(MOODS.LAUGHING, MESSAGES.santaWakeUp, MOODS.IDLE, TIMINGS.santaLaughMs);
        return;
      }
      setTemporaryMood(MOODS.HAPPY, MESSAGES.wakeUp, MOODS.IDLE, TIMINGS.wakeUpMs);
      return;
    }
    setTemporaryMood(MOODS.HAPPY, MESSAGES.logoTouched, MOODS.IDLE, TIMINGS.logoTouchMs);
  }, [setTemporaryMood]);

  const handlePromptSubmit = useCallback(
    (text: string): boolean => {
      const trimmed = text.trim();
      if (!trimmed) return false;

      setTemporaryMood(MOODS.THINKING, MESSAGES.thinkingAbout(trimmed), MOODS.TALKING, TIMINGS.thinkingMs);
      return true;
    },
    [setTemporaryMood]
  );

  return {
    mood: state.mood,
    message: state.message,
    setStateImmediately,
    handleLogoInteraction,
    handlePromptSubmit,
    startReaction,
    endReaction,
  };
}