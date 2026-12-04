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
  it.todo('alasan wajib: pesan error terhubung ke isian Alasan dan TIDAK ada request yang terkirim');
  it.todo('422 dari server: pesan error tampil di isian yang bersangkutan');
  it.todo('409 dari server: banner "Klaim sudah diubah"');
  it.todo('klik ganda pada Kirim: hanya satu request dengan satu Idempotency-Key');
});

// Supaya import contoh di atas tidak dianggap tidak terpakai sebelum kamu menulis test:
void [screen, waitFor, http, HttpResponse, delay, db, claimFixture, renderWithProviders, DeclineDialog];
