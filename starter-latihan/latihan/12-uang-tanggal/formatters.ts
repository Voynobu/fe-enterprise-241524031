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
