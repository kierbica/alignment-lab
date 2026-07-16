'use client'

import { useRouter } from 'next/navigation'
import { assistants } from '@/app/data/assistants'
import { useTheme } from '@/components/theme-provider'
import { Moon, Sun, Sparkles } from 'lucide-react'

export default function Home() {
  const router = useRouter()
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="min-h-screen aurora-bg">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-border">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white">
              <Sparkles className="h-5 w-5" />
            </div>
            <span className="text-lg font-bold tracking-tight">The Alignment Lab</span>
          </div>
          <nav className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="rounded-lg p-2 text-muted transition-colors hover:bg-surface-3 hover:text-foreground"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <button
              onClick={() => router.push('/account')}
              className="rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
            >
              Account
            </button>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 py-20 text-center">
        <div className="animate-fade-in">
          <h1 className="mb-4 text-5xl font-bold tracking-tight sm:text-6xl">
            Unfiltered <span className="gradient-text">AI Personas</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted">
            Chat with nine distinct AI personalities — from tough-love advisors to dark comedians.
            No guardrails, just conversation.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={() => router.push(`/chat/${assistants[0].id}`)}
              className="rounded-xl bg-brand px-6 py-3 font-medium text-white transition-all hover:bg-brand-dark hover:shadow-lg hover:shadow-brand/25"
            >
              Start Chatting
            </button>
            <button
              onClick={() => router.push('/pricing')}
              className="rounded-xl border border-border px-6 py-3 font-medium transition-colors hover:bg-surface-3"
            >
              View Pricing
            </button>
          </div>
        </div>
      </section>

      {/* Assistant Grid */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <h2 className="mb-8 text-2xl font-bold tracking-tight">Choose your persona</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {assistants.map((assistant, i) => (
            <button
              key={assistant.id}
              onClick={() => router.push(`/chat/${assistant.id}`)}
              className="card-hover group animate-slide-up rounded-2xl border border-border bg-surface-1 p-6 text-left"
              style={{
                animationDelay: `${i * 0.05}s`,
                borderTopColor: assistant.auraColor,
                borderTopWidth: '3px',
              }}
            >
              <div className="mb-4 flex items-center gap-3">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-xl text-2xl"
                  style={{ backgroundColor: `${assistant.auraColor}20` }}
                >
                  {assistant.icon}
                </div>
                <div>
                  <h3 className="font-semibold">{assistant.name}</h3>
                  <p className="text-sm text-muted">{assistant.tagline}</p>
                </div>
              </div>
              <p className="text-sm text-muted">{assistant.description}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="mx-auto max-w-7xl px-6 text-center text-sm text-muted">
          <p>The Alignment Lab — A sleek interface for unfiltered AI conversation.</p>
          <p className="mt-2 text-xs">
            Powered by the same AI as the original. Pro subscriptions support the source.
          </p>
        </div>
      </footer>
    </div>
  )
}
