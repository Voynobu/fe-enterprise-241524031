import type { ClaimDetail } from '@/domain/claim';

export function formatSettlement(claim: ClaimDetail): string {
  return 'Rp' + claim.settlementAmount.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function firstDocumentName(docs: { name: string }[]): string {
  return docs[0].name;
}
