import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Cyrus Josh Layug — Full-stack developer',
  description: 'Selected web and mobile projects by Cyrus Josh Layug, a fourth-year Information Technology student in Pampanga, Philippines.',
  icons: { icon: '/monogram.png' },
  openGraph: {
    title: 'Cyrus Josh Layug — Developer portfolio',
    description: 'Project recordings, source code, and a résumé.',
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
