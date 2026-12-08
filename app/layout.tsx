import type React from 'react';
import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import '@/styles/globals.css';
import { LanguageProvider } from '@/context/language-context';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/toaster';
import WhatsAppButton from '@/components/whatsapp-button';

// Configuración de fuentes optimizada
const schibsted = localFont({
  src: [
    { path: './fonts/schibsted-grotesk-latin-400-normal.woff2', weight: '400' },
    { path: './fonts/schibsted-grotesk-latin-700-normal.woff2', weight: '700' },
  ],
  variable: '--font-sans',
  display: 'swap',
});

const plexMono = localFont({
  src: './fonts/ibm-plex-mono-latin-400-normal.woff2',
  weight: '400',
  variable: '--font-mono',
  display: 'swap',
});

// Metadatos SEO mejorados
export const metadata: Metadata = {
  metadataBase: new URL('https://deshcodelab.com'),
  title: {
    default: 'Kalashnikov Bello | Data Analyst & FullStack Developer',
    template: '%s | DeshCode Lab',
  },
  description:
    'Portfolio profesional de Kalashnikov Bello, especialista en análisis de datos, desarrollo FullStack y soluciones de Business Intelligence. Transformando datos en insights accionables.',
  keywords: [
    'Dashboards',
    'Wordpress',
    'Data Analyst',
    'Python',
    'Virtual Assistance',
    'SEO',
    'United States',
    'Canada',
    'Caribe',
    'Sudamerica',
    'España',
    'FullStack Developer',
  ],
  authors: [{ name: 'Kalashnikov Bello' }],
  creator: 'Kalashnikov Bello',
  publisher: 'DeshCode Lab',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://deshcodelab.com',
    siteName: 'DeshCode Lab',
    title: 'Kalashnikov Bello | Data Analyst & FullStack Developer',
    description:
      'Portfolio profesional especializado en análisis de datos, desarrollo FullStack y soluciones de Business Intelligence.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'DeshCode Lab - Portfolio de Kalashnikov Bello',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kalashnikov Bello | Data Analyst & FullStack Developer',
    description:
      'Portfolio profesional especializado en análisis de datos, desarrollo FullStack y soluciones de Business Intelligence.',
    images: ['/og-image.jpg'],
    creator: '@kalashdev',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
  },
  alternates: {
    canonical: 'https://deshcodelab.com',
    languages: {
      'es-ES': 'https://deshcodelab.com/es',
      'en-US': 'https://deshcodelab.com/en',
    },
  },
  category: 'technology',
  classification: 'Portfolio profesional',
  other: {
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'default',
    'apple-mobile-web-app-title': 'DeshCode Lab',
  },
};

// Configuración de viewport optimizada
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8f6f1' },
    { media: '(prefers-color-scheme: dark)', color: '#191715' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      // Matches the English server render; LanguageProvider updates it on the client.
      lang="en"
      suppressHydrationWarning
      className={`${schibsted.variable} ${plexMono.variable} scroll-smooth`}
    >
      <head>
        {/* Manifest para PWA */}
        <link rel="manifest" href="/manifest.json" />
        
        {/* Favicons optimizados */}
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/android-chrome-192x192.png" />
        <link rel="icon" type="image/png" sizes="512x512" href="/android-chrome-512x512.png" />
        
        {/* Meta tags adicionales */}
        <meta name="application-name" content="DeshCode Lab" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="DeshCode Lab" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-TileColor" content="#f8f6f1" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
      </head>
      <body suppressHydrationWarning
        className="min-h-screen flex flex-col antialiased bg-background text-foreground"
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            <main className="flex-1 flex flex-col" role="main">
              {children}
            </main>
            <WhatsAppButton />
            <Toaster />
          </LanguageProvider>
        </ThemeProvider>
        
        {/* Structured Data para SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Kalashnikov Bello',
              jobTitle: 'Data Analyst & FullStack Developer',
              description:
                'Especialista en análisis de datos, desarrollo FullStack y soluciones de Business Intelligence',
              url: 'https://deshcodelab.com',
              sameAs: [
                'https://github.com/kalashdev',
                'https://linkedin.com/in/kalashnikov-bello',
              ],
              worksFor: {
                '@type': 'Organization',
                name: 'DeshCode Lab',
              },
              knowsAbout: [
                'Data Analysis',
                'FullStack Development',
                'Business Intelligence',
                'Web Development',
                'Data Visualization',
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
