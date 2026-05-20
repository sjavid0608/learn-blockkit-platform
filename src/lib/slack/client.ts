import { prisma } from '@/lib/db/client';

export async function postToSlack(
  channelId: string,
  blocks: any[]
): Promise<{ success: boolean; messageTs: string }> {
  console.log('Mock Slack post to channel:', channelId);
  console.log('Blocks count:', blocks.length);
  return { success: true, messageTs: '1234567890.123456' };
}

export async function listChannels() {
  const channels = await prisma.slackChannel.findMany({
    select: {
      id: true,
      name: true,
      channelId: true,
      isActive: true,
    },
  });
  return channels;
}

export async function getChannelInfo(channelId: string) {
  const channel = await prisma.slackChannel.findFirst({
    where: { channelId },
  });
  return channel;
}
