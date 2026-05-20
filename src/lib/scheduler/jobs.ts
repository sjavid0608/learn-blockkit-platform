export const JOB_NAMES = {
  SYNC: 'syncLearnPlusSessions',
  GENERATE_BLOCKKITS: 'autoGenerateBlockKits',
  PUBLISH: 'autoPublishToSlack',
  REMINDERS: 'sendReminders',
  CLEANUP: 'cleanupOldData',
} as const;

export type JobName = (typeof JOB_NAMES)[keyof typeof JOB_NAMES];

export interface JobResult {
  success: boolean;
  message: string;
  details?: Record<string, any>;
}

async function createAuditLog(action: string, resource: string, details: Record<string, any>) {
  try {
    const { prisma } = await import('@/lib/db/client');
    await prisma.auditLog.create({
      data: {
        action,
        resource,
        changes: JSON.stringify(details),
      },
    });
  } catch {
    console.error(`[Scheduler] Failed to create audit log for ${action}`);
  }
}

export async function syncLearnPlusSessions(): Promise<JobResult> {
  const startTime = Date.now();
  try {
    await createAuditLog('scheduler:sync:start', 'scheduler', { jobName: JOB_NAMES.SYNC });

    // Call the scraper API internally
    const baseUrl = process.env.NEXTAUTH_URL || process.env.NEXT_PUBLIC_URL || 'http://localhost:3000';
    const res = await fetch(`${baseUrl}/api/scraper/run`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ manualTrigger: false }),
    });

    const data = await res.json();
    const duration = Date.now() - startTime;

    await createAuditLog('scheduler:sync:complete', 'scheduler', {
      jobName: JOB_NAMES.SYNC,
      duration,
      result: data,
    });

    return { success: true, message: 'Sync completed', details: data };
  } catch (error: any) {
    const duration = Date.now() - startTime;
    await createAuditLog('scheduler:sync:error', 'scheduler', {
      jobName: JOB_NAMES.SYNC,
      duration,
      error: error?.message || 'Unknown error',
    });
    return { success: false, message: error?.message || 'Sync failed' };
  }
}

export async function autoGenerateBlockKits(): Promise<JobResult> {
  const startTime = Date.now();
  try {
    await createAuditLog('scheduler:generate:start', 'scheduler', { jobName: JOB_NAMES.GENERATE_BLOCKKITS });

    const { prisma } = await import('@/lib/db/client');
    const { generateBlockKitFromSession } = await import('@/lib/blockkit/generator');

    // Find active sessions without Block Kits
    const sessions = await prisma.session.findMany({
      where: { status: 'active' },
    });

    let generated = 0;
    for (const session of sessions) {
      const metadata = JSON.parse(session.metadata || '{}');

      // Check if a BlockKit already exists for this session
      const existing = await prisma.blockKit.findFirst({
        where: { name: `Session: ${session.title}` },
      });

      if (!existing) {
        const blockKitData = generateBlockKitFromSession({
          id: session.id,
          title: session.title,
          description: session.description || undefined,
          startDate: session.startDate.toISOString(),
          endDate: session.endDate.toISOString(),
          status: session.status,
          instructor: metadata.instructor,
          availableSeats: metadata.availableSeats,
          totalSeats: metadata.totalSeats,
          category: metadata.category,
          enrollmentLink: metadata.enrollmentLink,
        });

        // Find first active channel to associate
        const channel = await prisma.slackChannel.findFirst({
          where: { isActive: true },
        });

        if (channel) {
          await prisma.blockKit.create({
            data: {
              name: `Session: ${session.title}`,
              description: `Auto-generated for session: ${session.title}`,
              blocks: JSON.stringify(blockKitData.blocks),
              channelId: channel.id,
              status: 'ready',
            },
          });
          generated++;
        }
      }
    }

    const duration = Date.now() - startTime;
    await createAuditLog('scheduler:generate:complete', 'scheduler', {
      jobName: JOB_NAMES.GENERATE_BLOCKKITS,
      duration,
      generated,
    });

    return { success: true, message: `Generated ${generated} Block Kits`, details: { generated } };
  } catch (error: any) {
    const duration = Date.now() - startTime;
    await createAuditLog('scheduler:generate:error', 'scheduler', {
      jobName: JOB_NAMES.GENERATE_BLOCKKITS,
      duration,
      error: error?.message || 'Unknown error',
    });
    return { success: false, message: error?.message || 'Block Kit generation failed' };
  }
}

