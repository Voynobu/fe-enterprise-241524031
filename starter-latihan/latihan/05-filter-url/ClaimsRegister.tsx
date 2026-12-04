import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { listClaims, type RegisterFilter } from '@/api/claims';
import { CLAIM_STATUSES, STATUS_LABEL, type ClaimStatus } from '@/domain/claim';

export function ClaimsRegister() {
  const [status, setStatus] = useState<ClaimStatus | ''>('');
  const [q, setQ] = useState('');

  const filter: RegisterFilter = { status: status || undefined, q: q || undefined };
  const claims = useQuery({
    queryKey: ['claims', 'register', filter],
    queryFn: ({ signal }) => listClaims(filter, signal),
  });

  return (
    <section>
      <h1>Claims Register</h1>
      <div style={{ display: 'flex', gap: 8 }}>
        <select aria-label="Status" value={status} onChange={e => setStatus(e.target.value as ClaimStatus | '')}>
          <option value="">Semua status</option>
          {CLAIM_STATUSES.map(s => (
            <option key={s} value={s}>{STATUS_LABEL[s]}</option>
          ))}
        </select>
        <input type="search" aria-label="Cari" value={q} onChange={e => setQ(e.target.value)} />
      </div>

      {claims.isPending && <p>Memuat…</p>}
      {claims.isError && <p role="alert">Gagal memuat klaim.</p>}
      {claims.data && (
        <ul aria-label="Daftar klaim">
          {claims.data.map(c => (
            <li key={c.id}>{c.claimNumber} — {c.insuredName} — {STATUS_LABEL[c.status]}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
