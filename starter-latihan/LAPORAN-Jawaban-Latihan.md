# Laporan Latihan — Jawaban Latihan

Dibuat: 9/12/2026, 17.29.41 · Node v26.7.0 · **12/12 latihan lulus**

## Status

| #   | Latihan            | Status  |
| --- | ------------------ | ------- |
| 01  | aksesibilitas-form | ✅ lulus |
| 02  | klinik-css         | ✅ lulus |
| 03  | ts-zod             | ✅ lulus |
| 04  | klinik-bug         | ✅ lulus |
| 05  | filter-url         | ✅ lulus |
| 06  | race-pencarian     | ✅ lulus |
| 07  | mutasi-aman        | ✅ lulus |
| 08  | invalidate         | ✅ lulus |
| 09  | allowed-actions    | ✅ lulus |
| 10  | reliabilitas       | ✅ lulus |
| 11  | menulis-test       | ✅ lulus |
| 12  | uang-tanggal       | ✅ lulus |

## Refleksi

# Refleksi latihan

Isi bagian setiap latihan yang kamu kerjakan, cukup 1–2 kalimat per poin. File ini otomatis ikut masuk ke laporan
(`npm run laporan`). Pertanyaan lengkapnya ada di bagian *Refleksi* README setiap latihan.

### 01 Dialog Decline tanpa mouse

- Tebakan awal: Fokus Tab akan melewati '<div onClick>' karena 'div' tidak focusable, dan menekan Enter di kolom Catatan tidak menyubmit apa pun karena tidak berada di dalam ''.
- Skor Lighthouse sebelum / sesudah: Belum diukur di Chrome DevTools (seluruh perbaikan terverifikasi lewat 5 test aksesibilitas & keyboard di Vitest).
- Refleksi: Memakai '<div onClick>' menghilangkan fokus Tab/keyboard, aktivasi via Enter/Spasi, dan peran semantik 'button' bagi screen reader. Tombol "Batal" sempat menyubmit form karena di dalam '<form>', '<button>'' tanpa 'type' otomatis menjadi 'type="submit"', sehingga harus diberi 'type="button"'.

### 02 Klinik CSS

- Tebakan awal: Kasus A disebabkan item flex/Grid yang tidak boleh menyusut di bawah lebar kontennya ('min-width: auto'), Kasus B karena 'overflow: hidden' + 'transform: translateZ(0)' pada '.card' membentuk stacking context dan memotong dropdown, dan Kasus C karena '.register' memakai 'overflow: hidden' tanpa batas tinggi untuk scroll.
- Refleksi: Elipsis tidak bekerja di baris flex karena item flex ('.cf-meta') punya 'min-width: auto' secara default sehingga menolak menyusut sampai 'min-width: 0' dan 'minmax(0, 1fr)' diberikan. 'z-index: 99999' tetap kalah karena 'transform: translateZ(0)' pada '.card' menciptakan stacking context baru dan 'overflow: hidden' memotong elemen anak yang keluar dari batas kartu.

### 03 TypeScript strict + Zod

- Tebakan awal: Error akan muncul di 'formatSettlement' saat runtime ketika membaca '.replace()' pada nilai 'null'/'undefined', dan TypeScript tidak memperingatkan karena 'http.get<any>' + 'as ClaimDetail' membungkam pemeriksaan tipe.
- Refleksi: Type assertion 'as ClaimDetail' hanya memaksa tipe di waktu kompilasi tanpa memvalidasi bentuk data saat runtime, sehingga nilai 'null' atau field yang salah ketik dari backend tetap lolos dan memicu crash. Tipe 'unknown' memaksa pembaca dan pemanggil memeriksa jenis error/data secara eksplisit sebelum dipakai, sedangkan 'any' mematikan seluruh perlindungan tipe.

### 04 Klinik bug JS/React

- Tebakan awal: A merender angka `0` dari `0 && ...`; B memutasi props `claims` dengan `.sort()`; C langsung mengembalikan hasil sebelum `forEach(async ...)` selesai; D membaca `status` basi dalam closure dan tidak membersihkan interval; E memakai `key={index}` sehingga state DOM input bergeser saat item dihapus.
- Refleksi (A–E, satu kalimat per bug):
  - A: Ekspresi `count && <JSX />` bernilai `0` saat `count === 0` dan React merender angka `0`, sehingga kondisinya harus `count > 0`.
  - B: `Array.prototype.sort` mengurutkan array di tempat (mutasi), jadi harus disalin dulu dengan `[...claims].sort(...)` agar props milik komponen lain tidak berubah.
  - C: `Array.prototype.forEach` tidak menunggu callback `async`, sehingga fungsi harus memakai `await Promise.allSettled(files.map(...))` sebelum menghitung hasil.
  - D: Callback `setInterval` menangkap `status` awal yang selalu `'RUNNING'` akibat dependency array kosong dan tidak ada cleanup `clearInterval`, sehingga pengecekan harus memakai hasil `getStatus` terbaru serta mengembalikan fungsi cleanup.
  - E: Memakai `key={index}` membuat React mengaitkan input yang diketik ke posisi indeks bukan identitas dokumen, sehingga `key` harus menggunakan `doc.id` yang unik dan stabil.

