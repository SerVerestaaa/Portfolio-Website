import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ThemeProvider } from '@/components/ThemeProvider';
import AnimatedBackground from '@/components/AnimatedBackground';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'JC Camacho | Computer Engineer & Systems Integrator',
  description: 'Personal portfolio and technical case studies of JC Camacho (BSCpE). Embedded systems, computer vision, robotics, AI/ML, and full-stack web development.',
  keywords: [
    'JC Camacho',
    'Computer Engineer',
    'BSCpE',
    'Embedded Systems',
    'Raspberry Pi',
    'aNAILytics',
    'Computer Vision',
    'TensorFlow Lite',
    'Arduino',
    'Hardware Software Integration',
    'Full Stack Web Developer'
  ],
  authors: [{ name: 'JC Camacho' }],
  creator: 'JC Camacho',
  metadataBase: new URL('https://jccamacho-cpe.vercel.app'),
  openGraph: {
    title: 'JC Camacho | Computer Engineer Portfolio',
    description: 'Engineering the bridge between hardware, software, and intelligent systems.',
    url: 'https://jccamacho-cpe.vercel.app',
    siteName: 'JC Camacho Computer Engineering Lab',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JC Camacho | Computer Engineer',
    description: 'Computer Engineering portfolio showcasing robotics, computer vision, and embedded systems.',
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark scroll-smooth ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased min-h-screen flex flex-col selection:bg-[#A855F7] selection:text-white transition-colors duration-300">
        <ThemeProvider>
          {/* Animated Canvas Constellation Background across ALL pages */}
          <AnimatedBackground />

          {/* Navigation */}
          <Suspense fallback={<div className="h-20" />}>
            <Navbar />
          </Suspense>

          {/* Main Content Area */}
          <main className="flex-1 pt-20 relative z-10">
            {children}
          </main>

          {/* Footer */}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
