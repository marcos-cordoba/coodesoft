import { useCallback, useEffect, useState } from 'react';
import { fetchAvailability, type Availability } from '../api/bookings';

type AvailabilityState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; data: Availability };

/** Carga los horarios del servidor. `reload` los vuelve a pedir sin mostrar "cargando". */
export function useAvailability() {
  const [state, setState] = useState<AvailabilityState>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    fetchAvailability(controller.signal)
      .then((data) => setState({ status: 'ready', data }))
      .catch(() => {
        if (!controller.signal.aborted) setState({ status: 'error' });
      });

    return () => controller.abort();
  }, [attempt]);

  const reload = useCallback(() => {
    setState((current) => (current.status === 'error' ? { status: 'loading' } : current));
    setAttempt((current) => current + 1);
  }, []);

  return { state, reload };
}