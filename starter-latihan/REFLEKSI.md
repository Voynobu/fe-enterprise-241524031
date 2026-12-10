# Refleksi latihan

Isi bagian setiap latihan yang kamu kerjakan, cukup 1–2 kalimat per poin. File ini otomatis ikut masuk ke laporan
(`npm run laporan`). Pertanyaan lengkapnya ada di bagian *Refleksi* README setiap latihan.

## 01 Dialog Decline tanpa mouse
- Tebakan awal: Fokus Tab akan melewati '<div onClick>' karena 'div' tidak focusable, dan menekan Enter di kolom Catatan tidak menyubmit apa pun karena tidak berada di dalam '<form>'.
- Skor Lighthouse sebelum / sesudah:
- Refleksi: Memakai '<div onClick>' menghilangkan fokus Tab/keyboard, aktivasi via Enter/Spasi, dan peran semantik 'button' bagi screen reader. Tombol "Batal" sempat menyubmit form karena di dalam '<form>', '<button>' tanpa 'type' otomatis menjadi 'type="submit"', sehingga harus diberi 'type="button"'.

## 02 Klinik CSS
- Tebakan awal: Kasus A disebabkan item flex/Grid yang tidak boleh menyusut di bawah lebar kontennya ('min-width: auto'), Kasus B karena 'overflow: hidden' + 'transform: translateZ(0)' pada '.card' membentuk stacking context dan memotong dropdown, dan Kasus C karena '.register' memakai 'overflow: hidden' tanpa batas tinggi untuk scroll.
- Refleksi: Elipsis tidak bekerja di baris flex karena item flex ('.cf-meta') punya 'min-width: auto' secara default sehingga menolak menyusut sampai 'min-width: 0' dan 'minmax(0, 1fr)' diberikan. 'z-index: 99999' tetap kalah karena 'transform: translateZ(0)' pada '.card' menciptakan stacking context baru dan 'overflow: hidden' memotong elemen anak yang keluar dari batas kartu.

## 03 TypeScript strict + Zod
- Tebakan awal: Error akan muncul di formatSettlement saat runtime ketika membaca '.replace()' pada nilai 'null'/'undefined', dan TypeScript tidak memperingatkan karena 'http.get<any>' + 'as ClaimDetail' membungkam pemeriksaan tipe.
- Refleksi: Type assertion 'as ClaimDetail' hanya memaksa tipe di waktu kompilasi tanpa memvalidasi bentuk data saat runtime, sehingga nilai 'null' atau field yang salah ketik dari backend tetap lolos dan memicu crash. Tipe 'unknown' memaksa pembaca dan pemanggil memeriksa jenis error/data secara eksplisit sebelum dipakai, sedangkan 'any' mematikan seluruh perlindungan tipe.

## 04 Klinik bug JS/React
- Tebakan awal: A merender angka '0' dari '0 && ...'; B memutasi props 'claims' dengan '.sort()'; C langsung mengembalikan hasil sebelum 'forEach(async ...)' selesai; D membaca 'status' basi dalam closure dan tidak membersihkan interval; E memakai 'key={index}' sehingga state DOM input bergeser saat item dihapus.
- Refleksi (A–E, satu kalimat per bug): - - A: Ekspresi 'count && <JSX />' bernilai '0' saat 'count === 0' dan React merender angka '0', sehingga kondisinya harus 'count > 0'.
  - B: 'Array.prototype.sort' mengurutkan array di tempat (mutasi), jadi harus disalin dulu dengan '[...claims].sort(...)' agar props milik komponen lain tidak berubah.
  - C: 'Array.prototype.forEach' tidak menunggu callback 'async', sehingga fungsi harus memakai 'await Promise.allSettled(files.map(...))' sebelum menghitung hasil.
  - D: Callback 'setInterval' menangkap 'status' awal yang selalu 'RUNNING' akibat dependency array kosong dan tidak ada cleanup 'clearInterval', sehingga pengecekan harus memakai hasil `getStatus` terbaru serta mengembalikan fungsi cleanup.
  - E: Memakai 'key={index}' membuat React mengaitkan input yang diketik ke posisi indeks bukan identitas dokumen, sehingga 'key' harus menggunakan 'doc.id' yang unik dan stabil.


## 05 Filter ke URL
- Tebakan awal: Filter yang disimpan di 'useState' akan hilang saat user me-refresh halaman atau berpindah halaman lalu menekan tombol Back (serta tidak bisa dibagikan lewat link).
- Refleksi: Menyimpan filter di `useState` membuat filter hilang saat refresh/navigasi Back dan tidak memungkinkan URL dibagikan ke rekan kerja. Menyimpan `status` dan `q` di URL lewat `useSearchParams` menjadikannya satu sumber kebenaran yang bertahan di history browser dan siap dibagikan.

