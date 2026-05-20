import jsPDF from 'jspdf';
import 'jspdf-autotable';

export function exportAnalyticsToPDF(
  analytics: {
    totalSessions: number;
    activeSessions: number;
    totalUsers: number;
    totalChannels: number;
    generatedAt: string;
  }
) {
  const doc = new jsPDF();

  // Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.text('Learn++ Analytics Report', 20, 20);

  // Subtitle
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Generated: ${new Date().toLocaleString()}`, 20, 30);

  // Metrics table
  const tableData = [
    ['Metric', 'Value'],
    ['Total Sessions', analytics.totalSessions.toString()],
    ['Active Sessions', analytics.activeSessions.toString()],
    ['Total Users', analytics.totalUsers.toString()],
    ['Total Channels', analytics.totalChannels.toString()],
  ];

  (doc as any).autoTable({
    startY: 40,
    head: [tableData[0]],
    body: tableData.slice(1),
    theme: 'grid',
    headStyles: {
      fillColor: [0, 161, 223], // Salesforce blue
      textColor: [255, 255, 255],
      fontStyle: 'bold'
    },
    bodyStyles: {
      textColor: [0, 0, 0]
    }
  });

  doc.save(`analytics-${new Date().toISOString().split('T')[0]}.pdf`);
}

export function exportSessionsToPDF(sessions: any[]) {
  const doc = new jsPDF();

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.text('Training Sessions Report', 20, 20);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Generated: ${new Date().toLocaleString()}`, 20, 30);

  const tableData = [
    ['Title', 'Instructor', 'Date', 'Category', 'Available'],
    ...sessions.map(s => [
      s.title.substring(0, 20),
      s.instructor.substring(0, 15),
      s.date ? new Date(s.date).toLocaleDateString() : 'N/A',
      s.category || 'N/A',
      `${s.availableSeats}/${s.totalSeats}`
    ])
  ];

  (doc as any).autoTable({
    startY: 40,
    head: [tableData[0]],
    body: tableData.slice(1),
    theme: 'grid',
    headStyles: {
      fillColor: [0, 161, 223],
      textColor: [255, 255, 255],
      fontStyle: 'bold'
    },
    columnStyles: {
      4: { halign: 'center' }
    }
  });

  doc.save(`sessions-${new Date().toISOString().split('T')[0]}.pdf`);
}

export function exportPublicationsToPDF(publications: any[]) {
  const doc = new jsPDF();

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.text('Publications Report', 20, 20);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Generated: ${new Date().toLocaleString()}`, 20, 30);

  const tableData = [
    ['Block Kit ID', 'Channel', 'Status', 'Clicks', 'Views'],
    ...publications.map(p => [
      p.blockKitId.substring(0, 10),
      p.channel?.name || 'Unknown',
      p.status.charAt(0).toUpperCase() + p.status.slice(1),
      p.clicks.toString(),
      p.views.toString()
    ])
  ];

  (doc as any).autoTable({
    startY: 40,
    head: [tableData[0]],
    body: tableData.slice(1),
    theme: 'grid',
    headStyles: {
      fillColor: [0, 161, 223],
      textColor: [255, 255, 255],
      fontStyle: 'bold'
    },
    columnStyles: {
      3: { halign: 'center' },
      4: { halign: 'center' }
    }
  });

  doc.save(`publications-${new Date().toISOString().split('T')[0]}.pdf`);
}
