import { CheckCircle2, Code2, GitBranch, GraduationCap, MessagesSquare, Route } from 'lucide-react'
import { Section } from '../components/ui/Section'
import { Reveal } from '../components/ui/Reveal'
import { cn } from '../lib/cn'

const tracks = [
  {
    title: 'DSA Preparation',
    subtitle: 'Patterns + speed + confidence',
    progress: 85,
    icon: <Route className="h-5 w-5" />,
    items: ['Arrays/Strings', 'Hashing', 'Two pointers', 'Recursion', 'Trees/Graphs'],
  },
  {
    title: 'Java Interview Prep',
    subtitle: 'Core Java + OOP + Spring basics',
    progress: 78,
    icon: <GraduationCap className="h-5 w-5" />,
    items: ['Collections', 'OOP/Design', 'JVM basics', 'Multithreading', 'Spring overview'],
  },
  {
    title: 'Frontend Interview Prep',
    subtitle: 'React + JS + UI thinking',
    progress: 72,
    icon: <Code2 className="h-5 w-5" />,
    items: ['JS fundamentals', 'React patterns', 'State management', 'Performance', 'Accessibility'],
  },
  {
    title: 'Backend Interview Prep',
    subtitle: 'APIs + DB + scaling basics',
    progress: 66,
    icon: <GitBranch className="h-5 w-5" />,
    items: ['REST design', 'SQL basics', 'Auth concepts', 'Caching', 'System basics'],
  },
  {
    title: 'HR Questions',
    subtitle: 'Stories that land offers',
    progress: 90,
    icon: <MessagesSquare className="h-5 w-5" />,
    items: ['Self intro', 'Strengths/weakness', 'Projects deep dive', 'Conflict handling', 'Goals'],
  },
  {
    title: 'Mock Interview Guidance',
    subtitle: 'Feedback loops that improve fast',
    progress: 80,
    icon: <CheckCircle2 className="h-5 w-5" />,
    items: ['Live rounds', 'Actionable feedback', 'Resume review', 'Follow-up plan', 'Retest'],
  },
]

const roadmap = [
  { title: 'Week 1', desc: 'Resume audit + fundamentals + goal setting.' },
  { title: 'Week 2', desc: 'DSA patterns + core CS revision.' },
  { title: 'Week 3', desc: 'Role-based prep (Frontend/Backend/Java).' },
  { title: 'Week 4', desc: 'Mock interviews + company-specific tuning.' },
]

export function InterviewPrepSection() {
  return (
    <Section id="interview-prep" className="relative">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-50 via-white to-white dark:from-navy-900/15 dark:via-navy-950 dark:to-navy-950" />

      <Reveal>
        <div>
          <p className="text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400">
            INTERVIEW PREPARATION
          </p>
          <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            A roadmap that makes you placement-ready.
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            Structured learning + progress-style tracks + mock interviews — designed to build real confidence.
          </p>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tracks.map((t) => (
          <Reveal key={t.title}>
            <div className="surface p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
                    {t.title}
                  </p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{t.subtitle}</p>
                </div>
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-rose-500/15 via-red-500/10 to-orange-400/15 text-red-700 dark:text-red-300 border border-slate-200/70 dark:border-white/10">
                  {t.icon}
                </div>
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <span>Progress</span>
                  <span>{t.progress}%</span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200/70 dark:bg-white/10">
                  <div
                    className="h-full rounded-full brand-gradient"
                    style={{ width: `${t.progress}%` }}
                  />
                </div>
              </div>

              <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                {t.items.map((x) => (
                  <li key={x} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-500/70" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="surface p-6">
            <p className="text-sm font-extrabold text-slate-900 dark:text-white">
              Timeline roadmap
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              A simple 4-week plan you can actually finish.
            </p>

            <div className="mt-6 space-y-4">
              {roadmap.map((r, idx) => (
                <div key={r.title} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div
                      className={cn(
                        'h-10 w-10 rounded-2xl grid place-items-center text-sm font-black',
                        'brand-gradient text-white',
                      )}
                    >
                      {idx + 1}
                    </div>
                    {idx < roadmap.length - 1 && (
                      <div className="h-8 w-px bg-slate-200 dark:bg-white/10" />
                    )}
                  </div>
                  <div className="pt-1">
                    <p className="font-bold text-slate-900 dark:text-white">{r.title}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-300">{r.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="surface p-6">
            <p className="text-sm font-extrabold text-slate-900 dark:text-white">
              What you get
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Mentoring designed for outcomes — not just content.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                'Daily/weekly targets',
                'Company-specific question sets',
                'Mock interviews with feedback',
                'Resume + LinkedIn review',
                'Project deep-dive prep',
                'Confidence & communication drills',
              ].map((x) => (
                <div key={x} className="rounded-2xl border border-slate-200/70 dark:border-white/10 bg-white/60 dark:bg-white/5 p-4 text-sm text-slate-700 dark:text-slate-200">
                  {x}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

