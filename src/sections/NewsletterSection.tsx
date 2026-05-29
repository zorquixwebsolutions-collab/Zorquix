import { useState } from 'react'
import { Mail } from 'lucide-react'
import { Section } from '../components/ui/Section'
import { Reveal } from '../components/ui/Reveal'
import { Button } from '../components/ui/Button'

export function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'ok'>('idle')

  return (
    <Section id="newsletter" className="relative">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-50 via-white to-white dark:from-navy-900/10 dark:via-navy-950 dark:to-navy-950" />

      <Reveal>
        <div className="surface p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400">
                NEWSLETTER
              </p>
              <h3 className="mt-2 text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                Get curated project ideas and interview tips.
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                No spam. Just high-signal updates for students and early-stage businesses.
              </p>
            </div>

            <form
              className="flex w-full max-w-xl flex-col gap-3 sm:flex-row"
              onSubmit={(e) => {
                e.preventDefault()
                if (!email.trim() || !email.includes('@')) return
                setStatus('ok')
              }}
            >
              <label className="relative flex-1">
                <span className="sr-only">Email</span>
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  className="h-12 w-full rounded-xl border border-slate-200/70 dark:border-white/10 bg-white/70 dark:bg-white/5 pl-10 pr-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 ring-focus"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => {
                    setStatus('idle')
                    setEmail(e.target.value)
                  }}
                />
              </label>
              <Button size="lg" type="submit">
                Subscribe
              </Button>
            </form>
          </div>

          {status === 'ok' && (
            <p className="mt-4 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
              You’re subscribed. We’ll send the next update soon.
            </p>
          )}
        </div>
      </Reveal>
    </Section>
  )
}

