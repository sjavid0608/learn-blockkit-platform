import { z } from 'zod';

// Session validators
export const createSessionSchema = z.object({
  title: z.string().min(1, 'Title required').max(255),
  description: z.string().min(10).optional(),
  instructor: z.string().min(1, 'Instructor required').max(255),
  date: z.string().datetime().optional(),
  time: z.string().optional(),
  availableSeats: z.number().min(0),
  totalSeats: z.number().min(1),
  enrollmentLink: z.string().url().optional(),
  category: z.string().optional(),
  tags: z.array(z.string()).optional()
});

export const updateSessionSchema = createSessionSchema.partial();

// Channel validators
export const createChannelSchema = z.object({
  name: z.string().min(1).max(255),
  channelId: z.string().min(1),
  category: z.string().optional(),
  isActive: z.boolean().optional()
});

export const updateChannelSchema = createChannelSchema.partial();

// BlockKit validators
export const createBlockKitSchema = z.object({
  sessionId: z.string().cuid('Invalid session ID'),
  templateName: z.string().optional(),
  content: z.record(z.any())
});

export const publishBlockKitSchema = z.object({
  blockKitId: z.string().cuid('Invalid block kit ID'),
  channelIds: z.array(z.string().min(1)).min(1, 'At least one channel required'),
  scheduledFor: z.string().datetime().optional()
});

export const generateBlockKitSchema = z.object({
  sessionId: z.string().cuid('Invalid session ID'),
  template: z.string().min(1).optional()
});

// Publication validators
export const createPublicationSchema = z.object({
  blockKitId: z.string().cuid(),
  channelId: z.string().min(1),
  status: z.enum(['PENDING', 'SCHEDULED', 'PUBLISHED', 'FAILED']).optional(),
  scheduledFor: z.string().datetime().optional()
});

// Automation validators
export const triggerJobSchema = z.object({
  jobName: z.string().min(1),
  params: z.record(z.any()).optional()
});

// Search validator
export const searchSchema = z.object({
  q: z.string().min(2, 'Search term too short'),
  type: z.enum(['session', 'channel', 'blockkit']).optional()
});

// Audit log validators
export const auditLogSchema = z.object({
  action: z.string().min(1),
  userId: z.string().optional(),
  details: z.record(z.any()).optional()
});

// Export for Resend email
export const sendEmailSchema = z.object({
  to: z.string().email(),
  subject: z.string().min(1),
  html: z.string().min(1),
  text: z.string().optional()
});

// Helper function to validate and parse
export function validateRequest<T>(
  data: unknown,
  schema: z.ZodSchema<T>
): { success: true; data: T } | { success: false; errors: z.ZodError['errors'] } {
  const result = schema.safeParse(data);

  if (!result.success) {
    return { success: false, errors: (result as any).error.errors };
  }

  return { success: true, data: result.data };
}

// Helper to send validation error response
export function validationErrorResponse(errors: any) {
  return Response.json(
    {
      error: 'Validation failed',
      details: errors
    },
    { status: 400 }
  );
}
