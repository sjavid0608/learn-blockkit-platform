import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db/client';

export async function GET() {
  try {
    const channels = await prisma.slackChannel.findMany({
      select: {
        id: true,
        name: true,
        channelId: true,
        description: true,
        isActive: true,
      },
    });
    return NextResponse.json(channels);
  } catch (error) {
    console.error('GET /api/slack/channels error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
