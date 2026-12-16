import { createContext, useContext } from 'react';
import type { Reaction, Variant } from './constants';
import type { useAssistantController } from './useAssistantController';

type AssistantController = ReturnType<typeof useAssistantController>;

export interface AssistantContextValue extends AssistantController {
  variant: Variant;
  /** Coody reacciona ante algo (por ejemplo, una persona del equipo). */
  react: (reaction: Reaction, name: string) => void;
  /** Termina la reacción y vuelve al estado anterior. */
  calmDown: () => void;
}

export const AssistantContext = createContext<AssistantContextValue | null>(null);

export function useAssistant(): AssistantContextValue {
  const context = useContext(AssistantContext);
  if (!context) throw new Error('useAssistant debe usarse dentro de <AssistantProvider>');
  return context;
}