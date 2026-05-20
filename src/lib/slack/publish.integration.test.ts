import assert from 'node:assert';
import { PrismaClient } from '@prisma/client';
import { postToSlack } from './client';

const prisma = new PrismaClient();

async function main() {
  // Setup: ensure we have a channel and a blockkit to publish
  const channel = await prisma.slackChannel.findFirst({ where: { isActive: true } });
  assert(channel !== null, 'Should have at least one active channel in database');

  // Create a test blockkit
  const blockKit = await prisma.blockKit.create({
    data: {
      name: 'Integration Test BlockKit',
      description: 'Created for publish integration test',
      blocks: JSON.stringify([{ type: 'section', text: { type: 'mrkdwn', text: 'Test message' } }]),
      channelId: channel.id,
      status: 'draft',
    },
  });
  assert(blockKit.id, 'BlockKit should be created with an ID');

  // Test: postToSlack mock returns expected structure
  const blocks = JSON.parse(blockKit.blocks);
  const result = await postToSlack(channel.channelId, blocks);
  assert(result.success === true, 'postToSlack should succeed');
  assert(result.messageTs === '1234567890.123456', 'Should return mock messageTs');

  // Test: Create a publication record
  const publication = await prisma.publication.create({
    data: {
      blockKitId: blockKit.id,
      channelId: channel.id,
      messageId: result.messageTs,
      status: 'published',
      publishedAt: new Date(),
    },
  });
  assert(publication.id, 'Publication should be created with an ID');
  assert(publication.status === 'published', 'Publication status should be published');
  assert(publication.messageId === '1234567890.123456', 'Publication messageId should match');

  // Test: Verify publication can be fetched with blockkit relation
  const fetchedPub = await prisma.publication.findUnique({
    where: { id: publication.id },
    include: { blockkit: { select: { id: true, name: true } } },
  });
  assert(fetchedPub !== null, 'Should find the publication');
  assert(fetchedPub.blockkit.name === 'Integration Test BlockKit', 'Should include blockkit name');

  // Cleanup
  await prisma.publication.delete({ where: { id: publication.id } });
  await prisma.blockKit.delete({ where: { id: blockKit.id } });

  console.log('All publish integration tests passed!');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (err) => {
    console.error(err);
    await prisma.$disconnect();
    process.exit(1);
  });
