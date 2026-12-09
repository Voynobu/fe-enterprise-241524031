import { useQueryClient } from '@tanstack/react-query';
import { ApiError } from '@/api/http';
import { STATUS_LABEL, type ClaimDetail } from '@/domain/claim';
import { useClaimAction } from './useClaimAction';

export function GrantAuthorityButton({ claim }: { claim: ClaimDetail }) {
  const queryClient = useQueryClient();
  const grant = useClaimAction(claim, 'GRANT_AUTHORITY');
  const current = grant.data ?? claim;
  const conflictError = grant.error instanceof ApiError && grant.error.status === 409 ? grant.error : null;

  return (
    <div>
      <p role="status">Status: {STATUS_LABEL[current.status]}</p>
      {grant.isError && (
        <div role="alert">
          {conflictError ? (
            <>
              <span>
                {conflictError.problem?.title ?? 'Klaim sudah diubah'}
                {conflictError.problem?.detail ? ` (${conflictError.problem.detail})` : ''}
              </span>{' '}
              <button
                type="button"
                onClick={() => {
                  grant.reset();
                  void queryClient.invalidateQueries({ queryKey: ['claims', 'detail', claim.id] });
                }}
              >
                Muat ulang
              </button>
            </>
          ) : (
            'Terjadi kesalahan.'
          )}
        </div>
      )}
      <button type="button" disabled={grant.isPending} onClick={() => grant.mutate(undefined)}>
        {grant.isPending ? 'Memproses…' : 'Grant authority'}
      </button>
    </div>
  );
}
