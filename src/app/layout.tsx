import type { Metadata } from 'next';
import { Noto_Sans_Bengali } from 'next/font/google';
import './globals.css';
import GlobalActivityTracker from '@/components/shared/GlobalActivityTracker';
import GlobalFocusProvider from '@/components/shared/GlobalFocusProvider';

const notoBengali = Noto_Sans_Bengali({
  subsets: ['bengali'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-bengali',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Study Tracker — স্টাডি প্ল্যানার ও কোচিং সিস্টেম',
  description: 'অফলাইন-ফার্স্ট স্টাডি ট্র্যাকার, কানবান, ফোকাস মোড ও শিক্ষক মূল্যায়ন সিস্টেম',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn" data-theme="calm" className={notoBengali.variable}>
      <body>
        <GlobalActivityTracker />
        <GlobalFocusProvider>{children}</GlobalFocusProvider>
      </body>
    </html>
  );
}