import { useQuery } from '@tanstack/react-query';
import { getDocuments } from '@/api/claims';

export function DocumentsTab({ claimId }: { claimId: string }) {
  const docs = useQuery({ queryKey: ['claims', 'documents', claimId], queryFn: ({ signal }) => getDocuments(claimId, signal) });
  return (
    <ul>
      {docs.data?.map(d => (
        <li key={d.id}>{d.name}</li>
      ))}
    </ul>
  );
}
