/**
 * Centralized toast notification helpers
 * Uses sonner library for real-time user feedback
 */

import { toast } from 'sonner';

export const toasts = {
  // Success messages
  syncSuccess: (count: number) =>
    toast.success(`✅ Sync completed! ${count} sessions found`),

  publishSuccess: (channels: number) =>
    toast.success(`✅ Published to ${channels} channel${channels > 1 ? 's' : ''}!`),

  blockKitGenerated: (title: string) =>
    toast.success(`✅ Block Kit generated for "${title}"`),

  jobTriggered: (jobName: string) =>
    toast.success(`✅ Job "${jobName}" started`),

  settingsSaved: () =>
    toast.success('✅ Settings saved successfully'),

  exportSuccess: (type: 'CSV' | 'PDF') =>
    toast.success(`✅ Exported to ${type}`),

  // Error messages
  syncError: (error: string) =>
    toast.error(`❌ Sync failed: ${error}`),

  publishError: (error: string) =>
    toast.error(`❌ Publish failed: ${error}`),

  blockKitError: (error: string) =>
    toast.error(`❌ Generation failed: ${error}`),

  jobError: (jobName: string, error: string) =>
    toast.error(`❌ Job "${jobName}" failed: ${error}`),

  networkError: () =>
    toast.error('❌ Network error. Please try again'),

  validationError: (field: string) =>
    toast.error(`❌ Invalid ${field}. Please check your input`),

  // Info messages
  syncPending: () =>
    toast.loading('⏳ Syncing Learn++ sessions...'),

  publishing: (count: number) =>
    toast.loading(`⏳ Publishing to ${count} channel${count > 1 ? 's' : ''}...`),

  generating: () =>
    toast.loading('⏳ Generating Block Kit...'),

  saving: () =>
    toast.loading('⏳ Saving...'),

  // Warnings
  noSessionsSelected: () =>
    toast.error('⚠️ Please select at least one session'),

  noChannelsSelected: () =>
    toast.error('⚠️ Please select at least one channel'),

  scheduledForLater: (time: string) =>
    toast.info(`📅 Scheduled for ${time}`),
};

// For dismissing toasts
export const dismissToast = (id?: string | number) => {
  toast.dismiss(id);
};

// Promise-based toast (auto-dismisses after action completes)
export async function withToast<T>(
  promise: Promise<T>,
  messages: {
    loading: string;
    success: string;
    error: string;
  }
): Promise<T> {
  const toastId = toast.loading(messages.loading);

  try {
    const result = await promise;
    toast.success(messages.success, { id: toastId });
    return result;
  } catch (error) {
    toast.error(messages.error, { id: toastId });
    throw error;
  }
}
