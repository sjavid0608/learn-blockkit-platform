import assert from 'node:assert';
import { BLOCKKIT_TEMPLATES } from './templates';

const mockSession = {
  id: 'test-id-1',
  title: 'Slack Automation Workshop',
  description: 'Learn to automate Slack workflows',
  startDate: '2026-05-15T00:00:00.000Z',
  endDate: '2026-05-22T00:00:00.000Z',
  status: 'active',
  instructor: 'Admin User',
  availableSeats: 3,
  totalSeats: 30,
  category: 'Learning',
  tags: ['slack', 'blockkit'],
  enrollmentLink: 'https://example.com/enroll/test-id-1',
};

// Test: BLOCKKIT_TEMPLATES has 3 templates
assert(Array.isArray(BLOCKKIT_TEMPLATES), 'BLOCKKIT_TEMPLATES should be an array');
assert(BLOCKKIT_TEMPLATES.length === 3, `Expected 3 templates, got ${BLOCKKIT_TEMPLATES.length}`);

// Test: Each template has required properties
for (const template of BLOCKKIT_TEMPLATES) {
  assert(typeof template.name === 'string', 'Template should have a name');
  assert(typeof template.generate === 'function', 'Template should have a generate function');
}

// Test: Template names
const names = BLOCKKIT_TEMPLATES.map(t => t.name);
assert(names.includes('Session Announcement'), 'Should have Session Announcement template');
assert(names.includes('Enrollment Reminder'), 'Should have Enrollment Reminder template');
assert(names.includes('Session Cancelled'), 'Should have Session Cancelled template');

// Test: Each template generates valid Block Kit JSON
for (const template of BLOCKKIT_TEMPLATES) {
  const result = template.generate(mockSession);
  assert(result !== null && typeof result === 'object', `${template.name} should return an object`);
  assert(Array.isArray(result.blocks), `${template.name} should return blocks array`);
  assert(result.blocks.length > 0, `${template.name} should have at least one block`);
}

// Test: Enrollment Reminder mentions limited seats
const reminderTemplate = BLOCKKIT_TEMPLATES.find(t => t.name === 'Enrollment Reminder')!;
const reminderResult = reminderTemplate.generate(mockSession);
const allText = JSON.stringify(reminderResult);
assert(allText.includes('3'), 'Enrollment Reminder should mention available seats');

console.log('All template tests passed!');
