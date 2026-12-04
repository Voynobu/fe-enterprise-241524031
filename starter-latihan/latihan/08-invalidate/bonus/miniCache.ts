// BONUS: implementasikan cache server-state versi sederhana (modul bagian 9).
// Kontrak sama dengan modul: fetchQuery, subscribe, setQueryData, invalidate.

export type Key = readonly unknown[];

export interface Query<T> {
  key: Key;
  fn: (signal: AbortSignal) => Promise<T>;
  staleTime?: number;
}

/** Ambil data: pakai cache bila masih segar, bagikan request yang sedang berjalan (deduplikasi). */
export function fetchQuery<T>(query: Query<T>): Promise<T> {
  throw new Error('Belum diimplementasikan');
}

/** Daftarkan pemakai key. Kembalikan fungsi unsubscribe; batalkan request bila pemakai terakhir pergi. */
export function subscribe(key: Key, listener: () => void): () => void {
  throw new Error('Belum diimplementasikan');
}

/** Isi cache langsung (mis. dari jawaban mutasi) dan beri tahu subscriber. */
export function setQueryData(key: Key, data: unknown): void {
  throw new Error('Belum diimplementasikan');
}

/** Tandai basi semua entry yang key-nya diawali `prefix` (dibandingkan per elemen) dan beri tahu subscriber. */
export function invalidate(prefix: Key): void {
  throw new Error('Belum diimplementasikan');
}

/** Untuk test: kosongkan cache. */
export function __resetCache(): void {}
