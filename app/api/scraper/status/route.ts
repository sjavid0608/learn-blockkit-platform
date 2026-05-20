import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db/client';

export async function GET() {
  try {
    const latestJob = await prisma.syncJob.findFirst({
      where: { name: 'learn-plus-scraper' },
      orderBy: { createdAt: 'desc' },
    });

    if (!latestJob) {
      return NextResponse.json({
        status: 'never_run',
        startedAt: null,
        completedAt: null,
        error: null,
        stats: null,
      });
    }

    const metadata = JSON.parse(latestJob.metadata || '{}');

    return NextResponse.json({
      status: latestJob.status,
      startedAt: latestJob.lastRun,
      completedAt: latestJob.status === 'COMPLETED' ? latestJob.updatedAt : null,
      error: metadata.error || null,
      stats: {
        sessionsFound: metadata.sessionsFound || 0,
        sessionsWithSeats: metadata.sessionsWithSeats || 0,
        sessionsCreated: metadata.sessionsCreated || 0,
        sessionsUpdated: metadata.sessionsUpdated || 0,
      },
    });
  } catch (error) {
    console.error('GET /api/scraper/status error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
