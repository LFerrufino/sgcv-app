import type { Metadata } from 'next';
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'SGCV | Gestión de Cartas de Venta y Ganado',
  description: 'Sistema municipal para gestionar cartas de venta, fierros, traslados de ganado y reportes institucionales.',
  openGraph: {
    title: 'SGCV | Gestión ganadera municipal, clara y segura',
    description: 'Cartas de venta, fierros, traslados y reportes en una sola plataforma.',
    images: ['/og.png'],
    locale: 'es_HN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SGCV | Gestión ganadera municipal, clara y segura',
    description: 'Cartas de venta, fierros, traslados y reportes en una sola plataforma.',
    images: ['/og.png'],
  },
};

export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="es"><body>{children}</body></html>}
