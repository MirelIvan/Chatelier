import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { default: 'Chatelier — Art In Human Form', template: '%s | Chatelier' },
  description: 'Studio de dans din București. Clase pentru adulți, copii și coregrafie pentru nuntă.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
