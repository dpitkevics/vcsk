import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Getting Started',
  robots: {
    index: false,
    follow: false,
  },
};

export default function GettingStartedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
