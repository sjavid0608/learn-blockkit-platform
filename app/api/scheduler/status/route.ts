import { NextResponse } from 'next/server';
import { getSchedulerInstance } from '@/lib/scheduler/init';

export async function GET() {
  try {
    const scheduler = getSchedulerInstance();
    const status = scheduler.getStatus();

    return NextResponse.json({
      enabled: status.enabled,
      jobs: status.jobs.map(job => ({
        name: job.name,
        schedule: job.schedule,
        status: job.status,
        lastRun: job.lastRun?.toISOString() || null,
        nextRun: job.nextRun,
      })),
    });
  } catch (error) {
    console.error('GET /api/scheduler/status error:', error);
    return NextResponse.json({ error: 'Failed to get scheduler status' }, { status: 500 });
  }
}
