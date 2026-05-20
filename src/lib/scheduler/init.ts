import { getSchedulerConfig } from './config';
import { SchedulerRunner } from './runner';

let schedulerInstance: SchedulerRunner | null = null;

export function getSchedulerInstance(): SchedulerRunner {
  if (!schedulerInstance) {
    schedulerInstance = new SchedulerRunner();
    const config = getSchedulerConfig();
    schedulerInstance.initialize(config);

    if (config.ENABLED) {
      schedulerInstance.start();
      console.log('[Scheduler] Started with config:', {
        sync: config.SYNC_SCHEDULE,
        blockkit: config.BLOCKKIT_SCHEDULE,
        publish: config.PUBLISH_SCHEDULE,
        reminder: config.REMINDER_SCHEDULE,
        cleanup: config.CLEANUP_SCHEDULE,
      });
    } else {
      console.log('[Scheduler] Disabled via SCHEDULER_ENABLED env var');
    }
  }
  return schedulerInstance;
}

export function initializeScheduler(): SchedulerRunner {
  return getSchedulerInstance();
}

export function stopScheduler(): void {
  if (schedulerInstance) {
    schedulerInstance.stop();
    schedulerInstance = null;
    console.log('[Scheduler] Stopped');
  }
}
