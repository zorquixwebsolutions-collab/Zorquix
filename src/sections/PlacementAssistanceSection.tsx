import { BadgeCheck, Briefcase, Compass, FileSearch, Link2, Map, Sparkles } from 'lucide-react'
import { Section } from '../components/ui/Section'
import { Reveal } from '../components/ui/Reveal'

const items = [
  {
    title: 'Resume Reviews',
    desc: 'Rewrite bullets for impact and clarity.',
    icon: <FileSearch className="h-5 w-5" />,
  },
  {
    title: 'ATS-Friendly Resumes',
    desc: 'Layouts and keywords that pass screening.',
    icon: <BadgeCheck className="h-5 w-5" />,
  },
  {
    title: 'LinkedIn Optimization',
    desc: 'Headline, about, projects, and visibility.',
    icon: <Link2 className="h-5 w-5" />,
  },
  {
    title: 'Job Referrals',
    desc: 'Guidance on referrals and applying smart.',
    icon: <Briefcase className="h-5 w-5" />,
  },
  {
    title: 'Placement Mentorship',
    desc: 'Mentor-led plan with weekly checkpoints.',
    icon: <Compass className="h-5 w-5" />,
  },
  {
    title: 'Career Roadmaps',
    desc: 'Role-based path: skills → projects → interviews.',
    icon: <Map className="h-5 w-5" />,
  },
]

export function PlacementAssistanceSection() {
  return (
    <Section id="placement-help" className="relative">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-slate-50 to-white dark:from-navy-950 dark:via-navy-950 dark:to-navy-900/10" />

      <Reveal>
        <div>
          <p className="text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400">
            PLACEMENT ASSISTANCE
          </p>
          <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Professional support that improves outcomes.
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            Infographic-style guidance across resume, LinkedIn, referrals, and a clear roadmap.
          </p>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((x) => (
          <Reveal key={x.title}>
            <div className="surface p-5">
              <div className="flex items-start gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-rose-500/15 via-red-500/10 to-orange-400/15 text-red-700 dark:text-red-300 border border-slate-200/70 dark:border-white/10">
                  {x.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
                    {x.title}
                  </p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{x.desc}</p>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        <Reveal>
          <div className="surface p-6 lg:col-span-2">
            <p className="text-sm font-extrabold text-slate-900 dark:text-white">Career pipeline</p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              A clear flow from skills to offers.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-4">
              {['Skills', 'Projects', 'Resume/LinkedIn', 'Interviews'].map((s) => (
                <div
                  key={s}
                  className="rounded-2xl border border-slate-200/70 dark:border-white/10 bg-white/60 dark:bg-white/5 p-4 text-sm font-bold text-slate-900 dark:text-white text-center"
                >
                  {s}
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl bg-gradient-to-r from-rose-500/10 via-red-500/10 to-orange-400/10 p-4 text-sm text-slate-700 dark:text-slate-200">
              Tip: build 2–3 “story projects” you can explain deeply — it multiplies interview success.
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="surface p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-extrabold text-slate-900 dark:text-white">Placement Boost</p>
              <div className="grid h-10 w-10 place-items-center rounded-2xl brand-gradient text-white shadow-glow">
                <Sparkles className="h-5 w-5" />
              </div>
            </div>
            <ul className="mt-5 space-y-3 text-sm text-slate-600 dark:text-slate-300">
              {[
                'ATS score improvements',
                'LinkedIn visibility checklist',
                'Application strategy',
                'Interview scheduling support',
                'Weekly accountability',
              ].map((x) => (
                <li key={x} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

