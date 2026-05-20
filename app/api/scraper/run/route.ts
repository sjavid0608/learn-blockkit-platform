import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db/client';
import { LearnPlusScraper } from '@/lib/scraper/learnplus-scraper';
import { filterAPACSessions, filterTPILSessions, filterAvailableSeats } from '@/lib/scraper/filters';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));

    // Create SyncJob record
    const syncJob = await prisma.syncJob.create({
      data: {
        name: 'learn-plus-scraper',
        status: 'RUNNING',
        lastRun: new Date(),
        metadata: JSON.stringify({ manualTrigger: body.manualTrigger ?? false }),
      },
    });

    // Initialize scraper
    const scraper = new LearnPlusScraper({
      username: process.env.LEARNPLUS_USERNAME || 'demo@example.com',
      password: process.env.LEARNPLUS_PASSWORD || 'demo123',
      url: process.env.LEARNPLUS_URL || 'https://learn.salesforce.com',
    });

    await scraper.authenticate();
    const allSessions = await scraper.fetchSessions();

    // Filter for APAC + TPIL + available seats
    const apacSessions = filterAPACSessions(allSessions);
    const tpilSessions = filterTPILSessions(allSessions);
    const relevantSessions = [...new Set([...apacSessions, ...tpilSessions])];
    const sessionsWithSeats = filterAvailableSeats(relevantSessions);

    // Get admin user for session ownership
    const adminUser = await prisma.user.findFirst({
      where: { role: 'admin' },
    });

    if (!adminUser) {
      await prisma.syncJob.update({
        where: { id: syncJob.id },
        data: { status: 'FAILED', metadata: JSON.stringify({ error: 'No admin user found' }) },
      });
      return NextResponse.json({ error: 'No admin user found' }, { status: 500 });
    }

    let sessionsCreated = 0;
    let sessionsUpdated = 0;

    for (const session of sessionsWithSeats) {
      // Check if session already exists by title + date
      const existing = await prisma.session.findFirst({
        where: {
          title: session.title,
          startDate: session.date,
        },
      });

      const metadata = JSON.stringify({
        instructor: session.instructor,
        totalSeats: session.totalSeats,
        availableSeats: session.availableSeats,
        region: session.region,
        category: session.category,
        enrollmentLink: session.enrollmentLink,
        source: 'learn-plus-scraper',
      });

      if (existing) {
        await prisma.session.update({
          where: { id: existing.id },
          data: {
            description: session.description,
            metadata,
            status: 'active',
          },
        });
        sessionsUpdated++;
      } else {
        await prisma.session.create({
          data: {
            userId: adminUser.id,
            title: session.title,
            description: session.description,
            startDate: session.date,
            endDate: new Date(session.date.getTime() + 8 * 60 * 60 * 1000),
            status: 'active',
            metadata,
          },
        });
        sessionsCreated++;
      }
    }

    const stats = {
      sessionsFound: allSessions.length,
      sessionsWithSeats: sessionsWithSeats.length,
      sessionsCreated,
      sessionsUpdated,
    };

    // Update SyncJob as completed
    await prisma.syncJob.update({
      where: { id: syncJob.id },
      data: {
        status: 'COMPLETED',
        metadata: JSON.stringify({ ...stats, manualTrigger: body.manualTrigger ?? false }),
      },
    });

    return NextResponse.json({ success: true, syncJobId: syncJob.id, stats });
  } catch (error) {
    console.error('POST /api/scraper/run error:', error);
    return NextResponse.json({ error: 'Scraper failed' }, { status: 500 });
  }
}
