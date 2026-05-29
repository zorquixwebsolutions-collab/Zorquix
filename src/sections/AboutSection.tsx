import { Building2, Goal, HeartHandshake, Rocket } from 'lucide-react'
import { Section } from '../components/ui/Section'
import { Reveal } from '../components/ui/Reveal'
import { Counter } from '../components/ui/Counter'

const stats = [
  { label: 'Students guided', value: 1200, icon: <HeartHandshake className="h-5 w-5" /> },
  { label: 'Projects completed', value: 650, icon: <Rocket className="h-5 w-5" /> },
  { label: 'Websites delivered', value: 140, icon: <Building2 className="h-5 w-5" /> },
  { label: 'Placements achieved', value: 320, icon: <Goal className="h-5 w-5" /> },
]

export function AboutSection() {
  return (
    <Section id="about" className="relative">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-50 via-white to-white dark:from-navy-900/10 dark:via-navy-950 dark:to-navy-950" />

      <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
        <Reveal>
          <div>
            <p className="text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400">
              ABOUT ZORQUIX
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              A startup story built on trust and outcomes.
            </h2>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
              Zorquix exists to bridge the gap between “learning” and “getting results”. For students,
              we combine mentoring, project delivery, and interview readiness. For businesses, we ship
              premium websites and web apps with startup-grade UX and performance.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                {
                  title: 'Mission',
                  desc: 'Make every learner career-ready with real projects.',
                },
                {
                  title: 'Vision',
                  desc: 'Be the most trusted project + placement partner.',
                },
                {
                  title: 'Goal',
                  desc: 'Premium delivery with clear, measurable progress.',
                },
              ].map((x) => (
                <div
                  key={x.title}
                  className="surface p-5"
                >
                  <p className="font-extrabold text-slate-900 dark:text-white">{x.title}</p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{x.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="surface p-6">
            <p className="text-sm font-extrabold text-slate-900 dark:text-white">Proof of work</p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              We focus on quality, clarity, and consistency — the things that build real trust.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-slate-200/70 dark:border-white/10 bg-white/60 dark:bg-white/5 p-5"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{s.label}</p>
                    <div className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-rose-500/15 via-red-500/10 to-orange-400/15 text-red-700 dark:text-red-300 border border-slate-200/70 dark:border-white/10">
                      {s.icon}
                    </div>
                  </div>
                  <p className="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-white">
                    <Counter value={s.value} />
                    <span className="text-slate-400 dark:text-white/30">+</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

