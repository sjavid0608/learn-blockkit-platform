import { z } from 'zod';

export const SessionSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  startDate: z.string(),
  endDate: z.string(),
  status: z.string().optional().default('draft'),
  userId: z.string().optional(),
});

export const BlockKitSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  blocks: z.string(),
  channelId: z.string().min(1),
  status: z.string().optional().default('draft'),
});
