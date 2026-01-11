import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ApexGuard MT4 Expert Advisor',
  description: 'Download a risk-aware MT4 expert advisor engineered for disciplined daily returns.'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-50">{children}</body>
    </html>
  );
}
