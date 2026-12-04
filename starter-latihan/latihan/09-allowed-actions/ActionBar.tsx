import type { ClaimStatus } from '@/domain/claim';
import type { ClaimAction } from './contract';

type Role = 'CLAIMS_HANDLER' | 'SUPERVISOR';

export const ACTION_UI = {
  GRANT_AUTHORITY: { label: 'Grant authority' },
  REFER_BACK: { label: 'Refer back' },
  DECLINE: { label: 'Decline' },
};

interface Props {
  claim: { status: ClaimStatus; allowedActions: ClaimAction[] };
  role?: Role;
}

// Aturan workflow "disalin" dari backend... versi bulan lalu.
export function ActionBar({ claim, role = 'SUPERVISOR' }: Props) {
  const canGrant = claim.status === 'PENDING_AUTHORITY' && role === 'SUPERVISOR';
  const canReferBack = claim.status === 'PENDING_AUTHORITY';
  const canDecline = claim.status !== 'DECLINED' && claim.status !== 'SETTLED';

  return (
    <div role="toolbar" aria-label="Aksi klaim">
      {canGrant && <button type="button">{ACTION_UI.GRANT_AUTHORITY.label}</button>}
      {canReferBack && <button type="button">{ACTION_UI.REFER_BACK.label}</button>}
      {canDecline && <button type="button">{ACTION_UI.DECLINE.label}</button>}
    </div>
  );
}
