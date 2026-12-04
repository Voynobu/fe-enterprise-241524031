import { useEffect, useState } from 'react';

export type JobStatus = 'RUNNING' | 'DONE';

export function useJobPolling(
  jobId: string,
  getStatus: (jobId: string) => Promise<JobStatus>,
  intervalMs: number,
): JobStatus {
  const [status, setStatus] = useState<JobStatus>('RUNNING');

  useEffect(() => {
    const id = setInterval(async () => {
      if (status === 'DONE') {
        clearInterval(id);
        return;
      }
      setStatus(await getStatus(jobId));
    }, intervalMs);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return status;
}
