# Latihan 6 Jam — Front End Enterprise yang Andal

**12 latihan, 360 menit**, mengikuti modul `Reliable_FrontEnd_Enterprise.md`.
Semua latihan ada di `starter-latihan/` (mulai dari `starter-latihan/README.md`).

**Kenapa lebih efisien:** setiap latihan dimulai dari kode yang sudah rusak (tanpa setup), punya test sebagai
kriteria selesai yang bisa dicek sendiri, dan petunjuk bertahap supaya tidak macet lama.
**Kenapa tetap mendalam:** setiap latihan dimulai dengan *Tebak dulu* (prediksi sebelum mencoba), menuntut
pembuktian (test, DevTools, Slow 3G), dan diakhiri *Refleksi* yang terhubung ke Cek Pemahaman modul.

| # | Latihan | Menit | Bagian modul | Yang dilatih | Cek Pemahaman |
|---|---|---|---|---|---|
| 01 | Dialog Decline tanpa mouse | 35 | 1 | Elemen native, label, `aria-invalid`/`aria-describedby`, fokus, Lighthouse | 1, 2 |
| 02 | Klinik CSS | 30 | 2 | `min-width: 0`, `minmax(0,1fr)`, portal + token z-index, sticky | 3, 4 |
| 03 | TS strict + Zod | 45 | 3 | `strict`, `noUncheckedIndexedAccess`, `never`, `unknown`, validasi runtime | 7 |
| 04 | Klinik bug JS/React | 35 | 3, 4, 5, 6 | `0 &&`, `sort` memutasi, `forEach async`, closure basi, `key={index}` | 5, 6, 8, 9, 10 |
| 05 | Filter ke URL | 20 | 8 | `useSearchParams`, refresh, Back, link yang bisa dibagikan | 12 |
| 06 | Race condition pencarian | 30 | 10 | Debounce, `AbortController`/`signal`, Slow 3G | 14 |
| 07 | Mutasi aman | 40 | 11 | Tombol terkunci, Idempotency-Key per niat, `If-Match`, `409` | 15 |
| 08 | Query key & invalidation (+ bonus cache sendiri) | 25 (+40) | 9 | Key lengkap, invalidate setelah mutasi | 13 |
| 09 | Action bar dari `allowedActions` | 20 | 13 | Server memutuskan, `Record<ClaimAction, …>` | 17 |
| 10 | Empat state + error boundary | 25 | 15 | Pending/error/empty/success, boundary per tab, request ID | 19 |
| 11 | Menulis test dialog Decline | 35 | 18 | Testing Library + MSW, dinilai dengan mutant | 22 |
| 12 | Uang, ID, tanggal | 15 | 17 | String untuk uang/ID, tanggal kalender tanpa `Date` | 21 |

## Checklist keamanan (saat review kode)
- [ ] Cari `dangerouslySetInnerHTML`: apakah isinya bisa berasal dari input user? Jika ya, sanitasi atau render sebagai teks.
- [ ] Cari `localStorage`/`sessionStorage`: tidak boleh ada token. Alternatifnya pola BFF + cookie `HttpOnly`.
- [ ] Menyembunyikan tombol bukan otorisasi: setiap aksi tetap dicek di server.
- [ ] Error CORS di development diatasi dengan proxy Vite, bukan `Access-Control-Allow-Origin: *`.
