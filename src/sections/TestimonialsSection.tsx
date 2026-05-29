import { useEffect, useMemo, useState } from 'react'
import { Quote, Star } from 'lucide-react'
import { Section } from '../components/ui/Section'
import { Reveal } from '../components/ui/Reveal'
import { cn } from '../lib/cn'

type Testimonial = {
  name: string
  role: string
  quote: string
  rating: number
  type: 'Student' | 'Client' | 'Placed'
}

const data: Testimonial[] = [
  {
    name: 'Ayesha K.',
    role: 'Final Year Student',
    quote:
      'Zorquix helped me build a clean full-stack project with documentation and viva prep. My confidence skyrocketed.',
    rating: 5,
    type: 'Student',
  },
  {
    name: 'Rohit S.',
    role: 'Placed Candidate',
    quote:
      'The interview roadmap + mocks were incredibly realistic. I improved fast and landed my offer.',
    rating: 5,
    type: 'Placed',
  },
  {
    name: 'Neha P.',
    role: 'Business Client',
    quote:
      'Premium UI, fast delivery, and clear communication. The site looks like a top startup.',
    rating: 5,
    type: 'Client',
  },
]

export function TestimonialsSection() {
  const items = useMemo(() => data, [])
  const [active, setActive] = useState(0)

  useEffect(() => {
    const t = window.setInterval(() => setActive((i) => (i + 1) % items.length), 4500)
    return () => window.clearInterval(t)
  }, [items.length])

  return (
    <Section id="testimonials" className="relative">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-white to-slate-50 dark:from-navy-950 dark:via-navy-950 dark:to-navy-900/10" />

      <Reveal>
        <div>
          <p className="text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400">
            TESTIMONIALS
          </p>
          <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Trusted by students, clients, and placed candidates.
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            A modern carousel with real outcomes and premium delivery.
          </p>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        <Reveal>
          <div className="surface p-6 lg:col-span-2">
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400">
                  {items[active]?.type}
                </p>
                <p className="mt-1 text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                  {items[active]?.name}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {items[active]?.role}
                </p>
              </div>
              <Quote className="h-8 w-8 text-red-500/60 dark:text-red-400/60" />
            </div>

            <p className="mt-6 text-base leading-relaxed text-slate-700 dark:text-slate-200">
              “{items[active]?.quote}”
            </p>

            <div className="mt-5 flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    'h-4 w-4',
                    i < (items[active]?.rating ?? 0)
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-slate-300 dark:text-white/10',
                  )}
                />
              ))}
            </div>

            <div className="mt-6 flex items-center gap-2">
              {items.map((_, i) => (
                <button
                  key={i}
                  className={cn(
                    'h-2.5 rounded-full transition ring-focus',
                    i === active
                      ? 'w-8 brand-gradient'
                      : 'w-3 bg-slate-200 dark:bg-white/10 hover:bg-slate-300 dark:hover:bg-white/15',
                  )}
                  onClick={() => setActive(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="surface p-6">
            <p className="text-sm font-extrabold text-slate-900 dark:text-white">Why people choose us</p>
            <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
              {['Clear roadmaps', 'Premium UI delivery', 'Fast feedback', 'Trustworthy mentoring', 'Career focus'].map(
                (x) => (
                  <li key={x} className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    {x}
                  </li>
                ),
              )}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

