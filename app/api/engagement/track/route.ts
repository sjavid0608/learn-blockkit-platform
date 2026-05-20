import { prisma } from '@/lib/db/client';
import { logAction, AUDIT_ACTIONS } from '@/lib/logging/audit';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { publicationId, userId, action } = body;

    if (!publicationId || !action) {
      return Response.json(
        { error: 'Missing publicationId or action' },
        { status: 400 }
      );
    }

    // Log engagement
    await prisma.engagementLog.create({
      data: {
        publicationId,
        userId,
        action,
        timestamp: new Date()
      }
    });

    // Update publication metadata with click count
    const publication = await prisma.publication.findUnique({
      where: { id: publicationId }
    });

    if (publication) {
      const metadata = publication.metadata ? JSON.parse(publication.metadata) : {};

      if (action === 'click') {
        metadata.clicks = (metadata.clicks || 0) + 1;
      } else if (action === 'view') {
        metadata.views = (metadata.views || 0) + 1;
      }

      await prisma.publication.update({
        where: { id: publicationId },
        data: {
          metadata: JSON.stringify(metadata)
        }
      });
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error('Engagement tracking error:', error);
    return Response.json({ error: 'Failed to track engagement' }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const publicationId = url.searchParams.get('publicationId');

    if (!publicationId) {
      return Response.json(
        { error: 'Missing publicationId' },
        { status: 400 }
      );
    }

    const logs = await prisma.engagementLog.findMany({
      where: { publicationId },
      orderBy: { timestamp: 'desc' }
    });

    const summary = {
      totalEvents: logs.length,
      clicks: logs.filter(l => l.action === 'click').length,
      views: logs.filter(l => l.action === 'view').length,
      ctr: logs.length > 0
        ? ((logs.filter(l => l.action === 'click').length / logs.length) * 100).toFixed(2)
        : '0',
      events: logs
    };

    return Response.json(summary);
  } catch (error) {
    console.error('Engagement log error:', error);
    return Response.json({ error: 'Failed to fetch engagement logs' }, { status: 500 });
  }
}
