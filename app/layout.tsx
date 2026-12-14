import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://cyrusjosh-portfolio.vercel.app'),
  title: 'Cyrus Josh Layug — Full-stack developer',
  description: 'Selected web and mobile projects by Cyrus Josh Layug, a fourth-year Information Technology student in Pampanga, Philippines.',
  icons: { icon: '/monogram.png' },
  openGraph: {
    title: 'Cyrus Josh Layug — Developer portfolio',
    description: 'Full-stack web and mobile projects you can try, including the ParishLink capstone. ITS certified in Cloud Computing, Database and Cybersecurity.',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Cyrus Josh Layug, full-stack web and mobile developer' }],
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
