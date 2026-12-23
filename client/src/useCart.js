import { useCallback, useEffect, useState } from 'react';
import { api } from './api';

export function useCart(onError) {
  const [items, setItems] = useState([]);
  const [summary, setSummary] = useState({ count: 0, subtotal: 0, discount: 0, total: 0 });

  // Run a change (if any), then reload cart and totals from the server
  const run = useCallback(async (action) => {
    try {
      onError('');
      if (action) await action();
      const [i, s] = await Promise.all([api.cart(), api.summary()]);
      setItems(i);
      setSummary(s);
    } catch (e) { onError(e.message); }
  }, [onError]);

  useEffect(() => { run(); }, [run]);

  return {
    items, summary,
    add: (id) => run(() => api.add(id)),
    update: (id, q) => run(() => api.update(id, q)),
    remove: (id) => run(() => api.remove(id)),
    clear: () => run(api.clear),
  };
}
