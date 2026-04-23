import { useEffect, useRef, useState } from 'react';
import { api } from '../lib/api';
import { isTerminal } from '../lib/statusMap';

export function usePollSession(sessionId, { intervalMs = 2000, enabled = true } = {}) {
  const [session, setSession] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const timerRef = useRef(null);
  const cancelledRef = useRef(false);

  useEffect(() => {
    if (!sessionId || !enabled) return;

    cancelledRef.current = false;

    const tick = async () => {
      try {
        const data = await api.sessions.get(sessionId);
        if (cancelledRef.current) return;
        setSession(data);
        setError(null);
        setLoading(false);
        if (isTerminal(data.status)) return;
        timerRef.current = setTimeout(tick, intervalMs);
      } catch (e) {
        if (cancelledRef.current) return;
        setError(e.message || 'Error al consultar la sesión');
        setLoading(false);
        timerRef.current = setTimeout(tick, intervalMs);
      }
    };

    tick();

    return () => {
      cancelledRef.current = true;
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [sessionId, enabled, intervalMs]);

  return { session, error, loading };
}
