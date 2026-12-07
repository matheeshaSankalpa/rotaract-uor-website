import { useEffect, useState } from 'react';
import { contentService } from '../services/api';
export function useCollection(name) {
  const [state, setState] = useState({ data: [], loading: true, error: null });
  useEffect(() => {
    const controller = new AbortController();
    contentService
      .list(name, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setState({ data, loading: false, error: null });
      })
      .catch((error) => {
        if (!controller.signal.aborted) setState({ data: [], loading: false, error });
      });
    return () => controller.abort();
  }, [name]);
  return state;
}
