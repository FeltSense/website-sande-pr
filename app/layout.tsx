import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SANDE Propiedades',
  description: 'Tu inmobiliaria de confianza en Buenos Aires con más de 112 clientes satisfechos y 4.7 estrellas de calificación',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
