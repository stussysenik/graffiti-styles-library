import { useEffect, useState } from 'react';
import { library as bundled } from '@graffiti/data';
import type { GraffitiLibrary } from '@graffiti/data';

const API_URL = 'http://localhost:8787';
const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]']);

export type DataSource = 'bundled' | 'live';

export function useLibrary(): { library: GraffitiLibrary; source: DataSource } {
  const [library, setLibrary] = useState<GraffitiLibrary>(bundled);
  const [source, setSource] = useState<DataSource>('bundled');

  useEffect(() => {
    if (!LOCAL_HOSTS.has(window.location.hostname)) return;
    let active = true;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 1500);

    fetch(`${API_URL}/library`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('api unavailable');
        return response.json() as Promise<GraffitiLibrary>;
      })
      .then((data) => {
        if (active && Array.isArray(data.styles) && data.styles.length > 0) {
          setLibrary(data);
          setSource('live');
        }
      })
      .catch(() => undefined)
      .finally(() => clearTimeout(timeout));

    return () => {
      active = false;
      controller.abort();
      clearTimeout(timeout);
    };
  }, []);

  return { library, source };
}
