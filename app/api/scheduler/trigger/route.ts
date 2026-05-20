import { NextRequest, NextResponse } from 'next/server';
import { getSchedulerInstance } from '@/lib/scheduler/init';
import { JOB_NAMES } from '@/lib/scheduler/jobs';

const VALID_JOB_NAMES = Object.values(JOB_NAMES);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { jobName } = body;

    if (!jobName || !VALID_JOB_NAMES.includes(jobName)) {
      return NextResponse.json(
        {
          error: `Invalid jobName. Must be one of: ${VALID_JOB_NAMES.join(', ')}`,
        },
        { status: 400 }
      );
    }

    const scheduler = getSchedulerInstance();
    const result = await scheduler.runJobNow(jobName);

    return NextResponse.json({
      success: result.success,
      jobName: result.jobName,
      startedAt: result.startedAt.toISOString(),
      error: result.error || undefined,
    });
  } catch (error) {
    console.error('POST /api/scheduler/trigger error:', error);
    return NextResponse.json({ error: 'Failed to trigger job' }, { status: 500 });
  }
}
