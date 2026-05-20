import * as cron from 'node-cron';
import { SchedulerConfig } from './config';
import { JOB_NAMES, JOB_FUNCTIONS, JobName, JobResult } from './jobs';

export interface JobStatus {
  name: string;
  schedule: string;
  status: 'idle' | 'running' | 'completed' | 'failed';
  lastRun: Date | null;
  lastResult: JobResult | null;
  nextRun: string | null;
}

export interface SchedulerStatus {
  enabled: boolean;
  jobs: JobStatus[];
}

export interface RunJobResult {
  success: boolean;
  jobName: string;
  startedAt: Date;
  error?: string;
}

interface RegisteredJob {
  name: JobName;
  schedule: string;
  task: ReturnType<typeof cron.schedule> | null;
  status: 'idle' | 'running' | 'completed' | 'failed';
  lastRun: Date | null;
  lastResult: JobResult | null;
}

export class SchedulerRunner {
  private jobs: Map<string, RegisteredJob> = new Map();
  private enabled = false;
  private initialized = false;

  initialize(config: SchedulerConfig): void {
    this.enabled = config.ENABLED;
    this.initialized = true;

    const jobConfigs: Array<{ name: JobName; schedule: string }> = [
      { name: JOB_NAMES.SYNC, schedule: config.SYNC_SCHEDULE },
      { name: JOB_NAMES.GENERATE_BLOCKKITS, schedule: config.BLOCKKIT_SCHEDULE },
      { name: JOB_NAMES.PUBLISH, schedule: config.PUBLISH_SCHEDULE },
      { name: JOB_NAMES.REMINDERS, schedule: config.REMINDER_SCHEDULE },
      { name: JOB_NAMES.CLEANUP, schedule: config.CLEANUP_SCHEDULE },
    ];

    for (const { name, schedule } of jobConfigs) {
      this.jobs.set(name, {
        name,
        schedule,
        task: null,
        status: 'idle',
        lastRun: null,
        lastResult: null,
      });
    }
  }

  start(): void {
    if (!this.initialized) {
      throw new Error('SchedulerRunner not initialized. Call initialize() first.');
    }

    this.enabled = true;

    for (const [name, job] of this.jobs) {
      if (job.task) {
        job.task.stop();
      }

      const task = cron.schedule(job.schedule, async () => {
        await this.executeJob(name as JobName);
      });

      job.task = task;
    }
  }

  stop(): void {
    this.enabled = false;

    for (const [, job] of this.jobs) {
      if (job.task) {
        job.task.stop();
        job.task = null;
      }
    }
  }

  getStatus(): SchedulerStatus {
    const jobs: JobStatus[] = [];

    for (const [, job] of this.jobs) {
      jobs.push({
        name: job.name,
        schedule: job.schedule,
        status: job.status,
        lastRun: job.lastRun,
        lastResult: job.lastResult,
        nextRun: null,
      });
    }

    return { enabled: this.enabled, jobs };
  }

  async runJobNow(jobName: string): Promise<RunJobResult> {
    const job = this.jobs.get(jobName);
    if (!job) {
      return { success: false, jobName, startedAt: new Date(), error: `Unknown job: ${jobName}` };
    }

    const startedAt = new Date();
    // Execute asynchronously but return immediately
    this.executeJob(jobName as JobName).catch(() => {});

    return { success: true, jobName, startedAt };
  }

  private async executeJob(jobName: JobName): Promise<void> {
    const job = this.jobs.get(jobName);
    if (!job) return;

    job.status = 'running';
    job.lastRun = new Date();

    try {
      const jobFn = JOB_FUNCTIONS[jobName];
      if (jobFn) {
        const result = await jobFn();
        job.lastResult = result;
        job.status = result.success ? 'completed' : 'failed';
      }
    } catch (error: any) {
      job.status = 'failed';
      job.lastResult = { success: false, message: error?.message || 'Job execution failed' };
    }
  }
}
