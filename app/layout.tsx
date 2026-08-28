import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = {
  title:'SaralDrive — Your learner licence, made simpler',
  description:'A guided learner licence application prototype.',
  icons: { icon: '/favicon.ico', apple: '/apple-touch-icon.png' },
  manifest: '/favicon_io/site.webmanifest',
};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body className="grain">{children}</body></html>}
