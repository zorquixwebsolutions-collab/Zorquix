import { useEffect, useMemo, useState } from 'react'

const WORDS = ['Ship faster.', 'Learn smarter.', 'Get placed.', 'Build premium apps.']

export function TypingText() {
  const words = useMemo(() => WORDS, [])
  const [w, setW] = useState(0)
  const [i, setI] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[w] ?? ''
    const doneTyping = i >= current.length
    const doneDeleting = i <= 0

    const speed = deleting ? 38 : 55
    const pause = doneTyping && !deleting ? 900 : 0
    const t = window.setTimeout(() => {
      if (!deleting) {
        if (!doneTyping) setI((x) => x + 1)
        else setDeleting(true)
      } else {
        if (!doneDeleting) setI((x) => x - 1)
        else {
          setDeleting(false)
          setW((x) => (x + 1) % words.length)
        }
      }
    }, speed + pause)
    return () => window.clearTimeout(t)
  }, [deleting, i, w, words])

  const current = words[w] ?? ''
  const text = current.slice(0, i)

  return (
    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
      <span className="font-semibold text-slate-900 dark:text-white">{text}</span>
      <span className="ml-0.5 inline-block w-[1ch] animate-pulse text-slate-400">|</span>
    </p>
  )
}

