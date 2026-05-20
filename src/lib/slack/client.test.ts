import assert from 'node:assert';
import { postToSlack, listChannels, getChannelInfo } from './client';

async function main() {
  // Test: postToSlack returns success with a messageTs
  const postResult = await postToSlack('C12345', [{ type: 'section', text: { type: 'mrkdwn', text: 'Hello' } }]);
  assert(postResult.success === true, 'postToSlack should return success: true');
  assert(typeof postResult.messageTs === 'string', 'postToSlack should return a messageTs string');
  assert(postResult.messageTs.length > 0, 'messageTs should not be empty');

  // Test: listChannels returns an array
  const channels = await listChannels();
  assert(Array.isArray(channels), 'listChannels should return an array');

  // Test: getChannelInfo returns channel data or null
  const channelInfo = await getChannelInfo('C12345');
  assert(channelInfo === null || typeof channelInfo === 'object', 'getChannelInfo should return null or an object');

  console.log('All slack client tests passed!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
