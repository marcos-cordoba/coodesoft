import { useCallback, useMemo, type ReactNode } from 'react';
import { AssistantContext, type AssistantContextValue } from './AssistantContext';
import { MESSAGES, MOODS, VARIANTS, type Reaction, type Variant } from './constants';
import { useAssistantController } from './useAssistantController';

interface AssistantProviderProps {
  variant?: Variant;
  children: ReactNode;
}

/** Dueño del estado de Coody: así cualquier componente de la página puede hacerlo reaccionar. */
export function AssistantProvider({ variant = VARIANTS.CLASSIC, children }: AssistantProviderProps) {
  const controller = useAssistantController(variant);
  const { startReaction, endReaction } = controller;

  const react = useCallback(
    (reaction: Reaction, name: string) => {
      if (reaction === 'laugh') {
        const message = variant === VARIANTS.SANTA ? MESSAGES.santaLaughAt(name) : MESSAGES.laughAt(name);
        startReaction(MOODS.LAUGHING, message);
        return;
      }
      startReaction(MOODS.IMPRESSED, MESSAGES.impressedBy(name));
    },
    [startReaction, variant]
  );

  const { mood, message, setStateImmediately, handleLogoInteraction, handlePromptSubmit, askFaq } = controller;

  const value = useMemo<AssistantContextValue>(
    () => ({
      mood,
      message,
      setStateImmediately,
      handleLogoInteraction,
      handlePromptSubmit,
      askFaq,
      startReaction,
      endReaction,
      variant,
      react,
      calmDown: endReaction,
    }),
    [mood, message, setStateImmediately, handleLogoInteraction, handlePromptSubmit, askFaq, startReaction, endReaction, variant, react]
  );

  return <AssistantContext value={value}>{children}</AssistantContext>;
}