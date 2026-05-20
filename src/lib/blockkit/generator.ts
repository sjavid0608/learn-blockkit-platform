export interface SessionData {
  id?: string;
  title: string;
  description?: string;
  startDate?: string;
  endDate?: string;
  status?: string;
  instructor?: string;
  availableSeats?: number;
  totalSeats?: number;
  category?: string;
  tags?: string[];
  enrollmentLink?: string;
}

export function generateBlockKitFromSession(session: SessionData) {
  const blocks: any[] = [];

  // Header with session title
  blocks.push({
    type: 'header',
    text: {
      type: 'plain_text',
      text: session.title,
      emoji: true,
    },
  });

  // Section with instructor and date info
  const fields: any[] = [];
  if (session.instructor) {
    fields.push({
      type: 'mrkdwn',
      text: `*Instructor:*\n${session.instructor}`,
    });
  }
  if (session.startDate) {
    const date = new Date(session.startDate).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
    fields.push({
      type: 'mrkdwn',
      text: `*Date:*\n${date}`,
    });
  }
  if (session.description) {
    blocks.push({
      type: 'section',
      text: {
        type: 'mrkdwn',
        text: session.description,
      },
    });
  }
  if (fields.length > 0) {
    blocks.push({
      type: 'section',
      fields,
    });
  }

  // Section with enrollment status
  if (session.availableSeats !== undefined && session.totalSeats !== undefined) {
    const enrolled = session.totalSeats - session.availableSeats;
    blocks.push({
      type: 'section',
      text: {
        type: 'mrkdwn',
        text: `*Enrollment:* ${enrolled}/${session.totalSeats} seats filled (${session.availableSeats} remaining)`,
      },
    });
  }

  blocks.push({ type: 'divider' });

  // Context with category and tags
  const contextElements: any[] = [];
  if (session.category) {
    contextElements.push({
      type: 'mrkdwn',
      text: `*Category:* ${session.category}`,
    });
  }
  if (session.tags && session.tags.length > 0) {
    contextElements.push({
      type: 'mrkdwn',
      text: `*Tags:* ${session.tags.join(', ')}`,
    });
  }
  if (contextElements.length > 0) {
    blocks.push({
      type: 'context',
      elements: contextElements,
    });
  }

  // Action buttons
  const actionElements: any[] = [
    {
      type: 'button',
      text: {
        type: 'plain_text',
        text: 'Enroll',
        emoji: true,
      },
      style: 'primary',
      url: session.enrollmentLink || '#',
      action_id: 'enroll_session',
    },
    {
      type: 'button',
      text: {
        type: 'plain_text',
        text: 'View Details',
        emoji: true,
      },
      action_id: 'view_details',
    },
  ];

  blocks.push({
    type: 'actions',
    elements: actionElements,
  });

  return { blocks };
}