## 06 Race condition pencarian polis
- Tebakan awal: Pencarian "a" yang lambat dikirim lebih dulu lalu "ab" yang cepat selesai duluan; ketika respons "a" akhirnya tiba belakangan, 'setResults' menimpa hasil "ab".
- Refleksi: Hasil usang bisa menimpa hasil terbaru karena respons jaringan datang tidak berurutan (out-of-order) saat query lebih singkat berjalan lebih lambat. Dua perbaikannya adalah debouncing (`DEBOUNCE_MS = 300`) untuk mengurangi request berlebih dan membatalkan request sebelumnya lewat `AbortController` di cleanup `useEffect`.

## 07 Mutasi aman
- Tebakan awal: Memanggil 'crypto.randomUUID()' di dalam 'mutationFn' menghasilkan 'Idempotency-Key' baru setiap kali user mencoba ulang, sehingga backend menganggapnya sebagai transaksi baru.
- Refleksi: Menonaktifkan tombol saat `isPending` hanya mencegah klik ganda pada request yang sedang berjalan, tetapi tidak melindungi dari retry setelah koneksi putus; `Idempotency-Key` yang disimpan di `useRef` (dan baru di-reset saat sukses) serta header `If-Match` menjaga agar retry tidak menjadi aksi ganda dan konflik versi 409 terdeteksi.

## 08 Query key & invalidation
- Tebakan awal: Karena 'queryKey' di 'register' tidak menyertakan 'filter', cache menganggap semua filter sebagai data yang sama; dan 'onSuccess' hanya memperbarui detail tanpa me-invalidate 'my-work' dan daftar klaim.
- Refleksi: Setelah decline, detail sudah diperbarui oleh `setQueryData`, tetapi daftar `My Work` dan `Claims Register` tetap menampilkan cache lama karena `invalidateQueries` untuk `['claims']` dan `['my-work']` terlewat dipanggil saat mutasi berhasil.

## 09 Action bar dari allowedActions
- Tebakan awal: Tanpa 'Record<ClaimAction, ...>', tim front end baru tahu ada aksi baru setelah ada laporan bug dari user; dengan 'Record<ClaimAction, ...>', compiler TypeScript langsung memberi error begitu kontrak berubah.
- Refleksi: Front end tidak perlu diubah ketika admin menaikkan limit Supervisor karena seluruh aturan otorisasi dan workflow dihitung di backend lalu dikirim lewat `allowedActions`, sehingga front end cukup merender tombol sesuai daftar tersebut.

## 10 Empat state + error boundary
- Tebakan awal: Error render di 'TimelineTab' akan melempar pengecualian yang meng-unmount seluruh pohon komponen React sehingga seluruh halaman menjadi putih.
- Refleksi: Layar putih terjadi karena error render yang tidak tertangkap di satu tab menjatuhkan seluruh aplikasi React, yang dapat dicegah dengan membungkus setiap panel tab memakai `TabErrorBoundary` (`key={tab}`). Menampilkan `requestId` dari `ApiError` pada pesan error membantu tim support langsung melacak log request terkait di server tanpa menebak-nebak.

## 11 Menulis test dialog Decline
- Tebakan awal: Jika test hanya mengecek teks pesan error muncul tanpa 'toHaveAccessibleDescription' dan pemeriksaan request, bug keterhubungan label/ARIA atau request yang tetap terkirim saat form tidak valid bisa lolos.
- Refleksi: Mencari tombol lewat `getByRole` memastikan aksesibilitas (peran dan nama yang terbaca screen reader) ikut teruji dan tidak rapuh terhadap perubahan class CSS. Mutant seperti `key-baru-tiap-klik` paling penting diuji lewat skenario retry setelah error jaringan untuk memastikan `Idempotency-Key` tetap sama di antara percobaan ulang.

## 12 Uang, ID, dan tanggal
- Tebakan awal: Bilangan bulat aman terbesar di JavaScript adalah 'Number.MAX_SAFE_INTEGER' ('9007199254740991'), dan 'new Date("2026-10-10")' berarti pukul '00:00:00' UTC.
- Refleksi: `new Date("2026-10-10")` ditafsirkan sebagai tengah malam UTC, sehingga saat diformat di zona waktu lebih barat seperti New York (UTC-4) waktunya bergeser mundur menjadi 9 Oktober. Perhitungan uang sebaiknya dilakukan di backend karena angka desimal/besar di JavaScript rentan kehilangan presisi floating-point dan agar aturan bisnis tetap tunggal di server.
