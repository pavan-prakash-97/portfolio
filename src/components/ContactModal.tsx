import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Mail, Phone, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { FaLinkedinIn } from 'react-icons/fa'
import { SiGithub } from 'react-icons/si'
import { contact, profile } from '../data/portfolioData'

export function ContactModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [copied, setCopied] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const prev = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      prev?.focus()
    }
  }, [open, onClose])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${contact.email}`
    }
  }

  const rows = [
    { icon: <Phone className="h-4 w-4" />, label: 'Phone', value: contact.phone, href: contact.phoneHref },
    { icon: <FaLinkedinIn className="h-4 w-4" />, label: 'LinkedIn', value: 'in/pavanwm007', href: contact.linkedin },
    { icon: <SiGithub className="h-4 w-4" />, label: 'GitHub', value: 'pavan-prakash-97', href: contact.github },
  ]

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center p-4 sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label="Close"
            tabIndex={-1}
            className="absolute inset-0 bg-jet/70 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="connect-title"
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-paper/15 bg-jet p-6 shadow-card sm:p-8"
            initial={{ y: 40, scale: 0.96, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 30, scale: 0.97, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
          >
            <div aria-hidden className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-crimson/40 blur-3xl" />
            <div className="relative flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow mb-3 !text-paper/60">Quick connect</p>
                <h2 id="connect-title" className="display text-4xl text-paper">
                  Say hello <span className="text-crimson">→</span>
                </h2>
                <p className="mt-2 text-sm text-paper/60">{profile.availability}</p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-paper/20 text-paper transition-colors hover:bg-paper hover:text-jet"
                aria-label="Close dialog"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative mt-6 flex items-center gap-2 rounded-2xl bg-crimson p-1.5 pl-4">
              <Mail className="h-4 w-4 shrink-0 text-paper" />
              <a href={`mailto:${contact.email}`} className="min-w-0 flex-1 truncate text-sm font-semibold text-paper">
                {contact.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-jet px-3 py-2 text-xs font-semibold text-paper"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>

            <ul className="relative mt-3 divide-y divide-paper/10 rounded-2xl border border-paper/10">
              {rows.map((r) => (
                <li key={r.label}>
                  <a
                    href={r.href}
                    target={r.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    className="group flex items-center gap-3 px-4 py-3.5 text-paper transition-colors hover:bg-paper/5"
                  >
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-paper/10">{r.icon}</span>
                    <span className="flex-1">
                      <span className="block text-[10px] tracking-[0.2em] text-paper/50 uppercase">{r.label}</span>
                      <span className="text-sm">{r.value}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-paper/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-paper" />
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              onClick={onClose}
              className="relative mt-5 block text-center text-xs font-semibold tracking-[0.2em] text-paper/60 uppercase hover:text-paper"
            >
              See all contact options
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
