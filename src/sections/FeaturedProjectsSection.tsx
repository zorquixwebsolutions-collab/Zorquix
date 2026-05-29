import { useMemo, useState } from 'react'
import { Filter, Layers3, Monitor, Smartphone, Sparkles } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'
import { cn } from '../lib/cn'
import { Link } from 'react-router-dom'

type Category = 'All' | 'Java' | 'Python' | 'AI' | 'Web' | 'Mobile'

type Project = {
  title: string
  category: Exclude<Category, 'All'>
  tech: string[]
  description: string
  icon: React.ReactNode
}

const projects: Project[] = [
  {
    title: 'Smart Attendance System',
    category: 'AI',
    tech: ['Python', 'OpenCV', 'Flask'],
    description: 'Face-recognition attendance with dashboard and exports.',
    icon: <Sparkles className="h-5 w-5" />,
  },
  {
    title: 'Campus Placement Portal',
    category: 'Web',
    tech: ['React', 'Node', 'PostgreSQL'],
    description: 'Job postings, applications, and analytics-ready UI.',
    icon: <Monitor className="h-5 w-5" />,
  },
  {
    title: 'Inventory Billing App',
    category: 'Java',
    tech: ['Java', 'Spring', 'MySQL'],
    description: 'Invoices, stock alerts, and role-ready architecture.',
    icon: <Layers3 className="h-5 w-5" />,
  },
  {
    title: 'Student Result Analyzer',
    category: 'Python',
    tech: ['Python', 'Pandas', 'Matplotlib'],
    description: 'Insights dashboard for grades and performance trends.',
    icon: <Filter className="h-5 w-5" />,
  },
  {
    title: 'Food Delivery Mobile UI',
    category: 'Mobile',
    tech: ['React Native', 'UI Kit'],
    description: 'Premium mobile screens with smooth navigation.',
    icon: <Smartphone className="h-5 w-5" />,
  },
]

export function FeaturedProjectsSection() {
  const [active, setActive] = useState<Category>('All')

  const filtered = useMemo(() => {
    if (active === 'All') return projects
    return projects.filter((p) => p.category === active)
  }, [active])

  const categories: Category[] = ['All', 'Java', 'Python', 'AI', 'Web', 'Mobile']

  return (
    <Section id="projects" className="relative">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-white to-slate-50 dark:from-navy-950 dark:via-navy-950 dark:to-navy-900/20" />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <Reveal>
          <div>
            <p className="text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400">
              FEATURED PROJECTS
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Showcase-worthy work across domains.
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
              Pick a category to preview the kind of projects we help you build — with clean code,
              documentation, and real-world UX.
            </p>
          </div>
        </Reveal>
        <Reveal>
          <Link to="/contact">
            <Button variant="secondary">Request a Project</Button>
          </Link>
        </Reveal>
      </div>

      <Reveal>
        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((c) => {
            const isActive = c === active
            return (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={cn(
                  'rounded-full border px-4 py-2 text-sm font-semibold transition ring-focus',
                  isActive
                    ? 'border-transparent brand-gradient text-white'
                    : 'border-slate-200/70 bg-white/70 text-slate-700 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10',
                )}
              >
                {c}
              </button>
            )
          })}
        </div>
      </Reveal>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <Reveal key={p.title}>
            <div className="group surface p-5 transition-transform duration-300 hover:-translate-y-1">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
                    {p.title}
                  </p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{p.description}</p>
                </div>
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-rose-500/15 via-red-500/10 to-orange-400/15 text-red-700 dark:text-red-300 border border-slate-200/70 dark:border-white/10">
                  {p.icon}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-slate-200/70 dark:border-white/10 bg-white/60 dark:bg-white/5 px-3 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between">
                <span className="text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400">
                  {p.category}
                </span>
                <Link to="/contact">
                  <Button variant="ghost" size="sm" className="px-0 hover:bg-transparent">
                    View details <span className="transition-transform group-hover:translate-x-1">→</span>
                  </Button>
                </Link>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

