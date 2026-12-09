import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { listClaims, type RegisterFilter } from '@/api/claims';
import { CLAIM_STATUSES, STATUS_LABEL } from '@/domain/claim';

export function ClaimsRegister() {
  const [params, setParams] = useSearchParams();
  const rawStatus = params.get('status') ?? '';
  const status = CLAIM_STATUSES.find(s => s === rawStatus) ?? '';
  const q = params.get('q') ?? '';

  const updateParam = (key: 'status' | 'q', value: string, replace = false) => {
    setParams(
      prev => {
        const next = new URLSearchParams(prev);
        if (value) next.set(key, value);
        else next.delete(key);
        return next;
      },
      { replace },
    );
  };

  const filter: RegisterFilter = { status: status || undefined, q: q || undefined };
  const claims = useQuery({
    queryKey: ['claims', 'register', filter],
    queryFn: ({ signal }) => listClaims(filter, signal),
  });

  return (
    <section>
      <h1>Claims Register</h1>
      <div style={{ display: 'flex', gap: 8 }}>
        <select aria-label="Status" value={status} onChange={e => updateParam('status', e.target.value)}>
          <option value="">Semua status</option>
          {CLAIM_STATUSES.map(s => (
            <option key={s} value={s}>{STATUS_LABEL[s]}</option>
          ))}
        </select>
        <input type="search" aria-label="Cari" value={q} onChange={e => updateParam('q', e.target.value, true)} />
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
