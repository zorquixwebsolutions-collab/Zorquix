import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Section } from '../components/ui/Section'
import { Reveal } from '../components/ui/Reveal'
import { cn } from '../lib/cn'

const faqs = [
  {
    q: 'Do you provide complete final year projects with documentation?',
    a: 'Yes. We support ideation, implementation, report/PPT, diagrams, and viva guidance with mentoring so you can explain everything confidently.',
  },
  {
    q: 'Is this service only for students?',
    a: 'No. Zorquix also builds premium business websites, e-commerce stores, and custom web applications with modern UI/UX.',
  },
  {
    q: 'Do you offer mock interviews and placement mentorship?',
    a: 'Yes. We do role-based roadmaps, resume + LinkedIn optimization, and mock interviews with actionable feedback.',
  },
  {
    q: 'Can I start without a finalized project idea?',
    a: 'Absolutely. We help you choose a domain, finalize a feasible scope, and plan deliverables that match your timeline.',
  },
]

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <Section id="faq" className="relative">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-slate-50 to-white dark:from-navy-950 dark:via-navy-950 dark:to-navy-900/10" />

      <Reveal>
        <div>
          <p className="text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400">FAQ</p>
          <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Quick answers, clear expectations.
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            Here are the most common questions students and clients ask.
          </p>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-3">
        {faqs.map((f, idx) => {
          const isOpen = open === idx
          return (
            <Reveal key={f.q}>
              <button
                className="surface p-5 text-left ring-focus"
                onClick={() => setOpen((v) => (v === idx ? null : idx))}
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-extrabold text-slate-900 dark:text-white">{f.q}</p>
                  <ChevronDown className={cn('h-5 w-5 transition', isOpen && 'rotate-180')} />
                </div>
                {isOpen && (
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{f.a}</p>
                )}
              </button>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}

