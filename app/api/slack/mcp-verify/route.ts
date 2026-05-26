import { NextRequest, NextResponse } from 'next/server';
import { verifySlackConnection, getSlackChannels, getWorkspaceInfo } from '@/lib/slack/mcp-bridge';

/**
 * GET /api/slack/mcp-verify
 * Verify MCP Slack connection and get workspace info
 */
export async function GET(request: NextRequest) {
  try {
    // Verify connection
    const connection = await verifySlackConnection();

    if (!connection.connected) {
      return NextResponse.json(
        {
          success: false,
          connected: false,
          error: connection.error || 'Slack connection failed',
        },
        { status: 401 }
      );
    }

    // Get workspace info
    const workspaceInfo = await getWorkspaceInfo();

    // Get channels
    const channels = await getSlackChannels();

    return NextResponse.json({
      success: true,
      connected: true,
      workspace: {
        name: workspaceInfo.name || 'Unknown',
        url: workspaceInfo.url || 'Unknown',
        id: workspaceInfo.id || 'Unknown',
        icon: workspaceInfo.icon || null,
      },
      user: connection.user || 'Unknown',
      channels: channels.map(ch => ({
        id: ch.id,
        name: ch.name,
        isPrivate: ch.is_private,
        isMember: ch.is_member,
        topic: ch.topic?.value || '',
        purpose: ch.purpose?.value || '',
      })),
      channelsCount: channels.length,
    });
  } catch (error) {
    console.error('MCP Slack verification error:', error);
    return NextResponse.json(
      {
        success: false,
        connected: false,
        error: error instanceof Error ? error.message : 'Connection verification failed',
      },
      { status: 500 }
    );
  }
}
