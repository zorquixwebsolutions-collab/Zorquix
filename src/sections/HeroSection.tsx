import { motion } from 'framer-motion'
import { ArrowRight, Briefcase, GraduationCap, Layers, PhoneCall } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Section } from '../components/ui/Section'
import { Reveal } from '../components/ui/Reveal'
import { TypingText } from './shared/TypingText'

export function HeroSection() {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-navy-900 via-navy-950 to-white dark:to-navy-950" />
      <div className="absolute inset-0 opacity-[0.35] [background-size:28px_28px] bg-hero-grid" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-r from-rose-500/25 via-red-500/20 to-orange-400/25 blur-3xl" />

      <Section id="home" className="relative pt-16 sm:pt-20 lg:pt-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-white backdrop-blur-xl">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Trusted guidance for students & businesses
              </div>
            </Reveal>

            <Reveal>
              <h1 className="text-balance text-4xl font-black tracking-tight text-white sm:text-5xl">
                Build career-ready skills and
                <span className="gradient-text"> ship premium projects</span> with Zorquix.
              </h1>
            </Reveal>

            <Reveal>
              <p className="max-w-xl text-pretty text-base leading-relaxed text-slate-200 sm:text-lg">
                We help students with final-year projects, mentoring, interview preparation, and
                placements — and help businesses with modern websites, e-commerce, and custom web
                apps.
              </p>
            </Reveal>

            <Reveal>
              <div className="flex flex-wrap gap-3">
                <Link to="/contact">
                  <Button size="lg">
                    Get Started <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="secondary" size="lg">
                    Contact Us <PhoneCall className="h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/services">
                  <Button variant="ghost" size="lg" className="text-white hover:bg-white/10">
                    Explore Services <Layers className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </Reveal>

            <Reveal>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="surface p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                    <GraduationCap className="h-4 w-4 text-red-600 dark:text-red-400" />
                    Students
                  </div>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    Projects, mentoring, placements
                  </p>
                </div>
                <div className="surface p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                    <Briefcase className="h-4 w-4 text-orange-500 dark:text-orange-400" />
                    Businesses
                  </div>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    Websites, e-commerce, web apps
                  </p>
                </div>
                <div className="surface p-4">
                  <div className="text-sm font-bold text-slate-900 dark:text-white">Signature</div>
                  <TypingText />
                </div>
              </div>
            </Reveal>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative"
          >
            <div className="surface p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Zorquix Delivery Stack
                  </p>
                  <p className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                    Premium + Fast + Reliable
                  </p>
                </div>
                <div className="h-10 w-10 rounded-xl brand-gradient shadow-glow animate-float" />
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  { title: 'Project Guidance', desc: 'Step-by-step mentoring + documentation.' },
                  { title: 'Interview Prep', desc: 'DSA + tech rounds + HR mock interviews.' },
                  { title: 'Placement Help', desc: 'ATS resume + LinkedIn + roadmap.' },
                  { title: 'Web Development', desc: 'Modern websites, e-commerce, web apps.' },
                ].map((x) => (
                  <div key={x.title} className="rounded-2xl border border-slate-200/70 dark:border-white/10 bg-white/60 dark:bg-white/5 p-4">
                    <p className="font-bold text-slate-900 dark:text-white">{x.title}</p>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{x.desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl bg-gradient-to-r from-rose-500/10 via-red-500/10 to-orange-400/10 p-4">
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                  Students: choose your domain, build a real portfolio, and get placement-ready.
                </p>
              </div>
            </div>

            <div className="pointer-events-none absolute -bottom-10 -right-10 h-48 w-48 rounded-full bg-gradient-to-r from-red-500/20 to-orange-400/20 blur-2xl" />
          </motion.div>
        </div>
      </Section>
    </div>
  )
}

