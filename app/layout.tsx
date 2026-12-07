import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Afghan Future | Learn Today. Build Tomorrow.',
  description: 'A free multilingual platform connecting Afghans with education, scholarships, skills, careers and technology.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
