import { useEffect, useState } from 'react';
import { insights as bundled } from './insights';
import { fetchInsights } from './insightsApi';

/**
 * Public read hook for insights.
 *
 * Starts from the bundled snapshot (so server-rendered HTML matches on
 * hydration) and, when the backend is reachable, swaps in the live list so
 * admin edits appear without a rebuild. If the API is unavailable (e.g. a
 * purely static deployment) the bundled copy is kept.
 */
export function useInsights() {
  const [list, setList] = useState(bundled);

  useEffect(() => {
    let alive = true;
    fetchInsights()
      .then((data) => {
        if (alive && Array.isArray(data) && data.length) setList(data);
      })
      .catch(() => {
        /* keep the bundled snapshot */
      });
    return () => {
      alive = false;
    };
  }, []);

  return list;
}
