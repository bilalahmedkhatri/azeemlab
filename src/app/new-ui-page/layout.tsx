import type { Metadata } from 'next';
import { AgencyThemeProvider } from '@/theme/AgencyThemeProvider';

export const metadata: Metadata = {
  title: 'AzeemLab — Landing page preview',
  description: 'An alternate AzeemLab landing page design preview.',
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default function NewUiLayout({ children }: { children: React.ReactNode }) {
  return <AgencyThemeProvider>{children}</AgencyThemeProvider>;
}
