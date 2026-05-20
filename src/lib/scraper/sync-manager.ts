export interface SyncJob {
  id: string;
  status: 'RUNNING' | 'COMPLETED' | 'FAILED';
  startedAt: Date;
  completedAt?: Date;
  error?: string;
  sessionsFound?: number;
  sessionsWithSeats?: number;
  sessionsCreated?: number;
  sessionsUpdated?: number;
}

const jobs = new Map<string, SyncJob>();

let jobCounter = 0;

export function createSyncJob(): SyncJob {
  jobCounter++;
  const job: SyncJob = {
    id: `sync-${jobCounter}-${Date.now()}`,
    status: 'RUNNING',
    startedAt: new Date(),
  };
  jobs.set(job.id, job);
  return job;
}

export function updateSyncJob(jobId: string, updates: Partial<Omit<SyncJob, 'id'>>): SyncJob {
  const job = jobs.get(jobId);
  if (!job) {
    throw new Error(`SyncJob not found: ${jobId}`);
  }
  const updated = { ...job, ...updates };
  jobs.set(jobId, updated);
  return updated;
}

export function completeSyncJob(
  jobId: string,
  results: {
    sessionsFound: number;
    sessionsWithSeats: number;
    sessionsCreated: number;
    sessionsUpdated: number;
  }
): SyncJob {
  const job = jobs.get(jobId);
  if (!job) {
    throw new Error(`SyncJob not found: ${jobId}`);
  }
  const completed: SyncJob = {
    ...job,
    ...results,
    status: 'COMPLETED',
    completedAt: new Date(),
  };
  jobs.set(jobId, completed);
  return completed;
}

export function getLatestJob(): SyncJob | null {
  let latest: SyncJob | null = null;
  for (const job of jobs.values()) {
    if (!latest || job.startedAt > latest.startedAt) {
      latest = job;
    }
  }
  return latest;
}
