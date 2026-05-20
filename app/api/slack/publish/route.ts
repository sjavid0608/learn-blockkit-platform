import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db/client';
import { postToSlack } from '@/lib/slack/client';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { blockKitId, channelIds, scheduledFor } = body;

    if (!blockKitId || !channelIds || !Array.isArray(channelIds) || channelIds.length === 0) {
      return NextResponse.json(
        { error: 'blockKitId and channelIds (non-empty array) are required' },
        { status: 400 }
      );
    }

    const blockKit = await prisma.blockKit.findUnique({
      where: { id: blockKitId },
    });

    if (!blockKit) {
      return NextResponse.json({ error: 'BlockKit not found' }, { status: 404 });
    }

    const blocks = JSON.parse(blockKit.blocks);
    const publications = [];

    for (const channelId of channelIds) {
      const result = await postToSlack(channelId, blocks);

      const publication = await prisma.publication.create({
        data: {
          blockKitId,
          channelId,
          messageId: result.messageTs,
          status: 'published',
          publishedAt: scheduledFor ? new Date(scheduledFor) : new Date(),
        },
      });

      publications.push({
        id: publication.id,
        channelId,
        messageTs: result.messageTs,
        status: publication.status,
      });
    }

    return NextResponse.json({ success: true, publications });
  } catch (error) {
    console.error('POST /api/slack/publish error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
