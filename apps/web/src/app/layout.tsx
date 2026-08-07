import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';
import AppProviders from '@/components/AppProviders';

export const metadata: Metadata = {
  title: 'Ethio Gebeya | Ethiopia Multi-Vendor Marketplace Platform',
  description:
    'Enterprise e-commerce platform for Ethiopia connecting buyers, Merkato merchants, and regional producers with instant Telebirr & Chapa checkout.',
  keywords: [
    'Ethio Gebeya',
    'Ethiopia E-commerce',
    'Merkato online',
    'Telebirr payment',
    'Chapa payment',
    'Habesha kemis online',
    'Ethiopian coffee buy',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col justify-between antialiased">
        <AppProviders>
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
