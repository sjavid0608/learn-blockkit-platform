import { prisma } from '@/lib/db/client';

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const monthParam = url.searchParams.get('month');

    const now = new Date();
    const startDate = monthParam
      ? new Date(monthParam + '-01')
      : new Date(now.getFullYear(), now.getMonth(), 1);

    const endDate = new Date(startDate.getFullYear(), startDate.getMonth() + 1, 1);

    // Get sessions for the month
    const sessions = await prisma.session.findMany({
      where: {
        createdAt: {
          gte: startDate,
          lt: endDate
        }
      },
      include: {
        enrollments: true,
        blockkits: {
          include: {
            publications: true
          }
        }
      }
    });

    // Calculate metrics
    const totalSessions = sessions.length;
    const totalEnrollments = sessions.reduce((sum, s) => sum + s.enrollments.length, 0);
    const totalPublications = sessions.reduce((sum, s) =>
      sum + s.blockkits.reduce((bsum, b) => bsum + b.publications.length, 0), 0
    );

    // Top sessions by enrollments
    const topSessions = sessions
      .map(s => ({
        title: s.title,
        enrollments: s.enrollments.length,
        publications: s.blockkits.reduce((sum, b) => sum + b.publications.length, 0)
      }))
      .sort((a, b) => b.enrollments - a.enrollments)
      .slice(0, 5);

    // Channel stats
    const publications = await prisma.publication.findMany({
      where: {
        createdAt: {
          gte: startDate,
          lt: endDate
        }
      },
      include: {
        channel: true
      }
    });

    const channelStats = publications.reduce((acc, pub) => {
      const existing = acc.find(c => c.channelId === pub.channel.id);
      if (existing) {
        existing.publications++;
        existing.clicks += pub.metadata ? JSON.parse(pub.metadata).clicks || 0 : 0;
      } else {
        acc.push({
          channelId: pub.channel.id,
          channelName: pub.channel.name,
          publications: 1,
          clicks: pub.metadata ? JSON.parse(pub.metadata).clicks || 0 : 0
        });
      }
      return acc;
    }, [] as any[]);

    const report = {
      period: startDate.toLocaleString('default', { month: 'long', year: 'numeric' }),
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      metrics: {
        totalSessions,
        totalEnrollments,
        totalPublications,
        averageEnrollmentsPerSession: totalSessions > 0 ? (totalEnrollments / totalSessions).toFixed(1) : 0
      },
      topSessions,
      channelStats,
      generatedAt: new Date().toISOString()
    };

    return Response.json(report);
  } catch (error) {
    console.error('Report generation error:', error);
    return Response.json({ error: 'Failed to generate report' }, { status: 500 });
  }
}
