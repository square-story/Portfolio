import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Header } from './header'
import { ThemeProvider } from 'next-themes'
import { WEBSITE_URL } from '@/lib/constants'
import { ThemeColorSync } from '@/components/theme-color-sync'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'

const DEFAULT_OG_IMAGE = '/og?title=Full%20Stack%20Developer'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(WEBSITE_URL),
  title: {
    default: 'Mohammed Sadik — Full Stack Developer',
    template: '%s | Mohammed Sadik',
  },
  description:
    'Mohammed Sadik builds web applications and AI features. Available immediately for full-stack and backend roles, with a preference for remote work.',
  authors: [{ name: 'Mohammed Sadik', url: WEBSITE_URL }],
  creator: 'Mohammed Sadik',
  openGraph: {
    type: 'website',
    siteName: 'Mohammed Sadik',
    locale: 'en_US',
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@sadikbuilds',
    images: [DEFAULT_OG_IMAGE],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className="bg-white text-zinc-900 font-sans antialiased dark:bg-zinc-950 dark:text-zinc-50"
      >
        <ThemeProvider
          enableSystem={true}
          attribute="class"
          storageKey="theme"
          defaultTheme="system"
        >
          <ThemeColorSync />
          <div className="flex min-h-screen w-full flex-col">
            <div className="relative mx-auto w-full max-w-[640px] flex-1 px-6 pb-12 pt-12 sm:pb-16 sm:pt-16">
              <a
                href="#main-content"
                className="sr-only absolute left-4 top-2 z-50 rounded-md bg-background px-3 py-2 text-sm text-foreground shadow focus:not-sr-only focus:outline-2 focus:outline-offset-2"
              >
                Skip to content
              </a>
              <Header />
              <main id="main-content" tabIndex={-1} className="focus-visible:outline-2 focus-visible:outline-offset-4">
                {children}
              </main>
            </div>
          </div>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
