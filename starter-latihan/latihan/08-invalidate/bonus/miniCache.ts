// BONUS: implementasikan cache server-state versi sederhana (modul bagian 9).
// Kontrak sama dengan modul: fetchQuery, subscribe, setQueryData, invalidate.

export type Key = readonly unknown[];

export interface Query<T> {
  key: Key;
  fn: (signal: AbortSignal) => Promise<T>;
  staleTime?: number;
}

interface Entry {
  key: Key;
  data?: unknown;
  updatedAt?: number;
  inflight?: Promise<unknown>;
  controller?: AbortController;
  listeners: Set<() => void>;
}

const cache = new Map<string, Entry>();
const hashKey = (key: Key) => JSON.stringify(key);

function getOrCreate(key: Key): Entry {
  const id = hashKey(key);
  let entry = cache.get(id);
  if (!entry) {
    entry = { key, listeners: new Set() };
    cache.set(id, entry);
  }
  return entry;
}

function notify(entry: Entry) {
  for (const listener of entry.listeners) {
    listener();
  }
}

/** Ambil data: pakai cache bila masih segar, bagikan request yang sedang berjalan (deduplikasi). */
export function fetchQuery<T>(query: Query<T>): Promise<T> {
  const entry = getOrCreate(query.key);
  const staleTime = query.staleTime ?? 0;
  if (entry.updatedAt !== undefined && Date.now() - entry.updatedAt < staleTime) {
    return Promise.resolve(entry.data as T);
  }
  if (entry.inflight) {
    return entry.inflight as Promise<T>;
  }
  const controller = new AbortController();
  entry.controller = controller;
  const promise = query
    .fn(controller.signal)
    .then(data => {
      entry.data = data;
      entry.updatedAt = Date.now();
      entry.inflight = undefined;
      entry.controller = undefined;
      return data;
    })
    .catch(err => {
      entry.inflight = undefined;
      entry.controller = undefined;
      throw err;
    });
  entry.inflight = promise;
  return promise;
}

/** Daftarkan pemakai key. Kembalikan fungsi unsubscribe; batalkan request bila pemakai terakhir pergi. */
export function subscribe(key: Key, listener: () => void): () => void {
  const entry = getOrCreate(key);
  entry.listeners.add(listener);
  return () => {
    entry.listeners.delete(listener);
    if (entry.listeners.size === 0) {
      entry.controller?.abort();
    }
  };
}

/** Isi cache langsung (mis. dari jawaban mutasi) dan beri tahu subscriber. */
export function setQueryData(key: Key, data: unknown): void {
  const entry = getOrCreate(key);
  entry.data = data;
  entry.updatedAt = Date.now();
  notify(entry);
}

/** Tandai basi semua entry yang key-nya diawali `prefix` (dibandingkan per elemen) dan beri tahu subscriber. */
export function invalidate(prefix: Key): void {
  for (const entry of cache.values()) {
    const matches =
      prefix.length <= entry.key.length &&
      prefix.every((part, i) => JSON.stringify(part) === JSON.stringify(entry.key[i]));
    if (matches) {
      entry.updatedAt = undefined;
      notify(entry);
    }
  }
}

/** Untuk test: kosongkan cache. */
export function __resetCache(): void {
  cache.clear();
}
