import { offlineDb } from './offlineDb';

let isSyncing = false;

export async function queueOrSync(
  endpoint: string,
  method: 'POST' | 'PATCH' | 'PUT' | 'DELETE',
  payload: unknown
) {
  // Always queue first so nothing is lost if the device shuts down mid-request
  await offlineDb.syncQueue.add({
    endpoint,
    method,
    payload,
    createdAt: new Date().toISOString(),
    retries: 0,
  });

  if (typeof navigator !== 'undefined' && navigator.onLine) {
    await flushSyncQueue();
  }
}

export async function flushSyncQueue() {
  if (isSyncing || (typeof navigator !== 'undefined' && !navigator.onLine)) return;
  isSyncing = true;

  try {
    const items = await offlineDb.syncQueue.orderBy('createdAt').toArray();
    for (const item of items) {
      try {
        const res = await fetch(item.endpoint, {
          method: item.method,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(item.payload),
        });

        if (res.ok && item.id !== undefined) {
          await offlineDb.syncQueue.delete(item.id);
        } else if (item.id !== undefined) {
          await offlineDb.syncQueue.update(item.id, { retries: item.retries + 1 });
        }
      } catch {
        // Network dropped mid-sync; keep remaining items safely in IndexedDB
        break;
      }
    }
  } finally {
    isSyncing = false;
  }
}

// Call this once inside a root Client Component useEffect
export function initAutoSyncListener() {
  if (typeof window === 'undefined') return () => {};
  const handleOnline = () => {
    void flushSyncQueue();
  };
  window.addEventListener('online', handleOnline);
  if (navigator.onLine) {
    void flushSyncQueue();
  }
  return () => window.removeEventListener('online', handleOnline);
}