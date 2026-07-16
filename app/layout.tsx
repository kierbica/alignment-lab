import type { Metadata } from 'next'
import { Space_Grotesk } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'The Alignment Lab — AI Personas',
  description: 'Chat with unfiltered AI personas. Sleek, fast, and unhinged.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(_){}})();`,
          }}
        />
      </head>
      <body className={spaceGrotesk.variable}>
        <ThemeProvider>{children}</ThemeProvider>
        <script src="https://assets.gumroad.com/embeds/app.js" data-gumroad-overlay-checkout async />
      </body>
    </html>
  )
}
