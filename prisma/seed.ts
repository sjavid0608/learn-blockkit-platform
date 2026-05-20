import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create admin user
  const user = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      password: 'admin123',
      name: 'Admin User',
      role: 'ADMIN',
    },
  });

  // Create Slack channels
  const channel1 = await prisma.slackChannel.upsert({
    where: { name: 'learn-apac' },
    update: {},
    create: {
      name: 'learn-apac',
      channelId: 'C123456789',
      description: 'APAC Learning Sessions',
      isActive: true,
      metadata: '{"category": "APAC"}',
    },
  });

  const channel2 = await prisma.slackChannel.upsert({
    where: { name: 'learn-tpil' },
    update: {},
    create: {
      name: 'learn-tpil',
      channelId: 'C987654321',
      description: 'TPIL Learning Sessions',
      isActive: true,
      metadata: '{"category": "TPIL"}',
    },
  });

  const channel3 = await prisma.slackChannel.upsert({
    where: { name: 'team-updates' },
    update: {},
    create: {
      name: 'team-updates',
      channelId: 'C555555555',
      description: 'Team Updates and Announcements',
      isActive: true,
      metadata: '{"category": "General"}',
    },
  });

  // Create demo sessions
  const now = new Date();
  const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

  const session1 = await prisma.session.create({
    data: {
      userId: user.id,
      title: 'Advanced Salesforce Automation with Flow',
      description:
        'Learn how to build complex automation workflows using Salesforce Flows. This hands-on session covers decision logic, loops, and best practices for enterprise automation.',
      startDate: tomorrow,
      endDate: tomorrow,
      status: 'active',
      metadata: JSON.stringify({
        instructor: 'Sarah Chen',
        time: '10:00 AM - 11:30 AM',
        availableSeats: 15,
        totalSeats: 25,
        enrollmentLink: 'https://learn.salesforce.com/sessions/001',
        tags: ['slack', 'blockkit', 'hands-on'],
        category: 'APAC',
      }),
    },
  });

  const session2 = await prisma.session.create({
    data: {
      userId: user.id,
      title: 'Slack Integration Best Practices',
      description:
        'Discover how to integrate Salesforce with Slack for seamless communication and data sharing. Perfect for teams looking to improve collaboration.',
      startDate: nextWeek,
      endDate: nextWeek,
      status: 'active',
      metadata: JSON.stringify({
        instructor: 'Marcus Johnson',
        time: '02:00 PM - 03:30 PM',
        availableSeats: 8,
        totalSeats: 20,
        enrollmentLink: 'https://learn.salesforce.com/sessions/002',
        tags: ['slack', 'interactive'],
        category: 'TPIL',
      }),
    },
  });

  const session3 = await prisma.session.create({
    data: {
      userId: user.id,
      title: 'Lightning Web Components Fundamentals',
      description:
        'Get started with Lightning Web Components (LWC) and learn the fundamentals of building modern Salesforce UI components with JavaScript.',
      startDate: new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000),
      endDate: new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000),
      status: 'active',
      metadata: JSON.stringify({
        instructor: 'Priya Patel',
        time: '09:00 AM - 10:30 AM',
        availableSeats: 22,
        totalSeats: 30,
        enrollmentLink: 'https://learn.salesforce.com/sessions/003',
        tags: ['blockkit', 'beginner', 'hands-on'],
        category: 'APAC',
      }),
    },
  });

  const session4 = await prisma.session.create({
    data: {
      userId: user.id,
      title: 'Apex Programming Masterclass',
      description:
        'Deep dive into Apex programming for Salesforce. Learn advanced patterns, testing strategies, and performance optimization techniques.',
      startDate: new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000),
      endDate: new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000),
      status: 'active',
      metadata: JSON.stringify({
        instructor: 'David Kim',
        time: '11:00 AM - 01:00 PM',
        availableSeats: 0,
        totalSeats: 25,
        enrollmentLink: 'https://learn.salesforce.com/sessions/004',
        tags: ['interactive', 'hands-on'],
        category: 'TPIL',
      }),
    },
  });

  const session5 = await prisma.session.create({
    data: {
      userId: user.id,
      title: 'Data Security and Compliance',
      description:
        'Understand data security best practices in Salesforce. Learn about sharing rules, encryption, audit trails, and compliance requirements.',
      startDate: new Date(now.getTime() + 10 * 24 * 60 * 60 * 1000),
      endDate: new Date(now.getTime() + 10 * 24 * 60 * 60 * 1000),
      status: 'active',
      metadata: JSON.stringify({
        instructor: 'Emma Rodriguez',
        time: '01:00 PM - 02:30 PM',
        availableSeats: 18,
        totalSeats: 25,
        enrollmentLink: 'https://learn.salesforce.com/sessions/005',
        tags: ['slack', 'blockkit'],
        category: 'APAC',
      }),
    },
  });

  // Create enrollments
  await Promise.all([
    prisma.enrollment.create({
      data: {
        userId: user.id,
        sessionId: session1.id,
        status: 'active',
        progress: 45,
      },
    }),
    prisma.enrollment.create({
      data: {
        userId: user.id,
        sessionId: session2.id,
        status: 'active',
        progress: 0,
      },
    }),
    prisma.enrollment.create({
      data: {
        userId: user.id,
        sessionId: session3.id,
        status: 'active',
        progress: 100,
      },
    }),
  ]);

  console.log('✅ Seed data created successfully!');
  console.log('📊 Data summary:');
  console.log(`   - Admin User: admin@example.com`);
  console.log(`   - Channels: 3`);
  console.log(`   - Sessions: 5`);
  console.log(`   - Enrollments: 3`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error('❌ Seed error:', e);
    await prisma.$disconnect();
    process.exit(1);
  });
