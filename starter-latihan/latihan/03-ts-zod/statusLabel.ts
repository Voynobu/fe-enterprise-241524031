import type { ClaimStatus } from '@/domain/claim';

export function statusLabel(s: ClaimStatus): string {
  switch (s) {
    case 'FNOL_DRAFT':
      return 'Draft FNOL';
    case 'PENDING_AUTHORITY':
      return 'Menunggu authority';
    case 'DECLINED':
      return 'Ditolak';
  }
}
