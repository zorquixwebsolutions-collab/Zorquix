import {
  BookOpen,
  Brain,
  Briefcase,
  Code2,
  FileText,
  GraduationCap,
  Layers,
  LayoutTemplate,
  LifeBuoy,
  MonitorSmartphone,
  PenTool,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'
import { Section } from '../components/ui/Section'

type Service = {
  title: string
  description: string
  icon: React.ReactNode
}

function Card({ s }: { s: Service }) {
  return (
    <div className="group surface p-5 transition-transform duration-300 hover:-translate-y-1">
      <div className="flex items-start gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-rose-500/15 via-red-500/10 to-orange-400/15 text-red-700 dark:text-red-300 border border-slate-200/70 dark:border-white/10">
          {s.icon}
        </div>
        <div className="min-w-0">
          <p className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
            {s.title}
          </p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{s.description}</p>
        </div>
      </div>
      <div className="mt-4">
        <Link to="/contact">
          <Button variant="ghost" size="sm" className="px-0 hover:bg-transparent">
            Learn More <span className="transition-transform group-hover:translate-x-1">→</span>
          </Button>
        </Link>
      </div>
    </div>
  )
}

const studentServices: Service[] = [
  { title: 'Final Year Projects', description: 'End-to-end guidance + premium delivery.', icon: <GraduationCap className="h-5 w-5" /> },
  { title: 'Mini Projects', description: 'Quick builds to strengthen your portfolio.', icon: <Rocket className="h-5 w-5" /> },
  { title: 'IEEE Projects', description: 'Research-aligned projects with documentation.', icon: <ShieldCheck className="h-5 w-5" /> },
  { title: 'Full Stack Projects', description: 'Modern stacks with best practices.', icon: <Layers className="h-5 w-5" /> },
  { title: 'AI/ML Projects', description: 'Model building + deployment-ready demos.', icon: <Brain className="h-5 w-5" /> },
  { title: 'Project Documentation', description: 'SRS, PPT, report, diagrams — done right.', icon: <FileText className="h-5 w-5" /> },
  { title: 'Viva Guidance', description: 'Presentation coaching + Q&A prep.', icon: <Users className="h-5 w-5" /> },
  { title: 'Interview Preparation', description: 'DSA + core CS + system basics.', icon: <Target className="h-5 w-5" /> },
  { title: 'Resume Building', description: 'ATS-friendly resume with impact bullets.', icon: <BookOpen className="h-5 w-5" /> },
  { title: 'Placement Training', description: 'Structured roadmap for job readiness.', icon: <Sparkles className="h-5 w-5" /> },
  { title: 'Mock Interviews', description: 'Realistic rounds with actionable feedback.', icon: <Code2 className="h-5 w-5" /> },
]

const businessServices: Service[] = [
  { title: 'Portfolio Websites', description: 'Modern, fast, and conversion-focused.', icon: <LayoutTemplate className="h-5 w-5" /> },
  { title: 'Company Websites', description: 'Premium brand presence with SEO basics.', icon: <Briefcase className="h-5 w-5" /> },
  { title: 'E-commerce Websites', description: 'Product catalog + checkout-ready UX.', icon: <MonitorSmartphone className="h-5 w-5" /> },
  { title: 'Web Applications', description: 'Custom dashboards and workflow tools.', icon: <Code2 className="h-5 w-5" /> },
  { title: 'UI/UX Design', description: 'Clean, modern UI with prototyping.', icon: <PenTool className="h-5 w-5" /> },
  { title: 'Website Maintenance', description: 'Updates, fixes, performance monitoring.', icon: <LifeBuoy className="h-5 w-5" /> },
]

export function ServicesSection() {
  return (
    <Section id="services" className="bg-white dark:bg-navy-950">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <Reveal>
          <div>
            <p className="text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400">
              SERVICES
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Everything you need to learn, build, and ship.
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
              Student-first mentoring and business-grade web delivery — designed for trust, clarity,
              and outcomes.
            </p>
          </div>
        </Reveal>
        <Reveal>
          <Link to="/contact">
            <Button variant="secondary">Talk to Us</Button>
          </Link>
        </Reveal>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <div>
          <Reveal>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-red-500/10 px-3 py-1 text-xs font-bold text-red-700 dark:text-red-300">
              <GraduationCap className="h-4 w-4" /> Student Services
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {studentServices.map((s) => (
              <Reveal key={s.title}>
                <Card s={s} />
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <Reveal>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-orange-400/10 px-3 py-1 text-xs font-bold text-orange-700 dark:text-orange-300">
              <Briefcase className="h-4 w-4" /> Business Services
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {businessServices.map((s) => (
              <Reveal key={s.title}>
                <Card s={s} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}

