import { useMutation, useQueryClient } from '@tanstack/react-query';
import { performAction } from '@/api/claims';
import type { ClaimAction, ClaimDetail } from '@/domain/claim';

export function useClaimAction(claim: ClaimDetail, action: ClaimAction) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload?: unknown) =>
      performAction(claim.id, action, payload, {
        ifMatch: claim.version,
        idempotencyKey: crypto.randomUUID(),
      }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['claims', 'detail', claim.id] });
    },
  });
}
