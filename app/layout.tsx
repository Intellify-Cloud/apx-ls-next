import './globals.css'
import type { Metadata } from 'next'
import { JetBrains_Mono } from 'next/font/google'
import localFont from 'next/font/local'
import Script from 'next/script'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import JsonLd from '../components/JsonLd'

// Brand fonts (ALS brand pack): Jost for body/UI, URW Bookman for headings
const jost = localFont({
  src: [
    { path: './fonts/Jost-300-Light.ttf', weight: '300', style: 'normal' },
    { path: './fonts/Jost-300-LightItalic.ttf', weight: '300', style: 'italic' },
    { path: './fonts/Jost-500-Medium.ttf', weight: '500', style: 'normal' },
    { path: './fonts/Jost-500-MediumItalic.ttf', weight: '500', style: 'italic' },
    { path: './fonts/Jost-700-Bold.ttf', weight: '700', style: 'normal' },
    { path: './fonts/Jost-700-BoldItalic.ttf', weight: '700', style: 'italic' },
  ],
  variable: '--font-jost',
  display: 'swap',
})

const bookman = localFont({
  src: [
    { path: './fonts/URWBookman-Light.ttf', weight: '300', style: 'normal' },
    { path: './fonts/URWBookman-LightItalic.ttf', weight: '300', style: 'italic' },
    { path: './fonts/URWBookman-Demi.ttf', weight: '600', style: 'normal' },
    { path: './fonts/URWBookman-DemiItalic.ttf', weight: '600', style: 'italic' },
  ],
  variable: '--font-bookman',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

// Replace GA_MEASUREMENT_ID with your actual Google Analytics 4 ID (e.g. G-XXXXXXXXXX)
const GA_MEASUREMENT_ID = 'GA_MEASUREMENT_ID'

export const metadata: Metadata = {
  title: {
    default: 'Apex Leadership Specialists',
    template: '%s | Apex Leadership Specialists',
  },
  description: 'Apex Leadership Specialists is a people development consultancy that works with individuals and teams to help them understand and achieve their true potential.',
  keywords: ['leadership development', 'team building', 'people development', 'executive coaching', 'corporate training', 'South Africa'],
  authors: [{ name: 'Apex Leadership Specialists' }],
  creator: 'Apex Leadership Specialists',
  publisher: 'Apex Leadership Specialists',
  metadataBase: new URL('https://apexleadership.co.za'),
  openGraph: {
    type: 'website',
    locale: 'en_ZA',
    url: 'https://apexleadership.co.za',
    siteName: 'Apex Leadership Specialists',
    title: 'Apex Leadership Specialists - People Development Consultancy',
    description: 'Apex Leadership Specialists is a people development consultancy that works with individuals and teams to help them understand and achieve their true potential.',
    images: [
      {
        url: '/assets/social/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Apex Leadership Specialists',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Apex Leadership Specialists - People Development Consultancy',
    description: 'Apex Leadership Specialists is a people development consultancy that works with individuals and teams to help them understand and achieve their true potential.',
    images: ['/assets/social/og-image.jpg'],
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
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/icon.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: '/apple-touch-icon.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${jost.variable} ${bookman.variable} ${jetbrainsMono.variable}`}>
      <body suppressHydrationWarning>
        <JsonLd />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#f78d1e] focus:text-[#0c2a49] focus:text-[16px] focus:leading-[24px] focus:rounded-[12px] focus:font-medium"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
      </body>
    </html>
  )
}


