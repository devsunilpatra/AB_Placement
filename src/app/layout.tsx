import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ChatBot } from '@/components/ai/ChatBot';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: {
    default: 'Pathfinder Jobs Bhubaneswar | Your Gateway to Career Excellence',
    template: '%s | Pathfinder Jobs Bhubaneswar'
  },
  description: 'Connecting job seekers with top employers in Bhubaneswar. Expert recruitment services, career counseling, and interview coaching in Odisha.',
  keywords: ['Jobs in Bhubaneswar', 'Recruitment Consultancy Odisha', 'IT Jobs Bhubaneswar', 'Banking Jobs Odisha', 'Career Counseling Bhubaneswar', 'Resume Building Services'],
  authors: [{ name: 'Pathfinder Jobs Team' }],
  creator: 'Pathfinder Jobs',
  publisher: 'Pathfinder Jobs Bhubaneswar',
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://pathfinderjobs.in',
    siteName: 'Pathfinder Jobs Bhubaneswar',
    title: 'Pathfinder Jobs Bhubaneswar | Your Gateway to Career Excellence',
    description: 'Bhubaneswar\'s trusted recruitment partner. Connecting talent with opportunity since 2015.',
    images: [
      {
        url: 'https://picsum.photos/seed/pathfinder-og/1200/630',
        width: 1200,
        height: 630,
        alt: 'Pathfinder Jobs Bhubaneswar',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pathfinder Jobs Bhubaneswar | Your Gateway to Career Excellence',
    description: 'Find your dream career in Bhubaneswar with expert guidance.',
    images: ['https://picsum.photos/seed/pathfinder-og/1200/630'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: '#4A90E2',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <ChatBot />
        <Toaster />
      </body>
    </html>
  );
}