### 05 Filter ke URL

- Tebakan awal: Filter yang disimpan di `useState` akan hilang saat user me-refresh halaman atau berpindah halaman lalu menekan tombol Back (serta tidak bisa dibagikan lewat link).
- Refleksi: Menyimpan filter di `useState` membuat filter hilang saat refresh/navigasi Back dan tidak memungkinkan URL dibagikan ke rekan kerja. Menyimpan `status` dan `q` di URL lewat `useSearchParams` menjadikannya satu sumber kebenaran yang bertahan di history browser dan siap dibagikan.

### 06 Race condition pencarian polis

- Tebakan awal: Pencarian `"a"` yang lambat dikirim lebih dulu lalu `"ab"` yang cepat selesai duluan; ketika respons `"a"` akhirnya tiba belakangan, `setResults` menimpa hasil `"ab"`.
- Refleksi: Hasil usang bisa menimpa hasil terbaru karena respons jaringan datang tidak berurutan (out-of-order) saat query lebih singkat berjalan lebih lambat. Dua perbaikannya adalah debouncing (`DEBOUNCE_MS = 300`) untuk mengurangi request berlebih dan membatalkan request sebelumnya lewat `AbortController` di cleanup `useEffect`.

### 07 Mutasi aman

- Tebakan awal: Memanggil `crypto.randomUUID()` di dalam `mutationFn` menghasilkan `Idempotency-Key` baru setiap kali user mencoba ulang, sehingga backend menganggapnya sebagai transaksi baru.
- Refleksi: Menonaktifkan tombol saat `isPending` hanya mencegah klik ganda pada request yang sedang berjalan, tetapi tidak melindungi dari retry setelah koneksi putus; `Idempotency-Key` yang disimpan di `useRef` (dan baru di-reset saat sukses) serta header `If-Match` menjaga agar retry tidak menjadi aksi ganda dan konflik versi 409 terdeteksi.

### 08 Query key & invalidation

- Tebakan awal: Karena `queryKey` di `register` tidak menyertakan `filter`, cache menganggap semua filter sebagai data yang sama; dan `onSuccess` hanya memperbarui detail tanpa me-invalidate `my-work` dan daftar klaim.
- Refleksi: Setelah decline, detail sudah diperbarui oleh `setQueryData`, tetapi daftar `My Work` dan `Claims Register` tetap menampilkan cache lama karena `invalidateQueries` untuk `['claims']` dan `['my-work']` terlewat dipanggil saat mutasi berhasil.

### 09 Action bar dari allowedActions

- Tebakan awal: Tanpa `Record<ClaimAction, ...>`, tim front end baru tahu ada aksi baru setelah ada laporan bug dari user; dengan `Record<ClaimAction, ...>`, compiler TypeScript langsung memberi error begitu kontrak berubah.
- Refleksi: Front end tidak perlu diubah ketika admin menaikkan limit Supervisor karena seluruh aturan otorisasi dan workflow dihitung di backend lalu dikirim lewat `allowedActions`, sehingga front end cukup merender tombol sesuai daftar tersebut.

### 10 Empat state + error boundary

- Tebakan awal: Error render di `TimelineTab` akan melempar pengecualian yang meng-unmount seluruh pohon komponen React sehingga seluruh halaman menjadi putih.
- Refleksi: Layar putih terjadi karena error render yang tidak tertangkap di satu tab menjatuhkan seluruh aplikasi React, yang dapat dicegah dengan membungkus setiap panel tab memakai `TabErrorBoundary` (`key={tab}`). Menampilkan `requestId` dari `ApiError` pada pesan error membantu tim support langsung melacak log request terkait di server tanpa menebak-nebak.

### 11 Menulis test dialog Decline

- Tebakan awal: Jika test hanya mengecek teks pesan error muncul tanpa `toHaveAccessibleDescription` dan pemeriksaan request, bug keterhubungan label/ARIA atau request yang tetap terkirim saat form tidak valid bisa lolos.
- Refleksi: Mencari tombol lewat `getByRole` memastikan aksesibilitas (peran dan nama yang terbaca screen reader) ikut teruji dan tidak rapuh terhadap perubahan class CSS. Mutant seperti `key-baru-tiap-klik` paling penting diuji lewat skenario retry setelah error jaringan untuk memastikan `Idempotency-Key` tetap sama di antara percobaan ulang.

### 12 Uang, ID, dan tanggal

- Tebakan awal: Bilangan bulat aman terbesar di JavaScript adalah `Number.MAX_SAFE_INTEGER` (`9007199254740991`), dan `new Date("2026-10-10")` berarti pukul `00:00:00` UTC.
- Refleksi: `new Date("2026-10-10")` ditafsirkan sebagai tengah malam UTC, sehingga saat diformat di zona waktu lebih barat seperti New York (UTC-4) waktunya bergeser mundur menjadi 9 Oktober. Perhitungan uang sebaiknya dilakukan di backend karena angka desimal/besar di JavaScript rentan kehilangan presisi floating-point dan agar aturan bisnis tetap tunggal di server.

