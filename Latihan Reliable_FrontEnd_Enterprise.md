### **Latihan**

Latihan diurutkan mengikuti bagian modul. Perkiraan waktu: latihan 1–8 untuk Sesi 1 (sekitar 4,5 jam), 9–13 untuk Sesi 2 (sekitar 3,5 jam), dan 14–17 untuk Sesi 3 (sekitar 2,5 jam).

- [ ] **Latihan 1 (HTML & aksesibilitas, 45 menit, bagian 1):** selesaikan alur "decline klaim" tanpa mouse. Catat setiap titik yang macet (fokus hilang, tombol tidak bisa ditekan, error tidak terbaca), perbaiki dengan elemen native dan atribut yang tepat, lalu jalankan Lighthouse Accessibility sebelum dan sesudah.
- [ ] **Latihan 2 (form, 30 menit, bagian 1):** ubah form FNOL berbasis `div` menjadi `<form>` dengan `<label htmlFor>`, `type` input yang benar, `aria-invalid`, dan pesan error yang terhubung lewat `aria-describedby`; pastikan Enter menyubmit form.
- [ ] **Latihan 3 (CSS layout, 45 menit, bagian 2):** buat layout Claim File dengan Grid (header, tab, panel samping) dan action bar dengan Flexbox; pastikan nomor polis yang panjang terpotong dengan elipsis dan tidak ada scroll horizontal di lebar 1280px maupun 768px.
- [ ] **Latihan 4 (stacking context, 30 menit, bagian 2):** reproduksi dropdown yang terpotong di dalam kartu dengan `overflow: hidden` dan `transform`, lalu perbaiki dengan portal dan skala z-index dari token.

* [ ] **Latihan 5 (sticky header, 20 menit, bagian 2):** buat header tabel Claims Register tetap terlihat saat di-scroll; temukan induk yang membuat `position: sticky` tidak bekerja.
* [ ] **Latihan 6 (TypeScript strict, 45 menit, bagian 3):** aktifkan `strict` dan `noUncheckedIndexedAccess`, perbaiki semua error yang muncul tanpa memakai `any` atau `as`; tambahkan exhaustive check `never` pada fungsi label status.
* [ ] **Latihan 7 (validasi runtime, 30 menit, bagian 3):** buat schema Zod untuk `ClaimDetail`, pasang di API client, lalu uji dengan MSW yang mengirim `settlementAmount: null` dan field yang salah nama; pastikan error muncul jelas di satu tempat, bukan crash di komponen.
* [ ] **Latihan 8 (async, 20 menit, bagian 4):** perbaiki fungsi upload dokumen agar toast muncul setelah semua upload selesai, dan tampilkan daftar file yang gagal dengan `Promise.allSettled`.
* [ ] **Latihan 9 (penempatan state, 30 menit, bagian 8):** pindahkan filter Claims Register dari `useState` ke URL; pastikan refresh dan tombol Back mempertahankan filter.
* [ ] **Latihan 10 (cache, 60 menit, bagian 9):** implementasikan `fetchQuery`, `subscribe`, dan `invalidate` versi sederhana, dengan unit test untuk deduplikasi, staleTime, dan invalidation berbasis prefix per elemen.

- [ ] **Latihan 11 (race condition, 30 menit, bagian 10):** buat pencarian polis dengan throttling Slow 3G; buktikan bug hasil usang, lalu perbaiki dengan debounce + AbortController.
- [ ] **Latihan 12 (mutasi aman, 45 menit, bagian 11):** buat tombol Grant authority dengan `useClaimAction`; uji klik cepat tiga kali, retry setelah koneksi diputus (key harus sama), dan grant bersamaan dari dua browser.
- [ ] **Latihan 13 (workflow, 30 menit, bagian 13):** render action bar dari `allowedActions` dengan `Record<ClaimAction, ...>`; tambahkan satu aksi baru di kontrak OpenAPI dan pastikan compiler memaksa UI-nya dibuat.
- [ ] **Latihan 14 (performa, 45 menit, bagian 14, lanjutan):** ukur render 5.000 baris dengan React Profiler, lalu terapkan pagination server, Map lookup, dan virtualisasi; bandingkan hasilnya.
- [ ] **Latihan 15 (reliabilitas, 30 menit, bagian 15):** pasang error boundary per tab Claim File, buat Timeline sengaja error, dan pastikan tab lain tetap berfungsi; tampilkan request ID di pesan error.
- [ ] **Latihan 16 (keamanan, 20 menit, bagian 16):** cari semua `dangerouslySetInnerHTML` dan akses `localStorage` di kode, lalu jelaskan risikonya masing-masing.
- [ ] **Latihan 17 (testing, 60 menit, bagian 18):** tulis test Testing Library + MSW untuk dialog Decline: alasan wajib, banner `409`, error `422` per field, dan klik ganda yang hanya mengirim satu `Idempotency-Key`.
