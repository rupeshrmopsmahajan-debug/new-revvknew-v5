'use client';

import { useEffect, useState } from 'react';

const initial = { data: null, error: null, isLoading: true };

export function useApi(url) {
  const [state, setState] = useState(initial);

  useEffect(() => {
    const controller = new AbortController();

    (async () => {
      try {
        const res = await fetch(url, { signal: controller.signal, cache: 'no-store' });
        const json = await res.json();
        if (!res.ok) throw Object.assign(new Error(json.message), { status: res.status });
        setState({ data: json.data, error: null, isLoading: false });
      } catch (error) {
        if (!controller.signal.aborted) setState({ data: null, error, isLoading: false });
      }
    })();

    return () => controller.abort();
  }, [url]);

  return state;
}
