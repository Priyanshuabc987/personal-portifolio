import type {Metadata} from 'next';
import './globals.css';
import { Navbar } from '@/components/sections/navbar';

export const metadata: Metadata = {
  title: 'Preplinc Systems | Global High-Performance Web, AI & Automation',
  description: 'Premium web development, mobile apps, and WhatsApp AI automation for startups worldwide. Engineered by IIT graduates led by Priyanshu Jayswal. Solving complex business queries automatically.',
  keywords: [
    'Web Development Bangalore', 'AI Automation Mumbai', 'WhatsApp Bot Developer London', 
    'Next.js Developer San Francisco', 'Preplinc Systems', 'Priyanshu Jayswal', 
    'Automated WhatsApp Menus', 'AI Business Agents', 'Custom SaaS Builder'
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased selection:bg-primary/30 selection:text-primary-foreground bg-background text-foreground overflow-x-hidden w-full">
        <Navbar />
        <div className="relative flex flex-col min-h-screen overflow-x-hidden w-full">
          {children}
        </div>
      </body>
    </html>
  );
}
