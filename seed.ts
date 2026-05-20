import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Get existing admin user
  const user = await prisma.user.findUnique({
    where: { email: 'admin@example.com' },
  });

  if (!user) {
    throw new Error('Admin user not found. Run prisma db seed first.');
  }

  // Create 5 sessions
  const sessions = await Promise.all([
    prisma.session.create({
      data: {
        userId: user.id,
        title: 'Q1 Learning Path',
        description: 'First quarter learning objectives',
        startDate: new Date('2026-01-01'),
        endDate: new Date('2026-03-31'),
        status: 'active',
      },
    }),
    prisma.session.create({
      data: {
        userId: user.id,
        title: 'Q2 Advanced Topics',
        description: 'Advanced learning modules',
        startDate: new Date('2026-04-01'),
        endDate: new Date('2026-06-30'),
        status: 'draft',
      },
    }),
    prisma.session.create({
      data: {
        userId: user.id,
        title: 'Slack Automation Workshop',
        description: 'Learn to automate Slack workflows',
        startDate: new Date('2026-05-15'),
        endDate: new Date('2026-05-22'),
        status: 'active',
      },
    }),
    prisma.session.create({
      data: {
        userId: user.id,
        title: 'BlockKit Fundamentals',
        description: 'Master BlockKit components',
        startDate: new Date('2026-06-01'),
        endDate: new Date('2026-06-15'),
        status: 'draft',
      },
    }),
    prisma.session.create({
      data: {
        userId: user.id,
        title: 'Advanced Integration',
        description: 'Integration patterns and best practices',
        startDate: new Date('2026-07-01'),
        endDate: new Date('2026-07-31'),
        status: 'draft',
      },
    }),
  ]);

  // Create 3 Slack channels
  const channels = await Promise.all([
    prisma.slackChannel.create({
      data: {
        name: 'general',
        channelId: 'C12345678',
        description: 'General announcements',
        isActive: true,
      },
    }),
    prisma.slackChannel.create({
      data: {
        name: 'learning',
        channelId: 'C87654321',
        description: 'Learning materials and discussions',
        isActive: true,
      },
    }),
    prisma.slackChannel.create({
      data: {
        name: 'automations',
        channelId: 'C11111111',
        description: 'Automation workflows and templates',
        isActive: true,
      },
    }),
  ]);

  // Create enrollments (link users to sessions)
  const enrollments = await Promise.all([
    prisma.enrollment.create({
      data: {
        userId: user.id,
        sessionId: sessions[0].id,
        status: 'active',
        progress: 45,
      },
    }),
    prisma.enrollment.create({
      data: {
        userId: user.id,
        sessionId: sessions[1].id,
        status: 'active',
        progress: 0,
      },
    }),
    prisma.enrollment.create({
      data: {
        userId: user.id,
        sessionId: sessions[2].id,
        status: 'active',
        progress: 100,
      },
    }),
  ]);

  console.log('Seeded:', {
    sessions: sessions.length,
    channels: channels.length,
    enrollments: enrollments.length,
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