## File yang diubah (25)

### latihan/01-aksesibilitas-form/DeclineDialog.tsx

```tsx
import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { DECLINE_REASONS } from '@/domain/claim';
import './gaya.css';

interface Props {
  onSubmit: (value: { reason: string; note: string }) => void;
}

export function DeclineDialog({ onSubmit }: Props) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const titleId = useId();
  const reasonId = useId();
  const noteId = useId();
  const errorId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && dialog && !dialog.hasAttribute('open')) {
      dialog.showModal();
    }
  }, [open]);

  const handleOpen = () => {
    setReason('');
    setNote('');
    setError('');
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const closeDialog = () => {
    dialogRef.current?.close();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!reason) {
      setError('Alasan wajib dipilih');
      return;
    }
    onSubmit({ reason, note });
    closeDialog();
  };

  return (
    <>
      <button type="button" ref={triggerRef} className="btn btn-danger" onClick={handleOpen}>
        Decline
      </button>

      {open && (
        <dialog ref={dialogRef} className="modal" aria-labelledby={titleId} onClose={handleClose}>
          <h2 id={titleId} className="modal-title">
            Decline klaim
          </h2>

          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 'var(--space-3)' }}>
            <label htmlFor={reasonId}>
              Alasan
              <select
                id={reasonId}
                value={reason}
                onChange={e => {
                  setReason(e.target.value);
                  if (e.target.value) setError('');
                }}
                aria-invalid={error ? 'true' : undefined}
                aria-describedby={error ? errorId : undefined}
              >
                <option value="">Pilih alasan…</option>
                {DECLINE_REASONS.map(r => (
                  <option key={r.value} value={r.value}>
                    {r.label}
                  </option>
                ))}
              </select>
            </label>
            {error && (
              <div id={errorId} className="error" role="alert">
                {error}
              </div>
            )}

            <label htmlFor={noteId}>
              Catatan
              <input
                id={noteId}
                placeholder="Catatan"
                value={note}
                onChange={e => setNote(e.target.value)}
              />
            </label>

            <div className="modal-actions">
              <button type="button" className="btn" onClick={closeDialog}>
                Batal
              </button>
              <button type="submit" className="btn btn-danger">
                Kirim
              </button>
            </div>
          </form>
        </dialog>
      )}
    </>
  );
}
```

### latihan/02-klinik-css/Dropdown.tsx

```tsx
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import './klinik.css';

interface Props {
  label: string;
  items: string[];
  onSelect?: (item: string) => void;
}

export function Dropdown({ label, items, onSelect }: Props) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open || !buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    setCoords({ top: rect.bottom + 4, left: rect.left });
  }, [open]);

  return (
    <div className="dropdown">
      <button
        ref={buttonRef}
        type="button"
        className="cf-btn"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen(o => !o)}
      >
        {label} <span aria-hidden="true">▾</span>
      </button>
      {open &&
        createPortal(
          <ul role="menu" className="dropdown-menu" style={{ top: coords.top, left: coords.left }}>
            {items.map(item => (
              <li key={item} role="none">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onSelect?.(item);
                    setOpen(false);
                  }}
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>,
          document.body,
        )}
    </div>
  );
}
```

### latihan/02-klinik-css/klinik.css

```css
/* ============ Kasus A: layout Claim File ============ */
.claim-file {
  display: grid;
  grid-template-areas:
    'header header'
    'tabs   tabs'
    'main   side';
  grid-template-columns: minmax(0, 1fr) 320px;
  gap: var(--space-4);
  padding: var(--space-4);
}
.cf-header { grid-area: header; min-width: 0; background: var(--color-surface); padding: var(--space-4); border-radius: var(--radius); }
.cf-title-row { display: flex; align-items: center; gap: var(--space-3); min-width: 0; }
.cf-badge { flex: none; padding: var(--space-1) var(--space-2); border-radius: 999px; background: #fff4e5; }
.cf-meta { flex: 1 1 auto; min-width: 0; }
.cf-label { display: block; font-size: 0.75rem; color: var(--color-muted); }
.cf-policy {
  display: block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-family: ui-monospace, monospace;
}
.cf-insured { flex: none; font-weight: 600; }
.cf-tabs { grid-area: tabs; display: flex; flex-wrap: wrap; gap: var(--space-2); }
.cf-main { grid-area: main; min-width: 0; display: grid; gap: var(--space-4); }
.cf-side { grid-area: side; min-width: 0; background: var(--color-surface); padding: var(--space-4); border-radius: var(--radius); }
.cf-btn { padding: var(--space-2) var(--space-3); border: 1px solid var(--color-border); border-radius: var(--radius); background: var(--color-surface); font: inherit; cursor: pointer; }
.cf-btn-primary { background: var(--color-primary); color: #fff; border-color: var(--color-primary); }

@media (max-width: 800px) {
  .claim-file {
    grid-template-areas:
      'header'
      'tabs'
      'main'
      'side';
    grid-template-columns: minmax(0, 1fr);
  }
}

/* ============ Kasus B: dropdown di dalam kartu ============ */
.card {
  background: var(--color-surface);
  border-radius: var(--radius);
  padding: var(--space-4);
  overflow: hidden;            /* untuk sudut membulat */
  transform: translateZ(0);    /* "biar animasinya mulus" */
}
.action-bar { display: flex; flex-wrap: wrap; gap: var(--space-2); align-items: center; }
.dropdown { position: relative; }
.dropdown-menu {
  position: fixed;
  z-index: var(--z-dropdown);
  margin: 0;
  padding: var(--space-1);
  list-style: none;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  min-width: 200px;
  box-shadow: 0 4px 12px rgb(0 0 0 / 0.15);
}
.dropdown-menu button { width: 100%; text-align: left; padding: var(--space-2); border: 0; background: none; font: inherit; cursor: pointer; }
.dropdown-menu button:hover { background: var(--color-bg); }

/* ============ Kasus C: header tabel Claims Register ============ */
.register {
  background: var(--color-surface);
  border-radius: var(--radius);
  overflow: auto;
  max-height: 400px;
}
.register table { width: 100%; border-collapse: collapse; }
.register th {
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
  background: var(--color-surface);
  text-align: left;
}
.register th, .register td { padding: var(--space-2) var(--space-3); border-bottom: 1px solid var(--color-border); }
```

