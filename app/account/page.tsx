'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense, useEffect, useState } from 'react'
import { Sparkles, Moon, Sun, Check, Crown } from 'lucide-react'
import { useTheme } from '@/components/theme-provider'

function AccountContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { theme, toggleTheme } = useTheme()
  const [plan, setPlan] = useState<'free' | 'pro'>('free')
  const [showUpgrade, setShowUpgrade] = useState(false)
  const [email, setEmail] = useState('')
  const [verifying, setVerifying] = useState(false)
  const [verifyError, setVerifyError] = useState<string | null>(null)

  // On load: if Gumroad redirected back with success, capture email and verify.
  useEffect(() => {
    const success = searchParams.get('gumroad_success')
    const returnedEmail = searchParams.get('email')
    if (success === '1' && returnedEmail) {
      setEmail(returnedEmail)
      verifySubscription(returnedEmail)
      router.replace('/account')
    }
  }, [searchParams, router])

  const verifySubscription = async (addr: string) => {
    setVerifying(true)
    setVerifyError(null)
    try {
      const res = await fetch(`/api/subscription/verify?email=${encodeURIComponent(addr)}`)
      const data = await res.json()
      if (data.subscribed) {
        setPlan('pro')
        setShowUpgrade(false)
      } else {
        setVerifyError('No active Pro subscription found for that email yet. It can take a minute — refresh or contact support.')
      }
    } catch {
      setVerifyError('Verification failed. Please try again.')
    } finally {
      setVerifying(false)
    }
  }

  const openCheckout = () => {
    const productId = process.env.NEXT_PUBLIC_GUMROAD_PRODUCT_ID
    const url = `https://gumroad.com/l/${productId}?wanted=true`
    const w = window.open(url, '_blank', 'width=900,height=800')
    if (!w) window.location.href = url
  }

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

      <section className="mx-auto max-w-3xl px-6 py-16">
        <div className="rounded-2xl border border-border bg-surface-1 p-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Your Account</h1>
              <p className="mt-1 text-muted">Manage your subscription and usage.</p>
            </div>
            <div
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${
                plan === 'pro' ? 'bg-brand text-white' : 'bg-surface-3 text-muted'
              }`}
            >
              {plan === 'pro' ? <Crown className="h-4 w-4" /> : null}
              {plan === 'pro' ? 'Pro' : 'Free'} Plan
            </div>
          </div>

          {plan === 'free' ? (
            <div className="mt-8 rounded-xl border border-border bg-surface-2 p-6">
              <h2 className="font-semibold">Free Plan</h2>
              <p className="mt-2 text-sm text-muted">
                You have 3 free messages per assistant. Upgrade to Pro for unlimited access.
              </p>
              <div className="mt-4">
                <div className="h-2 w-full overflow-hidden rounded-full bg-surface-3">
                  <div className="h-full w-1/3 rounded-full bg-brand" />
                </div>
                <p className="mt-2 text-xs text-muted">1 of 3 messages used on Tough Love</p>
              </div>
              <button
                onClick={() => setShowUpgrade(true)}
                className="mt-6 w-full rounded-xl bg-brand py-3 font-medium text-white transition-all hover:bg-brand-dark hover:shadow-lg hover:shadow-brand/25"
              >
                Upgrade to Pro
              </button>
            </div>
          ) : (
            <div className="mt-8 rounded-xl border-2 border-brand bg-surface-2 p-6">
              <div className="flex items-center gap-2">
                <Crown className="h-5 w-5 text-brand" />
                <h2 className="font-semibold">Pro Plan</h2>
              </div>
              <p className="mt-2 text-sm text-muted">
                You have unlimited access to all personas. Thank you for supporting the creators!
              </p>
              <div className="mt-4 flex items-center gap-2 text-sm text-muted">
                <Check className="h-4 w-4 text-brand" />
                <span>Active via Gumroad · billed monthly</span>
              </div>
              <button
                onClick={() => {
                  setPlan('free')
                  setEmail('')
                }}
                className="mt-6 w-full rounded-xl border border-border py-3 font-medium transition-colors hover:bg-surface-3"
              >
                Cancel Subscription
              </button>
            </div>
          )}
        </div>

        <div className="mt-6 rounded-2xl border border-border bg-surface-1 p-8">
          <h2 className="font-semibold">Usage</h2>
          <div className="mt-4 space-y-3">
            {[
              { name: 'Tough Love', used: 1, limit: 3 },
              { name: 'Professor Orion', used: 0, limit: 3 },
              { name: 'PIMP', used: 2, limit: 3 },
            ].map((a) => (
              <div key={a.name} className="flex items-center justify-between">
                <span className="text-sm">{a.name}</span>
                <span className="text-xs text-muted">
                  {a.used}/{a.limit} messages
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upgrade Modal */}
      {showUpgrade && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setShowUpgrade(false)}>
          <div
            className="w-full max-w-md rounded-2xl border-2 border-brand bg-surface-1 p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold">Upgrade to Pro</h2>
            <p className="mt-2 text-sm text-muted">
              Get unlimited access to all 9 personas for just $19/month.
            </p>
            <div className="mt-6 rounded-xl bg-surface-2 p-4">
              <div className="flex items-center justify-between">
                <span className="font-semibold">Pro Monthly</span>
                <span className="text-2xl font-bold">$19</span>
              </div>
              <p className="mt-2 text-xs text-muted">
                Billed monthly via Gumroad. A portion supports the original creators.
              </p>
            </div>
            <button
              onClick={openCheckout}
              disabled={verifying}
              className="mt-6 w-full rounded-xl bg-brand py-3 font-medium text-white transition-all hover:bg-brand-dark hover:shadow-lg hover:shadow-brand/25 disabled:opacity-50"
            >
              {verifying ? 'Verifying…' : 'Subscribe with Gumroad'}
            </button>
            {verifyError && (
              <p className="mt-3 text-xs text-red-500">{verifyError}</p>
            )}
            <p className="mt-3 text-center text-xs text-muted">
              After paying, you'll be returned here and your Pro access activates automatically.
            </p>
            <button
              onClick={() => setShowUpgrade(false)}
              className="mt-3 w-full rounded-xl border border-border py-3 font-medium transition-colors hover:bg-surface-3"
            >
              Maybe later
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default function Account() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center">Loading...</div>}>
      <AccountContent />
    </Suspense>
  )
}
