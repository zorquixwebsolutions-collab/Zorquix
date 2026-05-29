import { Camera, GitFork, Link2, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CONTACT } from '../../config/contact'

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Interview Prep', to: '/interview-prep' },
  { label: 'Placement Help', to: '/placement-help' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

const studentServices = [
  'Final Year Projects',
  'Mini Projects',
  'Project Mentoring',
  'Interview Preparation',
  'Resume Building',
  'Mock Interviews',
]

const businessServices = [
  'Portfolio Websites',
  'Company Websites',
  'E-commerce Websites',
  'Web Applications',
  'UI/UX Design',
  'Maintenance',
]

export function Footer() {
  return (
    <footer className="border-t border-slate-200/70 dark:border-white/10 bg-white/70 dark:bg-navy-900/30 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <div className="text-lg font-extrabold tracking-tight">
              <span className="gradient-text">Zorquix</span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Premium project guidance, interview prep, placement assistance, and modern web
              development for students and businesses.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <a
                className="h-10 w-10 grid place-items-center rounded-xl hover:bg-slate-100 dark:hover:bg-white/10"
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Zorquix Instagram"
              >
                <Link2 className="h-5 w-5" />
              </a>
              <a
                className="h-10 w-10 grid place-items-center rounded-xl hover:bg-slate-100 dark:hover:bg-white/10"
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <Camera className="h-5 w-5" />
              </a>
              <a
                className="h-10 w-10 grid place-items-center rounded-xl hover:bg-slate-100 dark:hover:bg-white/10"
                href="#"
                aria-label="GitHub"
              >
                <GitFork className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold tracking-wide text-slate-900 dark:text-white">
              Quick links
            </h3>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link className="text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white" to={l.to}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold tracking-wide text-slate-900 dark:text-white">
              Services
            </h3>
            <div className="grid grid-cols-2 gap-6">
              <ul className="space-y-2 text-sm">
                {studentServices.map((s) => (
                  <li key={s} className="text-slate-600 dark:text-slate-300">
                    {s}
                  </li>
                ))}
              </ul>
              <ul className="space-y-2 text-sm">
                {businessServices.map((s) => (
                  <li key={s} className="text-slate-600 dark:text-slate-300">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold tracking-wide text-slate-900 dark:text-white">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" /> {CONTACT.email}
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" /> {CONTACT.phoneDisplay}
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" /> India (Remote & On-site)
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-slate-200/70 dark:border-white/10 pt-6 text-sm text-slate-500 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Zorquix. All rights reserved.</p>
          <p className="text-slate-500 dark:text-slate-400">
            Built with React, Tailwind, Framer Motion.
          </p>
        </div>
      </div>
    </footer>
  )
}

