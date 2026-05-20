import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db/client';

export async function GET() {
  try {
    const blockkits = await prisma.blockKit.findMany({
      select: {
        id: true,
        name: true,
        description: true,
        status: true,
        version: true,
      },
    });
    return NextResponse.json(blockkits);
  } catch (error) {
    console.error('GET /api/blockkits error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const blockkit = await prisma.blockKit.create({
      data: {
        name: body.name,
        description: body.description,
        blocks: body.blocks || '[]',
        channelId: body.channelId,
        status: body.status || 'draft',
      },
    });
    return NextResponse.json(blockkit, { status: 201 });
  } catch (error) {
    console.error('POST /api/blockkits error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
