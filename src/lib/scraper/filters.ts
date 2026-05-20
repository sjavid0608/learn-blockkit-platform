import { SessionData } from './learnplus-scraper';

export function filterAPACSessions(sessions: SessionData[]): SessionData[] {
  return sessions.filter((s) => s.region === 'APAC');
}

export function filterTPILSessions(sessions: SessionData[]): SessionData[] {
  return sessions.filter((s) => s.category === 'TPIL');
}

export function filterAvailableSeats(sessions: SessionData[]): SessionData[] {
  return sessions.filter((s) => s.availableSeats > 0);
}

export function filterByDateRange(sessions: SessionData[], days: number): SessionData[] {
  const now = new Date();
  const limit = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
  return sessions.filter((s) => s.date >= now && s.date <= limit);
}
