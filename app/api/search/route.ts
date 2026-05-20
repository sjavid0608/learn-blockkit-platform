import { prisma } from '@/lib/db/client';
import { NextRequest } from 'next/server';

export async function GET(req: NextRequest) {
  try {
    const query = req.nextUrl.searchParams.get('q')?.toLowerCase() || '';

    if (query.length < 2) {
      return Response.json([]);
    }

    // Search in sessions, channels, blockkits
    const [sessions, channels, blockkits] = await Promise.all([
      prisma.session.findMany({
        where: {
          OR: [
            { title: { contains: query } },
            { description: { contains: query } },
          ]
        },
        take: 5,
        select: { id: true, title: true, description: true }
      }),
      prisma.slackChannel.findMany({
        where: {
          name: { contains: query }
        },
        take: 5,
        select: { id: true, name: true }
      }),
      prisma.blockKit.findMany({
        where: {
          session: {
            title: { contains: query }
          }
        },
        include: { session: { select: { title: true } } },
        take: 5
      })
    ]);

    const results = [
      ...sessions.map(s => ({
        id: s.id,
        type: 'session' as const,
        title: s.title,
        description: s.description?.substring(0, 100)
      })),
      ...channels.map(c => ({
        id: c.id,
        type: 'channel' as const,
        title: c.name,
      })),
      ...blockkits.map(b => ({
        id: b.id,
        type: 'blockkit' as const,
        title: `Block Kit for "${b.session.title}"`,
      }))
    ];

    return Response.json(results);
  } catch (error) {
    console.error('Search error:', error);
    return Response.json({ error: 'Search failed' }, { status: 500 });
  }
}
