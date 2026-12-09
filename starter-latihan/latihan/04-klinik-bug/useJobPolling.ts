import { useEffect, useState } from 'react';

export type JobStatus = 'RUNNING' | 'DONE';

export function useJobPolling(
  jobId: string,
  getStatus: (jobId: string) => Promise<JobStatus>,
  intervalMs: number,
): JobStatus {
  const [status, setStatus] = useState<JobStatus>('RUNNING');

  useEffect(() => {
    let cancelled = false;
    const id = setInterval(async () => {
      const next = await getStatus(jobId);
      if (cancelled) return;
      setStatus(next);
      if (next === 'DONE') {
        clearInterval(id);
      }
    }, intervalMs);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, [jobId, getStatus, intervalMs]);

  return status;
}
