import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Samiti Portal',
  robots: { index: false, follow: false },
};

export default function SamitiPortalLayout({ children }: { children: React.ReactNode }) {
  return children;
}
