import { http } from '@/api/http';
import type { ClaimDetail } from '@/domain/claim';

export class ClaimDataError extends Error {}

// "Percaya saja" pada backend.
export async function getClaimDetail(id: string): Promise<ClaimDetail> {
  const data = await http.get<any>(`/api/claims/${id}`);
  return data as ClaimDetail;
}
