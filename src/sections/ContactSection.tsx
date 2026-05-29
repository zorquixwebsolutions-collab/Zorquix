import { useMemo, useState } from 'react'
import { Mail, Phone, Send, ShieldCheck } from 'lucide-react'
import { Section } from '../components/ui/Section'
import { Reveal } from '../components/ui/Reveal'
import { Button } from '../components/ui/Button'
import { CONTACT } from '../config/contact'
import { submitContact, type ContactPayload } from '../lib/contact/submitContact'

type FormState = {
  name: string
  email: string
  phone: string
  service: string
  message: string
}

function isEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
}

export function ContactSection() {
  const services = useMemo(
    () => [
      'Final Year Projects',
      'Mini Projects',
      'Project Mentoring',
      'Interview Preparation',
      'Placement Assistance',
      'Business Website Development',
      'E-commerce Development',
      'Custom Web Application',
      'Technical Training Program',
    ],
    [],
  )

  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    service: services[0] ?? '',
    message: '',
  })

  const [touched, setTouched] = useState<Record<keyof FormState, boolean>>({
    name: false,
    email: false,
    phone: false,
    service: false,
    message: false,
  })

  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState<string>('')

  const errors = {
    name: form.name.trim().length < 2 ? 'Please enter your name.' : '',
    email: !isEmail(form.email) ? 'Please enter a valid email.' : '',
    phone: form.phone.trim().length < 10 ? 'Please enter a valid phone number.' : '',
    service: !form.service ? 'Please select a service.' : '',
    message: form.message.trim().length < 10 ? 'Please add a short message.' : '',
  }

  const isValid = Object.values(errors).every((e) => !e)

  return (
    <Section id="contact" className="relative">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-white to-slate-50 dark:from-navy-950 dark:via-navy-950 dark:to-navy-900/10" />

      <div className="grid gap-10 lg:grid-cols-2">
        <Reveal>
          <div>
            <p className="text-xs font-bold tracking-wider text-slate-500 dark:text-slate-400">
              CONTACT
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Let’s build something premium.
            </h2>
            <p className="mt-3 max-w-xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
              Share what you need. We’ll respond with a clear plan, timeline, and next steps.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="surface p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <Mail className="h-4 w-4 text-red-600 dark:text-red-400" /> Email
                </div>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {CONTACT.email}
                </p>
              </div>
              <div className="surface p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <Phone className="h-4 w-4 text-orange-500 dark:text-orange-400" /> Phone
                </div>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{CONTACT.phoneDisplay}</p>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-slate-200/70 dark:border-white/10 bg-white/60 dark:bg-white/5 p-5">
              <div className="flex items-start gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-slate-200/70 dark:border-white/10">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                    Secure backend + database enabled
                  </p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    Messages are now stored in your database and forwarded to your email via SMTP.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="surface p-6 sm:p-8">
            <form
              className="grid gap-4"
              onSubmit={async (e) => {
                e.preventDefault()
                setTouched({ name: true, email: true, phone: true, service: true, message: true })
                if (!isValid) return

                setStatus('sending')
                setErrorMsg('')

                const payload: ContactPayload = {
                  name: form.name.trim(),
                  email: form.email.trim(),
                  phone: form.phone.trim(),
                  service: form.service,
                  message: form.message.trim(),
                }

                const res = await submitContact(payload)
                if (res.ok) {
                  setStatus('sent')
                  setForm({ name: '', email: '', phone: '', service: services[0] ?? '', message: '' })
                  setTouched({ name: false, email: false, phone: false, service: false, message: false })
                } else {
                  setStatus('error')
                  setErrorMsg(
                    'Could not send right now. Please try again, or contact us directly on WhatsApp.',
                  )
                }
              }}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-bold text-slate-900 dark:text-white">Name</label>
                  <input
                    className="mt-2 h-11 w-full rounded-xl border border-slate-200/70 dark:border-white/10 bg-white/70 dark:bg-white/5 px-3 text-sm text-slate-900 dark:text-white ring-focus"
                    value={form.name}
                    onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Your full name"
                  />
                  {touched.name && errors.name && (
                    <p className="mt-1 text-xs font-semibold text-rose-600">{errors.name}</p>
                  )}
                </div>
                <div>
                  <label className="text-sm font-bold text-slate-900 dark:text-white">Email</label>
                  <input
                    className="mt-2 h-11 w-full rounded-xl border border-slate-200/70 dark:border-white/10 bg-white/70 dark:bg-white/5 px-3 text-sm text-slate-900 dark:text-white ring-focus"
                    value={form.email}
                    onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="you@example.com"
                    inputMode="email"
                  />
                  {touched.email && errors.email && (
                    <p className="mt-1 text-xs font-semibold text-rose-600">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-bold text-slate-900 dark:text-white">Phone</label>
                  <input
                    className="mt-2 h-11 w-full rounded-xl border border-slate-200/70 dark:border-white/10 bg-white/70 dark:bg-white/5 px-3 text-sm text-slate-900 dark:text-white ring-focus"
                    value={form.phone}
                    onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    placeholder="+91 ..."
                    inputMode="tel"
                  />
                  {touched.phone && errors.phone && (
                    <p className="mt-1 text-xs font-semibold text-rose-600">{errors.phone}</p>
                  )}
                </div>
                <div>
                  <label className="text-sm font-bold text-slate-900 dark:text-white">
                    Service interested in
                  </label>
                  <select
                    className="mt-2 h-11 w-full rounded-xl border border-slate-200/70 dark:border-white/10 bg-white/70 dark:bg-white/5 px-3 text-sm text-slate-900 dark:text-white ring-focus"
                    value={form.service}
                    onBlur={() => setTouched((t) => ({ ...t, service: true }))}
                    onChange={(e) => setForm((f) => ({ ...f, service: e.target.value }))}
                  >
                    {services.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  {touched.service && errors.service && (
                    <p className="mt-1 text-xs font-semibold text-rose-600">{errors.service}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="text-sm font-bold text-slate-900 dark:text-white">Message</label>
                <textarea
                  className="mt-2 min-h-28 w-full resize-y rounded-xl border border-slate-200/70 dark:border-white/10 bg-white/70 dark:bg-white/5 px-3 py-2 text-sm text-slate-900 dark:text-white ring-focus"
                  value={form.message}
                  onBlur={() => setTouched((t) => ({ ...t, message: true }))}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tell us what you need, your timeline, and preferred tech/domain."
                />
                {touched.message && errors.message && (
                  <p className="mt-1 text-xs font-semibold text-rose-600">{errors.message}</p>
                )}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Button size="lg" type="submit" disabled={!isValid || status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : 'Send Message'} <Send className="h-4 w-4" />
                </Button>
                {status === 'sent' && (
                  <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                    Sent! We’ll get back to you soon.
                  </p>
                )}
                {status === 'error' && (
                  <p className="text-sm font-semibold text-rose-600 dark:text-rose-400">
                    {errorMsg}
                  </p>
                )}
              </div>
            </form>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

