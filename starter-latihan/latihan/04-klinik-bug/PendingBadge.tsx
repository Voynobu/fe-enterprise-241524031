export function PendingBadge({ count }: { count: number }) {
  return <>{count && <span role="status">{count} menunggu</span>}</>;
}
