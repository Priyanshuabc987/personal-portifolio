
import type {Metadata} from 'next';
import './globals.css';
import { Navbar } from '@/components/sections/navbar';

export const metadata: Metadata = {
  title: 'Preplinc | High-Performance Web, AI & Automation by IIT Engineers',
  description: 'Top-tier web development, mobile apps, and AI automation in Bangalore, Mumbai, and Delhi. Engineered by Priyanshu Jayswal and team for high-growth startups.',
  keywords: ['Web Development Bangalore', 'AI Automation Mumbai', 'WhatsApp Bot Developer India', 'Next.js Developer Bangalore', 'Preplinc', 'Priyanshu Jayswal'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased selection:bg-primary/30 selection:text-primary-foreground overflow-x-hidden">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
