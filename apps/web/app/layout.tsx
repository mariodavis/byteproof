export const metadata = {
  title: 'Byteproof',
  description: 'Trust workflow for proof-of-work verification',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
