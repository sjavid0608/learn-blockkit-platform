import assert from 'node:assert';
import { LearnPlusScraper } from './learnplus-scraper';
import { filterAPACSessions, filterTPILSessions, filterAvailableSeats, filterByDateRange } from './filters';
import { createSyncJob, updateSyncJob, completeSyncJob } from './sync-manager';

async function testScraper() {
  const scraper = new LearnPlusScraper({
    username: 'demo@example.com',
    password: 'demo123',
    url: 'https://learn.salesforce.com',
  });

  // Test: authenticate returns successfully
  const authResult = await scraper.authenticate();
  assert(authResult === true, 'authenticate should return true');

  // Test: fetchSessions returns at least 10 sessions
  const sessions = await scraper.fetchSessions();
  assert(Array.isArray(sessions), 'fetchSessions should return an array');
  assert(sessions.length >= 10, `fetchSessions should return at least 10 sessions, got ${sessions.length}`);

  // Test: each session has required fields
  for (const session of sessions) {
    assert(typeof session.title === 'string' && session.title.length > 0, 'session must have a title');
    assert(typeof session.description === 'string' && session.description.length > 0, 'session must have a description');
    assert(typeof session.instructor === 'string' && session.instructor.length > 0, 'session must have an instructor');
    assert(session.date instanceof Date, 'session must have a date');
    assert(typeof session.totalSeats === 'number', 'session must have totalSeats');
    assert(typeof session.availableSeats === 'number', 'session must have availableSeats');
    assert(typeof session.region === 'string', 'session must have a region');
    assert(typeof session.category === 'string', 'session must have a category');
    assert(typeof session.enrollmentLink === 'string', 'session must have an enrollmentLink');
  }

  // Test: parseSessionDetails extracts data correctly
  const rawSession = {
    title: 'Test Session',
    desc: 'A description',
    inst: 'John Doe',
    dt: '2026-06-15',
    total: 30,
    avail: 15,
    reg: 'APAC',
    cat: 'TPIL',
    link: 'https://learn.salesforce.com/enroll/123',
  };
  const parsed = scraper.parseSessionDetails(rawSession);
  assert(parsed.title === 'Test Session', 'parseSessionDetails should extract title');
  assert(parsed.instructor === 'John Doe', 'parseSessionDetails should extract instructor');
  assert(parsed.availableSeats === 15, 'parseSessionDetails should extract availableSeats');

  // Test: 2 sessions are fully booked
  const fullyBooked = sessions.filter((s) => s.availableSeats === 0);
  assert(fullyBooked.length >= 2, `Should have at least 2 fully booked sessions, got ${fullyBooked.length}`);

  // Test: 8 sessions have available seats
  const withSeats = sessions.filter((s) => s.availableSeats > 0);
  assert(withSeats.length >= 8, `Should have at least 8 sessions with seats, got ${withSeats.length}`);

  console.log('All scraper tests passed!');
}

async function testFilters() {
  const scraper = new LearnPlusScraper({
    username: 'demo@example.com',
    password: 'demo123',
    url: 'https://learn.salesforce.com',
  });
  const sessions = await scraper.fetchSessions();

  // Test: filterAPACSessions returns only APAC sessions
  const apacSessions = filterAPACSessions(sessions);
  assert(Array.isArray(apacSessions), 'filterAPACSessions should return an array');
  assert(apacSessions.length > 0, 'Should have at least one APAC session');
  for (const s of apacSessions) {
    assert(s.region === 'APAC', `APAC filter returned non-APAC session: ${s.region}`);
  }

  // Test: filterTPILSessions returns only TPIL sessions
  const tpilSessions = filterTPILSessions(sessions);
  assert(Array.isArray(tpilSessions), 'filterTPILSessions should return an array');
  assert(tpilSessions.length > 0, 'Should have at least one TPIL session');
  for (const s of tpilSessions) {
    assert(s.category === 'TPIL', `TPIL filter returned non-TPIL session: ${s.category}`);
  }

  // Test: filterAvailableSeats returns only sessions with seats > 0
  const available = filterAvailableSeats(sessions);
  assert(Array.isArray(available), 'filterAvailableSeats should return an array');
  for (const s of available) {
    assert(s.availableSeats > 0, `filterAvailableSeats returned session with 0 seats`);
  }

  // Test: filterByDateRange returns sessions within range
  const within7Days = filterByDateRange(sessions, 7);
  assert(Array.isArray(within7Days), 'filterByDateRange should return an array');
  const now = new Date();
  const limit = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  for (const s of within7Days) {
    assert(s.date <= limit, 'filterByDateRange should only return sessions within the date range');
  }

  console.log('All filter tests passed!');
}

async function testSyncManager() {
  // Test: createSyncJob returns a job with RUNNING status
  const job = createSyncJob();
  assert(typeof job.id === 'string' && job.id.length > 0, 'createSyncJob should return an id');
  assert(job.status === 'RUNNING', 'createSyncJob should set status to RUNNING');
  assert(job.startedAt instanceof Date, 'createSyncJob should set startedAt');

  // Test: updateSyncJob updates fields
  const updated = updateSyncJob(job.id, { sessionsFound: 10 });
  assert(updated.sessionsFound === 10, 'updateSyncJob should update sessionsFound');

  // Test: completeSyncJob marks as COMPLETED
  const completed = completeSyncJob(job.id, {
    sessionsFound: 10,
    sessionsWithSeats: 8,
    sessionsCreated: 5,
    sessionsUpdated: 3,
  });
  assert(completed.status === 'COMPLETED', 'completeSyncJob should set status to COMPLETED');
  assert(completed.completedAt instanceof Date, 'completeSyncJob should set completedAt');
  assert(completed.sessionsFound === 10, 'completeSyncJob should preserve sessionsFound');
  assert(completed.sessionsCreated === 5, 'completeSyncJob should preserve sessionsCreated');

  console.log('All sync manager tests passed!');
}

async function main() {
  await testScraper();
  await testFilters();
  await testSyncManager();
  console.log('\nAll scraper module tests passed!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
