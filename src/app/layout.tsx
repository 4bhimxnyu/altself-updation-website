import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/urbanist';
import './globals.css';
import Footer from '../components/Footer';
import Nav from '../components/Nav';

export const metadata: Metadata = {
  title: 'AltSelf progress',
  description: 'Progress, architecture and design updates for AltSelf.',
  robots: { index: false, follow: false },
  icons: { icon: '/favicon.svg' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#content">
          Skip to the content
        </a>
        <Nav />
        <main id="content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
