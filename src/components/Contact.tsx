import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, Check, Mail, Phone } from 'lucide-react'
import { useState } from 'react'
import { FaLinkedinIn } from 'react-icons/fa'
import { SiGithub } from 'react-icons/si'
import { contact, footer, navLinks, profile } from '../data/portfolioData'
import { PortraitStage } from './PortraitStage'
import { Monogram } from './ui/Monogram'
import { Reveal } from './ui/Reveal'

const year = new Date().getFullYear()

const iconBtn =
  'grid h-14 w-14 place-items-center rounded-2xl border border-paper/15 bg-jet/25 text-paper transition-all duration-300 hover:-translate-y-1 hover:border-paper hover:bg-paper hover:text-jet sm:h-16 sm:w-16'

/** Icon-only contact links. Email copies the address (with a "Copied" status); the rest open as before. */
function ContactIcons() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${contact.email}`
    }
  }

  const links = [
    { label: `Call ${contact.phone}`, href: contact.phoneHref, icon: <Phone className="h-6 w-6" /> },
    { label: 'LinkedIn', href: contact.linkedin, icon: <FaLinkedinIn className="h-6 w-6" />, external: true },
    { label: 'GitHub', href: contact.github, icon: <SiGithub className="h-6 w-6" />, external: true },
  ]

  return (
    <ul className="mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
      <li className="relative">
        <button
          type="button"
          onClick={copyEmail}
          aria-label={copied ? 'Email copied' : `Copy email ${contact.email}`}
          title={contact.email}
          className={`${iconBtn} ${copied ? '!border-paper !bg-paper !text-jet' : ''}`}
        >
          {copied ? <Check className="h-6 w-6" strokeWidth={2.5} /> : <Mail className="h-6 w-6" />}
        </button>
        <AnimatePresence>
          {copied && (
            <motion.span
              role="status"
              initial={{ opacity: 0, y: 6, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4 }}
              className="absolute -top-11 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-jet px-3 py-1.5 text-xs font-semibold text-paper shadow-card"
            >
              Email copied
            </motion.span>
          )}
        </AnimatePresence>
      </li>
      {links.map((l) => (
        <li key={l.label}>
          <a
            href={l.href}
            target={l.external ? '_blank' : undefined}
            rel={l.external ? 'noreferrer' : undefined}
            aria-label={l.label}
            title={l.label}
            className={iconBtn}
          >
            {l.icon}
          </a>
        </li>
      ))}
    </ul>
  )
}

export function Contact() {
  return (
    <footer id="contact" className="relative overflow-x-clip pt-24 sm:pt-32" aria-labelledby="contact-title">
      <div className="shell grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-6">
        <div className="relative z-10 lg:pb-16">
          <Reveal>
            <p className="eyebrow mb-6">Get in touch</p>
            <h2 id="contact-title" className="display text-[15vw] text-jet sm:text-[11vw] lg:text-[clamp(4.25rem,6.6vw,7rem)]">
              {footer.headline[0]}
              <br />
              <span className="text-paper">{footer.headline[1]}</span>
              <br />
              {footer.headline[2]}
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-paper/90">{footer.body}</p>
            <ContactIcons />
          </Reveal>
        </div>

        {/* Full-body portrait + floating 3D elements */}
        <PortraitStage className="h-[min(118vw,580px)] self-end sm:h-[640px] lg:sticky lg:bottom-0 lg:h-[min(100svh,860px)]" />
      </div>

      <div className="relative z-20 border-t border-paper/15 bg-jet">
        <div className="shell flex flex-col items-center justify-between gap-6 py-8 text-paper md:flex-row">
          <div className="flex items-center gap-3">
            <Monogram variant="tile" className="h-9 w-9" />
            <p className="text-sm text-paper/60">
              © {year} {profile.name}.
            </p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {navLinks.map((l) => (
              <a key={l.id} href={`#${l.id}`} className="text-[11px] font-semibold tracking-[0.2em] text-paper/60 uppercase hover:text-paper">
                {l.label}
              </a>
            ))}
          </nav>
          <a href="#home" aria-label="Back to top" className="grid h-11 w-11 place-items-center rounded-full bg-crimson text-paper transition-transform hover:-translate-y-1">
            <ArrowUp className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
