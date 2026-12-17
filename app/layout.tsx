import { ClerkProvider } from '@clerk/nextjs'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { TooltipProvider } from '@/components/ui/tooltip'
import { ThemeApplier } from '@/components/shared/theme-applier'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  metadataBase: new URL(
    (process.env.SITE_URL || 'https://lumynflow.co.ke').replace(/\/$/, ''),
  ),
  title: {
    default: 'Workflow automation and operations for teams | Lumyn Flow',
    template: '%s | Lumyn Flow',
  },
  description:
    'Lumyn Flow brings requests, approvals, tasks and customer records into one workspace so teams can automate operations and deliver without manual follow-up.',
  applicationName: 'Lumyn Flow',
  generator: 'Lumyn Technologies',
  keywords: [
    'workflow automation',
    'business operations',
    'approvals',
    'task management',
    'form builder',
    'team collaboration',
  ],
  category: 'productivity',
  authors: [{ name: 'Lumyn Technologies' }],
  creator: 'Lumyn Technologies',
  publisher: 'Lumyn Technologies',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'Lumyn Flow',
    title: 'Lumyn Flow | Workflow automation and operations for teams',
    description:
      'One workspace for requests, approvals, tasks and customers. Automate your operations and scale delivery.',
    url: '/',
    images: [
      {
        url: '/og.svg',
        width: 1200,
        height: 630,
        alt: 'Lumyn Flow',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lumyn Flow | Workflow automation and operations for teams',
    description:
      'Lumyn Flow | Workflow automation and operations for teams',
    images: ['/og.svg'],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-32x32.png', sizes: '32x32' },
      { url: '/icon-16x16.png', sizes: '16x16' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f5f5f8' },
    { media: '(prefers-color-scheme: dark)', color: '#16161f' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <ClerkProvider>
      <html
        lang="en"
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} bg-background`}
      >
        <body className="font-sans antialiased" suppressHydrationWarning>
          <ThemeApplier />
          <TooltipProvider>{children}</TooltipProvider>
        </body>
      </html>
    </ClerkProvider>
  )
}
