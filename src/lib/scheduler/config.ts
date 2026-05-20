export interface SchedulerConfig {
  SYNC_SCHEDULE: string;
  BLOCKKIT_SCHEDULE: string;
  PUBLISH_SCHEDULE: string;
  REMINDER_SCHEDULE: string;
  CLEANUP_SCHEDULE: string;
  ENABLED: boolean;
}

export function getSchedulerConfig(): SchedulerConfig {
  return {
    SYNC_SCHEDULE: process.env.SYNC_SCHEDULE || '0 */6 * * *',
    BLOCKKIT_SCHEDULE: process.env.BLOCKKIT_SCHEDULE || '0 */2 * * *',
    PUBLISH_SCHEDULE: process.env.PUBLISH_SCHEDULE || '0 */4 * * *',
    REMINDER_SCHEDULE: process.env.REMINDER_SCHEDULE || '0 9 * * *',
    CLEANUP_SCHEDULE: process.env.CLEANUP_SCHEDULE || '0 0 * * 0',
    ENABLED: process.env.SCHEDULER_ENABLED === 'true',
  };
}
