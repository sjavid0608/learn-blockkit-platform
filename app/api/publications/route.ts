import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db/client';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const blockKitId = searchParams.get('blockKitId');

    const where = blockKitId ? { blockKitId } : {};

    const publications = await prisma.publication.findMany({
      where,
      include: {
        blockkit: {
          select: { id: true, name: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(publications);
  } catch (error) {
    console.error('GET /api/publications error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
