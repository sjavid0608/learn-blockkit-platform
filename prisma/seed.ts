import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Create categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { name: 'Learning' },
      update: {},
      create: { name: 'Learning', icon: '📚' },
    }),
    prisma.category.upsert({
      where: { name: 'Automation' },
      update: {},
      create: { name: 'Automation', icon: '⚙️' },
    }),
    prisma.category.upsert({
      where: { name: 'Communication' },
      update: {},
      create: { name: 'Communication', icon: '💬' },
    }),
  ]);

  // Create tags
  const tags = await Promise.all([
    prisma.tag.upsert({
      where: { name: 'slack' },
      update: {},
      create: { name: 'slack', color: '#36C5F0' },
    }),
    prisma.tag.upsert({
      where: { name: 'blockkit' },
      update: {},
      create: { name: 'blockkit', color: '#ECB22E' },
    }),
    prisma.tag.upsert({
      where: { name: 'interactive' },
      update: {},
      create: { name: 'interactive', color: '#E01E5A' },
    }),
  ]);

  // Create admin user
  const user = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      password: 'admin123',
      name: 'Admin User',
      role: 'admin',
    },
  });

  console.log('Seed data created:', { categories, tags, user });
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
