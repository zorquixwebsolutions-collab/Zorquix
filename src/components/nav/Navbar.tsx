import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { cn } from '../../lib/cn'
import { Button } from '../ui/Button'
import { ThemeToggle } from '../ui/ThemeToggle'
import logo from '../../assets/zorquix-logo.png'

type NavItem = { label: string; to: string }

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Interview Prep', to: '/interview-prep' },
  { label: 'Placement Help', to: '/placement-help' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

function useCloseOnRouteChange(close: () => void) {
  const location = useLocation()
  useEffect(() => close(), [location.pathname, close])
}

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 12)
  })

  useCloseOnRouteChange(() => setOpen(false))

  const mobileItems = useMemo(() => NAV_ITEMS, [])

  return (
    <header className="fixed top-0 z-50 w-full">
      <div
        className={cn(
          'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8',
          scrolled ? 'py-3' : 'py-4',
        )}
      >
        <div
          className={cn(
            'surface flex items-center justify-between px-3 py-2 sm:px-4',
            scrolled ? 'bg-white/60 dark:bg-white/6' : 'bg-white/55 dark:bg-white/5',
          )}
        >
          <Link to="/" className="flex items-center gap-2 ring-focus rounded-xl px-2 py-1">
            <span className="grid h-9 w-9 place-items-center overflow-hidden rounded-xl bg-black shadow-glow">
              <img src={logo} alt="Zorquix" className="h-9 w-9 object-contain" />
            </span>
            <span className="text-base font-extrabold tracking-tight">
              <span className="gradient-text">Zorquix</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10 ring-focus',
                    isActive && 'text-slate-950 dark:text-white bg-slate-100 dark:bg-white/10',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link to="/contact" className="hidden sm:block">
              <Button size="sm">Get Started</Button>
            </Link>

            <button
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-white/10 ring-focus"
              aria-label="Open menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className="lg:hidden mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        >
          <div className="surface mt-2 p-2">
            <div className="grid gap-1">
              {mobileItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      'rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10 ring-focus',
                      isActive && 'text-slate-950 dark:text-white bg-slate-100 dark:bg-white/10',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link to="/contact" className="pt-1">
                <Button className="w-full">Contact Us</Button>
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </header>
  )
}