### latihan/03-ts-zod/claimApi.ts

```ts
import { z } from 'zod';
import { http } from '@/api/http';
import { CLAIM_ACTIONS, CLAIM_STATUSES, type ClaimDetail } from '@/domain/claim';

export class ClaimDataError extends Error {}

const ClaimDetailContract = z.object({
  id: z.string(),
  claimNumber: z.string(),
  policyNumber: z.string(),
  insuredName: z.string(),
  status: z.enum(CLAIM_STATUSES),
  version: z.number().int(),
  settlementAmount: z.string().regex(/^\d+$/).nullable(),
  lossDate: z.string(),
  allowedActions: z.array(z.enum(CLAIM_ACTIONS)),
  updatedBy: z.string(),
});

export async function getClaimDetail(id: string): Promise<ClaimDetail> {
  const data = await http.get<unknown>(`/api/claims/${id}`);
  const result = ClaimDetailContract.safeParse(data);
  if (!result.success) {
    const fields = result.error.issues
      .map(i => i.path.join('.'))
      .filter(Boolean)
      .join(', ');
    throw new ClaimDataError(`Data klaim tidak sesuai kontrak${fields ? `: ${fields}` : ''}`);
  }
  return result.data;
}
```

### latihan/03-ts-zod/formatClaim.ts

```ts
import type { ClaimDetail } from '@/domain/claim';

export function formatSettlement(claim: ClaimDetail): string {
  if (claim.settlementAmount === null) return 'Belum ditetapkan';
  return 'Rp' + claim.settlementAmount.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function firstDocumentName(docs: { name: string }[]): string {
  return docs[0]?.name ?? '-';
}
```

### latihan/03-ts-zod/statusLabel.ts

```ts
import type { ClaimStatus } from '@/domain/claim';

export function statusLabel(s: ClaimStatus): string {
  switch (s) {
    case 'FNOL_DRAFT':
      return 'Draft FNOL';
    case 'COVERAGE_VERIFICATION':
      return 'Verifikasi coverage';
    case 'PENDING_AUTHORITY':
      return 'Menunggu authority';
    case 'SETTLEMENT_APPROVED':
      return 'Settlement disetujui';
    case 'SETTLED':
      return 'Selesai dibayar';
    case 'DECLINED':
      return 'Ditolak';
    default: {
      const unreachable: never = s;
      return unreachable;
    }
  }
}
```

### latihan/03-ts-zod/toMessage.ts

```ts
import { ApiError } from '@/api/http';

export function toMessage(err: unknown): string {
  if (err instanceof ApiError) return err.problem?.title ?? err.message;
  if (err instanceof Error) return err.message;
  return 'Terjadi kesalahan tak dikenal';
}
```

### latihan/04-klinik-bug/DocumentNotes.tsx

```tsx
import { useState } from 'react';

interface Doc {
  id: string;
  name: string;
}

export function DocumentNotes({ docs: initialDocs }: { docs: Doc[] }) {
  const [docs, setDocs] = useState(initialDocs);
  return (
    <ul>
      {docs.map(doc => (
        <li key={doc.id}>
          <span>{doc.name}</span>
          <input aria-label={`Catatan ${doc.name}`} />
          <button type="button" onClick={() => setDocs(ds => ds.filter(d => d.id !== doc.id))}>
            Hapus {doc.name}
          </button>
        </li>
      ))}
    </ul>
  );
}
```

### latihan/04-klinik-bug/PendingBadge.tsx

```tsx
export function PendingBadge({ count }: { count: number }) {
  return <>{count > 0 && <span role="status">{count} menunggu</span>}</>;
}
```

