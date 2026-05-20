import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db/client';

export async function GET() {
  try {
    const [totalSessions, totalUsers, totalChannels] = await Promise.all([
      prisma.session.count(),
      prisma.user.count(),
      prisma.slackChannel.count(),
    ]);

    const activeSessions = await prisma.session.count({
      where: { status: 'active' },
    });

    return NextResponse.json({
      totalSessions,
      activeSessions,
      totalUsers,
      totalChannels,
    });
  } catch (error) {
    console.error('GET /api/analytics/overview error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
