import { NextRequest, NextResponse } from 'next/server';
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
    console.error('GET /api/channels error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const channel = await prisma.slackChannel.create({
      data: {
        name: body.name,
        channelId: body.channelId,
        description: body.description,
        isActive: body.isActive || true,
      },
    });
    return NextResponse.json(channel, { status: 201 });
  } catch (error) {
    console.error('POST /api/channels error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