export async function autoPublishToSlack(): Promise<JobResult> {
  const startTime = Date.now();
  try {
    if (process.env.ENABLE_AUTO_PUBLISH !== 'true') {
      return { success: true, message: 'Auto-publish disabled' };
    }

    await createAuditLog('scheduler:publish:start', 'scheduler', { jobName: JOB_NAMES.PUBLISH });

    const { prisma } = await import('@/lib/db/client');
    const { postToSlack } = await import('@/lib/slack/client');

    // Find ready Block Kits that haven't been published
    const readyBlockKits = await prisma.blockKit.findMany({
      where: { status: 'ready' },
      include: { channel: true },
    });

    let published = 0;
    for (const blockKit of readyBlockKits) {
      const alreadyPublished = await prisma.publication.findFirst({
        where: { blockKitId: blockKit.id, status: 'published' },
      });

      if (!alreadyPublished && blockKit.channel.isActive) {
        const blocks = JSON.parse(blockKit.blocks);
        const result = await postToSlack(blockKit.channel.channelId, blocks);

        if (result.success) {
          await prisma.publication.create({
            data: {
              blockKitId: blockKit.id,
              channelId: blockKit.channelId,
              messageId: result.messageTs,
              status: 'published',
              publishedAt: new Date(),
            },
          });

          await prisma.blockKit.update({
            where: { id: blockKit.id },
            data: { status: 'published' },
          });
          published++;
        }
      }
    }

    const duration = Date.now() - startTime;
    await createAuditLog('scheduler:publish:complete', 'scheduler', {
      jobName: JOB_NAMES.PUBLISH,
      duration,
      published,
    });

    return { success: true, message: `Published ${published} Block Kits`, details: { published } };
  } catch (error: any) {
    const duration = Date.now() - startTime;
    await createAuditLog('scheduler:publish:error', 'scheduler', {
      jobName: JOB_NAMES.PUBLISH,
      duration,
      error: error?.message || 'Unknown error',
    });
    return { success: false, message: error?.message || 'Publishing failed' };
  }
}

export async function sendReminders(): Promise<JobResult> {
  const startTime = Date.now();
  try {
    await createAuditLog('scheduler:reminders:start', 'scheduler', { jobName: JOB_NAMES.REMINDERS });

    const { prisma } = await import('@/lib/db/client');

    // Find sessions starting in next 48 hours
    const now = new Date();
    const in48h = new Date(now.getTime() + 48 * 60 * 60 * 1000);

    const upcomingSessions = await prisma.session.findMany({
      where: {
        status: 'active',
        startDate: { gte: now, lte: in48h },
      },
    });

    const duration = Date.now() - startTime;
    await createAuditLog('scheduler:reminders:complete', 'scheduler', {
      jobName: JOB_NAMES.REMINDERS,
      duration,
      sessionsNotified: upcomingSessions.length,
    });

    return {
      success: true,
      message: `Found ${upcomingSessions.length} upcoming sessions for reminders`,
      details: { sessionsNotified: upcomingSessions.length },
    };
  } catch (error: any) {
    const duration = Date.now() - startTime;
    await createAuditLog('scheduler:reminders:error', 'scheduler', {
      jobName: JOB_NAMES.REMINDERS,
      duration,
      error: error?.message || 'Unknown error',
    });
    return { success: false, message: error?.message || 'Reminders failed' };
  }
}

export async function cleanupOldData(): Promise<JobResult> {
  const startTime = Date.now();
  try {
    await createAuditLog('scheduler:cleanup:start', 'scheduler', { jobName: JOB_NAMES.CLEANUP });

    const { prisma } = await import('@/lib/db/client');

    // Archive sessions older than 90 days
    const cutoff = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000);

    const result = await prisma.session.updateMany({
      where: {
        endDate: { lt: cutoff },
        status: { not: 'archived' },
      },
      data: { status: 'archived' },
    });

    const duration = Date.now() - startTime;
    await createAuditLog('scheduler:cleanup:complete', 'scheduler', {
      jobName: JOB_NAMES.CLEANUP,
      duration,
      archived: result.count,
    });

    return { success: true, message: `Archived ${result.count} old sessions`, details: { archived: result.count } };
  } catch (error: any) {
    const duration = Date.now() - startTime;
    await createAuditLog('scheduler:cleanup:error', 'scheduler', {
      jobName: JOB_NAMES.CLEANUP,
      duration,
      error: error?.message || 'Unknown error',
    });
    return { success: false, message: error?.message || 'Cleanup failed' };
  }
}

// Map job names to their functions for dynamic dispatch
export const JOB_FUNCTIONS: Record<JobName, () => Promise<JobResult>> = {
  [JOB_NAMES.SYNC]: syncLearnPlusSessions,
  [JOB_NAMES.GENERATE_BLOCKKITS]: autoGenerateBlockKits,
  [JOB_NAMES.PUBLISH]: autoPublishToSlack,
  [JOB_NAMES.REMINDERS]: sendReminders,
  [JOB_NAMES.CLEANUP]: cleanupOldData,
};
