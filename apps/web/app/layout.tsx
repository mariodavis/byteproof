import type { ReactNode } from 'react';

export const metadata = {
  title: 'Byteproof',
  description: 'Trust workflow for proof-of-work verification',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
