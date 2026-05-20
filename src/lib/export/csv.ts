import Papa from 'papaparse';

export function exportToCSV(
  data: Record<string, any>[],
  filename: string = 'export.csv'
) {
  try {
    const csv = Papa.unparse(data);
    const element = document.createElement('a');
    element.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv);
    element.download = filename;
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  } catch (error) {
    console.error('CSV export error:', error);
    throw error;
  }
}

export function exportAnalyticsToCSV(
  analytics: {
    totalSessions: number;
    activeSessions: number;
    totalUsers: number;
    totalChannels: number;
    generatedAt: string;
  }
) {
  const data = [
    { metric: 'Total Sessions', value: analytics.totalSessions },
    { metric: 'Active Sessions', value: analytics.activeSessions },
    { metric: 'Total Users', value: analytics.totalUsers },
    { metric: 'Total Channels', value: analytics.totalChannels },
    { metric: 'Generated At', value: analytics.generatedAt }
  ];

  exportToCSV(data, `analytics-${new Date().toISOString().split('T')[0]}.csv`);
}

export function exportSessionsToCSV(sessions: any[]) {
  const data = sessions.map(s => ({
    Title: s.title,
    Instructor: s.instructor,
    Date: s.date ? new Date(s.date).toLocaleDateString() : '',
    Time: s.time || '',
    'Available Seats': s.availableSeats,
    'Total Seats': s.totalSeats,
    Category: s.category || '',
    Tags: Array.isArray(s.tags) ? s.tags.join(';') : ''
  }));

  exportToCSV(data, `sessions-${new Date().toISOString().split('T')[0]}.csv`);
}

export function exportPublicationsToCSV(publications: any[]) {
  const data = publications.map(p => ({
    'Block Kit ID': p.blockKitId,
    Channel: p.channel?.name || '',
    Status: p.status,
    'Published At': p.publishedAt ? new Date(p.publishedAt).toLocaleString() : '',
    Clicks: p.clicks,
    Views: p.views
  }));

  exportToCSV(data, `publications-${new Date().toISOString().split('T')[0]}.csv`);
}
