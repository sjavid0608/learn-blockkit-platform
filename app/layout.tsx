import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Learn++ Block Kit Platform',
  description: 'Slack BlockKit Learning and Automation Platform',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        {children}
      </body>
    </html>
  );
}
