export function formatRupiah(amount: string): string {
  return 'Rp' + Number(amount).toLocaleString('id-ID');
}

export function toClaimId(raw: unknown): string {
  return String(Number(raw));
}

// lossDate = tanggal kalender dari backend, mis. "2026-10-10"
export function formatLossDate(iso: string): string {
  return new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}
