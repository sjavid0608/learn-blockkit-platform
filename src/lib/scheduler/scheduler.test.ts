import assert from 'node:assert';
import { SchedulerConfig, getSchedulerConfig } from './config';
import { SchedulerRunner } from './runner';
import { JOB_NAMES } from './jobs';

// Test 1: Config loads defaults correctly
const config = getSchedulerConfig();
assert(config.SYNC_SCHEDULE === '0 */6 * * *', 'Default sync schedule should be every 6 hours');
assert(config.BLOCKKIT_SCHEDULE === '0 */2 * * *', 'Default blockkit schedule should be every 2 hours');
assert(config.PUBLISH_SCHEDULE === '0 */4 * * *', 'Default publish schedule should be every 4 hours');
assert(config.REMINDER_SCHEDULE === '0 9 * * *', 'Default reminder schedule should be daily at 9 AM');
assert(config.CLEANUP_SCHEDULE === '0 0 * * 0', 'Default cleanup schedule should be weekly Sunday midnight');
assert(typeof config.ENABLED === 'boolean', 'ENABLED should be a boolean');
console.log('Config tests passed!');

// Test 2: JOB_NAMES exports all job names
assert(JOB_NAMES.SYNC === 'syncLearnPlusSessions', 'SYNC job name');
assert(JOB_NAMES.GENERATE_BLOCKKITS === 'autoGenerateBlockKits', 'GENERATE_BLOCKKITS job name');
assert(JOB_NAMES.PUBLISH === 'autoPublishToSlack', 'PUBLISH job name');
assert(JOB_NAMES.REMINDERS === 'sendReminders', 'REMINDERS job name');
assert(JOB_NAMES.CLEANUP === 'cleanupOldData', 'CLEANUP job name');
console.log('Job names tests passed!');

// Test 3: SchedulerRunner initializes with correct job count
const runner = new SchedulerRunner();
runner.initialize(config);
const status = runner.getStatus();
assert(status.enabled === config.ENABLED, 'Status enabled should match config');
assert(Array.isArray(status.jobs), 'Status should have jobs array');
assert(status.jobs.length === 5, 'Should have 5 registered jobs');
console.log('Runner initialization tests passed!');

// Test 4: SchedulerRunner getStatus returns correct job info
const syncJob = status.jobs.find(j => j.name === JOB_NAMES.SYNC);
assert(syncJob !== undefined, 'Should have sync job');
assert(syncJob!.schedule === '0 */6 * * *', 'Sync job should have correct schedule');
assert(syncJob!.status === 'idle', 'Sync job should start idle');
assert(syncJob!.lastRun === null, 'Sync job lastRun should be null initially');
console.log('Job status tests passed!');

// Test 5: SchedulerRunner runJobNow triggers execution
async function testRunJobNow() {
  const testRunner = new SchedulerRunner();
  testRunner.initialize(config);
  const result = await testRunner.runJobNow(JOB_NAMES.SYNC);
  assert(result.success === true, 'runJobNow should return success');
  assert(result.jobName === JOB_NAMES.SYNC, 'runJobNow should return job name');
  assert(result.startedAt instanceof Date, 'runJobNow should return startedAt');
  console.log('runJobNow tests passed!');
}

// Test 6: SchedulerRunner runJobNow rejects unknown job
async function testRunJobNowInvalid() {
  const testRunner = new SchedulerRunner();
  testRunner.initialize(config);
  const result = await testRunner.runJobNow('nonExistentJob');
  assert(result.success === false, 'runJobNow should fail for unknown job');
  console.log('runJobNow invalid job test passed!');
}

// Test 7: SchedulerRunner stop is idempotent
function testStopIdempotent() {
  const testRunner = new SchedulerRunner();
  testRunner.initialize(config);
  testRunner.stop();
  testRunner.stop(); // should not throw
  const statusAfterStop = testRunner.getStatus();
  assert(statusAfterStop.enabled === false, 'After stop, enabled should be false');
  console.log('Stop idempotent test passed!');
}

async function runAll() {
  await testRunJobNow();
  await testRunJobNowInvalid();
  testStopIdempotent();
  console.log('\nAll scheduler tests passed!');
}

runAll().catch(err => {
  console.error('Test failed:', err);
  process.exit(1);
});
