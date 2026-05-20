import assert from 'node:assert';
import { generateBlockKitFromSession } from './generator';

const mockSession = {
  id: 'test-id-1',
  title: 'Slack Automation Workshop',
  description: 'Learn to automate Slack workflows',
  startDate: '2026-05-15T00:00:00.000Z',
  endDate: '2026-05-22T00:00:00.000Z',
  status: 'active',
  instructor: 'Admin User',
  availableSeats: 15,
  totalSeats: 30,
  category: 'Learning',
  tags: ['slack', 'blockkit'],
  enrollmentLink: 'https://example.com/enroll/test-id-1',
};

// Test: generateBlockKitFromSession returns an object with a blocks array
const result = generateBlockKitFromSession(mockSession);
assert(result !== null && typeof result === 'object', 'Result should be an object');
assert(Array.isArray(result.blocks), 'Result should have a blocks array');

// Test: blocks array contains expected block types
const blockTypes = result.blocks.map((b: any) => b.type);
assert(blockTypes.includes('header'), 'Should contain a header block');
assert(blockTypes.includes('section'), 'Should contain a section block');
assert(blockTypes.includes('actions'), 'Should contain an actions block');
assert(blockTypes.includes('divider'), 'Should contain a divider block');
assert(blockTypes.includes('context'), 'Should contain a context block');

// Test: header block contains session title
const headerBlock = result.blocks.find((b: any) => b.type === 'header');
assert(headerBlock.text.text.includes('Slack Automation Workshop'), 'Header should include session title');

// Test: actions block has Enroll and View Details buttons
const actionsBlock = result.blocks.find((b: any) => b.type === 'actions');
assert(Array.isArray(actionsBlock.elements), 'Actions block should have elements');
const buttonTexts = actionsBlock.elements.map((e: any) => e.text?.text);
assert(buttonTexts.some((t: string) => t.includes('Enroll')), 'Should have Enroll button');
assert(buttonTexts.some((t: string) => t.includes('View Details')), 'Should have View Details button');

console.log('All generator tests passed!');
