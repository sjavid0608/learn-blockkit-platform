import { SessionData } from './generator';

export interface BlockKitTemplate {
  name: string;
  description: string;
  generate: (session: SessionData) => { blocks: any[] };
}

export const BLOCKKIT_TEMPLATES: BlockKitTemplate[] = [
  {
    name: 'Session Announcement',
    description: 'Announce a new training session',
    generate: (session: SessionData) => ({
      blocks: [
        {
          type: 'header',
          text: {
            type: 'plain_text',
            text: `New Session: ${session.title}`,
            emoji: true,
          },
        },
        {
          type: 'section',
          text: {
            type: 'mrkdwn',
            text: session.description || 'No description available.',
          },
        },
        {
          type: 'section',
          fields: [
            {
              type: 'mrkdwn',
              text: `*Instructor:*\n${session.instructor || 'TBD'}`,
            },
            {
              type: 'mrkdwn',
              text: `*Date:*\n${session.startDate ? new Date(session.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'TBD'}`,
            },
            {
              type: 'mrkdwn',
              text: `*Status:*\n${session.status || 'draft'}`,
            },
            {
              type: 'mrkdwn',
              text: `*Seats:*\n${session.totalSeats ? `${session.totalSeats} total` : 'Unlimited'}`,
            },
          ],
        },
        { type: 'divider' },
        {
          type: 'context',
          elements: [
            {
              type: 'mrkdwn',
              text: session.category ? `*Category:* ${session.category}` : '*Category:* General',
            },
            ...(session.tags && session.tags.length > 0
              ? [{ type: 'mrkdwn', text: `*Tags:* ${session.tags.join(', ')}` }]
              : []),
          ],
        },
        {
          type: 'actions',
          elements: [
            {
              type: 'button',
              text: { type: 'plain_text', text: 'Enroll Now', emoji: true },
              style: 'primary',
              url: session.enrollmentLink || '#',
              action_id: 'enroll_announcement',
            },
            {
              type: 'button',
              text: { type: 'plain_text', text: 'Learn More', emoji: true },
              action_id: 'learn_more',
            },
          ],
        },
      ],
    }),
  },
  {
    name: 'Enrollment Reminder',
    description: 'Remind users about limited seats remaining',
    generate: (session: SessionData) => ({
      blocks: [
        {
          type: 'header',
          text: {
            type: 'plain_text',
            text: `Hurry! Limited Seats: ${session.title}`,
            emoji: true,
          },
        },
        {
          type: 'section',
          text: {
            type: 'mrkdwn',
            text: `Only *${session.availableSeats ?? 0}* seats remaining out of ${session.totalSeats ?? 'unknown'} total!`,
          },
        },
        {
          type: 'section',
          fields: [
            {
              type: 'mrkdwn',
              text: `*Instructor:*\n${session.instructor || 'TBD'}`,
            },
            {
              type: 'mrkdwn',
              text: `*Starts:*\n${session.startDate ? new Date(session.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'TBD'}`,
            },
          ],
        },
        { type: 'divider' },
        {
          type: 'context',
          elements: [
            {
              type: 'mrkdwn',
              text: `*${session.availableSeats ?? 0} seats left* - Don't miss out!`,
            },
          ],
        },
        {
          type: 'actions',
          elements: [
            {
              type: 'button',
              text: { type: 'plain_text', text: 'Enroll Before Full', emoji: true },
              style: 'primary',
              url: session.enrollmentLink || '#',
              action_id: 'enroll_reminder',
            },
          ],
        },
      ],
    }),
  },
  {
    name: 'Session Cancelled',
    description: 'Notify users about a cancelled session',
    generate: (session: SessionData) => ({
      blocks: [
        {
          type: 'header',
          text: {
            type: 'plain_text',
            text: `Session Cancelled: ${session.title}`,
            emoji: true,
          },
        },
        {
          type: 'section',
          text: {
            type: 'mrkdwn',
            text: `We regret to inform you that *${session.title}* has been cancelled.`,
          },
        },
        {
          type: 'section',
          fields: [
            {
              type: 'mrkdwn',
              text: `*Originally scheduled:*\n${session.startDate ? new Date(session.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'N/A'}`,
            },
            {
              type: 'mrkdwn',
              text: `*Instructor:*\n${session.instructor || 'N/A'}`,
            },
          ],
        },
        { type: 'divider' },
        {
          type: 'context',
          elements: [
            {
              type: 'mrkdwn',
              text: 'If you were enrolled, you will be automatically refunded or rescheduled.',
            },
          ],
        },
        {
          type: 'actions',
          elements: [
            {
              type: 'button',
              text: { type: 'plain_text', text: 'View Other Sessions', emoji: true },
              action_id: 'view_other_sessions',
            },
          ],
        },
      ],
    }),
  },
];
