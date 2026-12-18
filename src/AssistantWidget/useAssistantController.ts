import { useCallback, useEffect, useRef, useState } from 'react';
import { FAQ_ITEMS, MESSAGES, MOODS, TIMINGS, VARIANTS, type Mood, type Variant } from './constants';

interface AssistantState {
  mood: Mood;
  message: string;
}

const initialState: AssistantState = {
  mood: MOODS.SLEEPING,
  message: MESSAGES.preset[MOODS.SLEEPING],
};

function answerFor(text: string): string {
  const normalized = text.toLowerCase();
  const match = FAQ_ITEMS.find(
    (item) => normalized.includes(item.question.toLowerCase()) || normalized.includes(item.id.replace('-', ' '))
  );
  if (match) return match.answer;

  const byKeyword = FAQ_ITEMS.find((item) => {
    if (item.id === 'servicios') return /(servicio|hacen|ofrecen)/.test(normalized);
    if (item.id === 'que-es') return /(qu[eé] es|coodesoft|cooperativa|quienes)/.test(normalized);
    if (item.id === 'software-libre') return /(software libre|libre|licencia)/.test(normalized);
    if (item.id === 'equipo') return /(cu[aá]ntos|equipo|integrantes|personas|son)/.test(normalized);
    if (item.id === 'contacto') return /(contact|mail|correo|tel[eé]fono|llamar|escribir)/.test(normalized);
    return false;
  });

  return byKeyword?.answer ?? MESSAGES.fallback;
}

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
      const answer = answerFor(trimmed);

      clearScheduledTransition();
      reactionRef.current = null;
      setState({ mood: MOODS.THINKING, message: MESSAGES.preset[MOODS.THINKING] });
      timeoutRef.current = window.setTimeout(() => {
        timeoutRef.current = null;
        setState({ mood: MOODS.TALKING, message: answer });
      }, TIMINGS.thinkingMs);
      return true;
    },
    [clearScheduledTransition]
  );

  const askFaq = useCallback(
    (question: string, answer: string) => {
      clearScheduledTransition();
      reactionRef.current = null;
      setState({ mood: MOODS.THINKING, message: question });
      timeoutRef.current = window.setTimeout(() => {
        timeoutRef.current = null;
        setState({ mood: MOODS.TALKING, message: answer });
      }, TIMINGS.thinkingMs);
    },
    [clearScheduledTransition]
  );

  return {
    mood: state.mood,
    message: state.message,
    setStateImmediately,
    handleLogoInteraction,
    handlePromptSubmit,
    askFaq,
    startReaction,
    endReaction,
  };
}