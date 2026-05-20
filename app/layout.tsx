import type { Metadata } from 'next';
import './globals.css';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: 'Learn++ Block Kit Platform',
  description: 'Salesforce Learn++ Slack BlockKit Learning and Automation Platform',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#00396B" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const theme = localStorage.getItem('theme-preference');
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body style={{ margin: 0, padding: 0, fontFamily: '"Salesforce Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif', color: 'var(--sf-text-primary)', backgroundColor: 'var(--sf-background)' }}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
