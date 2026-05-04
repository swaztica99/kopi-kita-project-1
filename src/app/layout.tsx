import Navbar from '@/app/components/Navbar';
import Footer from './components/Footer';
import './globals.css';

export const metadata = {
  title: 'Kafe Kita',
  description: 'Nikmati Kopi Terbaik',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      {/* 1. Konten HARUS dibungkus di dalam <body> */}
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}