### latihan/04-klinik-bug/SortedClaims.tsx

```tsx
import type { ClaimSummary } from '@/domain/claim';

export function SortedClaims({ claims }: { claims: ClaimSummary[] }) {
  const sorted = [...claims].sort((a, b) => a.claimNumber.localeCompare(b.claimNumber));
  return (
    <ol>
      {sorted.map(c => (
        <li key={c.id}>{c.claimNumber}</li>
      ))}
    </ol>
  );
}
```

### latihan/04-klinik-bug/uploadAll.ts

```ts
export interface UploadResult {
  succeeded: string[];
  failed: string[];
}

// Dipanggil lalu: `const r = await uploadAll(files, upload); toast(\`Selesai, ${r.failed.length} gagal\`)`
export async function uploadAll(
  files: { name: string }[],
  upload: (file: { name: string }) => Promise<void>,
): Promise<UploadResult> {
  const succeeded: string[] = [];
  const failed: string[] = [];
  const results = await Promise.allSettled(files.map(file => upload(file)));
  results.forEach((result, index) => {
    const name = files[index]!.name;
    if (result.status === 'fulfilled') {
      succeeded.push(name);
    } else {
      failed.push(name);
    }
  });
  return { succeeded, failed };
}
```

### latihan/04-klinik-bug/useJobPolling.ts

```ts
import { useEffect, useState } from 'react';

export type JobStatus = 'RUNNING' | 'DONE';

export function useJobPolling(
  jobId: string,
  getStatus: (jobId: string) => Promise<JobStatus>,
  intervalMs: number,
): JobStatus {
  const [status, setStatus] = useState<JobStatus>('RUNNING');

  useEffect(() => {
    let cancelled = false;
    const id = setInterval(async () => {
      const next = await getStatus(jobId);
      if (cancelled) return;
      setStatus(next);
      if (next === 'DONE') {
        clearInterval(id);
      }
    }, intervalMs);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, [jobId, getStatus, intervalMs]);

  return status;
}
```

### latihan/05-filter-url/ClaimsRegister.tsx

```tsx
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { listClaims, type RegisterFilter } from '@/api/claims';
import { CLAIM_STATUSES, STATUS_LABEL } from '@/domain/claim';

export function ClaimsRegister() {
  const [params, setParams] = useSearchParams();
  const rawStatus = params.get('status') ?? '';
  const status = CLAIM_STATUSES.find(s => s === rawStatus) ?? '';
  const q = params.get('q') ?? '';

  const updateParam = (key: 'status' | 'q', value: string, replace = false) => {
    setParams(
      prev => {
        const next = new URLSearchParams(prev);
        if (value) next.set(key, value);
        else next.delete(key);
        return next;
      },
      { replace },
    );
  };

  const filter: RegisterFilter = { status: status || undefined, q: q || undefined };
  const claims = useQuery({
    queryKey: ['claims', 'register', filter],
    queryFn: ({ signal }) => listClaims(filter, signal),
  });

  return (
    <section>
      <h1>Claims Register</h1>
      <div style={{ display: 'flex', gap: 8 }}>
        <select aria-label="Status" value={status} onChange={e => updateParam('status', e.target.value)}>
          <option value="">Semua status</option>
          {CLAIM_STATUSES.map(s => (
            <option key={s} value={s}>{STATUS_LABEL[s]}</option>
          ))}
        </select>
        <input type="search" aria-label="Cari" value={q} onChange={e => updateParam('q', e.target.value, true)} />
      </div>

      {claims.isPending && <p>Memuat…</p>}
      {claims.isError && <p role="alert">Gagal memuat klaim.</p>}
      {claims.data && (
        <ul aria-label="Daftar klaim">
          {claims.data.map(c => (
            <li key={c.id}>{c.claimNumber} — {c.insuredName} — {STATUS_LABEL[c.status]}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
```

### latihan/06-race-pencarian/PolicySearch.tsx

```tsx
import { useEffect, useState } from 'react';
import { searchPolicies } from '@/api/claims';
import type { PolicyRow } from '@/domain/claim';

export const DEBOUNCE_MS = 300;

export function PolicySearch() {
  const [q, setQ] = useState('');
  const [results, setResults] = useState<PolicyRow[]>([]);

  useEffect(() => {
    if (!q) {
      setResults([]);
      return;
    }
    const controller = new AbortController();
    const id = setTimeout(() => {
      searchPolicies(q, controller.signal)
        .then(data => {
          if (!controller.signal.aborted) {
            setResults(data);
          }
        })
        .catch(err => {
          if (err && typeof err === 'object' && 'name' in err && err.name === 'AbortError') return;
          throw err;
        });
    }, DEBOUNCE_MS);
    return () => {
      clearTimeout(id);
      controller.abort();
    };
  }, [q]);

  return (
    <section>
      <input type="search" aria-label="Cari polis" placeholder="Nomor polis…" value={q} onChange={e => setQ(e.target.value)} />
      <ul aria-label="Hasil pencarian">
        {results.map(p => (
          <li key={p.id}>{p.policyNumber} — {p.holderName}</li>
        ))}
      </ul>
    </section>
  );
}
```

### latihan/07-mutasi-aman/GrantAuthorityButton.tsx

```tsx
import { useQueryClient } from '@tanstack/react-query';
import { ApiError } from '@/api/http';
import { STATUS_LABEL, type ClaimDetail } from '@/domain/claim';
import { useClaimAction } from './useClaimAction';

export function GrantAuthorityButton({ claim }: { claim: ClaimDetail }) {
  const queryClient = useQueryClient();
  const grant = useClaimAction(claim, 'GRANT_AUTHORITY');
  const current = grant.data ?? claim;
  const conflictError = grant.error instanceof ApiError && grant.error.status === 409 ? grant.error : null;

  return (
    <div>
      <p role="status">Status: {STATUS_LABEL[current.status]}</p>
      {grant.isError && (
        <div role="alert">
          {conflictError ? (
            <>
              <span>
                {conflictError.problem?.title ?? 'Klaim sudah diubah'}
                {conflictError.problem?.detail ? ` (${conflictError.problem.detail})` : ''}
              </span>{' '}
              <button
                type="button"
                onClick={() => {
                  grant.reset();
                  void queryClient.invalidateQueries({ queryKey: ['claims', 'detail', claim.id] });
                }}
              >
                Muat ulang
              </button>
            </>
          ) : (
            'Terjadi kesalahan.'
          )}
        </div>
      )}
      <button type="button" disabled={grant.isPending} onClick={() => grant.mutate(undefined)}>
        {grant.isPending ? 'Memproses…' : 'Grant authority'}
      </button>
    </div>
  );
}
```

### latihan/07-mutasi-aman/useClaimAction.ts

```ts
import { useRef } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { performAction } from '@/api/claims';
import type { ClaimAction, ClaimDetail } from '@/domain/claim';

export function useClaimAction(claim: ClaimDetail, action: ClaimAction) {
  const queryClient = useQueryClient();
  const idempotencyKey = useRef(crypto.randomUUID());

  return useMutation({
    mutationFn: (payload?: unknown) =>
      performAction(claim.id, action, payload, {
        ifMatch: claim.version,
        idempotencyKey: idempotencyKey.current,
      }),
    onSuccess: updated => {
      idempotencyKey.current = crypto.randomUUID();
      queryClient.setQueryData(['claims', 'detail', claim.id], updated);
      void queryClient.invalidateQueries({ queryKey: ['claims', 'detail', claim.id] });
    },
  });
}
```

### latihan/08-invalidate/DeclineQuick.tsx

```tsx
import { useRef } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { performAction } from '@/api/claims';
import { claimQueries } from './queries';

export function DeclineQuick({ claimId }: { claimId: string }) {
  const queryClient = useQueryClient();
  const claim = useQuery(claimQueries.detail(claimId));
  const key = useRef(crypto.randomUUID());

  const decline = useMutation({
    mutationFn: (version: number) =>
      performAction(claimId, 'DECLINE', { reason: 'NOT_COVERED' }, { ifMatch: version, idempotencyKey: key.current }),
    onSuccess: updated => {
      key.current = crypto.randomUUID();
      queryClient.setQueryData(claimQueries.detail(claimId).queryKey, updated);
      void queryClient.invalidateQueries({ queryKey: claimQueries.all });
      void queryClient.invalidateQueries({ queryKey: claimQueries.myWork().queryKey });
    },
  });

  if (!claim.data) return null;
  return (
    <div>
      <button type="button" disabled={decline.isPending} onClick={() => decline.mutate(claim.data.version)}>
        Decline cepat
      </button>
      {decline.isSuccess && <p>Klaim ditolak.</p>}
    </div>
  );
}
```

### latihan/08-invalidate/bonus/miniCache.ts

```ts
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
```

### latihan/08-invalidate/queries.ts

```ts
import { queryOptions } from '@tanstack/react-query';
import { getClaim, getMyWork, listClaims, type RegisterFilter } from '@/api/claims';

// Query factory: satu tempat untuk key, cara mengambil, dan staleTime (modul bagian 9).
export const claimQueries = {
  all: ['claims'] as const,
  register: (filter: RegisterFilter) =>
    queryOptions({
      queryKey: [...claimQueries.all, 'register', filter],
      queryFn: ({ signal }) => listClaims(filter, signal),
      staleTime: 15_000,
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: [...claimQueries.all, 'detail', id],
      queryFn: ({ signal }) => getClaim(id, signal),
      staleTime: 5_000,
    }),
  myWork: () =>
    queryOptions({
      queryKey: ['my-work'],
      queryFn: ({ signal }) => getMyWork(signal),
      staleTime: 30_000,
    }),
};
```

### latihan/09-allowed-actions/ActionBar.tsx

```tsx
import type { ClaimStatus } from '@/domain/claim';
import type { ClaimAction } from './contract';

export const ACTION_UI: Record<ClaimAction, { label: string }> = {
  GRANT_AUTHORITY: { label: 'Grant authority' },
  REFER_BACK: { label: 'Refer back' },
  DECLINE: { label: 'Decline' },
  REQUEST_INFO: { label: 'Minta informasi' },
};

interface Props {
  claim: { status?: ClaimStatus; allowedActions: ClaimAction[] };
}

export function ActionBar({ claim }: Props) {
  return (
    <div role="toolbar" aria-label="Aksi klaim">
      {claim.allowedActions.map(action => (
        <button key={action} type="button">
          {ACTION_UI[action].label}
        </button>
      ))}
    </div>
  );
}
```

### latihan/10-reliabilitas/ClaimFile.tsx

```tsx
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getClaim } from '@/api/claims';
import { STATUS_LABEL } from '@/domain/claim';
import { DocumentsTab } from './DocumentsTab';
import { TabErrorBoundary } from './TabErrorBoundary';
import { TimelineTab } from './TimelineTab';

const TABS = ['Ringkasan', 'Dokumen', 'Timeline'] as const;
type Tab = (typeof TABS)[number];

function SummaryTab({ claimId }: { claimId: string }) {
  const claim = useQuery({ queryKey: ['claims', 'detail', claimId], queryFn: ({ signal }) => getClaim(claimId, signal) });
  if (!claim.data) return null;
  return (
    <dl>
      <dt>Nomor klaim</dt><dd>{claim.data.claimNumber}</dd>
      <dt>Status</dt><dd>{STATUS_LABEL[claim.data.status]}</dd>
    </dl>
  );
}

export function ClaimFile({ claimId }: { claimId: string }) {
  const [tab, setTab] = useState<Tab>('Ringkasan');
  return (
    <div>
      <div role="tablist" aria-label="Claim File">
        {TABS.map(t => (
          <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </div>
      <div role="tabpanel" aria-label={tab}>
        <TabErrorBoundary key={tab} name={tab}>
          {tab === 'Ringkasan' && <SummaryTab claimId={claimId} />}
          {tab === 'Dokumen' && <DocumentsTab claimId={claimId} />}
          {tab === 'Timeline' && <TimelineTab claimId={claimId} />}
        </TabErrorBoundary>
      </div>
    </div>
  );
}
```

### latihan/10-reliabilitas/DocumentsTab.tsx

```tsx
import { useQuery } from '@tanstack/react-query';
import { getDocuments } from '@/api/claims';
import { ApiError } from '@/api/http';

export function DocumentsTab({ claimId }: { claimId: string }) {
  const docs = useQuery({ queryKey: ['claims', 'documents', claimId], queryFn: ({ signal }) => getDocuments(claimId, signal) });

  if (docs.isPending) return <p>Memuat…</p>;
  if (docs.isError) {
    const requestId = docs.error instanceof ApiError ? docs.error.requestId : undefined;
    return (
      <p role="alert">
        Gagal memuat dokumen.{requestId ? ` Request ID: ${requestId}` : ''}
      </p>
    );
  }
  if (docs.data.length === 0) return <p>Belum ada dokumen</p>;

  return (
    <ul>
      {docs.data.map(d => (
        <li key={d.id}>{d.name}</li>
      ))}
    </ul>
  );
}
```

### latihan/10-reliabilitas/TabErrorBoundary.tsx

```tsx
import { Component, type ReactNode } from 'react';

interface Props {
  name: string;
  children: ReactNode;
}

interface State {
  error: Error | null;
  errorId: string;
}

export class TabErrorBoundary extends Component<Props, State> {
  state: State = { error: null, errorId: '' };

  static getDerivedStateFromError(error: Error): State {
    return { error, errorId: crypto.randomUUID().slice(0, 8) };
  }

  render() {
    if (this.state.error) {
      return (
        <div role="alert">
          <p>
            {this.props.name} gagal dimuat. Kode error: {this.state.errorId}
          </p>
          <button type="button" onClick={() => this.setState({ error: null, errorId: '' })}>
            Coba lagi
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
```

### latihan/11-menulis-test/DeclineDialog.test.tsx

```tsx
// TUGASMU: tulis test di file ini (minimal 4). Lihat README.
// Test-mu dianggap benar jika LULUS pada DeclineDialog.tsx dan GAGAL pada setiap komponen di folder mutants/.
import { screen, waitFor } from '@testing-library/react';
import { http, HttpResponse, delay } from 'msw';
import { server } from '@/mocks/server';
import { db } from '@/mocks/handlers';
import { claimFixture } from '@/mocks/fixtures';
import { renderWithProviders } from '@/test/render';
import { DeclineDialog } from '@target-11'; // = ./DeclineDialog.tsx, atau mutant saat pemeriksaan

// Mencatat setiap POST yang benar-benar dikirim ke server (header ikut dicatat).
let posts: { key: string | null; ifMatch: string | null }[];
beforeEach(() => {
  posts = [];
  server.events.on('request:start', ({ request }) => {
    if (request.method === 'POST') posts.push({ key: request.headers.get('Idempotency-Key'), ifMatch: request.headers.get('If-Match') });
  });
});
afterEach(() => server.events.removeAllListeners());

// Contoh cara membuat server menjawab 422 untuk satu test:
//   server.use(http.post('/api/claims/:id/actions/decline', () =>
//     HttpResponse.json({ title: 'Data tidak valid', errors: [{ field: 'note', message: 'Catatan minimal 10 karakter' }] }, { status: 422 })));
// Contoh membuat jaringan lambat (lalu diteruskan ke server palsu):
//   server.use(http.post('/api/claims/:id/actions/decline', async () => { await delay(150); }));
// Klaim dengan versi usang (server akan menjawab 409): claimFixture({ version: 6 })

describe('Latihan 11: DeclineDialog', () => {
  it('alasan wajib: pesan error terhubung ke isian Alasan dan TIDAK ada request yang terkirim', async () => {
    const { user } = renderWithProviders(<DeclineDialog claim={claimFixture()} />);
    await user.click(screen.getByRole('button', { name: 'Kirim' }));

    const reason = screen.getByLabelText('Alasan');
    expect(reason).toHaveAttribute('aria-invalid', 'true');
    expect(reason).toHaveAccessibleDescription('Alasan wajib dipilih');

    await new Promise(r => setTimeout(r, 50));
    expect(posts).toHaveLength(0);
  });

  it('422 dari server: pesan error tampil di isian yang bersangkutan', async () => {
    server.use(
      http.post('/api/claims/:id/actions/decline', () =>
        HttpResponse.json(
          {
            title: 'Data tidak valid',
            status: 422,
            errors: [{ field: 'note', message: 'Catatan minimal 10 karakter' }],
          },
          { status: 422 },
        ),
      ),
    );
    const { user } = renderWithProviders(<DeclineDialog claim={claimFixture()} />);
    await user.selectOptions(screen.getByLabelText('Alasan'), 'NOT_COVERED');
    await user.click(screen.getByRole('button', { name: 'Kirim' }));

    const note = screen.getByLabelText('Catatan');
    await waitFor(() => {
      expect(note).toHaveAttribute('aria-invalid', 'true');
      expect(note).toHaveAccessibleDescription('Catatan minimal 10 karakter');
    });
  });

  it('409 dari server: banner "Klaim sudah diubah"', async () => {
    const { user } = renderWithProviders(<DeclineDialog claim={claimFixture({ version: 6 })} />);
    await user.selectOptions(screen.getByLabelText('Alasan'), 'NOT_COVERED');
    await user.click(screen.getByRole('button', { name: 'Kirim' }));

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('Klaim sudah diubah');
  });

  it('klik ganda pada Kirim: hanya satu request, dan retry memakai Idempotency-Key yang sama', async () => {
    server.use(http.post('/api/claims/:id/actions/decline', async () => {
      await delay(150);
    }));
    const { user } = renderWithProviders(<DeclineDialog claim={claimFixture()} />);
    await user.selectOptions(screen.getByLabelText('Alasan'), 'NOT_COVERED');
    await user.dblClick(screen.getByRole('button', { name: 'Kirim' }));

    await waitFor(() => expect(db.transactions).toHaveLength(1));
    expect(posts).toHaveLength(1);
    expect(posts[0]!.key).toBeTruthy();
  });

  it('retry setelah gagal jaringan memakai Idempotency-Key yang sama', async () => {
    server.use(http.post('/api/claims/:id/actions/decline', () => HttpResponse.error(), { once: true }));
    const { user } = renderWithProviders(<DeclineDialog claim={claimFixture()} />);
    await user.selectOptions(screen.getByLabelText('Alasan'), 'NOT_COVERED');
    await user.click(screen.getByRole('button', { name: 'Kirim' }));
    await screen.findByRole('alert');

    await user.click(screen.getByRole('button', { name: 'Kirim' }));
    await waitFor(() => expect(posts).toHaveLength(2));
    await waitFor(() => expect(db.transactions).toHaveLength(1));
    expect(posts[1]!.key).toBe(posts[0]!.key);
  });
});
```

### latihan/12-uang-tanggal/formatters.ts

```ts
const BULAN_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
] as const;

export function formatRupiah(amount: string): string {
  if (!/^\d+$/.test(amount)) {
    throw new Error(`Nominal tidak valid: ${amount}`);
  }
  return 'Rp' + amount.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function toClaimId(raw: unknown): string {
  if (typeof raw !== 'string' || !/^\d+$/.test(raw)) {
    throw new Error(`ID klaim harus string angka: ${String(raw)}`);
  }
  return raw;
}

// lossDate = tanggal kalender dari backend, mis. "2026-10-10"
export function formatLossDate(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) {
    throw new Error(`Format tanggal tidak valid: ${iso}`);
  }
  const [, year, monthStr, dayStr] = match;
  const monthName = BULAN_ID[Number(monthStr) - 1];
  if (!monthName) {
    throw new Error(`Bulan tidak valid: ${monthStr}`);
  }
  return `${Number(dayStr)} ${monthName} ${year}`;
}
```
