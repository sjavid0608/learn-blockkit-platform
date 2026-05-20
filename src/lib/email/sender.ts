import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY || 'test_key');

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
}

/**
 * Send a generic email
 */
export async function sendEmail({ to, subject, html }: EmailOptions) {
  try {
    const result = await resend.emails.send({
      from: 'Learn++ Platform <noreply@learnplusautomation.com>',
      to,
      subject,
      html
    });

    if (!result.data) {
      throw new Error(result.error?.message || 'Failed to send email');
    }

    return { success: true, messageId: result.data.id };
  } catch (error) {
    console.error('Email send error:', error);
    return { success: false, error: String(error) };
  }
}

/**
 * Send enrollment reminder email
 */
export async function sendEnrollmentReminder(
  email: string,
  session: {
    title: string;
    instructor: string;
    date?: Date;
    time?: string;
    enrollmentLink?: string;
  }
) {
  const date = session.date ? new Date(session.date).toLocaleDateString() : 'TBD';
  const time = session.time || 'TBD';

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: linear-gradient(135deg, #00396B 0%, #004D8C 50%, #00A1DF 100%); color: white; padding: 24px; text-align: center; border-radius: 8px 8px 0 0;">
        <h1 style="margin: 0; font-size: 24px;">📚 Training Session Reminder</h1>
      </div>

      <div style="background: white; border: 1px solid #e0e0e0; border-radius: 0 0 8px 8px; padding: 24px;">
        <p style="margin: 0 0 16px 0; font-size: 14px; color: #333;">
          You're registered for <strong>${session.title}</strong>!
        </p>

        <div style="background: #f5f5f5; border-left: 4px solid #00A1DF; padding: 16px; margin: 16px 0;">
          <div style="margin-bottom: 12px;">
            <strong>Instructor:</strong> ${session.instructor}
          </div>
          <div style="margin-bottom: 12px;">
            <strong>Date:</strong> ${date}
          </div>
          <div>
            <strong>Time:</strong> ${time}
          </div>
        </div>

        ${session.enrollmentLink ? `
          <div style="text-align: center; margin: 24px 0;">
            <a href="${session.enrollmentLink}" style="
              background: #00A1DF;
              color: white;
              padding: 12px 24px;
              text-decoration: none;
              border-radius: 4px;
              display: inline-block;
              font-weight: 500;
            ">
              View Session Details
            </a>
          </div>
        ` : ''}

        <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 24px 0;">

        <p style="margin: 0; font-size: 12px; color: #999; text-align: center;">
          This is an automated message from Learn++ Platform
        </p>
      </div>
    </div>
  `;

  return sendEmail({
    to: email,
    subject: `Reminder: ${session.title} is coming up!`,
    html
  });
}

/**
 * Send new session alert
 */
export async function sendNewSessionAlert(
  email: string,
  session: {
    title: string;
    category?: string;
    instructor?: string;
    enrollmentLink?: string;
  }
) {
  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: linear-gradient(135deg, #00396B 0%, #004D8C 50%, #00A1DF 100%); color: white; padding: 24px; text-align: center; border-radius: 8px 8px 0 0;">
        <h1 style="margin: 0; font-size: 24px;">🎓 New Training Available</h1>
      </div>

      <div style="background: white; border: 1px solid #e0e0e0; border-radius: 0 0 8px 8px; padding: 24px;">
        <p style="margin: 0 0 16px 0; font-size: 14px; color: #333;">
          A new training session is now available!
        </p>

        <div style="background: #f5f5f5; border-left: 4px solid #FF6600; padding: 16px; margin: 16px 0;">
          <h3 style="margin: 0 0 12px 0; color: #00396B;">${session.title}</h3>
          ${session.category ? `<div style="margin-bottom: 8px;"><strong>Category:</strong> ${session.category}</div>` : ''}
          ${session.instructor ? `<div><strong>Instructor:</strong> ${session.instructor}</div>` : ''}
        </div>

        ${session.enrollmentLink ? `
          <div style="text-align: center; margin: 24px 0;">
            <a href="${session.enrollmentLink}" style="
              background: #00A1DF;
              color: white;
              padding: 12px 24px;
              text-decoration: none;
              border-radius: 4px;
              display: inline-block;
              font-weight: 500;
            ">
              Enroll Now
            </a>
          </div>
        ` : ''}

        <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 24px 0;">

        <p style="margin: 0; font-size: 12px; color: #999; text-align: center;">
          This is an automated message from Learn++ Platform
        </p>
      </div>
    </div>
  `;

  return sendEmail({
    to: email,
    subject: `🎓 New Training: ${session.title}`,
    html
  });
}

/**
 * Send bulk emails
 */
export async function sendBulkEmails(
  emails: string[],
  options: EmailOptions
) {
  const results = await Promise.all(
    emails.map(email => sendEmail({ ...options, to: email }))
  );

  return {
    total: emails.length,
    successful: results.filter(r => r.success).length,
    failed: results.filter(r => !r.success).length,
    results
  };
}
