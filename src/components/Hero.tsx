import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import BinaryRain from './ui/BinaryRain'
import { ArrowUpRight, Download, Phone } from 'lucide-react'
import { Fragment, useEffect, useRef } from 'react'
import { FaLinkedinIn } from 'react-icons/fa'
import { SiGithub } from 'react-icons/si'
import portrait from '../assets/portrait-head.webp'
import portraitMask from '../assets/portrait-mask.webp'
import { contact, hero, profile } from '../data/portfolioData'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery'
import { TypingHeadline } from './ui/TypingHeadline'

const ease = [0.22, 1, 0.36, 1] as const

const socials = [
  { href: contact.github, label: 'GitHub', icon: <SiGithub className="h-5 w-5" />, external: true },
  { href: contact.linkedin, label: 'LinkedIn', icon: <FaLinkedinIn className="h-5 w-5" />, external: true },
  { href: contact.phoneHref, label: `Call ${contact.phone}`, icon: <Phone className="h-5 w-5" />, external: false },
]

function SocialLink({ s }: { s: (typeof socials)[number] }) {
  return (
    <a
      href={s.href}
      target={s.external ? '_blank' : undefined}
      rel={s.external ? 'noreferrer' : undefined}
      aria-label={s.label}
      className="grid h-10 w-10 place-items-center rounded-full text-paper transition-all duration-300 hover:-translate-y-0.5 hover:bg-paper hover:text-jet"
    >
      {s.icon}
    </a>
  )
}

/** Minimal editorial hero: greeting, oversized name, latest role, highlights row and a portrait. */
export function Hero() {
  const reducedMotion = usePrefersReducedMotion()

  // Gentle pointer parallax on the portrait only.
  const mxRaw = useMotionValue(0)
  const myRaw = useMotionValue(0)
  const mx = useSpring(mxRaw, { stiffness: 50, damping: 18 })
  const my = useSpring(myRaw, { stiffness: 50, damping: 18 })
  const px = useTransform(mx, (v) => v * -14)
  const py = useTransform(my, (v) => v * -8)

  useEffect(() => {
    if (reducedMotion) return
    const onMove = (e: PointerEvent) => {
      mxRaw.set((e.clientX / window.innerWidth) * 2 - 1)
      myRaw.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [mxRaw, myRaw, reducedMotion])

  const portraitRef = useRef<HTMLImageElement>(null)

  return (
    <section id="home" className="relative isolate min-h-[100svh] overflow-hidden pt-[72px]" aria-label="Introduction">
      {/* Binary rain backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-20 [mask-image:linear-gradient(to_bottom,black_55%,transparent)]">
        <BinaryRain maskSrc={portraitMask} maskTarget={portraitRef} />
      </div>

      {/* Portrait, anchored bottom-right and bleeding off the edge like a poster */}
      <motion.div
        style={{ x: px, y: py }}
        className="pointer-events-none absolute -right-[30%] bottom-0 -z-10 w-[108%] max-w-[640px] sm:-right-[6%] sm:w-[78%] lg:right-[-2%] lg:w-[min(48vw,820px)] lg:max-w-none"
      >
        <motion.img
          ref={portraitRef}
          src={portrait}
          alt={`Illustrated portrait of ${profile.name}`}
          width={1100}
          height={1100}
          fetchPriority="high"
          draggable={false}
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.1, delay: 0.15, ease }}
          className="h-auto w-full select-none"
        />
      </motion.div>

      {/* Vertical social rail (desktop) */}
      <motion.div
        className="absolute left-4 top-1/2 z-10 hidden -translate-y-1/2 flex-col gap-3 md:flex lg:left-8"
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.6, ease }}
      >
        {socials.map((s) => (
          <SocialLink key={s.label} s={s} />
        ))}
      </motion.div>

      <div className="shell relative flex min-h-[calc(100svh-72px)] flex-col justify-between pb-10 pt-10 sm:pt-16 lg:pb-14 lg:pt-0">
        <div className="flex flex-1 items-start lg:items-center">
          <div className="md:pl-12 lg:pl-20">
            {/* Terminal prompt chip */}
            <motion.p
              aria-hidden
              className="mb-4 inline-flex items-center gap-2 rounded-full bg-jet/85 py-1.5 pl-3 pr-4 font-mono text-[11px] text-paper/80 backdrop-blur-sm sm:text-xs"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-peach/70 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-peach" />
              </span>
              <span className="text-peach">~/pavan</span>
              <span className="text-paper/45">$</span>
              <span>whoami</span>
            </motion.p>
            <TypingHeadline
              lines={[
                {
                  text: hero.greeting,
                  className: 'display text-[11vw] text-paper sm:text-[8vw] lg:text-[clamp(3.5rem,5vw,5.5rem)]',
                },
                {
                  // ~5.8em wide in Anton — sized per breakpoint so it always fits on one line.
                  text: hero.name,
                  className:
                    'display whitespace-nowrap text-[15vw] text-jet md:text-[12.5vw] lg:text-[clamp(4.5rem,8vw,8.75rem)]',
                },
                {
                  text: hero.latestRole,
                  speed: 28, // the role types out noticeably faster than the name
                  className:
                    'mt-3 font-display text-[6.2vw] tracking-wide text-paper sm:text-[3.8vw] lg:mt-1 lg:text-[clamp(1.6rem,2.3vw,2.5rem)]',
                },
              ]}
            />
            <p className="sr-only">{profile.subtitle}</p>

            <motion.div
              className="mt-8 flex flex-wrap gap-3 lg:mt-10"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5, ease }}
            >
              <a href={`mailto:${contact.email}`} className="pill-dark group !px-7 !py-3.5">
                Start a conversation
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a href={profile.resumeUrl} download={profile.resumeFileName} className="pill-outline group bg-crimson/40 hover:bg-paper !px-7 !py-3.5 backdrop-blur-sm">
                <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                Download resume
              </a>

            </motion.div>
          </div>
        </div>

        {/* Highlights row with hairline dividers */}
        <motion.div
          className="flex flex-col gap-6 md:pl-12 lg:pl-20"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7, ease }}
        >
          <ul className="flex flex-col items-start gap-2 sm:flex-row sm:items-stretch sm:gap-0">
            {hero.highlights.map((h, i) => (
              <Fragment key={h}>
                {i > 0 && <li aria-hidden className="mx-6 hidden w-px self-stretch bg-paper/50 sm:block" />}
                <li className="border-l-2 border-paper/60 py-1 pl-3 text-sm font-medium text-paper [text-shadow:0_1px_12px_rgba(5,2,2,0.45)] sm:border-0 sm:py-2 sm:pl-0 sm:text-base">
                  {h}
                </li>
              </Fragment>
            ))}
          </ul>
          <div className="flex gap-1 md:hidden">
            {socials.map((s) => (
              <SocialLink key={s.label} s={s} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
