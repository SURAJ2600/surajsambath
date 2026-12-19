import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

const siteUrl = 'https://surajsambath.com/'

// Structured data: a "Person" card that Google and AI tools can read.
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Suraj Sambath Kumar',
  jobTitle: 'Senior Android Engineer',
  url: siteUrl,
  image: `${siteUrl}profile.jpg`,
  address: { '@type': 'PostalAddress', addressRegion: 'Kerala', addressCountry: 'IN' },
  knowsAbout: ['Android', 'Kotlin', 'Jetpack Compose', 'ExoPlayer / Media3', 'Mobile performance', 'Next.js'],
  sameAs: [
    'https://github.com/SURAJ2600',
    'https://linkedin.com/in/surajsambath',
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Suraj Sambath Kumar — Senior Android Engineer',
  description:
    'Senior Android engineer with 10 years of Kotlin. Led the mobile platform team at Mindvalley: media playback, 99.6% crash-free sessions, 30% faster cold start.',
  authors: [{ name: 'Suraj Sambath Kumar' }],
  // Canonical: tells Google the "main" address, since the same site also lives on
  // github.io and vercel.app. Avoids being treated as duplicate content.
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Suraj Sambath Kumar — Senior Android Engineer',
    description:
      'Platform architecture, media systems, and performance engineering for large-scale mobile apps.',
    type: 'website',
    url: siteUrl,
    images: [{ url: 'profile.jpg', width: 512, height: 512, alt: 'Suraj Sambath Kumar' }],
  },
  twitter: { card: 'summary' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  )
}
