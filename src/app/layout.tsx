import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'EcoMission AI',
  description: 'A faculty-scale sustainability mission pilot with proof review.'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
