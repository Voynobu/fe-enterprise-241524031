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
