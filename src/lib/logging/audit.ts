import { prisma } from '@/lib/db/client';

export interface AuditLogAction {
  action: string;
  userId?: string;
  details?: Record<string, any>;
  ipAddress?: string;
}

export async function logAction({
  action,
  userId,
  details,
  ipAddress
}: AuditLogAction) {
  try {
    await prisma.auditLog.create({
      data: {
        action,
        userId,
        resource: 'system',
        changes: details ? JSON.stringify(details) : '{}',
      }
    });
  } catch (error) {
    console.error('Audit log error:', error);
    // Don't throw - logging failures shouldn't break the app
  }
}

// Common actions
export const AUDIT_ACTIONS = {
  // Authentication
  LOGIN: 'LOGIN',
  LOGOUT: 'LOGOUT',
  LOGIN_FAILED: 'LOGIN_FAILED',

  // Sessions
  SESSION_CREATED: 'SESSION_CREATED',
  SESSION_UPDATED: 'SESSION_UPDATED',
  SESSION_DELETED: 'SESSION_DELETED',
  SESSIONS_SYNCED: 'SESSIONS_SYNCED',

  // Block Kits
  BLOCKKIT_GENERATED: 'BLOCKKIT_GENERATED',
  BLOCKKIT_UPDATED: 'BLOCKKIT_UPDATED',
  BLOCKKIT_DELETED: 'BLOCKKIT_DELETED',

  // Publications
  BLOCKKIT_PUBLISHED: 'BLOCKKIT_PUBLISHED',
  PUBLICATION_DELETED: 'PUBLICATION_DELETED',

  // Channels
  CHANNEL_ADDED: 'CHANNEL_ADDED',
  CHANNEL_UPDATED: 'CHANNEL_UPDATED',
  CHANNEL_DELETED: 'CHANNEL_DELETED',

  // Automation
  JOB_TRIGGERED: 'JOB_TRIGGERED',
  JOB_COMPLETED: 'JOB_COMPLETED',
  JOB_FAILED: 'JOB_FAILED',
  SETTINGS_UPDATED: 'SETTINGS_UPDATED',

  // Rules
  RULE_CREATED: 'RULE_CREATED',
  RULE_UPDATED: 'RULE_UPDATED',
  RULE_DELETED: 'RULE_DELETED'
};

// Helper functions for common actions
export async function logPublish(
  blockKitId: string,
  channelIds: string[],
  userId?: string
) {
  await logAction({
    action: AUDIT_ACTIONS.BLOCKKIT_PUBLISHED,
    userId,
    details: {
      blockKitId,
      channelCount: channelIds.length,
      channels: channelIds
    }
  });
}

export async function logSync(
  sessionCount: number,
  userId?: string
) {
  await logAction({
    action: AUDIT_ACTIONS.SESSIONS_SYNCED,
    userId,
    details: {
      sessionCount
    }
  });
}

export async function logJobExecution(
  jobName: string,
  success: boolean,
  error?: string
) {
  await logAction({
    action: success ? AUDIT_ACTIONS.JOB_COMPLETED : AUDIT_ACTIONS.JOB_FAILED,
    details: {
      jobName,
      error: error || undefined
    }
  });
}
