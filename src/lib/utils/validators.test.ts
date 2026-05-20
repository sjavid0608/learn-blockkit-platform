import assert from 'node:assert';
import { SessionSchema, BlockKitSchema } from './validators';

// Test: SessionSchema validates correct data
const validSession = {
  title: 'Test Session',
  description: 'A test session',
  startDate: '2026-05-15T00:00:00.000Z',
  endDate: '2026-05-22T00:00:00.000Z',
  status: 'active',
};

const sessionResult = SessionSchema.safeParse(validSession);
assert(sessionResult.success === true, 'Valid session should pass validation');

// Test: SessionSchema rejects missing title
const invalidSession = {
  description: 'Missing title',
  startDate: '2026-05-15T00:00:00.000Z',
  endDate: '2026-05-22T00:00:00.000Z',
};

const invalidResult = SessionSchema.safeParse(invalidSession);
assert(invalidResult.success === false, 'Session without title should fail validation');

// Test: BlockKitSchema validates correct data
const validBlockKit = {
  name: 'Test BlockKit',
  blocks: JSON.stringify([{ type: 'header', text: { type: 'plain_text', text: 'Hello' } }]),
  channelId: 'channel-123',
  status: 'draft',
};

const blockKitResult = BlockKitSchema.safeParse(validBlockKit);
assert(blockKitResult.success === true, 'Valid blockkit should pass validation');

// Test: BlockKitSchema rejects missing name
const invalidBlockKit = {
  blocks: '[]',
  channelId: 'channel-123',
};

const invalidBlockKitResult = BlockKitSchema.safeParse(invalidBlockKit);
assert(invalidBlockKitResult.success === false, 'BlockKit without name should fail validation');

console.log('All validator tests passed!');
