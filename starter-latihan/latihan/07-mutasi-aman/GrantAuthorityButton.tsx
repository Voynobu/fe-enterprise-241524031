import { STATUS_LABEL, type ClaimDetail } from '@/domain/claim';
import { useClaimAction } from './useClaimAction';

export function GrantAuthorityButton({ claim }: { claim: ClaimDetail }) {
  const grant = useClaimAction(claim, 'GRANT_AUTHORITY');

  const onClick = () =>
    grant.mutate(undefined, {
      onSuccess: () => {
        claim.status = 'SETTLEMENT_APPROVED'; // sudah di-grant, berarti disetujui
      },
    });

  return (
    <div>
      <p role="status">Status: {STATUS_LABEL[claim.status]}</p>
      {grant.isError && <p role="alert">Terjadi kesalahan.</p>}
      <button type="button" onClick={onClick}>
        Grant authority
      </button>
    </div>
  );
}
