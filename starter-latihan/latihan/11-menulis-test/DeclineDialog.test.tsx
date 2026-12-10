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
