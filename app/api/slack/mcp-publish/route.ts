import { NextRequest, NextResponse } from 'next/server';
import { publishSlackMessage } from '@/lib/slack/mcp-bridge';
import { z } from 'zod';

const publishSchema = z.object({
  channelId: z.string().min(1, 'Channel ID required'),
  blocks: z.array(z.any()).min(1, 'At least one block required'),
  text: z.string().min(1, 'Fallback text required'),
});

/**
 * POST /api/slack/mcp-publish
 * Publish a Block Kit message to Slack via MCP
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate request
    const validation = publishSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid request',
          details: validation.error.errors,
        },
        { status: 400 }
      );
    }

    const { channelId, blocks, text } = validation.data;

    // Publish message
    const result = await publishSlackMessage(channelId, blocks, text);

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: 'Message published successfully',
        ts: result.ts,
        channelId,
      });
    } else {
      return NextResponse.json(
        {
          success: false,
          error: result.error || 'Failed to publish message',
        },
        { status: 400 }
      );
    }
  } catch (error) {
    console.error('MCP Slack publish error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Publication failed',
      },
      { status: 500 }
    );
  }
}
