'use client'

import { useRouter } from 'next/navigation'
import { Check, Sparkles, Zap } from 'lucide-react'
import { useTheme } from '@/components/theme-provider'
import { Moon, Sun } from 'lucide-react'

export default function Pricing() {
  const router = useRouter()
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="min-h-screen aurora-bg">
      <header className="sticky top-0 z-50 glass border-b border-border">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white">
              <Sparkles className="h-5 w-5" />
            </div>
            <span className="text-lg font-bold tracking-tight">The Alignment Lab</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="rounded-lg p-2 text-muted transition-colors hover:bg-surface-3 hover:text-foreground"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <button
              onClick={() => router.push('/')}
              className="rounded-lg border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-surface-3"
            >
              Back
            </button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="text-center">
          <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Simple <span className="gradient-text">Pricing</span>
          </h1>
          <p className="mx-auto max-w-xl text-lg text-muted">
            Start free, upgrade for unlimited access. Your subscription supports the original creators.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Free Tier */}
          <div className="rounded-2xl border border-border bg-surface-1 p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold">Free</h2>
              <p className="mt-2 text-muted">Get a taste of what's possible.</p>
            </div>
            <div className="mb-6">
              <span className="text-4xl font-bold">$0</span>
              <span className="text-muted">/month</span>
            </div>
            <ul className="space-y-3">
              {[
                '3 messages per assistant',
                'Access to all 9 personas',
                'Standard response speed',
                'Web interface',
              ].map((feature) => (
                <li key={feature} className="flex items-center gap-2">
                  <Check className="h-5 w-5 text-brand" />
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => router.push('/')}
              className="mt-8 w-full rounded-xl border border-border py-3 font-medium transition-colors hover:bg-surface-3"
            >
              Get Started
            </button>
          </div>

          {/* Pro Tier */}
          <div className="relative rounded-2xl border-2 border-brand bg-surface-1 p-8">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand px-3 py-1 text-xs font-medium text-white">
              Most Popular
            </div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold">Pro</h2>
              <p className="mt-2 text-muted">Unlimited access to everything.</p>
            </div>
            <div className="mb-6">
              <span className="text-4xl font-bold">$19</span>
              <span className="text-muted">/month</span>
            </div>
            <ul className="space-y-3">
              {[
                'Unlimited messages',
                'Access to all 9 personas',
                'Priority response speed',
                'File uploads (images, PDFs)',
                'Conversation history',
                'Supports the original creators',
              ].map((feature) => (
                <li key={feature} className="flex items-center gap-2">
                  <Check className="h-5 w-5 text-brand" />
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => router.push('/account?plan=pro')}
              className="mt-8 w-full rounded-xl bg-brand py-3 font-medium text-white transition-all hover:bg-brand-dark hover:shadow-lg hover:shadow-brand/25"
            >
              Upgrade to Pro
            </button>
          </div>
        </div>

        <p className="mt-12 text-center text-sm text-muted">
          Pro subscriptions are billed at a slightly higher rate to support ongoing development.
          A portion goes directly to the original creators.
        </p>
      </section>
    </div>
  )
}
